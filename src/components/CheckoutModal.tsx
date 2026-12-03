import React, { useState, useEffect } from "react";
import { X, CheckCircle2, QrCode, CreditCard, Banknote, Clock, ArrowRight, Sparkles, ChefHat, RotateCcw } from "lucide-react";
import confetti from "canvas-confetti";
import { CartItem, CustomFryOrder, MenuItem } from "../data/menuData";

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  tableNumber: string;
  orderType: "dine-in" | "takeaway";
  onOrderPlacedSuccessfully: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cart,
  tableNumber,
  orderType,
  onOrderPlacedSuccessfully,
}) => {
  const [step, setStep] = useState<"payment" | "success">("payment");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"upi" | "cash" | "card">("upi");
  const [orderId, setOrderId] = useState("");
  const [liveStatus, setLiveStatus] = useState<"confirmed" | "frying" | "ready">("confirmed");

  const subtotal = cart.reduce((acc, curr) => acc + curr.unitPrice * curr.quantity, 0);
  const gst = Math.round(subtotal * 0.05);
  const packagingFee = orderType === "takeaway" ? 15 : 0;
  const grandTotal = subtotal + gst + packagingFee;

  useEffect(() => {
    if (step === "success") {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#FFC72C", "#DA291C", "#10B981", "#F59E0B"],
      });

      // Simulate live kitchen status progression
      const t1 = setTimeout(() => setLiveStatus("frying"), 4000);
      const t2 = setTimeout(() => setLiveStatus("ready"), 12000);

      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }
  }, [step]);

  if (!isOpen) return null;

  const handleConfirmOrder = () => {
    const generatedId = `D-${Math.floor(100 + Math.random() * 900)}`;
    setOrderId(generatedId);
    setLiveStatus("confirmed");
    setStep("success");
    onOrderPlacedSuccessfully();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-xs animate-fadeIn">
      <div className="relative w-full max-w-lg bg-yellow-50 rounded-3xl border-4 border-yellow-400 shadow-2xl flex flex-col overflow-hidden max-h-[92vh]">
        {/* Header */}
        <div className="bg-red-600 text-white px-5 py-3.5 flex items-center justify-between border-b-2 border-red-700 flex-shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-xl">🍟</span>
            <div>
              <h3 className="font-black text-base sm:text-lg leading-tight">
                {step === "payment" ? "Finalize & Pay" : "Order Tracking"}
              </h3>
              <p className="text-xs text-yellow-200">
                Diazi French Fries Co. • {orderType === "dine-in" ? `Table ${tableNumber}` : "Express Takeaway"}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-red-700 hover:bg-red-800 text-white transition active:scale-95"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {step === "payment" ? (
            <>
              {/* Order Summary Recap */}
              <div className="bg-white rounded-2xl p-3.5 border-2 border-yellow-300 shadow-2xs">
                <div className="flex items-center justify-between border-b border-yellow-200 pb-2 mb-2">
                  <span className="text-xs font-black text-gray-800 uppercase">
                    Order Summary ({cart.length} items)
                  </span>
                  <span className="text-sm font-black text-red-600">Total: ₹{grandTotal}</span>
                </div>
                <div className="space-y-1 max-h-36 overflow-y-auto text-xs text-gray-700">
                  {cart.map((c) => {
                    const name =
                      c.itemType === "custom-fries"
                        ? `${(c.item as CustomFryOrder).size.name} Fries (${(c.item as CustomFryOrder).flavour.name})`
                        : (c.item as MenuItem).name;
                    return (
                      <div key={c.cartId} className="flex justify-between items-center py-0.5">
                        <span className="truncate pr-2 font-medium">
                          {c.quantity}x {name}
                        </span>
                        <span className="font-bold flex-shrink-0">₹{c.unitPrice * c.quantity}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Customer Contact */}
              <div className="space-y-2">
                <label className="block text-xs font-black text-gray-800">
                  Customer Information (for Live SMS & Service):
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="Your Name (e.g. Rahul)"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-3 py-2 bg-white rounded-xl border border-yellow-400 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                  <input
                    type="tel"
                    placeholder="Mobile # (e.g. 9876543210)"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full px-3 py-2 bg-white rounded-xl border border-yellow-400 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                </div>
              </div>

              {/* Payment Methods */}
              <div>
                <label className="block text-xs font-black text-gray-800 mb-2">
                  Select Payment Method:
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("upi")}
                    className={`p-3 rounded-2xl border-2 text-center transition flex flex-col items-center justify-center gap-1.5 active:scale-95 ${
                      paymentMethod === "upi"
                        ? "bg-yellow-200 border-red-600 shadow-xs ring-2 ring-red-500"
                        : "bg-white border-yellow-300 hover:bg-yellow-100/50"
                    }`}
                  >
                    <QrCode className="w-5 h-5 text-red-600" />
                    <span className="text-xs font-black text-gray-900">UPI QR</span>
                    <span className="text-[9px] text-gray-500 font-bold">GPay / PhonePe</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod("cash")}
                    className={`p-3 rounded-2xl border-2 text-center transition flex flex-col items-center justify-center gap-1.5 active:scale-95 ${
                      paymentMethod === "cash"
                        ? "bg-yellow-200 border-red-600 shadow-xs ring-2 ring-red-500"
                        : "bg-white border-yellow-300 hover:bg-yellow-100/50"
                    }`}
                  >
                    <Banknote className="w-5 h-5 text-green-600" />
                    <span className="text-xs font-black text-gray-900">Cash</span>
                    <span className="text-[9px] text-gray-500 font-bold">At Counter</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod("card")}
                    className={`p-3 rounded-2xl border-2 text-center transition flex flex-col items-center justify-center gap-1.5 active:scale-95 ${
                      paymentMethod === "card"
                        ? "bg-yellow-200 border-red-600 shadow-xs ring-2 ring-red-500"
                        : "bg-white border-yellow-300 hover:bg-yellow-100/50"
                    }`}
                  >
                    <CreditCard className="w-5 h-5 text-blue-600" />
                    <span className="text-xs font-black text-gray-900">Card</span>
                    <span className="text-[9px] text-gray-500 font-bold">Tap & Pay</span>
                  </button>
                </div>

                {/* Simulated UPI Scan Box */}
                {paymentMethod === "upi" && (
                  <div className="mt-3 bg-white p-3 rounded-2xl border-2 border-dashed border-red-400 text-center">
                    <div className="w-28 h-28 mx-auto bg-yellow-100 rounded-xl flex items-center justify-center border border-yellow-300 p-2 mb-2">
                      <img
                        src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=upi://pay?pa=diazi@upi%26pn=DiaziFrenchFries"
                        alt="Simulated UPI QR"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <span className="text-xs font-black text-red-900 block">
                      Scan with any UPI App • ₹{grandTotal}
                    </span>
                    <span className="text-[10px] text-gray-500 font-medium">
                      Simulated instant payment gateway for Diazi QR kiosk
                    </span>
                  </div>
                )}
              </div>

              {/* Confirm Pay Button */}
              <button
                onClick={handleConfirmOrder}
                className="w-full py-3.5 bg-red-600 hover:bg-red-700 text-white font-black rounded-2xl text-sm sm:text-base shadow-lg transition active:scale-95 flex items-center justify-center gap-2 border-2 border-red-700"
              >
                <span>Confirm & Place Order • ₹{grandTotal}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </>
          ) : (
            /* SUCCESS & LIVE ORDER TRACKING SCREEN */
            <div className="text-center py-2 space-y-4">
              {/* Order Token Badge */}
              <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto text-white shadow-lg animate-bounce">
                <CheckCircle2 className="w-12 h-12" />
              </div>

              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-red-600 bg-red-100 px-3 py-1 rounded-full border border-red-300">
                  Order Successfully Placed!
                </span>
                <h3 className="text-3xl font-black text-gray-900 mt-2">Token #{orderId}</h3>
                <p className="text-xs text-gray-600 font-semibold mt-1">
                  {orderType === "dine-in" ? `Service to Table ${tableNumber}` : "Express Takeaway Counter"}
                </p>
              </div>

              {/* Live Kitchen Status Stepper */}
              <div className="bg-white rounded-2xl p-4 border-2 border-yellow-300 shadow-xs text-left">
                <h4 className="text-xs font-black uppercase text-gray-800 mb-3 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-red-600" /> Live Kitchen Tracker (~6-8 mins)
                </h4>

                <div className="space-y-3">
                  {/* Step 1 */}
                  <div className="flex items-center gap-3">
                    <div className="w-7 h-7 rounded-full bg-green-500 text-white flex items-center justify-center text-xs font-bold shadow-xs">
                      ✓
                    </div>
                    <div>
                      <div className="text-xs font-black text-gray-900">Order Received & Billed</div>
                      <div className="text-[10px] text-gray-500">Sent to Diazi frying station</div>
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition shadow-xs ${
                        liveStatus === "frying" || liveStatus === "ready"
                          ? "bg-amber-500 text-white animate-pulse"
                          : "bg-gray-200 text-gray-500"
                      }`}
                    >
                      🍟
                    </div>
                    <div>
                      <div className="text-xs font-black text-gray-900">Frying & Tossing Seasonings</div>
                      <div className="text-[10px] text-gray-500">
                        {liveStatus === "frying"
                          ? "Chef is currently tossing your hot fries!"
                          : "Waiting for oil kettle"}
                      </div>
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition shadow-xs ${
                        liveStatus === "ready"
                          ? "bg-green-600 text-white animate-bounce"
                          : "bg-gray-200 text-gray-500"
                      }`}
                    >
                      🔔
                    </div>
                    <div>
                      <div className="text-xs font-black text-gray-900">Ready for Service / Pickup</div>
                      <div className="text-[10px] text-gray-500">
                        {liveStatus === "ready"
                          ? "Ding! Your order is hot & ready on the tray!"
                          : "Plating with sauces & dips"}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action */}
              <button
                onClick={onClose}
                className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-black rounded-2xl text-xs sm:text-sm shadow-md transition active:scale-95"
              >
                Back to Diazi Menu
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
