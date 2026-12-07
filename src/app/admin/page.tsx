"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import {
  LogOut,
  Plus,
  Trash2,
  Package,
  MessageSquare,
  Upload,
  ArrowLeft,
  Shield,
  Phone,
  MapPin,
} from "lucide-react";

interface Product {
  id: string;
  name: string;
  category: string;
  dimensions: string;
  steel_gauge: string;
  has_mirror: boolean;
  has_secret_locker: boolean;
  color_options: string;
  description: string;
  image_url: string;
}

interface Inquiry {
  id: string;
  created_at: string;
  customer_name: string;
  phone: string;
  delivery_area: string;
  buyer_type: string;
  product_name: string;
  preferred_color: string;
  quantity: number;
  notes: string;
}

export default function AdminDashboard() {
  const [session, setSession] = useState<any>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  const [activeTab, setActiveTab] = useState<"products" | "inquiries">("inquiries");
  const [products, setProducts] = useState<Product[]>([]);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);

  // New Product Form State
  const [name, setName] = useState("");
  const [category, setCategory] = useState("3-Door Home Almirahs");
  const [dimensions, setDimensions] = useState('78" H x 48" W x 21" D');
  const [steelGauge, setSteelGauge] = useState("18G Door / 20G Body Heavy Steel");
  const [colorOptions, setColorOptions] = useState("Ivory & Teak Wood, Metallic Grey");
  const [description, setDescription] = useState("");
  const [hasMirror, setHasMirror] = useState(false);
  const [hasSecretLocker, setHasSecretLocker] = useState(true);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setAuthLoading(false);
      if (session) fetchDashboardData();
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session) fetchDashboardData();
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchDashboardData = async () => {
    const { data: prodData } = await supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false });
    if (prodData) setProducts(prodData);

    const { data: inqData } = await supabase
      .from("inquiries")
      .select("*")
      .order("created_at", { ascending: false });
    if (inqData) setInquiries(inqData);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setLoginError(error.message);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageFile) {
      alert("Please select an almirah photo first.");
      return;
    }

    setUploading(true);
    try {
      const fileExt = imageFile.name.split(".").pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 7)}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from("product-images")
        .upload(fileName, imageFile);

      if (uploadError) throw uploadError;

      const { data: publicUrlData } = supabase.storage
        .from("product-images")
        .getPublicUrl(fileName);

      const slug = name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");

      const { error: insertError } = await supabase.from("products").insert([
        {
          name,
          slug: `${slug}-${Date.now()}`,
          category,
          dimensions,
          steel_gauge: steelGauge,
          has_mirror: hasMirror,
          has_secret_locker: hasSecretLocker,
          color_options: colorOptions,
          description,
          image_url: publicUrlData.publicUrl,
          is_featured: true,
        },
      ]);

      if (insertError) throw insertError;

      setName("");
      setDescription("");
      setImageFile(null);
      await fetchDashboardData();
      alert("Almirah added to your live catalog!");
    } catch (err: any) {
      alert("Upload failed: " + err.message);
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (!confirm("Remove this almirah from the website?")) return;
    await supabase.from("products").delete().eq("id", id);
    fetchDashboardData();
  };

  const handleDeleteInquiry = async (id: string) => {
    if (!confirm("Mark this quote as done and delete it?")) return;
    await supabase.from("inquiries").delete().eq("id", id);
    fetchDashboardData();
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white">
        Loading EVK Admin...
      </div>
    );
  }

  if (!session) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
        <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="rounded-xl bg-amber-500/15 p-2.5 text-amber-600">
              <Shield className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-slate-900">EVK Enterprise Admin</h1>
              <p className="text-xs text-slate-500">Sign in to manage catalog &amp; customer quotes</p>
            </div>
          </div>

          {loginError && (
            <div className="mb-4 rounded-xl bg-red-50 border border-red-200 p-3 text-xs font-semibold text-red-700">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Admin Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@evkenterprise.com"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-xl bg-slate-900 hover:bg-slate-800 py-3 text-sm font-bold text-white transition"
            >
              Sign In to Dashboard
            </button>
          </form>

          <Link
            href="/"
            className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to EVK Storefront
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="bg-slate-900 text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="font-extrabold tracking-tight text-lg">
              EVK <span className="text-amber-400">ADMIN</span>
            </span>
            <Link
              href="/"
              className="text-xs text-slate-300 hover:text-white bg-slate-800 px-3 py-1.5 rounded-lg transition"
            >
              View Live Site →
            </Link>
          </div>
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white transition"
          >
            <LogOut className="h-4 w-4" /> Logout
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-3 mb-8">
          <button
            onClick={() => setActiveTab("inquiries")}
            className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition ${
              activeTab === "inquiries"
                ? "bg-slate-900 text-white shadow-sm"
                : "bg-white text-slate-600 border border-slate-200 hover:text-slate-900"
            }`}
          >
            <MessageSquare className="h-4 w-4 text-amber-500" />
            Customer Quotes ({inquiries.length})
          </button>
          <button
            onClick={() => setActiveTab("products")}
            className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition ${
              activeTab === "products"
                ? "bg-slate-900 text-white shadow-sm"
                : "bg-white text-slate-600 border border-slate-200 hover:text-slate-900"
            }`}
          >
            <Package className="h-4 w-4 text-amber-500" />
            Manage Almirahs ({products.length})
          </button>
        </div>

        {activeTab === "inquiries" && (
          <div className="space-y-4">
            {inquiries.length === 0 ? (
              <div className="rounded-2xl bg-white p-12 text-center border border-slate-200">
                <p className="text-slate-500 text-sm">No customer quote inquiries yet.</p>
              </div>
            ) : (
              inquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-md px-2.5 py-0.5 text-[11px] font-bold ${
                          inq.buyer_type.includes("Wholesale")
                            ? "bg-purple-100 text-purple-800"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {inq.buyer_type} {inq.quantity > 1 ? `(${inq.quantity} Units)` : ""}
                      </span>
                      <span className="text-xs text-slate-400">
                        {new Date(inq.created_at).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900">
                      {inq.customer_name} — <span className="text-amber-600">{inq.product_name}</span>
                    </h3>

                    <div className="flex flex-wrap gap-4 text-xs text-slate-600">
                      <a
                        href={`tel:${inq.phone}`}
                        className="inline-flex items-center gap-1 font-semibold text-emerald-700 hover:underline"
                      >
                        <Phone className="h-3.5 w-3.5" /> {inq.phone}
                      </a>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-slate-400" /> {inq.delivery_area}
                      </span>
                      <span>
                        Color: <strong>{inq.preferred_color}</strong>
                      </span>
                    </div>

                    {inq.notes && (
                      <p className="text-xs text-slate-500 bg-slate-50 p-2.5 rounded-lg border border-slate-100 mt-2">
                        Note: {inq.notes}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={`https://wa.me/91${inq.phone.replace(/\D/g, "").slice(-10)}?text=${encodeURIComponent(
                        `Hello ${inq.customer_name}, greetings from EVK Enterprise, Kundrathur! Regarding your quote request for ${inq.product_name}...`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-2.5 text-xs font-bold text-white transition"
                    >
                      Reply on WhatsApp
                    </a>
                    <button
                      onClick={() => handleDeleteInquiry(inq.id)}
                      className="rounded-xl border border-slate-200 p-2.5 text-slate-400 hover:text-red-600 hover:border-red-200 transition"
                      title="Delete inquiry"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === "products" && (
          <div className="grid lg:grid-cols-12 gap-8">
            <form
              onSubmit={handleAddProduct}
              className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-6 shadow-sm space-y-4 h-fit"
            >
              <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
                <Plus className="h-5 w-5 text-amber-500" /> Add New Steel Almirah
              </h2>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Model Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g., EVK Royal 3-Door Mirror Almirah"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Category *</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-amber-500 focus:outline-none"
                >
                  <option>3-Door Home Almirahs</option>
                  <option>2-Door Home Almirahs</option>
                  <option>Mirror &amp; Dressing Almirahs</option>
                  <option>Office &amp; Utility Steel</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Dimensions *</label>
                  <input
                    type="text"
                    required
                    value={dimensions}
                    onChange={(e) => setDimensions(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs focus:border-amber-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Steel Gauge *</label>
                  <input
                    type="text"
                    required
                    value={steelGauge}
                    onChange={(e) => setSteelGauge(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs focus:border-amber-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Available Colors *</label>
                <input
                  type="text"
                  required
                  value={colorOptions}
                  onChange={(e) => setColorOptions(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Description *</label>
                <textarea
                  rows={2}
                  required
                  placeholder="Describe shelves, bangle hanger, lock type, finish..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div className="flex gap-6 text-xs font-semibold text-slate-700">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hasSecretLocker}
                    onChange={(e) => setHasSecretLocker(e.target.checked)}
                    className="rounded text-amber-500"
                  />
                  Has Secret Locker
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hasMirror}
                    onChange={(e) => setHasMirror(e.target.checked)}
                    className="rounded text-amber-500"
                  />
                  Has Dressing Mirror
                </label>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Almirah Photo *</label>
                <label className="flex items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-300 p-4 text-xs font-semibold text-slate-600 hover:border-amber-500 cursor-pointer transition">
                  <Upload className="h-4 w-4 text-amber-600" />
                  {imageFile ? imageFile.name : "Choose Almirah Photo (JPG/PNG)"}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                    className="hidden"
                  />
                </label>
              </div>

              <button
                type="submit"
                disabled={uploading}
                className="w-full rounded-xl bg-amber-500 hover:bg-amber-600 py-3 text-sm font-bold text-slate-950 transition disabled:opacity-50"
              >
                {uploading ? "Uploading to Catalog..." : "Publish Almirah to Website"}
              </button>
            </form>

            <div className="lg:col-span-7 space-y-4">
              {products.length === 0 ? (
                <div className="rounded-2xl bg-white p-10 text-center border border-slate-200 text-sm text-slate-500">
                  No custom almirahs uploaded yet. Add your first model on the left!
                </div>
              ) : (
                products.map((prod) => (
                  <div
                    key={prod.id}
                    className="rounded-2xl bg-white border border-slate-200 p-4 flex items-center justify-between gap-4 shadow-sm"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={prod.image_url}
                        alt={prod.name}
                        className="h-16 w-16 rounded-xl object-cover bg-slate-100"
                      />
                      <div>
                        <span className="text-[11px] font-bold text-amber-600 uppercase">
                          {prod.category}
                        </span>
                        <h3 className="font-bold text-slate-900 text-sm">{prod.name}</h3>
                        <p className="text-xs text-slate-500">
                          {prod.dimensions} • {prod.steel_gauge}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDeleteProduct(prod.id)}
                      className="rounded-xl border border-slate-200 p-2.5 text-slate-400 hover:text-red-600 hover:border-red-200 transition"
                      title="Delete product"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}