import { useRef, useCallback, type ChangeEvent } from 'react';

interface SliderProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  label?: string;
  unit?: string;
}

export default function Slider({
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  label,
  unit = '',
}: SliderProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const percentage = ((value - min) / (max - min)) * 100;

  const handleChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      onChange(Number(e.target.value));
    },
    [onChange]
  );

  return (
    <div className="w-full">
      {/* Label and value display */}
      {(label || unit) && (
        <div className="flex items-center justify-between mb-2">
          {label && (
            <span className="text-sm font-medium text-text-primary">
              {label}
            </span>
          )}
          <span className="text-sm font-semibold text-green-primary">
            {value}
            {unit && <span className="text-text-tertiary ml-0.5">{unit}</span>}
          </span>
        </div>
      )}

      {/* Slider track */}
      <div className="relative w-full h-10 flex items-center">
        {/* Background track */}
        <div className="absolute left-0 right-0 h-[6px] rounded-full bg-surface-elevated overflow-hidden">
          {/* Filled portion */}
          <div
            className="h-full rounded-full bg-green-primary transition-all duration-100"
            style={{ width: `${percentage}%` }}
          />
        </div>

        {/* Native input for accessibility and interaction */}
        <input
          ref={inputRef}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={handleChange}
          className="
            absolute w-full h-full opacity-0 cursor-pointer z-10
          "
        />

        {/* Custom thumb */}
        <div
          className="absolute w-5 h-5 rounded-full bg-white shadow-md border-2 border-green-primary pointer-events-none transition-all duration-100"
          style={{
            left: `calc(${percentage}% - ${percentage * 0.2}px)`,
          }}
        />
      </div>
    </div>
  );
}
