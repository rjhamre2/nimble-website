import React, { useState, useEffect, useRef } from "react";
import {
  CheckCheck,
  Phone,
  Video,
  MoreVertical,
  ArrowLeft,
  Truck,
  ShieldCheck,
  Check,
  Pause,
  Play,
} from "lucide-react";

const SOLUTIONS = [
  {
    id: "cod",
    tabLabel: "COD to UPI",
    caption: "22% of cash-on-delivery orders convert to prepaid UPI before dispatch.",
    chat: { time1: "11:20 AM", time2: "11:21 AM", time3: "11:22 AM" },
  },
  {
    id: "cart",
    tabLabel: "Cart recovery",
    caption: "Answers product questions and recovers up to 26% of abandoned carts.",
    chat: { time1: "2:14 PM", time2: "2:15 PM", time3: "2:16 PM" },
  },
  {
    id: "wismo",
    tabLabel: "Order tracking",
    caption: "Resolves 80%+ of delivery & exchange queries automatically in under 2 seconds.",
    chat: { time1: "4:42 PM", time2: "4:43 PM", time3: "4:44 PM" },
  },
  {
    id: "broadcast",
    tabLabel: "Catalog drops",
    caption: "Interactive WhatsApp product cards with 1-tap checkout.",
    chat: { time1: "10:14 AM", time2: "10:15 AM", time3: "10:16 AM" },
  },
];

const BROADCAST_PRODUCTS = [
  { emoji: "👜", name: "Everyday Tote", price: "₹2,499", bg: "from-slate-700 to-slate-900" },
  { emoji: "👟", name: "Cloud Runner", price: "₹1,899", bg: "from-blue-900 to-slate-900" },
  { emoji: "🧴", name: "Ceramide Serum", price: "₹899", bg: "from-emerald-900 to-slate-900" },
];

const DURATION = 6500;

