"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import QuoteModal from "@/components/QuoteModal";
import {
  ShieldCheck,
  Sparkles,
  Lock,
  Truck,
  Phone,
  MapPin,
  ArrowRight,
  Factory,
  Layers,
  CheckCircle,
} from "lucide-react";

interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  dimensions: string;
  steel_gauge: string;
  has_mirror: boolean;
  has_secret_locker: boolean;
  color_options: string;
  description: string;
  image_url: string;
  is_featured: boolean;
}

const CATEGORIES = [
  "All Models",
  "3-Door Home Almirahs",
  "2-Door Home Almirahs",
  "Mirror & Dressing Almirahs",
  "Office & Utility Steel",
];

const SAMPLE_PRODUCTS: Product[] = [
  {
    id: "sample-1",
    name: "Royal 3-Door Family Steel Almirah",
    slug: "royal-3-door-family-almirah",
    category: "3-Door Home Almirahs",
    dimensions: '78" H x 48" W x 21" D',
    steel_gauge: "18G Door / 20G Body Heavy Steel",
    has_mirror: true,
    has_secret_locker: true,
    color_options: "Ivory & Teak Wood, Metallic Grey, Royal Blue",
    description:
      "Spacious family wardrobe with full-length dressing mirror, dual hanging rods, bangle hanger, and hidden jewelry locker.",
    image_url:
      "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=800&q=80",
    is_featured: true,
  },
  {
    id: "sample-2",
    name: "Classic 2-Door Powder-Coated Almirah",
    slug: "classic-2-door-almirah",
    category: "2-Door Home Almirahs",
    dimensions: '78" H x 36" W x 20" D',
    steel_gauge: "20G Tata / JSW Prime Steel",
    has_mirror: false,
    has_secret_locker: true,
    color_options: "Cream Ivory, Silver Grey, Matte Brown",
    description:
      "Rust-proof, termite-proof 2-door steel wardrobe engineered for compact modern bedrooms with 3-way lever locking.",
    image_url:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80",
    is_featured: true,
  },
  {
    id: "sample-3",
    name: "Executive Dressing & Mirror Almirah",
    slug: "executive-mirror-almirah",
    category: "Mirror & Dressing Almirahs",
    dimensions: '78" H x 42" W x 21" D',
    steel_gauge: "18G Heavy Gauge Steel",
    has_mirror: true,
    has_secret_locker: true,
    color_options: "Dual-Tone Rose Wood & Ivory, Pearl White",
    description:
      "Combines a crystal-clear full dressing mirror, cosmetic organizer shelves, and high-security locker compartment.",
    image_url:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80",
    is_featured: true,
  },
];

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [activeCategory, setActiveCategory] = useState("All Models");
  const [loading, setLoading] = useState(true);
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  useEffect(() => {
    async function fetchProducts() {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error && data && data.length > 0) {
        setProducts(data);
      } else {
        setProducts(SAMPLE_PRODUCTS);
      }
      setLoading(false);
    }
    fetchProducts();
  }, []);

  const filteredProducts =
    activeCategory === "All Models"
      ? products
      : products.filter((p) => p.category === activeCategory);

  const openQuoteFor = (product: Product | null) => {
    setSelectedProduct(product);
    setIsQuoteOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F4F6F9] text-slate-900 font-sans">
      {/* Header: Crisp White with Royal Blue & Metallic Gold Brand Identity */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b-2 border-[#D4A017]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="EVK Enterprise Logo"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = "none";
              }}
              className="h-12 w-12 rounded-xl object-contain bg-white border border-[#0D47A1]/20 p-1 shadow-sm"
            />
            <div>
              <span className="text-xl font-extrabold tracking-tight text-[#0D47A1] block leading-none">
                EVK ENTERPRISES
              </span>
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#B8860B]">
                Steel Almirahs &amp; Furniture
              </span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-700">
            <a href="#catalog" className="hover:text-[#0D47A1] transition">
              Almirah Collection
            </a>
            <a href="#about" className="hover:text-[#0D47A1] transition">
              About Us
            </a>
            <a href="#why-evk" className="hover:text-[#0D47A1] transition">
              Steel Quality
            </a>
            <a href="#wholesale" className="hover:text-[#0D47A1] transition">
              Wholesale
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/admin"
              className="hidden sm:inline-flex text-xs font-semibold text-slate-500 hover:text-[#0D47A1] px-3 py-2 rounded-lg transition"
            >
              Admin
            </Link>
            <button
              onClick={() => openQuoteFor(null)}
              className="rounded-xl bg-[#D83B96] hover:bg-[#B82C7D] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition"
            >
              Get Best Price
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section: Logo Shield Royal Blue + Metallic Gold + Almirah Magenta Pink CTA */}
      <section className="relative bg-gradient-to-br from-[#082E6B] via-[#0D47A1] to-[#1565C0] text-white overflow-hidden border-b-4 border-[#D4A017]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#D4A017]/20 border border-[#F2C94C]/50 px-4 py-1.5 text-xs font-semibold text-[#F2C94C]">
              <Sparkles className="h-3.5 w-3.5" />
              Direct from Manufacturer • Kundrathur, Chennai
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1]">
              Heavy-Gauge Steel Almirahs Crafted for{" "}
              <span className="text-[#F2C94C]">Modern Homes.</span>
            </h1>
            <p className="text-base sm:text-lg text-blue-100 max-w-2xl leading-relaxed">
              Upgrade your bedroom with termite-proof, rust-resistant steel wardrobes built to last generations. Choose from sleek dual-tone powder finishes, full dressing mirrors, and hidden high-security lockers—at direct factory prices.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#catalog"
                className="inline-flex items-center gap-2 rounded-xl bg-[#D83B96] hover:bg-[#B82C7D] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-black/20 transition"
              >
                Explore Home Almirahs
                <ArrowRight className="h-4 w-4" />
              </a>
              <button
                onClick={() => openQuoteFor(null)}
                className="inline-flex items-center gap-2 rounded-xl bg-white/10 hover:bg-white/20 border border-[#F2C94C]/50 px-6 py-3.5 text-sm font-semibold text-white transition"
              >
                <Phone className="h-4 w-4 text-[#F2C94C]" />
                Request Custom Size Quote
              </button>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-white/15 max-w-lg">
              <div>
                <p className="text-2xl font-extrabold text-[#F2C94C]">18G–20G</p>
                <p className="text-xs text-blue-100 mt-0.5">Prime Heavy Steel</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-[#F2C94C]">100%</p>
                <p className="text-xs text-blue-100 mt-0.5">Termite &amp; Rust Proof</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-[#F2C94C]">Doorstep</p>
                <p className="text-xs text-blue-100 mt-0.5">Chennai Delivery</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-3xl bg-[#082E6B]/80 border-2 border-[#D4A017]/60 p-4 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=900&q=80"
                alt="EVK Enterprise Modern Steel Almirah"
                className="w-full h-[380px] object-cover rounded-2xl"
              />
              <div className="mt-4 flex items-center justify-between px-2">
                <div>
                  <p className="text-xs text-[#F2C94C] font-semibold">Bestseller for Families</p>
                  <p className="text-sm font-bold text-white">3-Door Powder Coated Wardrobe</p>
                </div>
                <button
                  onClick={() => openQuoteFor(null)}
                  className="rounded-lg bg-[#D83B96] hover:bg-[#B82C7D] px-3.5 py-2 text-xs font-bold text-white transition"
                >
                  Check Price
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Catalog Section: Brushed Steel White Cards with Royal Blue & Pink Accents */}
      <section id="catalog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#D83B96]">
              Our Steel Collection
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0D47A1] mt-1">
              Almirahs &amp; Steel Furniture
            </h2>
            <p className="text-slate-600 text-sm mt-2 max-w-xl">
              Select a model to view steel gauge, dimensions, and color finishes, or request today&apos;s factory quote.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  activeCategory === cat
                    ? "bg-[#0D47A1] text-white shadow-sm"
                    : "bg-white text-slate-700 border border-slate-300 hover:border-[#0D47A1]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-96 rounded-2xl bg-slate-200 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="group rounded-2xl bg-white border border-slate-200 hover:border-[#0D47A1] overflow-hidden shadow-sm hover:shadow-xl transition flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-64 bg-slate-100 overflow-hidden">
                    <img
                      src={product.image_url}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <span className="absolute top-3 left-3 rounded-lg bg-[#0D47A1] px-3 py-1 text-[11px] font-semibold text-white">
                      {product.category}
                    </span>
                  </div>

                  <div className="p-6">
                    <h3 className="text-lg font-bold text-slate-900">{product.name}</h3>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-2">{product.description}</p>

                    <div className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-700">
                      <div className="flex justify-between">
                        <span className="text-slate-500">Dimensions:</span>
                        <span className="font-semibold">{product.dimensions}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Steel Build:</span>
                        <span className="font-semibold">{product.steel_gauge}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Colors:</span>
                        <span className="font-semibold text-right max-w-[180px] truncate">
                          {product.color_options}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mt-4">
                      {product.has_secret_locker && (
                        <span className="inline-flex items-center gap-1 rounded-md bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-[#0D47A1]">
                          <Lock className="h-3 w-3" /> Secret Locker
                        </span>
                      )}
                      {product.has_mirror && (
                        <span className="inline-flex items-center gap-1 rounded-md bg-pink-50 px-2.5 py-1 text-[11px] font-semibold text-[#D83B96]">
                          <Sparkles className="h-3 w-3" /> Dressing Mirror
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <button
                    onClick={() => openQuoteFor(product)}
                    className="w-full rounded-xl bg-[#0D47A1] hover:bg-[#D83B96] py-3 text-sm font-bold text-white transition"
                  >
                    Request Quote for This Model
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* About & Steel Quality Section */}
      <section id="about" className="bg-white border-y border-slate-200 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-bold uppercase tracking-widest text-[#D83B96]">
              About EVK Enterprises
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0D47A1] leading-tight">
              Trusted Steel Almirah Manufacturers in Kundrathur, Chennai
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Founded by <span className="font-semibold text-slate-900">C. Venkatesan (EVK)</span>,{" "}
              <span className="font-semibold text-slate-900">EVK Enterprises</span> specializes in manufacturing heavy-duty steel almirahs, household wardrobes, office cupboards, and custom-fabricated steel furniture.
            </p>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Unlike mass-produced thin-sheet cupboards that bend or rust within years, every EVK Enterprises almirah is crafted using high-grade CRCA steel sheets, precision spot-welding, anti-rust primer treatment, and oven-baked powder coating—giving your home furniture that stays strong and spotless for decades.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 pt-3">
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-[#D83B96] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Custom Made to Order</h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Tailored dimensions, locker layouts &amp; colors.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-[#D83B96] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Direct Factory Pricing</h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    No middleman markups for home buyers.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div id="why-evk" className="lg:col-span-6 grid sm:grid-cols-2 gap-5">
            <div className="rounded-2xl bg-[#F4F6F9] border border-slate-200 p-6">
              <ShieldCheck className="h-8 w-8 text-[#0D47A1] mb-3" />
              <h3 className="font-bold text-slate-900">Heavy-Gauge Steel</h3>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                Built with genuine 18G &amp; 20G cold-rolled steel sheets so doors never sag and shelves hold heavy silk sarees and blankets effortlessly.
              </p>
            </div>
            <div className="rounded-2xl bg-[#F4F6F9] border border-slate-200 p-6">
              <Layers className="h-8 w-8 text-[#D83B96] mb-3" />
              <h3 className="font-bold text-slate-900">Oven-Baked Powder Coat</h3>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                Scratch-resistant, smooth textured finishes in Ivory, Woody Teak, Grey, and Royal shades that match modern bedroom interiors.
              </p>
            </div>
            <div className="rounded-2xl bg-[#F4F6F9] border border-slate-200 p-6">
              <Lock className="h-8 w-8 text-[#D4A017] mb-3" />
              <h3 className="font-bold text-slate-900">Multi-Bolt Security</h3>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                Equipped with 3-way heavy lever locks, unpickable brass-lever internal lockers, and concealed safety compartments.
              </p>
            </div>
            <div className="rounded-2xl bg-[#F4F6F9] border border-slate-200 p-6">
              <Truck className="h-8 w-8 text-[#0D47A1] mb-3" />
              <h3 className="font-bold text-slate-900">Safe Doorstep Delivery</h3>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                Careful loading and doorstep placement across Kundrathur, Pallavaram, Porur, Poonamallee, and all of Chennai.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Wholesale Banner: Royal Blue + Metallic Gold Border + Magenta Pink CTA */}
      <section id="wholesale" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="rounded-3xl bg-gradient-to-r from-[#082E6B] to-[#0D47A1] border-2 border-[#D4A017] px-8 py-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg">
          <div className="flex items-start gap-4">
            <div className="rounded-2xl bg-[#D4A017]/20 p-3 text-[#F2C94C] hidden sm:block">
              <Factory className="h-7 w-7" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#F2C94C]">
                For Showrooms &amp; Bulk Buyers
              </span>
              <h3 className="text-2xl font-bold mt-1">
                Wholesale &amp; Dealer Partnerships Available
              </h3>
              <p className="text-sm text-blue-100 mt-1 max-w-xl">
                Running a furniture showroom, hostel, or office project? Get bulk factory pricing and custom branding on steel almirahs and racks.
              </p>
            </div>
          </div>
          <button
            onClick={() => openQuoteFor(null)}
            className="shrink-0 rounded-xl bg-[#D83B96] hover:bg-[#B82C7D] px-6 py-3.5 text-sm font-bold text-white shadow-md transition"
          >
            Inquire for Wholesale
          </button>
        </div>
      </section>

      {/* Footer: Deep Royal Blue with Gold Trim */}
      <footer className="bg-[#082E6B] text-blue-100 border-t-4 border-[#D4A017] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-sm">
          <div>
            <p className="font-bold text-white text-base">EVK ENTERPRISES</p>
            <p className="text-xs mt-1 flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#F2C94C]" />
              Kundrathur, Chennai, Tamil Nadu
            </p>
          </div>
          <p className="text-xs text-blue-200">
            © {new Date().getFullYear()} EVK Enterprises. All Rights Reserved.
          </p>
        </div>
      </footer>

      <QuoteModal
        isOpen={isQuoteOpen}
        onClose={() => setIsQuoteOpen(false)}
        selectedProduct={selectedProduct}
      />
    </div>
  );
}