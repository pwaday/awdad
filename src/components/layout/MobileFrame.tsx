import { useEffect, useState, type ReactNode } from 'react';

interface MobileFrameProps {
  children: ReactNode;
}

export default function MobileFrame({ children }: MobileFrameProps) {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 430);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 430);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (isMobile) {
    return (
      <div className="w-full h-full bg-bg relative overflow-hidden">
        {children}
      </div>
    );
  }

  return (
    <div className="w-full h-full flex items-center justify-center bg-[#1A1A2E]">
      <div className="relative max-w-[390px] w-full h-[844px] rounded-[40px] shadow-2xl overflow-hidden bg-bg border border-white/10">
        {/* Dynamic Island */}
        <div className="absolute top-0 left-0 right-0 z-50 flex justify-center pt-3 pointer-events-none">
          <div className="w-[126px] h-[37px] bg-black rounded-full" />
        </div>
        {/* Frame content */}
        <div className="w-full h-full relative">
          {children}
        </div>
      </div>
    </div>
  );
}