const WhatsAppMockup = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const timerRef = useRef(null);

  const activeSolution = SOLUTIONS[activeIdx];

  useEffect(() => {
    if (isPaused) return;

    const interval = 60;
    const step = (interval / DURATION) * 100;

    timerRef.current = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setActiveIdx((curr) => (curr + 1) % SOLUTIONS.length);
          return 0;
        }
        return prev + step;
      });
    }, interval);

    return () => clearInterval(timerRef.current);
  }, [activeIdx, isPaused]);

  const handleSelectTab = (idx) => {
    setActiveIdx(idx);
    setProgress(0);
  };

  return (
    <div
      className="relative mx-auto w-full max-w-[400px]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Scenario Switcher */}
      <div className="mb-3 bg-slate-100/90 border border-slate-200 rounded-xl p-1">
        <div className="grid grid-cols-4 gap-1">
          {SOLUTIONS.map((s, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => handleSelectTab(idx)}
                className={`relative py-2 px-1.5 rounded-lg text-[11px] font-medium transition-all text-center ${
                  isActive
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <span className="block truncate">{s.tabLabel}</span>
                {isActive && (
                  <span className="absolute bottom-0.5 left-2 right-2 h-0.5 bg-slate-200 rounded-full overflow-hidden">
                    <span
                      className="block h-full bg-trust-600 transition-all duration-75 ease-linear"
                      style={{ width: `${progress}%` }}
                    />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Phone Frame */}
      <div className="rounded-[2.4rem] bg-slate-900 p-2.5 shadow-2xl border border-slate-800 relative">
        {/* Screen */}
        <div className="rounded-[1.9rem] overflow-hidden bg-[#ECE5DD] relative flex flex-col h-[500px]">
          {/* WhatsApp Header */}
          <div className="bg-[#075E54] text-white px-3.5 py-3 flex items-center gap-2.5 shadow-sm z-10">
            <ArrowLeft className="w-4 h-4 opacity-90" />
            <div className="relative shrink-0">
              <div className="w-8 h-8 rounded-full bg-white text-[#075E54] flex items-center justify-center font-bold text-xs">
                K
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-[#075E54] flex items-center justify-center">
                <Check className="w-2 h-2 text-white stroke-[3]" />
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-semibold truncate leading-tight">Kaya Botanicals</p>
              <p className="text-[10px] text-emerald-100/80 truncate">Official Business Account</p>
            </div>
            <div className="flex items-center gap-2.5 text-white/85">
              <Video className="w-4 h-4" />
              <Phone className="w-3.5 h-3.5" />
              <MoreVertical className="w-4 h-4" />
            </div>
          </div>

          {/* Chat Body */}
          <div
            className="flex-1 p-3 space-y-2.5 overflow-y-auto scrollbar-thin"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='36' height='36'><circle cx='2' cy='2' r='1' fill='%23d5cec0'/></svg>\")",
            }}
          >
            {activeSolution.id === "cod" && (
              <div className="space-y-2.5 animate-fadeIn">
                <div className="flex justify-center">
                  <span className="bg-white/80 text-[10px] text-slate-600 px-2.5 py-0.5 rounded-md shadow-xs">
                    Today
                  </span>
                </div>

                <div className="max-w-[88%] bg-white rounded-xl rounded-tl-none shadow-sm p-3 text-[12px] text-slate-800 space-y-2">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-1.5">
                    <span className="font-semibold text-slate-900 flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-trust-600" />
                      Order #4821
                    </span>
                    <span className="text-[10px] text-amber-700 font-semibold bg-amber-50 px-1.5 py-0.5 rounded">
                      COD ₹2,499
                    </span>
                  </div>

                  <p className="text-slate-600 leading-snug">
                    Hi Rahul, please confirm your delivery address before we ship:
                  </p>

                  <div className="bg-slate-50 p-2 rounded-lg border border-slate-200/70 text-[11px] text-slate-700">
                    Flat 402, Green Glen Layout, Bellandur, Bengaluru 560103
                  </div>

                  <div className="bg-emerald-50 border border-emerald-200/80 rounded-lg p-2 text-[11px] text-emerald-900">
                    Pay via UPI now to get <strong>₹150 off</strong> and priority dispatch.
                  </div>

                  <div className="space-y-1.5 pt-0.5">
                    <div className="w-full py-1.5 bg-trust-600 text-white rounded-md text-[11px] font-semibold text-center">
                      Pay ₹2,349 via UPI
                    </div>
                    <div className="w-full py-1.5 bg-slate-100 text-slate-700 rounded-md text-[11px] font-medium text-center border border-slate-200">
                      Confirm COD order
                    </div>
                  </div>
                  <div className="text-[9px] text-slate-400 text-right">{activeSolution.chat.time1}</div>
                </div>

                <div className="ml-auto max-w-[78%] bg-[#DCF8C6] rounded-xl rounded-tr-none px-3 py-2 shadow-sm text-[12px] text-slate-800">
                  <p>Pay ₹2,349 via UPI</p>
                  <div className="flex items-center justify-end gap-1 mt-0.5">
                    <span className="text-[9px] text-slate-500">{activeSolution.chat.time2}</span>
                    <CheckCheck className="w-3.5 h-3.5 text-[#34B7F1]" />
                  </div>
                </div>

                <div className="max-w-[85%] bg-white rounded-xl rounded-tl-none shadow-sm p-3 text-[12px] text-slate-800 space-y-1.5">
                  <p>Payment received. Your order is now prepaid and queued for dispatch today.</p>
                  <div className="pt-1 flex items-center justify-between border-t border-slate-100 text-[10px]">
                    <span className="text-emerald-700 font-semibold">Verified · Prepaid</span>
                    <span className="text-[9px] text-slate-400">{activeSolution.chat.time3}</span>
                  </div>
                </div>
              </div>
            )}

            {activeSolution.id === "cart" && (
              <div className="space-y-2.5 animate-fadeIn">
                <div className="flex justify-center">
                  <span className="bg-white/80 text-[10px] text-slate-600 px-2.5 py-0.5 rounded-md shadow-xs">
                    15 mins after checkout drop-off
                  </span>
                </div>

                <div className="max-w-[88%] bg-white rounded-xl rounded-tl-none shadow-sm p-3 text-[12px] text-slate-800 space-y-2">
                  <p className="text-slate-700">
                    Hi Sneha, we saved your <strong>Ceramide Glow Tint</strong> in your cart.
                  </p>
                  <div className="bg-slate-50 rounded-lg p-2 border border-slate-200/70 flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded bg-rose-100 flex items-center justify-center text-lg shrink-0">
                      🧴
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-slate-900 truncate text-[11px]">Ceramide Glow Tint (50ml)</p>
                      <p className="text-trust-600 font-semibold text-[11px]">
                        ₹899 <span className="text-slate-400 line-through text-[10px]">₹1,199</span>
                      </p>
                    </div>
                  </div>
                  <p className="text-slate-600 text-[11px]">Any questions about shade or skin type?</p>
                  <div className="text-[9px] text-slate-400 text-right">{activeSolution.chat.time1}</div>
                </div>

                <div className="ml-auto max-w-[78%] bg-[#DCF8C6] rounded-xl rounded-tr-none px-3 py-2 shadow-sm text-[12px] text-slate-800">
                  <p>Is it lightweight for oily skin?</p>
                  <div className="flex items-center justify-end gap-1 mt-0.5">
                    <span className="text-[9px] text-slate-500">{activeSolution.chat.time2}</span>
                    <CheckCheck className="w-3.5 h-3.5 text-[#34B7F1]" />
                  </div>
                </div>

                <div className="max-w-[88%] bg-white rounded-xl rounded-tl-none shadow-sm p-3 text-[12px] text-slate-800 space-y-2">
                  <p className="text-slate-700 leading-snug">
                    Yes, it is oil-free and non-comedogenic with 2% niacinamide, made for humid weather.
                  </p>
                  <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-2 text-[11px] text-emerald-900">
                    Code <strong>SAVE10</strong> applied — total is <strong>₹809</strong>.
                  </div>
                  <div className="w-full py-1.5 bg-trust-600 text-white rounded-md text-[11px] font-semibold text-center">
                    Complete order (₹809)
                  </div>
                  <div className="text-[9px] text-slate-400 text-right">{activeSolution.chat.time3}</div>
                </div>
              </div>
            )}

            {activeSolution.id === "wismo" && (
              <div className="space-y-2.5 animate-fadeIn">
                <div className="ml-auto max-w-[80%] bg-[#DCF8C6] rounded-xl rounded-tr-none px-3 py-2 shadow-sm text-[12px] text-slate-800">
                  <p>Where is my order? Ordered 2 days ago.</p>
                  <div className="flex items-center justify-end gap-1 mt-0.5">
                    <span className="text-[9px] text-slate-500">{activeSolution.chat.time1}</span>
                    <CheckCheck className="w-3.5 h-3.5 text-[#34B7F1]" />
                  </div>
                </div>

                <div className="max-w-[88%] bg-white rounded-xl rounded-tl-none shadow-sm p-3 text-[12px] text-slate-800 space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                      <Truck className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900 text-[12px]">Order #8821 · Bluedart</p>
                      <p className="text-[10px] text-emerald-700 font-semibold">Out for delivery · Today by 5:30 PM</p>
                    </div>
                  </div>
                  <div className="bg-slate-50 rounded-lg p-2 text-[11px] text-slate-600 space-y-0.5">
                    <p>Partner: Ramesh K.</p>
                    <p>Delivery OTP: <strong className="text-slate-900">4819</strong></p>
                  </div>
                  <div className="text-[9px] text-slate-400 text-right">{activeSolution.chat.time2}</div>
                </div>

                <div className="ml-auto max-w-[75%] bg-[#DCF8C6] rounded-xl rounded-tr-none px-3 py-2 shadow-sm text-[12px] text-slate-800">
                  <p>What if the size doesn&apos;t fit?</p>
                  <div className="flex items-center justify-end gap-1 mt-0.5">
                    <span className="text-[9px] text-slate-500">{activeSolution.chat.time3}</span>
                    <CheckCheck className="w-3.5 h-3.5 text-[#34B7F1]" />
                  </div>
                </div>

                <div className="max-w-[85%] bg-white rounded-xl rounded-tl-none shadow-sm p-2.5 text-[12px] text-slate-800">
                  <p className="text-slate-700 text-[11px] leading-snug">
                    Free 7-day doorstep exchange. Just reply &ldquo;Exchange&rdquo; after delivery and we will schedule a pickup.
                  </p>
                </div>
              </div>
            )}

            {activeSolution.id === "broadcast" && (
              <div className="space-y-2.5 animate-fadeIn">
                <div className="max-w-[82%] bg-white rounded-xl rounded-tl-none px-3 py-2 shadow-sm text-[12px] text-slate-800">
                  New weekend collection — picked from your past orders.
                  <div className="text-[9px] text-slate-400 text-right mt-1">{activeSolution.chat.time1}</div>
                </div>

                <div className="-mx-2 px-2 overflow-x-auto scrollbar-thin">
                  <div className="flex gap-2 pb-1">
                    {BROADCAST_PRODUCTS.map((p) => (
                      <div
                        key={p.name}
                        className="w-32 shrink-0 bg-white rounded-xl shadow-sm overflow-hidden border border-slate-100"
                      >
                        <div className={`h-16 bg-gradient-to-br ${p.bg} flex items-center justify-center text-2xl`}>
                          {p.emoji}
                        </div>
                        <div className="px-2.5 py-1.5">
                          <p className="text-[11px] font-semibold text-slate-900 truncate">{p.name}</p>
                          <p className="text-[11px] text-emerald-700 font-semibold">{p.price}</p>
                        </div>
                        <div className="border-t border-slate-100 text-center py-1 text-[11px] font-medium text-[#075E54]">
                          Buy in 1 tap
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="ml-auto max-w-[74%] bg-[#DCF8C6] rounded-xl rounded-tr-none px-3 py-2 shadow-sm text-[12px] text-slate-800">
                  Send checkout link for Everyday Tote
                  <div className="flex items-center justify-end gap-1 mt-1">
                    <span className="text-[9px] text-slate-500">{activeSolution.chat.time2}</span>
                    <CheckCheck className="w-3 h-3 text-[#34B7F1]" />
                  </div>
                </div>

                <div className="max-w-[82%] bg-white rounded-xl rounded-tl-none px-3 py-2 shadow-sm text-[12px] text-slate-800">
                  Here is your instant UPI checkout link for Everyday Tote (₹2,499).
                  <div className="text-[9px] text-slate-400 text-right mt-1">{activeSolution.chat.time3}</div>
                </div>
              </div>
            )}
          </div>

          {/* Input Bar */}
          <div className="bg-[#F0F2F5] px-2.5 py-2 flex items-center gap-2 border-t border-slate-200">
            <div className="flex-1 bg-white rounded-full px-3 py-1.5 text-[11px] text-slate-400 border border-slate-200">
              Message
            </div>
            <button
              type="button"
              onClick={() => setIsPaused(!isPaused)}
              className="w-7 h-7 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:text-slate-900"
              title={isPaused ? "Resume preview" : "Pause preview"}
              aria-label={isPaused ? "Resume preview" : "Pause preview"}
            >
              {isPaused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
            </button>
          </div>
        </div>
      </div>

      {/* Caption */}
      <p className="mt-3 text-center text-xs text-slate-500 leading-relaxed">
        {activeSolution.caption}
      </p>
    </div>
  );
};

export default WhatsAppMockup;
