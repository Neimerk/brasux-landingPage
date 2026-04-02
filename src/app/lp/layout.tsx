import Navbar from '@/components/Navbar';

export default function LPLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative">
      <Navbar />
      <div className="pt-16"> {/* Altura exata da nossa Navbar */}
        {children}
      </div>
    </div>
  );
}