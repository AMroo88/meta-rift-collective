import * as Icons from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-50 w-full">
      <div className="bg-gradient-to-r from-[#22223B]/85 via-[#2A2B41]/85 to-[#22223B]/85 backdrop-blur-md border-t border-white/10">
        <div className="flex items-center justify-center p-3">
          <p className="text-white/70 font-jakarta text-[0.75rem] tracking-wide select-none">
            <span className="text-white/50 mr-1">&copy;</span>
            <span className="text-white/90 font-medium">Weekly Workout Portal</span>
            <span className="text-white/50 mx-2">&mdash;</span>
            <span className="text-white/60">{currentYear}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
