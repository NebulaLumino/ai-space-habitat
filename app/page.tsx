'use client';

import { useState } from 'react';

const SYSTEM_PROMPT = `You are a space habitat and life support systems engineer. Generate a comprehensive life support system specification based on the user's input. Cover:
1. Atmosphere composition (O2, N2, CO2 levels) and atmospheric pressure
2. Air revitalization systems (CO2 scrubbing, oxygen generation via electrolyzers)
3. Water recovery and recycling systems
4. Waste management (solid, liquid, biological)
5. Food production systems (hydroponics, aeroponics, CMB)
6. Fire detection and suppression
7. Temperature and humidity control
8. Redundancy and emergency systems
9. Mass, power, and volume budgets
10.crew health monitoring considerations
Format as a detailed technical markdown report.`;

export default function SpaceHabitatPage() {
  const [habitat, setHabitat] = useState('');
  const [crewSize, setCrewSize] = useState('4');
  const [duration, setDuration] = useState('180');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    if (!habitat.trim()) return;
    setLoading(true);
    setOutput('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `Generate a comprehensive space habitat life support system specification.\n\nHabitat/Location: ${habitat}\nCrew Size: ${crewSize} crew members\nMission Duration: ${duration} days\n\nProvide detailed engineering specifications for all life support subsystems.`,
          system: SYSTEM_PROMPT,
        }),
      });
      const data = await res.json();
      setOutput(data.output || data.error || 'No output received.');
    } catch {
      setOutput('Error generating report. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-3xl">🏠</span>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Space Habitat Life Support System Spec
            </h1>
          </div>
          <p className="text-gray-400 text-sm">
            AI-powered generator for space habitat life support, ECLSS specifications, and environmental systems design.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-purple-300 uppercase tracking-wider mb-1.5">
                Habitat / Location
              </label>
              <input
                type="text"
                value={habitat}
                onChange={e => setHabitat(e.target.value)}
                placeholder="e.g. ISS module, Lunar base, Mars habitat, orbital station"
                className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-3 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-purple-300 uppercase tracking-wider mb-1.5">
                Crew Size
              </label>
              <select
                value={crewSize}
                onChange={e => setCrewSize(e.target.value)}
                className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition"
              >
                <option value="2">2 Crew (Minimal)</option>
                <option value="4">4 Crew (Standard)</option>
                <option value="6">6 Crew (Extended)</option>
                <option value="12">12 Crew (Large Station)</option>
                <option value="50">50+ Crew (Colony Scale)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-purple-300 uppercase tracking-wider mb-1.5">
                Mission Duration (days)
              </label>
              <select
                value={duration}
                onChange={e => setDuration(e.target.value)}
                className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition"
              >
                <option value="90">90 days (Short Duration)</option>
                <option value="180">180 days (6 months)</option>
                <option value="365">365 days (1 year)</option>
                <option value="730">730 days (2 years)</option>
                <option value="1825">1825 days (5 years / Permanent)</option>
              </select>
            </div>

            <button
              onClick={generate}
              disabled={loading || !habitat.trim()}
              className="w-full bg-purple-600 hover:bg-purple-500 disabled:bg-purple-800 disabled:cursor-not-allowed text-white font-semibold py-2.5 px-4 rounded-lg text-sm transition-colors"
            >
              {loading ? '⚡ Generating...' : '🏠 Generate Life Support Spec'}
            </button>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-gray-800/40 border border-gray-700 rounded-xl p-5 min-h-[500px]">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-purple-300 uppercase tracking-wider">📄 Specification Output</span>
                {output && (
                  <button
                    onClick={() => navigator.clipboard.writeText(output)}
                    className="text-xs text-gray-400 hover:text-white transition"
                  >
                    📋 Copy
                  </button>
                )}
              </div>
              {loading && (
                <div className="space-y-3 animate-pulse">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="h-3 bg-gray-700 rounded w-full" />
                  ))}
                  <div className="h-3 bg-gray-700 rounded w-2/3" />
                </div>
              )}
              {!loading && !output && (
                <p className="text-gray-500 text-sm italic">
                  Enter a habitat type and generate a complete life support system specification.
                </p>
              )}
              {!loading && output && (
                <pre className="text-sm text-gray-200 whitespace-pre-wrap font-mono leading-relaxed">
                  {output}
                </pre>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
