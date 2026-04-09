import { useEffect, useMemo, useState, type ComponentType } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Save, Search, Edit2, Check, X, Percent, Package, Trash2, Plus, Users, ShoppingBag, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { getAllProducts, saveProducts, formatPrice, type Product } from '@/data/products';
import {
  adminLogin,
  createAdminCategory,
  createAdminProduct,
  deleteAdminCategory,
  deleteAdminProduct,
  fetchCategories,
  fetchAdminOrders,
  fetchAdminUsers,
  fetchSettings,
  type ApiCategory,
  uploadAdminImage,
  uploadAdminVideo,
  updateAdminSettings,
  updateAdminCategory,
  updateOrderStatus,
  type AdminOrder,
  type AdminUser,
  type SiteSettings,
  updateAdminProduct,
  updateProductOverride
} from '@/lib/api';
import { toast } from 'sonner';

interface EditableProduct extends Product {
  editPrice?: number;
  editDiscountPrice?: number;
  editDiscountPercent?: number;
}

export default function AdminPage() {
  const [products, setProducts] = useState<EditableProduct[]>(getAllProducts());
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [settings, setSettings] = useState<SiteSettings>({});
  const [categories, setCategories] = useState<ApiCategory[]>([]);
  const [activeTab, setActiveTab] = useState<'products' | 'orders' | 'users' | 'settings'>('products');
  const [searchQuery, setSearchQuery] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [email, setEmail] = useState('owner@klimathause.uz');
  const [password, setPassword] = useState('');
  const [token, setToken] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: '',
    model: '',
    category: '',
    subcategory: '',
    price: '',
    discountPrice: '',
    description: '',
    fullDescription: '',
    warranty: '1 yil',
    badge: '',
    videoUrl: '',
    imagesText: '',
    featuresText: '',
    specsText: '',
    partsText: '',
  });
  const [newCategory, setNewCategory] = useState<ApiCategory>({
    id: '',
    name: '',
    icon: 'Package',
    description: '',
    image: '/images/categories/default.jpg',
  });
  const [uploadingImage, setUploadingImage] = useState(false);
  const [fullEditId, setFullEditId] = useState<string>('');
  const [fullEdit, setFullEdit] = useState({
    name: '',
    model: '',
    category: '',
    subcategory: '',
    price: '',
    discountPrice: '',
    description: '',
    fullDescription: '',
    warranty: '',
    badge: '',
    videoUrl: '',
    imagesText: '',
    featuresText: '',
    specsText: '',
    partsText: '',
  });

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.model.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const avgDiscount = useMemo(() => {
    const discounted = products.filter((p) => p.discountPercent);
    if (!discounted.length) return 0;
    return Math.round(discounted.reduce((sum, p) => sum + (p.discountPercent || 0), 0) / discounted.length);
  }, [products]);

  const loadDashboardData = async (authToken: string) => {
    try {
      const [ordersData, usersData, settingsData, categoriesData] = await Promise.all([
        fetchAdminOrders(authToken),
        fetchAdminUsers(authToken),
        fetchSettings(),
        fetchCategories(),
      ]);
      setOrders(ordersData);
      setUsers(usersData);
      setSettings(settingsData);
      setCategories(categoriesData);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Dashboard ma'lumotlarini olishda xatolik");
    }
  };

  const handleLogin = async () => {
    try {
      const data = await adminLogin(email, password);
      setToken(data.token);
      setIsAuthenticated(true);
      await loadDashboardData(data.token);
      toast.success("Xush kelibsiz, admin!");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Noto'g'ri login");
    }
  };

  const startEditing = (product: EditableProduct) => {
    setEditingId(product.id);
    setProducts((prev) =>
      prev.map((p) =>
        p.id === product.id
          ? { ...p, editPrice: p.price, editDiscountPrice: p.discountPrice || p.price, editDiscountPercent: p.discountPercent || 0 }
          : p
      )
    );
  };

  const saveProduct = async (productId: string) => {
    let payload: { price?: number; discountPrice?: number; discountPercent?: number } = {};
    setProducts((prev) => {
      const next = prev.map((p) => {
        if (p.id !== productId) return p;
        const newPrice = p.editPrice || p.price;
        const newDiscountPrice =
          p.editDiscountPercent && p.editDiscountPercent > 0
            ? Math.round(newPrice * (1 - p.editDiscountPercent / 100))
            : p.editDiscountPrice;
        const newDiscountPercent =
          p.editDiscountPercent && p.editDiscountPercent > 0
            ? p.editDiscountPercent
            : newDiscountPrice && newDiscountPrice < newPrice
              ? Math.round((1 - newDiscountPrice / newPrice) * 100)
              : undefined;
        payload = {
          price: newPrice,
          discountPrice: newDiscountPrice && newDiscountPrice < newPrice ? newDiscountPrice : undefined,
          discountPercent: newDiscountPercent,
        };
        return {
          ...p,
          ...payload,
          editPrice: undefined,
          editDiscountPrice: undefined,
          editDiscountPercent: undefined,
        };
      });
      saveProducts(next);
      return next;
    });
    if (token) await updateProductOverride(token, productId, payload);
    setEditingId(null);
    toast.success("Mahsulot saqlandi");
  };

  const updateEditValues = (productId: string, field: string, value: number) => {
    setProducts((prev) => prev.map((p) => (p.id === productId ? { ...p, [field]: value } : p)));
  };

  const handleCreateProduct = async () => {
    if (!token) return;
    if (!newProduct.name || !newProduct.model || !newProduct.category || !newProduct.price) {
      toast.error("Maydonlarni to'ldiring");
      return;
    }
    const images = newProduct.imagesText
      .split('\n')
      .map((x) => x.trim())
      .filter(Boolean);
    if (!images.length) {
      toast.error("Mahsulot uchun kamida bitta rasm kerak");
      return;
    }
    const features = newProduct.featuresText
      .split('\n')
      .map((x) => x.trim())
      .filter(Boolean);
    const specs = newProduct.specsText
      .split('\n')
      .map((x) => x.trim())
      .filter(Boolean)
      .map((line) => {
        const [label, ...rest] = line.split(':');
        return { label: (label || '').trim(), value: rest.join(':').trim() };
      })
      .filter((x) => x.label && x.value);
    const parts = newProduct.partsText
      .split('\n')
      .map((x) => x.trim())
      .filter(Boolean)
      .map((line) => {
        const [name, ...rest] = line.split(':');
        return { name: (name || '').trim(), description: rest.join(':').trim() };
      })
      .filter((x) => x.name && x.description);

    const created = (await createAdminProduct(token, {
      name: newProduct.name,
      model: newProduct.model,
      category: newProduct.category,
      subcategory: newProduct.subcategory || newProduct.category,
      description: newProduct.description,
      fullDescription: newProduct.fullDescription || newProduct.description,
      price: Number(newProduct.price),
      discountPrice: newProduct.discountPrice ? Number(newProduct.discountPrice) : undefined,
      discountPercent: newProduct.discountPrice && Number(newProduct.price) > 0
        ? Math.round((1 - Number(newProduct.discountPrice) / Number(newProduct.price)) * 100)
        : undefined,
      images,
      videoUrl: newProduct.videoUrl || undefined,
      specs,
      parts,
      features,
      inStock: true,
      warranty: newProduct.warranty || '1 yil',
      badge: newProduct.badge || undefined,
    })) as EditableProduct;
    setProducts((prev) => [...prev, created]);
    setNewProduct({
      name: '', model: '', category: '', subcategory: '', price: '', discountPrice: '', description: '', fullDescription: '',
      warranty: '1 yil', badge: '', videoUrl: '', imagesText: '', featuresText: '', specsText: '', partsText: '',
    });
    toast.success("Yangi mahsulot qo'shildi");
  };

  const handleDeleteProduct = async (productId: string) => {
    if (!token) return;
    await deleteAdminProduct(token, productId);
    setProducts((prev) => prev.filter((p) => p.id !== productId));
    toast.success("Mahsulot o'chirildi");
  };

  const openFullEdit = (product: EditableProduct) => {
    setFullEditId(product.id);
    setFullEdit({
      name: product.name || '',
      model: product.model || '',
      category: product.category || '',
      subcategory: product.subcategory || '',
      price: String(product.price || ''),
      discountPrice: product.discountPrice ? String(product.discountPrice) : '',
      description: product.description || '',
      fullDescription: product.fullDescription || '',
      warranty: product.warranty || '',
      badge: product.badge || '',
      videoUrl: product.videoUrl || '',
      imagesText: (product.images || []).join('\n'),
      featuresText: (product.features || []).join('\n'),
      specsText: (product.specs || []).map((s) => `${s.label}:${s.value}`).join('\n'),
      partsText: (product.parts || []).map((p) => `${p.name}:${p.description}`).join('\n'),
    });
  };

  const handleSaveFullEdit = async () => {
    if (!token || !fullEditId) return;
    const images = fullEdit.imagesText.split('\n').map((x) => x.trim()).filter(Boolean);
    if (!images.length) {
      toast.error("Mahsulot uchun kamida bitta rasm kerak");
      return;
    }
    const features = fullEdit.featuresText.split('\n').map((x) => x.trim()).filter(Boolean);
    const specs = fullEdit.specsText
      .split('\n')
      .map((x) => x.trim())
      .filter(Boolean)
      .map((line) => {
        const [label, ...rest] = line.split(':');
        return { label: (label || '').trim(), value: rest.join(':').trim() };
      })
      .filter((x) => x.label && x.value);
    const parts = fullEdit.partsText
      .split('\n')
      .map((x) => x.trim())
      .filter(Boolean)
      .map((line) => {
        const [name, ...rest] = line.split(':');
        return { name: (name || '').trim(), description: rest.join(':').trim() };
      })
      .filter((x) => x.name && x.description);

    const payload = {
      id: fullEditId,
      name: fullEdit.name,
      model: fullEdit.model,
      category: fullEdit.category,
      subcategory: fullEdit.subcategory || fullEdit.category,
      price: Number(fullEdit.price || 0),
      discountPrice: fullEdit.discountPrice ? Number(fullEdit.discountPrice) : undefined,
      discountPercent:
        fullEdit.discountPrice && Number(fullEdit.price) > 0
          ? Math.round((1 - Number(fullEdit.discountPrice) / Number(fullEdit.price)) * 100)
          : undefined,
      description: fullEdit.description,
      fullDescription: fullEdit.fullDescription || fullEdit.description,
      warranty: fullEdit.warranty || '1 yil',
      badge: fullEdit.badge || undefined,
      videoUrl: fullEdit.videoUrl || undefined,
      images,
      features,
      specs,
      parts,
      inStock: true,
    };

    const updated = (await updateAdminProduct(token, fullEditId, payload)) as EditableProduct;
    await updateProductOverride(token, fullEditId, {
      price: payload.price,
      discountPrice: payload.discountPrice,
      discountPercent: payload.discountPercent,
    });
    setProducts((prev) => prev.map((p) => (p.id === fullEditId ? { ...p, ...updated } : p)));
    saveProducts(getAllProducts().map((p) => (p.id === fullEditId ? { ...p, ...updated } : p)));
    toast.success("To'liq mahsulot ma'lumoti saqlandi");
  };

  const handleOrderStatus = async (orderId: string, status: AdminOrder['status']) => {
    if (!token) return;
    const updated = await updateOrderStatus(token, orderId, status);
    setOrders((prev) => prev.map((o) => (o.id === orderId ? updated : o)));
    toast.success("Order status yangilandi");
  };

  const handleSaveSettings = async () => {
    if (!token) return;
    const updated = await updateAdminSettings(token, settings);
    setSettings(updated);
    toast.success("Settings saqlandi");
  };

  const handleCreateCategory = async () => {
    if (!token) return;
    if (!newCategory.id || !newCategory.name) {
      toast.error("Kategoriya id va nom majburiy");
      return;
    }
    const created = await createAdminCategory(token, newCategory);
    setCategories((prev) => [...prev, created]);
    setNewCategory({ id: '', name: '', icon: 'Package', description: '', image: '/images/categories/default.jpg' });
    toast.success("Kategoriya qo'shildi");
  };

  const handleUpdateCategory = async (id: string, patch: Partial<ApiCategory>) => {
    if (!token) return;
    const updated = await updateAdminCategory(token, id, patch);
    setCategories((prev) => prev.map((c) => (c.id === id ? updated : c)));
    toast.success("Kategoriya yangilandi");
  };

  const handleDeleteCategory = async (id: string) => {
    if (!token) return;
    await deleteAdminCategory(token, id);
    setCategories((prev) => prev.filter((c) => c.id !== id));
    toast.success("Kategoriya o'chirildi");
  };

  const handleUploadImageForNewProduct = async (file: File) => {
    if (!token) return;
    setUploadingImage(true);
    try {
      const result = await uploadAdminImage(token, file);
      setNewProduct((prev) => ({
        ...prev,
        imagesText: prev.imagesText ? `${prev.imagesText}\n${result.url}` : result.url,
      }));
      toast.success("Rasm yuklandi");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Upload xatolik");
    } finally {
      setUploadingImage(false);
    }
  };

  const handleUploadImageForEdit = async (file: File) => {
    if (!token) return;
    setUploadingImage(true);
    try {
      const result = await uploadAdminImage(token, file);
      setFullEdit((prev) => ({
        ...prev,
        imagesText: prev.imagesText ? `${prev.imagesText}\n${result.url}` : result.url,
      }));
      toast.success("Rasm yuklandi");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Upload xatolik");
    } finally {
      setUploadingImage(false);
    }
  };

  const handleUploadVideoForNewProduct = async (file: File) => {
    if (!token) return;
    setUploadingImage(true);
    try {
      const result = await uploadAdminVideo(token, file);
      setNewProduct((prev) => ({ ...prev, videoUrl: result.url }));
      toast.success("Video yuklandi");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Video upload xatolik");
    } finally {
      setUploadingImage(false);
    }
  };

  const handleUploadVideoForEdit = async (file: File) => {
    if (!token) return;
    setUploadingImage(true);
    try {
      const result = await uploadAdminVideo(token, file);
      setFullEdit((prev) => ({ ...prev, videoUrl: result.url }));
      toast.success("Video yuklandi");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Video upload xatolik");
    } finally {
      setUploadingImage(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated && token) void loadDashboardData(token);
  }, [isAuthenticated, token]);

  if (!isAuthenticated) {
    return (
      <main className="pt-24 lg:pt-28 pb-20 min-h-screen flex items-center justify-center">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h1 className="text-2xl font-bold text-slate-900 mb-1">Admin panel</h1>
            <p className="text-slate-500 mb-4">To'liq boshqaruv paneli</p>
            <div className="space-y-3">
              <Input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
              <Input type="password" placeholder="Parol" value={password} onChange={(e) => setPassword(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && void handleLogin()} />
              <Button onClick={handleLogin} className="w-full bg-amber-600 hover:bg-amber-700 text-white">Kirish</Button>
            </div>
            <div className="mt-4"><Link to="/" className="text-sm text-slate-500 hover:text-amber-600">Bosh sahifaga qaytish</Link></div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="pt-24 lg:pt-28 pb-20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-4">
            <Link to="/"><Button variant="outline" size="icon"><ArrowLeft className="w-5 h-5" /></Button></Link>
            <div>
              <h1 className="text-2xl lg:text-3xl font-bold text-slate-900">Admin Dashboard</h1>
              <p className="text-slate-500">Products, orders, users, settings</p>
            </div>
          </div>
          <Button onClick={() => { setIsAuthenticated(false); setToken(''); setPassword(''); }} variant="outline">Chiqish</Button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <StatCard icon={Package} title="Mahsulotlar" value={String(products.length)} />
          <StatCard icon={ShoppingBag} title="Orderlar" value={String(orders.length)} />
          <StatCard icon={Users} title="Foydalanuvchilar" value={String(users.length)} />
          <StatCard icon={Percent} title="O'rtacha chegirma" value={`${avgDiscount}%`} />
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          <Button variant={activeTab === 'products' ? 'default' : 'outline'} onClick={() => setActiveTab('products')}><Package className="w-4 h-4 mr-2" />Products</Button>
          <Button variant={activeTab === 'orders' ? 'default' : 'outline'} onClick={() => setActiveTab('orders')}><ShoppingBag className="w-4 h-4 mr-2" />Orders</Button>
          <Button variant={activeTab === 'users' ? 'default' : 'outline'} onClick={() => setActiveTab('users')}><Users className="w-4 h-4 mr-2" />Users</Button>
          <Button variant={activeTab === 'settings' ? 'default' : 'outline'} onClick={() => setActiveTab('settings')}><Settings className="w-4 h-4 mr-2" />Settings</Button>
        </div>

        {activeTab === 'products' && (
          <>
            <div className="p-4 mb-6 bg-white rounded-2xl border border-slate-200">
              <p className="font-semibold text-slate-900 mb-3">Yangi mahsulot qo'shish</p>
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-3">
                <Input placeholder="Nomi" value={newProduct.name} onChange={(e) => setNewProduct((p) => ({ ...p, name: e.target.value }))} />
                <Input placeholder="Model" value={newProduct.model} onChange={(e) => setNewProduct((p) => ({ ...p, model: e.target.value }))} />
                <select
                  value={newProduct.category}
                  onChange={(e) => setNewProduct((p) => ({ ...p, category: e.target.value }))}
                  className="h-10 rounded-md border border-slate-300 px-3"
                >
                  <option value="">Kategoriya tanlang</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
                <Input placeholder="Narx" type="number" value={newProduct.price} onChange={(e) => setNewProduct((p) => ({ ...p, price: e.target.value }))} />
                <Input placeholder="Subcategory" value={newProduct.subcategory} onChange={(e) => setNewProduct((p) => ({ ...p, subcategory: e.target.value }))} />
                <Input placeholder="Chegirma narx" type="number" value={newProduct.discountPrice} onChange={(e) => setNewProduct((p) => ({ ...p, discountPrice: e.target.value }))} />
                <Input placeholder="Kafolat" value={newProduct.warranty} onChange={(e) => setNewProduct((p) => ({ ...p, warranty: e.target.value }))} />
                <Input placeholder="Badge (masalan: Premium)" value={newProduct.badge} onChange={(e) => setNewProduct((p) => ({ ...p, badge: e.target.value }))} />
                <Input placeholder="Video URL" value={newProduct.videoUrl} onChange={(e) => setNewProduct((p) => ({ ...p, videoUrl: e.target.value }))} />
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 mt-3">
                <textarea placeholder="Qisqa tavsif" value={newProduct.description} onChange={(e) => setNewProduct((p) => ({ ...p, description: e.target.value }))} className="min-h-20 rounded-md border border-slate-300 px-3 py-2" />
                <textarea placeholder="To'liq tavsif" value={newProduct.fullDescription} onChange={(e) => setNewProduct((p) => ({ ...p, fullDescription: e.target.value }))} className="min-h-20 rounded-md border border-slate-300 px-3 py-2" />
                <textarea placeholder={"Rasmlar (har qatorda 1 URL)"} value={newProduct.imagesText} onChange={(e) => setNewProduct((p) => ({ ...p, imagesText: e.target.value }))} className="min-h-24 rounded-md border border-slate-300 px-3 py-2" />
                <div className="rounded-md border border-slate-300 px-3 py-2">
                  <p className="text-sm text-slate-600 mb-2">Yoki rasm fayl yuklang</p>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) void handleUploadImageForNewProduct(file);
                    }}
                  />
                  {uploadingImage && <p className="text-xs text-slate-500 mt-1">Yuklanmoqda...</p>}
                </div>
                <textarea placeholder={"Xususiyatlar (har qatorda 1 ta)"} value={newProduct.featuresText} onChange={(e) => setNewProduct((p) => ({ ...p, featuresText: e.target.value }))} className="min-h-24 rounded-md border border-slate-300 px-3 py-2" />
                <textarea placeholder={"Texnik xususiyatlar (label:value)"} value={newProduct.specsText} onChange={(e) => setNewProduct((p) => ({ ...p, specsText: e.target.value }))} className="min-h-24 rounded-md border border-slate-300 px-3 py-2" />
                <textarea placeholder={"Ehtiyot qismlar (name:description)"} value={newProduct.partsText} onChange={(e) => setNewProduct((p) => ({ ...p, partsText: e.target.value }))} className="min-h-24 rounded-md border border-slate-300 px-3 py-2" />
                <div className="rounded-md border border-slate-300 px-3 py-2">
                  <p className="text-sm text-slate-600 mb-2">Yoki video fayl yuklang</p>
                  <input
                    type="file"
                    accept="video/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) void handleUploadVideoForNewProduct(file);
                    }}
                  />
                  {uploadingImage && <p className="text-xs text-slate-500 mt-1">Yuklanmoqda...</p>}
                </div>
                <div className="text-xs text-slate-500 space-y-1">
                  <p>Namuna (specs): <span className="font-medium">Quvvat:1800W</span></p>
                  <p>Namuna (parts): <span className="font-medium">Asosiy kamera:8L hajmdagi keramik qoplangan kamera</span></p>
                  <p>Har bir qiymatni yangi qatordan kiriting.</p>
                </div>
              </div>
              <Button onClick={() => void handleCreateProduct()} className="mt-3 bg-emerald-600 hover:bg-emerald-700 text-white"><Plus className="w-4 h-4 mr-2" />Mahsulot qo'shish</Button>
            </div>

            <div className="mb-4 max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <Input type="text" placeholder="Mahsulot qidirish..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="pl-10" />
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead><tr className="bg-slate-50 border-b border-slate-200"><th className="px-6 py-4 text-left text-sm font-semibold">Mahsulot</th><th className="px-6 py-4 text-left text-sm font-semibold">Kategoriya</th><th className="px-6 py-4 text-right text-sm font-semibold">Asosiy narx</th><th className="px-6 py-4 text-right text-sm font-semibold">Chegirma narx</th><th className="px-6 py-4 text-center text-sm font-semibold">Chegirma %</th><th className="px-6 py-4 text-center text-sm font-semibold">Amallar</th></tr></thead>
                  <tbody>
                    {filteredProducts.map((product) => (
                      <tr key={product.id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50">
                        <td className="px-6 py-4"><div className="flex items-center gap-3"><img src={product.images[0]} alt={product.name} className="w-12 h-12 rounded-lg object-cover" /><div><p className="font-medium">{product.name}</p><p className="text-sm text-slate-500">{product.model}</p></div></div></td>
                        <td className="px-6 py-4"><span className="px-3 py-1 bg-slate-100 text-slate-600 text-sm rounded-full">{product.subcategory}</span></td>
                        <td className="px-6 py-4">{editingId === product.id ? <Input type="number" value={product.editPrice} onChange={(e) => updateEditValues(product.id, 'editPrice', Number(e.target.value))} className="w-32 text-right" /> : <span className="font-medium">{formatPrice(product.price)} so'm</span>}</td>
                        <td className="px-6 py-4">{editingId === product.id ? <Input type="number" value={product.editDiscountPrice} onChange={(e) => { const v = Number(e.target.value); const percent = Math.round((1 - v / (product.editPrice || product.price)) * 100); updateEditValues(product.id, 'editDiscountPrice', v); updateEditValues(product.id, 'editDiscountPercent', percent); }} className="w-32 text-right" /> : <span className={`${product.discountPrice ? 'text-amber-600' : 'text-slate-400'}`}>{product.discountPrice ? `${formatPrice(product.discountPrice)} so'm` : '-'}</span>}</td>
                        <td className="px-6 py-4 text-center">{editingId === product.id ? <Input type="number" min="0" max="99" value={product.editDiscountPercent} onChange={(e) => { const percent = Number(e.target.value); const discountPrice = Math.round((product.editPrice || product.price) * (1 - percent / 100)); updateEditValues(product.id, 'editDiscountPercent', percent); updateEditValues(product.id, 'editDiscountPrice', discountPrice); }} className="w-20 text-center mx-auto" /> : <span className={`${product.discountPercent ? 'text-red-500' : 'text-slate-400'}`}>{product.discountPercent ? `-${product.discountPercent}%` : '-'}</span>}</td>
                        <td className="px-6 py-4"><div className="flex items-center justify-center gap-2">{editingId === product.id ? (<><Button size="sm" onClick={() => void saveProduct(product.id)} className="bg-green-500 hover:bg-green-600 text-white"><Check className="w-4 h-4" /></Button><Button size="sm" variant="outline" onClick={() => setEditingId(null)} className="border-red-200 text-red-500 hover:bg-red-50"><X className="w-4 h-4" /></Button></>) : (<><Button size="sm" variant="outline" onClick={() => startEditing(product)}><Edit2 className="w-4 h-4 mr-1" />Narx</Button><Button size="sm" variant="outline" onClick={() => openFullEdit(product)}>To'liq</Button><Button size="sm" variant="outline" onClick={() => void handleDeleteProduct(product.id)} className="border-red-200 text-red-600 hover:bg-red-50"><Trash2 className="w-4 h-4" /></Button></>)}</div></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {fullEditId && (
              <div className="mt-6 p-4 bg-white rounded-2xl border border-slate-200">
                <p className="font-semibold text-slate-900 mb-3">To'liq tahrirlash (ID: {fullEditId})</p>
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-3">
                  <Input placeholder="Nomi" value={fullEdit.name} onChange={(e) => setFullEdit((p) => ({ ...p, name: e.target.value }))} />
                  <Input placeholder="Model" value={fullEdit.model} onChange={(e) => setFullEdit((p) => ({ ...p, model: e.target.value }))} />
                  <select value={fullEdit.category} onChange={(e) => setFullEdit((p) => ({ ...p, category: e.target.value }))} className="h-10 rounded-md border border-slate-300 px-3">
                    <option value="">Kategoriya tanlang</option>
                    {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                  <Input placeholder="Subcategory" value={fullEdit.subcategory} onChange={(e) => setFullEdit((p) => ({ ...p, subcategory: e.target.value }))} />
                  <Input placeholder="Narx" type="number" value={fullEdit.price} onChange={(e) => setFullEdit((p) => ({ ...p, price: e.target.value }))} />
                  <Input placeholder="Chegirma narx" type="number" value={fullEdit.discountPrice} onChange={(e) => setFullEdit((p) => ({ ...p, discountPrice: e.target.value }))} />
                  <Input placeholder="Kafolat" value={fullEdit.warranty} onChange={(e) => setFullEdit((p) => ({ ...p, warranty: e.target.value }))} />
                  <Input placeholder="Badge" value={fullEdit.badge} onChange={(e) => setFullEdit((p) => ({ ...p, badge: e.target.value }))} />
                  <Input placeholder="Video URL" value={fullEdit.videoUrl} onChange={(e) => setFullEdit((p) => ({ ...p, videoUrl: e.target.value }))} />
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 mt-3">
                  <textarea placeholder="Qisqa tavsif" value={fullEdit.description} onChange={(e) => setFullEdit((p) => ({ ...p, description: e.target.value }))} className="min-h-20 rounded-md border border-slate-300 px-3 py-2" />
                  <textarea placeholder="To'liq tavsif" value={fullEdit.fullDescription} onChange={(e) => setFullEdit((p) => ({ ...p, fullDescription: e.target.value }))} className="min-h-20 rounded-md border border-slate-300 px-3 py-2" />
                  <textarea placeholder="Rasmlar (har qatorda URL)" value={fullEdit.imagesText} onChange={(e) => setFullEdit((p) => ({ ...p, imagesText: e.target.value }))} className="min-h-24 rounded-md border border-slate-300 px-3 py-2" />
                  <div className="rounded-md border border-slate-300 px-3 py-2">
                    <p className="text-sm text-slate-600 mb-2">Yoki rasm fayl yuklang</p>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) void handleUploadImageForEdit(file);
                      }}
                    />
                    {uploadingImage && <p className="text-xs text-slate-500 mt-1">Yuklanmoqda...</p>}
                  </div>
                  <textarea placeholder="Xususiyatlar (har qatorda)" value={fullEdit.featuresText} onChange={(e) => setFullEdit((p) => ({ ...p, featuresText: e.target.value }))} className="min-h-24 rounded-md border border-slate-300 px-3 py-2" />
                  <textarea placeholder="Texnik xususiyatlar (label:value)" value={fullEdit.specsText} onChange={(e) => setFullEdit((p) => ({ ...p, specsText: e.target.value }))} className="min-h-24 rounded-md border border-slate-300 px-3 py-2" />
                  <textarea placeholder="Ehtiyot qismlar (name:description)" value={fullEdit.partsText} onChange={(e) => setFullEdit((p) => ({ ...p, partsText: e.target.value }))} className="min-h-24 rounded-md border border-slate-300 px-3 py-2" />
                  <div className="rounded-md border border-slate-300 px-3 py-2">
                    <p className="text-sm text-slate-600 mb-2">Yoki video fayl yuklang</p>
                    <input
                      type="file"
                      accept="video/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) void handleUploadVideoForEdit(file);
                      }}
                    />
                    {uploadingImage && <p className="text-xs text-slate-500 mt-1">Yuklanmoqda...</p>}
                  </div>
                  <div className="text-xs text-slate-500 space-y-1">
                    <p>Namuna (specs): <span className="font-medium">Harorat:60-230°C</span></p>
                    <p>Namuna (parts): <span className="font-medium">Sensor ekran:5 dyuymli sensor ekran</span></p>
                    <p>Har bir qiymatni yangi qatordan kiriting.</p>
                  </div>
                </div>
                <div className="flex gap-2 mt-3">
                  <Button onClick={() => void handleSaveFullEdit()} className="bg-emerald-600 hover:bg-emerald-700 text-white">
                    <Save className="w-4 h-4 mr-2" /> To'liq saqlash
                  </Button>
                  <Button variant="outline" onClick={() => setFullEditId('')}>Yopish</Button>
                </div>
              </div>
            )}

            <div className="mt-8 flex justify-end">
              <Button onClick={async () => { saveProducts(products); if (token) { await Promise.all(products.map((product) => updateProductOverride(token, product.id, { price: product.price, discountPrice: product.discountPrice, discountPercent: product.discountPercent }))); } toast.success("Barcha o'zgarishlar saqlandi"); }} className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white px-8"><Save className="w-5 h-5 mr-2" />Barchasini saqlash</Button>
            </div>
          </>
        )}

        {activeTab === 'orders' && (
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <table className="w-full">
              <thead><tr className="bg-slate-50 border-b border-slate-200"><th className="px-4 py-3 text-left">Order ID</th><th className="px-4 py-3 text-left">Mijoz</th><th className="px-4 py-3 text-left">Telefon</th><th className="px-4 py-3 text-left">Jami</th><th className="px-4 py-3 text-left">Status</th></tr></thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="border-b border-slate-100">
                    <td className="px-4 py-3 text-sm">{order.id.slice(0, 8)}...</td>
                    <td className="px-4 py-3">{order.customer?.fullName || '-'}</td>
                    <td className="px-4 py-3">{order.customer?.phone || '-'}</td>
                    <td className="px-4 py-3 font-semibold">{formatPrice(order.total)} so'm</td>
                    <td className="px-4 py-3">
                      <select value={order.status} onChange={(e) => void handleOrderStatus(order.id, e.target.value as AdminOrder['status'])} className="px-2 py-1 border rounded">
                        <option value="new">new</option><option value="confirmed">confirmed</option><option value="shipping">shipping</option><option value="delivered">delivered</option><option value="cancelled">cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'users' && (
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <table className="w-full">
              <thead><tr className="bg-slate-50 border-b border-slate-200"><th className="px-4 py-3 text-left">F.I.Sh</th><th className="px-4 py-3 text-left">Email</th><th className="px-4 py-3 text-left">Telefon</th><th className="px-4 py-3 text-left">Rol</th></tr></thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id} className="border-b border-slate-100">
                    <td className="px-4 py-3">{user.fullName}</td>
                    <td className="px-4 py-3">{user.email}</td>
                    <td className="px-4 py-3">{user.phone}</td>
                    <td className="px-4 py-3">{user.role}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-3">
            <Input placeholder="Kompaniya nomi" value={settings.companyName || ''} onChange={(e) => setSettings((p) => ({ ...p, companyName: e.target.value }))} />
            <Input placeholder="Telefon" value={settings.phone || ''} onChange={(e) => setSettings((p) => ({ ...p, phone: e.target.value }))} />
            <Input placeholder="Email" value={settings.email || ''} onChange={(e) => setSettings((p) => ({ ...p, email: e.target.value }))} />
            <Input placeholder="Manzil" value={settings.address || ''} onChange={(e) => setSettings((p) => ({ ...p, address: e.target.value }))} />
            <Input placeholder="Telegram URL" value={settings.telegramUrl || ''} onChange={(e) => setSettings((p) => ({ ...p, telegramUrl: e.target.value }))} />
            <Input placeholder="WhatsApp URL" value={settings.whatsappUrl || ''} onChange={(e) => setSettings((p) => ({ ...p, whatsappUrl: e.target.value }))} />
            <Button onClick={() => void handleSaveSettings()} className="bg-amber-600 hover:bg-amber-700 text-white"><Save className="w-4 h-4 mr-2" />Settings saqlash</Button>

            <div className="border-t pt-4 mt-4">
              <p className="font-semibold text-slate-900 mb-2">Kategoriya boshqaruvi</p>
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-2 mb-3">
                <Input placeholder="id (slug)" value={newCategory.id} onChange={(e) => setNewCategory((p) => ({ ...p, id: e.target.value }))} />
                <Input placeholder="name" value={newCategory.name} onChange={(e) => setNewCategory((p) => ({ ...p, name: e.target.value }))} />
                <Input placeholder="icon" value={newCategory.icon} onChange={(e) => setNewCategory((p) => ({ ...p, icon: e.target.value }))} />
                <Input placeholder="description" value={newCategory.description} onChange={(e) => setNewCategory((p) => ({ ...p, description: e.target.value }))} />
                <Input placeholder="image URL" value={newCategory.image} onChange={(e) => setNewCategory((p) => ({ ...p, image: e.target.value }))} />
              </div>
              <Button onClick={() => void handleCreateCategory()} className="bg-emerald-600 hover:bg-emerald-700 text-white">
                <Plus className="w-4 h-4 mr-2" />Kategoriya qo'shish
              </Button>
              <div className="mt-3 space-y-2">
                {categories.map((cat) => (
                  <div key={cat.id} className="flex flex-col lg:flex-row gap-2 lg:items-center border rounded-lg p-2">
                    <Input value={cat.name} onChange={(e) => setCategories((prev) => prev.map((c) => (c.id === cat.id ? { ...c, name: e.target.value } : c)))} />
                    <Input value={cat.description} onChange={(e) => setCategories((prev) => prev.map((c) => (c.id === cat.id ? { ...c, description: e.target.value } : c)))} />
                    <div className="flex gap-2">
                      <Button variant="outline" onClick={() => void handleUpdateCategory(cat.id, cat)}>Saqlash</Button>
                      <Button variant="outline" className="border-red-200 text-red-600 hover:bg-red-50" onClick={() => void handleDeleteCategory(cat.id)}>O'chirish</Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

function StatCard({ icon: Icon, title, value }: { icon: ComponentType<{ className?: string }>; title: string; value: string }) {
  return (
    <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
          <Icon className="w-5 h-5 text-blue-600" />
        </div>
        <span className="text-sm text-slate-500">{title}</span>
      </div>
      <p className="text-2xl font-bold text-slate-900">{value}</p>
    </div>
  );
}
