import React from "react";
import { X, Trash2, Plus, Minus, ArrowRight, ShoppingBag, Utensils, Sparkles, ChefHat } from "lucide-react";
import { CartItem, CustomFryOrder, MenuItem } from "../data/menuData";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (cartId: string, delta: number) => void;
  onRemoveItem: (cartId: string) => void;
  onClearCart: () => void;
  onProceedToCheckout: () => void;
  tableNumber: string;
  orderType: "dine-in" | "takeaway";
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onProceedToCheckout,
  tableNumber,
  orderType,
}) => {
  if (!isOpen) return null;

  const subtotal = cart.reduce((acc, curr) => acc + curr.unitPrice * curr.quantity, 0);
  const gst = Math.round(subtotal * 0.05);
  const packagingFee = orderType === "takeaway" ? 15 : 0;
  const grandTotal = subtotal + gst + packagingFee;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs flex justify-end animate-fadeIn">
      <div className="relative w-full max-w-md bg-yellow-50 h-full shadow-2xl flex flex-col border-l-4 border-yellow-400">
        {/* Header */}
        <div className="bg-red-600 text-white p-4 flex items-center justify-between border-b-2 border-red-700 flex-shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-yellow-400 rounded-xl flex items-center justify-center text-red-950 font-black shadow-xs">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-black text-base sm:text-lg leading-tight">Your Order Cart</h3>
              <p className="text-xs text-yellow-200">
                {orderType === "dine-in" ? `Table ${tableNumber} • Dine-In` : "Express Takeaway"}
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

        {/* Cart Item List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-yellow-50/60">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-gray-500">
              <span className="text-5xl mb-3 animate-bounce">🍟</span>
              <h4 className="text-base font-black text-gray-800 mb-1">Your cart is empty!</h4>
              <p className="text-xs text-gray-600 max-w-xs mb-4">
                Build your signature 3-step fries or explore speciality toasties &amp; frappes to start your feast.
              </p>
              <button
                onClick={onClose}
                className="px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-black shadow-sm transition active:scale-95"
              >
                Browse Menu
              </button>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between pb-1 border-b border-yellow-300">
                <span className="text-xs font-extrabold text-amber-950">
                  {cart.length} item{cart.length > 1 ? "s" : ""} in order
                </span>
                <button
                  onClick={onClearCart}
                  className="text-[11px] font-bold text-red-700 hover:text-red-800 flex items-center gap-1"
                >
                  <Trash2 className="w-3 h-3" /> Clear all
                </button>
              </div>

              {cart.map((cartItem) => {
                if (cartItem.itemType === "custom-fries") {
                  const fry = cartItem.item as CustomFryOrder;
                  return (
                    <div
                      key={cartItem.cartId}
                      className="bg-white rounded-2xl p-3 border-2 border-yellow-300 shadow-2xs relative flex flex-col justify-between"
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="flex items-start gap-2.5">
                          <img
                            src={fry.size.image}
                            alt={fry.size.name}
                            className="w-14 h-14 rounded-xl object-cover border border-yellow-300 flex-shrink-0"
                          />
                          <div>
                            <span className="text-[10px] font-black uppercase text-red-600 block leading-none">
                              Custom 3-Step Fries
                            </span>
                            <h5 className="text-xs font-black text-gray-900 leading-tight mt-0.5">
                              {fry.size.name} ({fry.size.tagline})
                            </h5>
                            <div className="text-[11px] text-gray-600 font-semibold mt-1">
                              <div>🧂 Flavour: <span className="text-red-700 font-bold">{fry.flavour.name}</span></div>
                              <div>🥣 Dips: <span className="text-amber-800 font-bold">{fry.sauces.map((s) => s.name).join(", ")}</span></div>
                              {fry.specialInstructions && (
                                <div className="text-[10px] text-gray-500 italic mt-0.5 flex items-center gap-1">
                                  <ChefHat className="w-3 h-3 text-red-600 flex-shrink-0" />
                                  <span>"{fry.specialInstructions}"</span>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="text-right">
                          <span className="text-xs font-black text-red-600 block">
                            ₹{cartItem.unitPrice * cartItem.quantity}
                          </span>
                          <button
                            onClick={() => onRemoveItem(cartItem.cartId)}
                            className="text-gray-400 hover:text-red-600 p-1 mt-1"
                            title="Remove item"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Quantity row */}
                      <div className="flex items-center justify-between pt-2 border-t border-yellow-100">
                        <span className="text-[11px] text-gray-500 font-bold">
                          ₹{cartItem.unitPrice} each
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => onUpdateQuantity(cartItem.cartId, -1)}
                            className="w-6 h-6 rounded-md bg-yellow-100 hover:bg-yellow-200 text-red-800 font-bold flex items-center justify-center"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-black text-gray-900 w-4 text-center">
                            {cartItem.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(cartItem.cartId, 1)}
                            className="w-6 h-6 rounded-md bg-red-600 hover:bg-red-700 text-white font-bold flex items-center justify-center"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                } else {
                  const item = cartItem.item as MenuItem;
                  return (
                    <div
                      key={cartItem.cartId}
                      className="bg-white rounded-2xl p-3 border-2 border-yellow-300 shadow-2xs relative flex flex-col justify-between"
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="flex items-start gap-2.5">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-14 h-14 rounded-xl object-cover border border-yellow-300 flex-shrink-0"
                          />
                          <div>
                            <span className="text-[10px] font-black uppercase text-amber-700 block leading-none">
                              {item.category.replace("-", " ")}
                            </span>
                            <h5 className="text-xs font-black text-gray-900 leading-tight mt-0.5">
                              {item.name}
                            </h5>
                            {cartItem.selectedOptions && Object.keys(cartItem.selectedOptions).length > 0 && (
                              <div className="text-[10px] text-gray-500 font-semibold mt-1">
                                {Object.entries(cartItem.selectedOptions)
                                  .map(([k, v]) => `${k}: ${v}`)
                                  .join(" • ")}
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="text-right">
                          <span className="text-xs font-black text-red-600 block">
                            ₹{cartItem.unitPrice * cartItem.quantity}
                          </span>
                          <button
                            onClick={() => onRemoveItem(cartItem.cartId)}
                            className="text-gray-400 hover:text-red-600 p-1 mt-1"
                            title="Remove item"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Quantity row */}
                      <div className="flex items-center justify-between pt-2 border-t border-yellow-100">
                        <span className="text-[11px] text-gray-500 font-bold">
                          ₹{cartItem.unitPrice} each
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => onUpdateQuantity(cartItem.cartId, -1)}
                            className="w-6 h-6 rounded-md bg-yellow-100 hover:bg-yellow-200 text-red-800 font-bold flex items-center justify-center"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-black text-gray-900 w-4 text-center">
                            {cartItem.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(cartItem.cartId, 1)}
                            className="w-6 h-6 rounded-md bg-red-600 hover:bg-red-700 text-white font-bold flex items-center justify-center"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                }
              })}
            </>
          )}
        </div>

        {/* Footer & Bill Breakdown */}
        {cart.length > 0 && (
          <div className="p-4 bg-yellow-100 border-t-2 border-yellow-300 flex-shrink-0 space-y-3">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-gray-700 font-medium">
                <span>Items Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-gray-700 font-medium">
                <span>Restaurant GST (5%)</span>
                <span>₹{gst}</span>
              </div>
              {packagingFee > 0 && (
                <div className="flex justify-between text-gray-700 font-medium">
                  <span>Takeaway Eco Packaging</span>
                  <span>₹{packagingFee}</span>
                </div>
              )}
              <div className="flex justify-between text-sm font-black text-red-950 pt-2 border-t border-yellow-300">
                <span>Grand Total</span>
                <span className="text-red-600 text-base">₹{grandTotal}</span>
              </div>
            </div>

            <button
              onClick={onProceedToCheckout}
              className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-black rounded-2xl text-sm shadow-md transition active:scale-95 flex items-center justify-center gap-2 border border-red-700"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
