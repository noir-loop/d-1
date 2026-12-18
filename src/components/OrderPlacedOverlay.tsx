import React, { useState } from "react";
import { X, Check, Copy, CheckCheck, Sparkles, Clock, Receipt, Share2 } from "lucide-react";
import { CartItem, CustomFryOrder, MenuItem } from "../data/menuData";

interface OrderPlacedOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  totalAmount: number;
  tokenNumber: string;
  onDone: () => void;
}

export const OrderPlacedOverlay: React.FC<OrderPlacedOverlayProps> = ({
  isOpen,
  onClose,
  items,
  totalAmount,
  tokenNumber,
  onDone,
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const totalItemsCount = items.reduce((acc, curr) => acc + curr.quantity, 0);

  // Generate plain text slip summary for sharing or reading out
  const formattedSlipText = `🍟 DWAZI FRENCH FRIES CO. - ORDER TOKEN #${tokenNumber}\n====================================\nEstimated Prep: 5 - 8 Mins\nTotal Amount: ₹${totalAmount}\nItems:\n` +
    items.map((i, idx) => {
      if (i.itemType === "custom-fries") {
        const f = i.item as CustomFryOrder;
        return `${idx + 1}. ${f.size.name} Fries (${f.flavour.name} + ${f.sauces.map(s => s.name).join(", ")}) x${i.quantity} = ₹${i.unitPrice * i.quantity}`;
      } else {
        const m = i.item as MenuItem;
        return `${idx + 1}. ${m.name} x${i.quantity} = ₹${i.unitPrice * i.quantity}`;
      }
    }).join("\n") +
    `\n====================================\n*Show this Token #${tokenNumber} at the counter!*`;

  const handleCopy = () => {
    navigator.clipboard.writeText(formattedSlipText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleWhatsAppShare = () => {
    const encoded = encodeURIComponent(formattedSlipText);
    window.open(`https://wa.me/?text=${encoded}`, "_blank");
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 animate-fadeIn">
      {/* Falling Celebration Confetti Emojis */}
      <div className="fixed inset-0 pointer-events-none select-none z-10 overflow-hidden">
        <span className="snowflake-item text-2xl" style={{ left: "8%", animationDuration: "4.5s", animationDelay: "0s" }}>🍟</span>
        <span className="snowflake-item text-lg" style={{ left: "20%", animationDuration: "5.2s", animationDelay: "1.2s" }}>✨</span>
        <span className="snowflake-item text-xl" style={{ left: "32%", animationDuration: "4.8s", animationDelay: "0.5s" }}>🧀</span>
        <span className="snowflake-item text-sm" style={{ left: "45%", animationDuration: "5.5s", animationDelay: "1.8s" }}>⭐</span>
        <span className="snowflake-item text-2xl" style={{ left: "58%", animationDuration: "4.6s", animationDelay: "0.2s" }}>🍟</span>
        <span className="snowflake-item text-lg" style={{ left: "70%", animationDuration: "5.1s", animationDelay: "1.4s" }}>🥤</span>
        <span className="snowflake-item text-base" style={{ left: "82%", animationDuration: "4.9s", animationDelay: "0.8s" }}>✨</span>
        <span className="snowflake-item text-xl" style={{ left: "92%", animationDuration: "5.3s", animationDelay: "1.0s" }}>🍟</span>
      </div>

      {/* Main Order Placed Celebration Card */}
      <div className="relative w-full max-w-md bg-[#FFFCF5] rounded-3xl border-2 border-[#D99B8D] shadow-2xl overflow-hidden anim-celebration-pop z-20 my-auto">
        {/* Close Icon */}
        <button
          onClick={onClose}
          className="absolute top-3.5 right-3.5 z-30 p-1.5 rounded-full bg-[#FFF5DC] text-[#38221D]/60 hover:text-[#38221D] hover:bg-[#FFFCF5] border border-[#D99B8D]/60 transition active:scale-95 cursor-pointer"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Mascot Hero Celebration Header */}
        <div className="bg-gradient-to-b from-[#FFF5DC] via-[#FFF5DC]/80 to-[#FFFCF5] pt-6 pb-4 px-5 flex flex-col items-center text-center relative border-b border-[#D99B8D]/30">
          {/* Subtle Golden Glow Halo behind Chef Spud */}
          <div className="absolute w-32 h-32 rounded-full bg-[#F3C64E]/30 blur-2xl top-4 pointer-events-none" />
          <div className="absolute w-40 h-40 rounded-full border-2 border-[#F3C64E]/40 anim-pulse-ring pointer-events-none top-2" />

          {/* Animated Chef Spud Mascot */}
          <div className="relative w-28 h-32 sm:w-32 sm:h-36 flex items-center justify-center anim-mascot-cheer">
            <img
              src="/assets/aistudio/diazi-mascot.webp"
              alt="Chef Spud Celebrating"
              width={280}
              height={266}
              className="w-full h-full object-contain filter drop-shadow-[0_8px_16px_rgba(56,34,29,0.18)]"
            />
          </div>

          {/* Chef Spud Fun Speech Bubble */}
          <div className="mt-1 px-3.5 py-1 bg-[#DC2626] text-white text-xs font-black rounded-full shadow-xs border border-[#B91C1C] inline-flex items-center gap-1.5">
            <span className="text-sm">🍟</span>
            <span>"Hot &amp; crispy! Chef Spud is on it!"</span>
          </div>

          {/* Title & Tagline */}
          <h2 className="text-xl sm:text-2xl font-black text-[#38221D] font-headline tracking-tight mt-3">
            Slip Confirmed!
          </h2>
          <p className="text-xs text-[#38221D]/75 font-medium mt-0.5">
            Your custom treats are queued for the counter fryer.
          </p>
        </div>

        {/* Official Counter Token Ticket */}
        <div className="p-4 sm:p-5 space-y-3.5">
          {/* Token Card */}
          <div className="bg-[#FFF5DC] rounded-2xl p-4 border-2 border-dashed border-[#DC2626]/60 relative text-center shadow-2xs">
            <span className="text-[10px] font-black uppercase tracking-widest text-[#DC2626] bg-[#FFFCF5] px-2.5 py-0.5 rounded-full border border-[#D99B8D]/60 inline-block mb-1">
              Your Counter Token #
            </span>

            <div className="text-3xl sm:text-4xl font-black text-[#DC2626] tracking-wider font-headline py-1">
              {tokenNumber}
            </div>

            <div className="flex items-center justify-center gap-3 text-xs font-bold text-[#38221D]/80 pt-1 border-t border-[#D99B8D]/30 mt-1">
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#C83C27]" />
                <span>5 – 8 Mins Prep</span>
              </span>
              <span className="text-[#D99B8D]">·</span>
              <span className="flex items-center gap-1">
                <Receipt className="w-3.5 h-3.5 text-[#DC2626]" />
                <span>{totalItemsCount} Item{totalItemsCount > 1 ? "s" : ""}</span>
              </span>
            </div>
          </div>

          {/* Counter Instruction Tip */}
          <div className="bg-[#FFFCF5] p-3 rounded-xl border border-[#D99B8D]/60 flex items-start gap-2.5">
            <div className="w-6 h-6 rounded-full bg-[#F3C64E] text-[#38221D] flex items-center justify-center shrink-0 font-black text-xs mt-0.5">
              💡
            </div>
            <p className="text-xs text-[#38221D]/80 font-medium leading-relaxed">
              Show <span className="font-bold text-[#DC2626]">Token {tokenNumber}</span> to the cashier to pay &amp; pick up your order fresh from the kitchen.
            </p>
          </div>

          {/* Condensed Ordered Items Summary */}
          <div className="bg-[#FFF5DC]/50 rounded-xl p-3 border border-[#D99B8D]/40 max-h-36 overflow-y-auto no-scrollbar space-y-1.5 text-xs">
            <div className="flex items-center justify-between pb-1 border-b border-[#D99B8D]/30 text-[11px] font-bold text-[#38221D]/60 uppercase tracking-wider">
              <span>Order Summary</span>
              <span>₹{totalAmount}</span>
            </div>
            {items.map((cartItem) => {
              if (cartItem.itemType === "custom-fries") {
                const fry = cartItem.item as CustomFryOrder;
                return (
                  <div key={cartItem.cartId} className="flex items-center justify-between text-[#38221D]">
                    <div className="truncate pr-2">
                      <span className="font-bold">🍟 {fry.size.name} Fries</span>
                      <span className="text-[#38221D]/70 text-[11px]"> ({fry.flavour.name})</span>
                    </div>
                    <span className="font-black text-[#DC2626] shrink-0">
                      x{cartItem.quantity} • ₹{cartItem.unitPrice * cartItem.quantity}
                    </span>
                  </div>
                );
              } else {
                const item = cartItem.item as MenuItem;
                return (
                  <div key={cartItem.cartId} className="flex items-center justify-between text-[#38221D]">
                    <span className="truncate pr-2 font-bold">{item.name}</span>
                    <span className="font-black text-[#DC2626] shrink-0">
                      x{cartItem.quantity} • ₹{cartItem.unitPrice * cartItem.quantity}
                    </span>
                  </div>
                );
              }
            })}
          </div>

          {/* Action Buttons: Copy Slip & WhatsApp */}
          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              onClick={handleCopy}
              className="py-2.5 px-3 bg-[#FFF5DC] hover:bg-[#FFFCF5] text-[#38221D] font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 border border-[#D99B8D] shadow-2xs transition active:scale-95 cursor-pointer"
            >
              {copied ? (
                <>
                  <CheckCheck className="w-3.5 h-3.5 text-emerald-700" />
                  <span className="text-emerald-800 font-bold">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#DC2626]" />
                  <span>Copy Slip</span>
                </>
              )}
            </button>

            <button
              onClick={handleWhatsAppShare}
              className="py-2.5 px-3 bg-[#FFF5DC] hover:bg-[#FFFCF5] text-[#38221D] font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 border border-[#D99B8D] shadow-2xs transition active:scale-95 cursor-pointer"
              title="Share slip via WhatsApp"
            >
              <Share2 className="w-3.5 h-3.5 text-emerald-700" />
              <span>Share Slip</span>
            </button>
          </div>

          {/* Primary Done Button */}
          <button
            onClick={onDone}
            className="w-full py-3 bg-[#DC2626] hover:bg-[#B91C1C] text-white font-black rounded-xl text-sm shadow-md transition active:scale-95 flex items-center justify-center gap-2 border border-[#B91C1C] cursor-pointer"
          >
            <span>Got It • Back to Menu</span>
            <Check className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
