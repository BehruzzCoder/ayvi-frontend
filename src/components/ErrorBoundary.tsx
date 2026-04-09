import React from "react";

type Props = {
  children: React.ReactNode;
};

type State = {
  hasError: boolean;
  message: string;
};

export default class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, message: "" };
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error?.message || "Noma'lum xatolik",
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
          <div className="max-w-xl w-full rounded-2xl border border-red-200 bg-white p-6 shadow-sm">
            <h1 className="text-xl font-bold text-red-700 mb-2">Frontend xatosi aniqlandi</h1>
            <p className="text-slate-700 mb-2">
              Sahifa oq bo'lib qolmasligi uchun xatoni ushladik.
            </p>
            <p className="text-sm text-slate-500">Xabar: {this.state.message}</p>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
