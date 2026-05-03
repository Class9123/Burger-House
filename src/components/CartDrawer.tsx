import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  Send,
  ShoppingBag,
  MapPin,
  User,
  MessageCircle,
  LocateFixed,
  Loader2
} from "lucide-react";
import { useCart } from "../CartContext";
import { APP_DATA } from "../data";
import { formatCurrency } from "../lib/utils";

export const CartDrawer: React.FC<{
  isOpen: boolean;
  onClose: () => void;
}> = ({ isOpen, onClose }) => {
  const { cart, updateQuantity, totalPrice, userDetails, updateUserDetails } =
    useCart();
  const [isLocating, setIsLocating] = useState(false);

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser");
      return;
    }

    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      async position => {
        const { latitude, longitude } = position.coords;
        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
          );
          const data = await response.json();
          if (data && data.display_name) {
            updateUserDetails({
              address: data.display_name
            });
          } else {
            alert("Could not determine address from your location.");
          }
        } catch (error) {
          console.error("Error geocoding:", error);
          alert("Error fetching address details.");
        } finally {
          setIsLocating(false);
        }
      },
      error => {
        setIsLocating(false);
        switch (error.code) {
          case error.PERMISSION_DENIED:
            alert("Location access denied. Please enter address manually.");
            break;
          case error.POSITION_UNAVAILABLE:
            alert("Location information is unavailable.");
            break;
          case error.TIMEOUT:
            alert("The request to get user location timed out.");
            break;
          default:
            alert("An unknown error occurred.");
            break;
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 10000
      }
    );
  };

  const handleOrder = () => {
    if (!userDetails.name || !userDetails.address) {
      alert("Please enter your name and address.");
      return;
    }

    const itemsText = cart
      .map(
        item =>
          `${item.name} x ${item.quantity} - ${formatCurrency(item.price * item.quantity)}`
      )
      .join("\n");

    const message = `Hello, I would like to order:\n\n${itemsText}\n\nTotal: ${formatCurrency(totalPrice)}\n\nName: ${userDetails.name}\nAddress: ${userDetails.address}\nNote: ${userDetails.note || "None"}`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${APP_DATA.restaurant.phone}?text=${encodedMessage}`;

    window.open(whatsappUrl, "_blank");
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.touchAction = "none";
    } else {
      document.body.style.touchAction = "";
    }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 "
          />
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 max-h-[92vh] bg-white rounded-t-[32px] z-50 flex flex-col shadow-2xl overflow-hidden"
          >
            {/* Notch */}
            <div className="w-12 h-1.5 bg-neutral-200 rounded-full mx-auto mt-4 mb-2 shrink-0" />

            <div className="px-6 pb-6 pt-2 overflow-y-auto no-scrollbar flex-grow">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-display font-bold flex items-center gap-2">
                  <ShoppingBag className="text-primary" />
                  Your Order
                </h2>
                <button
                  onClick={onClose}
                  className="p-3 bg-neutral-100 rounded-full hover:bg-neutral-200 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              {cart.length === 0 ? (
                <div className="py-20 text-center">
                  <p className="text-neutral-400 mb-6 text-lg">
                    Your cart is empty
                  </p>
                  <button
                    onClick={onClose}
                    className="bg-neutral-900 text-white px-8 py-4 rounded-2xl font-bold active:scale-95 transition-transform"
                  >
                    Start Adding Items
                  </button>
                </div>
              ) : (
                <div className="space-y-8">
                  <div className="space-y-3">
                    {cart.map(item => (
                      <div
                        key={item.id}
                        className="flex justify-between items-center border-b border-neutral-50 pb-4"
                      >
                        <div className="flex-grow pr-4">
                          <h4 className="font-bold text-neutral-800">
                            {item.name}
                          </h4>
                          <p className="text-sm text-neutral-500">
                            {formatCurrency(item.price * item.quantity)}
                          </p>
                        </div>
                        <div className="flex items-center gap-4 bg-neutral-50 p-1.5 rounded-full border border-neutral-100">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center font-bold"
                          >
                            -
                          </button>
                          <span className="font-bold text-lg">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center font-bold"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-display font-bold text-lg border-l-4 border-primary pl-3">
                      Delivery Info
                    </h3>
                    <div className="space-y-4">
                      <div className="relative">
                        <User
                          className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400"
                          size={18}
                        />
                        <input
                          type="text"
                          placeholder="What is your name?"
                          value={userDetails.name}
                          onChange={e =>
                            updateUserDetails({ name: e.target.value })
                          }
                          className="w-full pl-12 pr-4 py-4 bg-neutral-50 border border-neutral-100 rounded-2xl focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all text-lg font-medium"
                        />
                      </div>
                      <div className="relative group">
                        <MapPin
                          className="absolute left-4 top-4 text-neutral-400 group-focus-within:text-primary transition-colors"
                          size={18}
                        />
                        <textarea
                          placeholder="Where should we deliver?"
                          rows={2}
                          value={userDetails.address}
                          onChange={e =>
                            updateUserDetails({ address: e.target.value })
                          }
                          className="w-full pl-12 pr-12 py-4 bg-neutral-50 border border-neutral-100 rounded-2xl focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all resize-none text-lg font-medium"
                        />
                        <button
                          type="button"
                          onClick={handleGetLocation}
                          disabled={isLocating}
                          className="absolute right-3 top-3 p-2 bg-white text-primary rounded-xl shadow-sm border border-neutral-100 active:scale-90 transition-all disabled:opacity-50 disabled:active:scale-100"
                          title="Use current location"
                        >
                          {isLocating ? (
                            <Loader2 size={20} className="animate-spin" />
                          ) : (
                            <LocateFixed size={20} />
                          )}
                        </button>
                      </div>
                      <div className="relative">
                        <MessageCircle
                          className="absolute left-4 top-4 text-neutral-400"
                          size={18}
                        />
                        <textarea
                          placeholder="Any special instructions?"
                          rows={2}
                          value={userDetails.note}
                          onChange={e =>
                            updateUserDetails({ note: e.target.value })
                          }
                          className="w-full pl-12 pr-4 py-4 bg-neutral-50 border border-neutral-100 rounded-2xl focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all resize-none text-lg font-medium"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="sticky bottom-0 bg-white pt-4 pb-2 border-t border-neutral-100 shadow-[0_-20px_20px_white]">
                    <div className="flex justify-between items-center mb-6">
                      <span className="text-neutral-400 font-bold uppercase tracking-wider text-xs">
                        Order Total
                      </span>
                      <span className="text-3xl font-display font-bold text-neutral-900">
                        {formatCurrency(totalPrice)}
                      </span>
                    </div>
                    <button
                      onClick={handleOrder}
                      className="w-full bg-green-500 text-white h-16 rounded-[24px] font-bold flex items-center justify-center gap-3 hover:bg-green-600 active:scale-[0.97] transition-all shadow-xl shadow-green-500/20 text-lg"
                    >
                      <Send size={24} />
                      Order via WhatsApp
                    </button>
                  </div>
                </div>
              )}
            </div>
            {/* Safe Area Spacer for iOS etc */}
            <div className="h-10 bg-white" />
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
