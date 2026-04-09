import crypto from "node:crypto";

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "owner@klimathause.uz";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "KlimatOwner2026!";
const TOKEN_SECRET = process.env.TOKEN_SECRET || "vercel_secret_change_me";

const store = {
  settings: {
    companyName: "Klimat Hause",
    phone: "+998712000000",
    email: "info@klimathause.uz",
    address: "Toshkent, O'zbekiston",
    telegramUrl: "https://t.me/klimathause_test",
    whatsappUrl: "https://wa.me/998901234567?text=Salom%20Klimat%20Hause",
  },
  productOverrides: {},
  orders: [],
};

function sendJson(res, status, payload) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(payload));
}

function applyCors(res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,PATCH,DELETE,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
}

function signToken(payload) {
  const base = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const sig = crypto
    .createHmac("sha256", TOKEN_SECRET)
    .update(base)
    .digest("base64url");
  return `${base}.${sig}`;
}

function verifyToken(token) {
  const [base, sig] = token.split(".");
  if (!base || !sig) return null;
  const expected = crypto
    .createHmac("sha256", TOKEN_SECRET)
    .update(base)
    .digest("base64url");
  if (expected !== sig) return null;
  const parsed = JSON.parse(Buffer.from(base, "base64url").toString("utf8"));
  if (!parsed?.exp || parsed.exp < Date.now()) return null;
  return parsed;
}

function getBearer(req) {
  const auth = req.headers.authorization || "";
  if (!auth.startsWith("Bearer ")) return null;
  return auth.slice(7);
}

async function parseBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const raw = Buffer.concat(chunks).toString("utf8");
  if (!raw) return {};
  try {
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

function requireAdmin(req, res) {
  const token = getBearer(req);
  if (!token) {
    sendJson(res, 401, { message: "Token topilmadi" });
    return null;
  }
  const data = verifyToken(token);
  if (!data || data.role !== "admin") {
    sendJson(res, 401, { message: "Yaroqsiz token" });
    return null;
  }
  return data;
}

export default async function handler(req, res) {
  const path = req.url?.split("?")[0] || "/api";
  applyCors(res);

  if (req.method === "OPTIONS") {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (path === "/api/health" && req.method === "GET") {
    return sendJson(res, 200, { ok: true, service: "klimat-house-api-vercel" });
  }

  if (path === "/api/settings" && req.method === "GET") {
    return sendJson(res, 200, store.settings);
  }

  if (path === "/api/products/overrides" && req.method === "GET") {
    return sendJson(res, 200, store.productOverrides);
  }

  if (path === "/api/auth/login" && req.method === "POST") {
    const { email, password } = await parseBody(req);
    if (email !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) {
      return sendJson(res, 401, { message: "Login xato" });
    }
    const token = signToken({
      role: "admin",
      email,
      exp: Date.now() + 1000 * 60 * 60 * 12,
    });
    return sendJson(res, 200, { token, user: { email, role: "admin" } });
  }

  if (path === "/api/admin/orders" && req.method === "GET") {
    if (!requireAdmin(req, res)) return;
    return sendJson(res, 200, store.orders);
  }

  if (path === "/api/admin/settings" && req.method === "PUT") {
    if (!requireAdmin(req, res)) return;
    const body = await parseBody(req);
    store.settings = { ...store.settings, ...body };
    return sendJson(res, 200, store.settings);
  }

  if (path.startsWith("/api/admin/products/") && path.endsWith("/override") && req.method === "PUT") {
    if (!requireAdmin(req, res)) return;
    const id = path.replace("/api/admin/products/", "").replace("/override", "");
    const { price, discountPrice, discountPercent } = await parseBody(req);
    if (!id) return sendJson(res, 400, { message: "Mahsulot ID kerak" });
    store.productOverrides[id] = {
      ...(typeof price === "number" ? { price } : {}),
      ...(typeof discountPrice === "number" ? { discountPrice } : {}),
      ...(typeof discountPercent === "number" ? { discountPercent } : {}),
      updatedAt: new Date().toISOString(),
    };
    return sendJson(res, 200, { success: true, override: store.productOverrides[id] });
  }

  if (path === "/api/orders" && req.method === "POST") {
    const { items = [], total = 0, customer = {}, note = "" } = await parseBody(req);
    if (!Array.isArray(items) || items.length === 0) {
      return sendJson(res, 400, { message: "Buyurtma bo'sh" });
    }
    const order = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      status: "new",
      items,
      total,
      customer,
      note,
    };
    store.orders.unshift(order);
    return sendJson(res, 201, order);
  }

  return sendJson(res, 404, { message: "Not Found" });
}
