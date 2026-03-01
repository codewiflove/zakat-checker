"use client";

import { useState, useMemo } from "react";

// Zakat Fitrah rates by state (2026 estimates)
// Format: { state: { local: RM, imported: RM, basmathi: RM } }
const ZAKAT_RATES: Record<string, { local: number; imported: number; basmathi: number }> = {
  "Selangor": { local: 7, imported: 14, basmathi: 21 },
  "Johor": { local: 7, imported: 14, basmathi: 21 },
  "Kedah": { local: 7, imported: 13, basmathi: 20 },
  "Kelantan": { local: 7, imported: 13, basmathi: 20 },
  "Melaka": { local: 7, imported: 14, basmathi: 21 },
  "Negeri Sembilan": { local: 7, imported: 14, basmathi: 21 },
  "Pahang": { local: 7, imported: 14, basmathi: 20 },
  "Perak": { local: 7, imported: 14, basmathi: 21 },
  "Perlis": { local: 7, imported: 13, basmathi: 20 },
  "Pulau Pinang": { local: 7, imported: 14, basmathi: 21 },
  "Sabah": { local: 7, imported: 14, basmathi: 20 },
  "Sarawak": { local: 7, imported: 14, basmathi: 20 },
  "Terengganu": { local: 7, imported: 14, basmathi: 21 },
  "Kuala Lumpur": { local: 7, imported: 14, basmathi: 21 },
};

const RICE_TYPES = [
  { id: "local", name: "Beras Super Tempatan", description: "Kadar Asas" },
  { id: "imported", name: "Beras Import", description: "Kadar Pertengahan" },
  { id: "basmathi", name: "Beras Basmathi", description: "Kadar Tinggi" },
];

const STATES = Object.keys(ZAKAT_RATES);

export default function ZakatChecker() {
  const [selectedState, setSelectedState] = useState(STATES[0]);
  const [riceType, setRiceType] = useState<"local" | "imported" | "basmathi">("local");
  const [familyMembers, setFamilyMembers] = useState(1);

  const totalAmount = useMemo(() => {
    const rate = ZAKAT_RATES[selectedState][riceType];
    return rate * familyMembers;
  }, [selectedState, riceType, familyMembers]);

  const currentRate = ZAKAT_RATES[selectedState][riceType];

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-900 rounded-full mb-4">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-blue-900 mb-1">Zakat Fitrah Checker</h1>
          <p className="text-slate-500">Malaysia 2026 / 1447H</p>
        </div>

        {/* Calculator Card */}
        <div className="card p-6">
          {/* State Selection */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Pilih Negeri
            </label>
            <select
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="input-field w-full px-4 py-3 rounded-xl text-slate-700 bg-white"
            >
              {STATES.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </select>
          </div>

          {/* Rice Type Selection */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Jenis Beras
            </label>
            <div className="grid grid-cols-3 gap-2">
              {RICE_TYPES.map((rice) => (
                <button
                  key={rice.id}
                  onClick={() => setRiceType(rice.id as "local" | "imported" | "basmathi")}
                  className={`p-3 rounded-xl text-center transition-all ${
                    riceType === rice.id
                      ? "bg-blue-900 text-white shadow-lg"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  <div className="text-xs font-medium">{rice.name}</div>
                  <div className={`text-xs mt-1 ${riceType === rice.id ? "text-blue-200" : "text-slate-400"}`}>
                    RM{ZAKAT_RATES[selectedState][rice.id as keyof typeof ZAKAT_RATES[string]]}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Family Members */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Bilangan Ahli Keluarga
            </label>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setFamilyMembers(Math.max(1, familyMembers - 1))}
                className="w-12 h-12 rounded-xl bg-slate-100 text-slate-600 font-bold text-xl hover:bg-slate-200 transition-colors"
              >
                −
              </button>
              <input
                type="number"
                min="1"
                value={familyMembers}
                onChange={(e) => setFamilyMembers(Math.max(1, parseInt(e.target.value) || 1))}
                className="input-field flex-1 px-4 py-3 rounded-xl text-center text-slate-700 font-semibold text-lg"
              />
              <button
                onClick={() => setFamilyMembers(familyMembers + 1)}
                className="w-12 h-12 rounded-xl bg-slate-100 text-slate-600 font-bold text-xl hover:bg-slate-200 transition-colors"
              >
                +
              </button>
            </div>
          </div>

          {/* Result Display */}
          <div className="result-display rounded-2xl p-6 text-center">
            <div className="text-slate-600 text-sm mb-1">Jumlah Zakat Fitrah</div>
            <div className="text-4xl font-bold text-emerald-700 animate-fadeIn" key={totalAmount}>
              RM{totalAmount}
            </div>
            <div className="text-slate-500 text-sm mt-2">
              ({familyMembers} × RM{currentRate})
            </div>
          </div>

          {/* Note */}
          <p className="text-xs text-slate-400 text-center mt-4">
            * Kadar adalah anggaran 2026. Sila semak dengan pejabat zakat negeri anda untuk maklumat terkini.
          </p>
        </div>

        {/* Footer */}
        <div className="text-center mt-6 text-slate-400 text-sm">
          <p>Built with ❤️ for the ummah</p>
        </div>
      </div>
    </div>
  );
}
