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
    <div className="bg-white rounded-3xl overflow-hidden shadow-[0_8px_28px_rgba(49,27,64,0.07)] border border-[#EABDE6]/60 transition-all hover:shadow-[0_12px_36px_rgba(170,96,200,0.14)] group">
      {/* Slider Visual Container */}
      <div
        ref={containerRef}
        role="slider"
        aria-label={`Before and after comparison for ${title}`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(sliderPosition)}
        tabIndex={0}
        className="relative aspect-[16/9] w-full overflow-hidden select-none cursor-ew-resize touch-none bg-[#FCF9FC] focus:outline-none focus:ring-2 focus:ring-[#D69ADE]"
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
        <div className="absolute bottom-3 right-3 bg-[#311B40]/85 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm z-10 pointer-events-none">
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
          <div className="absolute bottom-3 left-3 bg-[#AA60C8]/90 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm z-10 pointer-events-none">
            BEFORE
          </div>
        </div>

        {/* DRAG HANDLE BAR */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-white shadow-2xl z-20 pointer-events-none"
          style={{ left: `calc(${sliderPosition}% - 1px)` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-white text-[#311B40] shadow-lg flex items-center justify-center border-2 border-[#D69ADE] text-xs transition-transform active:scale-110">
            <MoveHorizontal className="w-4 h-4 text-[#AA60C8]" />
          </div>
        </div>
      </div>

      {/* Info Card */}
      <div className="p-5 sm:p-6 bg-white">
        {category && (
          <span className="inline-block bg-[#FFDFEF]/60 text-[#311B40] text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full mb-2 border border-[#EABDE6]">
            {category}
          </span>
        )}
        <h3 className="text-lg font-serif font-bold text-[#311B40] mb-1">{title}</h3>
        <p className="text-xs sm:text-sm text-[#311B40]/65 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
