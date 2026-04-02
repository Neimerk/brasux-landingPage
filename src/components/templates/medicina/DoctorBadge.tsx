
interface DoctorBadgeProps {
  name: string;
  crm: string;
  specialty: string;
}

export default function DoctorBadge({ name, crm, specialty }: DoctorBadgeProps) {
  return (
    <div className="inline-flex items-center gap-4 p-4 bg-white border border-slate-100 rounded-2xl shadow-sm">
      {/* Simulação de Foto/Avatar */}
      <div className="w-14 h-14 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-blue-200">
        {name.charAt(0)}
      </div>
      
      <div className="flex flex-col">
        <span className="text-[10px] font-black uppercase tracking-widest text-blue-600 mb-1">
          {specialty}
        </span>
        <h5 className="text-sm font-bold text-slate-900 leading-none mb-1">
          {name}
        </h5>
        <p className="text-[10px] font-mono text-slate-400 uppercase">
          CRM/SC {crm}
        </p>
      </div>

      {/* Selo de Verificado Visual */}
      <div className="ml-4 pr-2">
        <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.64.304 1.24.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
        </svg>
      </div>
    </div>
  );
}