
export default function TechSpecs() {
  return (
    <section className="pb-24 container mx-auto px-6">
      <div className="bg-slate-900 text-slate-300 p-8 md:p-12 font-mono text-xs border-l-4 border-blue-600 shadow-2xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="space-y-4">
            <p className="text-blue-400 font-bold uppercase tracking-widest underline decoration-blue-800 underline-offset-4">Software_Stack</p>
            <p>➜ Autodesk Revit 2024</p>
            <p>➜ AutoCAD Physical</p>
            <p>➜ BIM Collab Integration</p>
          </div>
          <div className="space-y-4">
            <p className="text-blue-400 font-bold uppercase tracking-widest underline decoration-blue-800 underline-offset-4">Standards_Compliance</p>
            <p>➜ ABNT NBR 16401 (HVAC)</p>
            <p>➜ NBR 6118 (Estruturas)</p>
            <p>➜ NR-12 & NR-35 Safety</p>
          </div>
          <div className="space-y-4">
            <p className="text-blue-400 font-bold uppercase tracking-widest underline decoration-blue-800 underline-offset-4">Output_Formats</p>
            <p>➜ .IFC / .RVT (BIM)</p>
            <p>➜ .DWG (Technical)</p>
            <p>➜ .PDF (Certified Docs)</p>
          </div>
        </div>
      </div>
    </section>
  );
}