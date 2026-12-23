import React, { useState, useMemo } from 'react';
import { ArrowRight } from 'lucide-react';

const PRESETS = [
  { label: '50 orders/day', orders: 50, aov: 1299, cod: 70, rto: 30 },
  { label: '150 orders/day', orders: 150, aov: 1499, cod: 65, rto: 28 },
  { label: '300 orders/day', orders: 300, aov: 1899, cod: 60, rto: 25 },
  { label: '500 orders/day', orders: 500, aov: 2199, cod: 55, rto: 22 },
];

const formatINR = (val) =>
  new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 0,
    style: 'currency',
    currency: 'INR',
  }).format(val);

export default function RtoCalculator() {
  const [dailyOrders, setDailyOrders] = useState(150);
  const [aov, setAov] = useState(1499);
  const [codShare, setCodShare] = useState(65);
  const [rtoRate, setRtoRate] = useState(28);
  const [courierRtoCost, setCourierRtoCost] = useState(160);

  const stats = useMemo(() => {
    const monthlyOrders = dailyOrders * 30;
    const monthlyCodOrders = Math.round(monthlyOrders * (codShare / 100));
    const monthlyRtoOrders = Math.round(monthlyCodOrders * (rtoRate / 100));

    const monthlyFreightLoss = monthlyRtoOrders * courierRtoCost;
    const lockedInventoryValue = Math.round(monthlyRtoOrders * aov);

    const rtoOrdersPrevented = Math.round(monthlyRtoOrders * 0.5);
    const directFreightSaved = rtoOrdersPrevented * courierRtoCost;

    const recoveredCartGross = Math.round(monthlyOrders * 0.03904783 * aov);
    const recoveredCartNetMargin = Math.round(recoveredCartGross * 0.35);

    const codConvertedToPrepaid = Math.round(monthlyCodOrders * 0.22);
    const prepaidRevenueUnlocked = Math.round(codConvertedToPrepaid * aov);

    const totalMonthlyProtected = directFreightSaved + recoveredCartNetMargin;

    return {
      monthlyRtoOrders,
      monthlyFreightLoss,
      lockedInventoryValue,
      directFreightSaved,
      recoveredCartNetMargin,
      prepaidRevenueUnlocked,
      totalMonthlyProtected,
    };
  }, [dailyOrders, aov, codShare, rtoRate, courierRtoCost]);

  const applyPreset = (preset) => {
    setDailyOrders(preset.orders);
    setAov(preset.aov);
    setCodShare(preset.cod);
    setRtoRate(preset.rto);
  };

  return (
    <section id="rto-calculator" className="py-20 sm:py-24 bg-slate-50 border-y border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center space-y-3 mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-trust-600">
            Savings calculator
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            See what RTO is costing your store
          </h2>
          <p className="text-base text-slate-600">
            Every returned COD order costs two-way shipping and locks up inventory. Estimate how much you can save each month.
          </p>

          <div className="pt-3 flex flex-wrap items-center justify-center gap-2">
            {PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => applyPreset(p)}
                className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                  dailyOrders === p.orders
                    ? 'bg-slate-900 border-slate-900 text-white font-medium'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-900'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Sliders */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm">
                <label htmlFor="calc-orders" className="font-medium text-slate-700">
                  Daily orders
                </label>
                <span className="font-semibold text-slate-900 tabular-finops">
                  {dailyOrders} / day
                </span>
              </div>
              <input
                id="calc-orders"
                type="range"
                min="30"
                max="500"
                step="10"
                value={dailyOrders}
                onChange={(e) => setDailyOrders(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-trust-600"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm">
                <label htmlFor="calc-aov" className="font-medium text-slate-700">
                  Average order value
                </label>
                <span className="font-semibold text-slate-900 tabular-finops">
                  {formatINR(aov)}
                </span>
              </div>
              <input
                id="calc-aov"
                type="range"
                min="600"
                max="5000"
                step="50"
                value={aov}
                onChange={(e) => setAov(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-trust-600"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm">
                <label htmlFor="calc-cod" className="font-medium text-slate-700">
                  Cash on Delivery (COD) share
                </label>
                <span className="font-semibold text-slate-900 tabular-finops">
                  {codShare}%
                </span>
              </div>
              <input
                id="calc-cod"
                type="range"
                min="30"
                max="90"
                step="5"
                value={codShare}
                onChange={(e) => setCodShare(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-trust-600"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm">
                <label htmlFor="calc-rto" className="font-medium text-slate-700">
                  Current COD return rate (RTO)
                </label>
                <span className="font-semibold text-rose-600 tabular-finops">
                  {rtoRate}%
                </span>
              </div>
              <input
                id="calc-rto"
                type="range"
                min="10"
                max="45"
                step="1"
                value={rtoRate}
                onChange={(e) => setRtoRate(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-rose-500"
              />
            </div>

            <div className="space-y-2 pt-4 border-t border-slate-100">
              <div className="flex justify-between items-center text-sm">
                <label htmlFor="calc-freight" className="text-slate-600">
                  Shipping loss per returned order
                </label>
                <span className="font-medium text-slate-800 tabular-finops">
                  ₹{courierRtoCost}
                </span>
              </div>
              <input
                id="calc-freight"
                type="range"
                min="120"
                max="240"
                step="10"
                value={courierRtoCost}
                onChange={(e) => setCourierRtoCost(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-slate-500"
              />
              <p className="text-xs text-slate-400">
                Includes forward shipping, reverse pickup, and packaging.
              </p>
            </div>
          </div>

          {/* Results */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white border border-rose-200 rounded-2xl p-6">
              <p className="text-xs font-medium text-rose-600 mb-1">
                Estimated monthly RTO shipping loss
              </p>
              <div className="text-3xl font-bold text-slate-900 tabular-finops">
                {formatINR(stats.monthlyFreightLoss)}
                <span className="text-sm font-normal text-slate-500"> / mo</span>
              </div>
              <p className="text-xs text-slate-500 mt-2">
                {stats.monthlyRtoOrders} returned orders/month, with {formatINR(stats.lockedInventoryValue)} in inventory tied up in transit.
              </p>
            </div>

            <div className="bg-white border-2 border-emerald-500/70 rounded-2xl p-6 sm:p-7 shadow-sm space-y-5">
              <div>
                <p className="text-xs font-semibold text-emerald-700 uppercase tracking-wide mb-1">
                  Estimated monthly savings with nimbleAI
                </p>
                <div className="text-4xl font-bold text-slate-900 tabular-finops">
                  {formatINR(stats.totalMonthlyProtected)}
                  <span className="text-sm font-normal text-slate-500"> / mo</span>
                </div>
              </div>

              <div className="space-y-2.5 text-sm border-t border-slate-100 pt-4">
                <div className="flex justify-between items-center">
                  <span className="text-slate-600">Courier fees saved (~50% lower RTO)</span>
                  <span className="font-semibold text-emerald-700 tabular-finops">
                    +{formatINR(stats.directFreightSaved)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-600">Recovered abandoned cart profit</span>
                  <span className="font-semibold text-emerald-700 tabular-finops">
                    +{formatINR(stats.recoveredCartNetMargin)}
                  </span>
                </div>
                <div className="flex justify-between items-center pt-2 border-t border-slate-100">
                  <span className="text-slate-600">Cash orders converted to upfront UPI</span>
                  <span className="font-semibold text-slate-900 tabular-finops">
                    {formatINR(stats.prepaidRevenueUnlocked)} / mo
                  </span>
                </div>
              </div>

              <a
                href="#waitlist"
                className="w-full py-3 px-4 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm rounded-xl flex items-center justify-center gap-2 transition-colors"
              >
                <span>Start 14-day pilot</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
