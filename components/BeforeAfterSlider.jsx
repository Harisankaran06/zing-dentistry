'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import { MoveHorizontal } from 'lucide-react';

export default function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeAlt,
  afterAlt,
  title = 'Smile Transformation',
  category = 'Cosmetic Dentistry',
  description = 'Aesthetic dental procedure with natural results.',
}) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const handleMove = useCallback(
    (clientX) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = clientX - rect.left;
      let percentage = (x / rect.width) * 100;
      if (percentage < 0) percentage = 0;
      if (percentage > 100) percentage = 100;
      setSliderPosition(percentage);
    },
    []
  );

  const handleTouchMove = useCallback(
    (e) => {
      if (!isDragging) return;
      handleMove(e.touches[0].clientX);
    },
    [isDragging, handleMove]
  );

  const handleMouseMove = useCallback(
    (e) => {
      if (!isDragging) return;
      handleMove(e.clientX);
    },
    [isDragging, handleMove]
  );

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('touchend', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging, handleMouseMove, handleMouseUp, handleTouchMove]);

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-lg border border-pink-100/80 transition-all hover:shadow-xl group">
      {/* Slider Visual Container */}
      <div
        ref={containerRef}
        role="slider"
        aria-label={`Before and after comparison for ${title}`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(sliderPosition)}
        tabIndex={0}
        className="relative aspect-[16/9] w-full overflow-hidden select-none cursor-ew-resize touch-none bg-[#FBF7F5] focus:outline-none focus:ring-2 focus:ring-[#F0507B]"
        onMouseDown={(e) => {
          setIsDragging(true);
          handleMove(e.clientX);
        }}
        onTouchStart={(e) => {
          setIsDragging(true);
          handleMove(e.touches[0].clientX);
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') setSliderPosition((p) => Math.max(0, p - 5));
          if (e.key === 'ArrowRight') setSliderPosition((p) => Math.min(100, p + 5));
        }}
      >
        {/* AFTER IMAGE (Bottom layer, full width) */}
        <img
          src={afterImage}
          alt={afterAlt || `${title} - Completed smile transformation result at Zing Dentistry, Anna Nagar East`}
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
          draggable={false}
        />
        <div className="absolute bottom-3 right-3 bg-[#3D1F5C]/80 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm z-10 pointer-events-none">
          AFTER
        </div>

        {/* BEFORE IMAGE (Top layer, clipped cleanly via clip-path so it never squishes) */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
        >
          <img
            src={beforeImage}
            alt={beforeAlt || `${title} - Initial smile presentation prior to treatment at Zing Dentistry`}
            className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
            draggable={false}
          />
          <div className="absolute bottom-3 left-3 bg-[#F0507B]/90 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm z-10 pointer-events-none">
            BEFORE
          </div>
        </div>

        {/* DRAG HANDLE BAR */}
        <div
          className="absolute top-0 bottom-0 w-1 bg-white shadow-2xl z-20 pointer-events-none"
          style={{ left: `calc(${sliderPosition}% - 2px)` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-white text-[#3D1F5C] shadow-lg flex items-center justify-center border-2 border-[#F0507B] text-xs transition-transform active:scale-110">
            <MoveHorizontal className="w-4 h-4 text-[#F0507B]" />
          </div>
        </div>
      </div>

      {/* Info Card */}
      <div className="p-5 bg-gradient-to-b from-white to-[#FBF7F5]">
        {category && (
          <span className="inline-block bg-[#F0507B]/10 text-[#F0507B] text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full mb-2 border border-[#F0507B]/20">
            {category}
          </span>
        )}
        <h3 className="text-lg font-serif font-bold text-[#3D1F5C] mb-1">{title}</h3>
        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
