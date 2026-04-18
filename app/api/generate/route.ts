import { NextRequest, NextResponse } from 'next/server';
let _clientPromise: Promise<any> | null = null;
async function getClient() {
  if (!_clientPromise) {
    _clientPromise = (async () => {
      const { default: OpenAI } = await import('openai');
      return new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: 'https://api.deepseek.com/v1' });
    })();
  }
  return _clientPromise;
}
export async function POST(req: NextRequest) {
  try {
    const { drug_molecule, target_protein, binding_site } = await req.json();
    const client = await getClient();
    const completion = await client.chat.completions.create({
      model: 'deepseek-chat',
      messages: [{ role: 'user', content: `You are an expert computational chemist and structural biologist specializing in molecular docking and drug discovery. Given the following drug molecule, target protein, and binding site information, provide a comprehensive molecular docking analysis.

Drug Molecule (SMILES): ${drug_molecule}
Target Protein: ${target_protein}
Binding Site / Active Region: ${binding_site}

Please provide:
1. Predicted binding pose orientation and key interactions (hydrogen bonds, hydrophobic contacts, pi-pi stacking)
2. Estimated binding affinity (kcal/mol) and Ki/Kd prediction
3. Key amino acid residues likely involved in binding
4. Potential off-target interactions to watch for
5. Drug likeliness assessment (Lipinski's rule of 5)
6. Recommendations for improving binding affinity
7. Potential resistance mutation concerns

Use computational chemistry principles and cite relevant precedents from known drug-target structures.` }],
    });
    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}