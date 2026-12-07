"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { X, CheckCircle2, PhoneCall, Home, Store } from "lucide-react";

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedProduct?: {
    name: string;
    color_options: string;
  } | null;
}

export default function QuoteModal({ isOpen, onClose, selectedProduct }: QuoteModalProps) {
  const [buyerType, setBuyerType] = useState<"Individual Home Buyer" | "Wholesale / Dealer">("Individual Home Buyer");
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [deliveryArea, setDeliveryArea] = useState("");
  const [preferredColor, setPreferredColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const { error } = await supabase.from("inquiries").insert([
      {
        customer_name: customerName,
        phone,
        delivery_area: deliveryArea,
        buyer_type: buyerType,
        product_name: selectedProduct?.name || "Custom Steel Almirah / Inquiry",
        preferred_color: preferredColor || "Standard Finish",
        quantity: buyerType === "Individual Home Buyer" ? 1 : quantity,
        notes,
      },
    ]);

    setLoading(false);
    if (!error) {
      setSubmitted(true);
    } else {
      alert("Something went wrong. Please check your connection or call us directly.");
    }
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setCustomerName("");
    setPhone("");
    setDeliveryArea("");
    setPreferredColor("");
    setQuantity(1);
    setNotes("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-lg rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden">
        <div className="bg-slate-900 px-6 py-5 text-white flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">
              Factory Direct Quote
            </span>
            <h3 className="text-xl font-bold mt-0.5">
              {selectedProduct ? selectedProduct.name : "Get Best Price & Delivery"}
            </h3>
          </div>
          <button
            onClick={resetAndClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white transition"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center">
            <CheckCircle2 className="h-14 w-14 text-emerald-600 mx-auto mb-3" />
            <h4 className="text-2xl font-bold text-slate-900">Quote Request Received!</h4>
            <p className="text-slate-600 mt-2 text-sm leading-relaxed">
              Thank you, <span className="font-semibold text-slate-900">{customerName}</span>. Our EVK Enterprise team in Kundrathur will call or WhatsApp you shortly at <span className="font-semibold text-slate-900">{phone}</span> with today&apos;s factory price.
            </p>
            <button
              onClick={resetAndClose}
              className="mt-6 w-full rounded-xl bg-slate-900 py-3 text-sm font-semibold text-white hover:bg-slate-800 transition"
            >
              Back to Almirahs
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div className="grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => setBuyerType("Individual Home Buyer")}
                className={`flex items-center justify-center gap-2 rounded-lg py-2.5 text-xs font-semibold transition ${
                  buyerType === "Individual Home Buyer"
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Home className="h-4 w-4 text-amber-600" />
                For My Home
              </button>
              <button
                type="button"
                onClick={() => setBuyerType("Wholesale / Dealer")}
                className={`flex items-center justify-center gap-2 rounded-lg py-2.5 text-xs font-semibold transition ${
                  buyerType === "Wholesale / Dealer"
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Store className="h-4 w-4 text-slate-700" />
                Wholesale / Dealer
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Your Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Karthik S"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">WhatsApp / Phone *</label>
                <input
                  type="tel"
                  required
                  placeholder="e.g., 98400 XXXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Delivery Area / City *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Kundrathur, Porur, Chennai"
                  value={deliveryArea}
                  onChange={(e) => setDeliveryArea(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Preferred Color Finish</label>
                <input
                  type="text"
                  placeholder={selectedProduct?.color_options || "Ivory, Woody Brown, Grey"}
                  value={preferredColor}
                  onChange={(e) => setPreferredColor(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
                />
              </div>
            </div>

            {buyerType === "Wholesale / Dealer" && (
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Order Quantity (Units) *</label>
                <input
                  type="number"
                  min={2}
                  required
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Custom Size or Locker Requirements (Optional)
              </label>
              <textarea
                rows={2}
                placeholder="Need extra shelves, full dressing mirror, or custom height?"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-amber-500 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-600 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-amber-500/20 transition disabled:opacity-50"
            >
              <PhoneCall className="h-4 w-4" />
              {loading ? "Sending Request..." : "Get Instant Factory Price"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}