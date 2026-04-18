'use client';
import { useState } from "react";

export default function Home() {
  const [drug_molecule, setDrugMolecule] = useState("");
  const [target_protein, setTargetProtein] = useState("");
  const [binding_site, setBindingSite] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const accentColor = "hsl(175, 55%, 45%)";

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ drug_molecule, target_protein, binding_site }),
      });
      const data = await res.json();
      setOutput(data.result || data.error || "No response");
    } catch (e: any) {
      setOutput("Error: " + e.message);
    }
    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-16">
        <div className="w-full max-w-2xl">
          <h1 className="text-3xl font-bold mb-2">AI Molecular Docking Simulator</h1>
          <p className="text-gray-400 mb-8">Predict binding affinities and poses for drug-protein interactions.</p>
          <form onSubmit={handleGenerate} className="space-y-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1">Drug Molecule (SMILES)</label>
              <textarea value={drug_molecule} onChange={e => setDrugMolecule(e.target.value)} rows={3} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-teal-400 resize-none" placeholder="CC(=O)Oc1ccccc1C(=O)O (Aspirin example)..." />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Target Protein</label>
              <input value={target_protein} onChange={e => setTargetProtein(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-teal-400" placeholder="e.g., ACE2 receptor, SARS-CoV-2 main protease, HER2 kinase" />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Binding Site / Active Region</label>
              <textarea value={binding_site} onChange={e => setBindingSite(e.target.value)} rows={2} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-teal-400 resize-none" placeholder="e.g., Catalytic triad (Ser214, His57, Asp102), Allosteric pocket near residue 200..." />
            </div>
            <button type="submit" disabled={loading} className="w-full py-3 rounded-lg font-semibold text-white transition-opacity disabled:opacity-50" style={{ backgroundColor: accentColor }}>
              {loading ? "Running Docking Simulation..." : "Run Molecular Docking"}
            </button>
          </form>
          {output && (
            <div className="mt-6 p-4 bg-gray-800 border border-gray-700 rounded-lg">
              <pre className="whitespace-pre-wrap text-sm text-gray-200">{output}</pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}