"use client";

import { useState, useRef, useEffect, useCallback } from "react";

interface SliderProps {
  label?: string;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step?: number;
  displayValue?: string;
  prefix?: string;
  suffix?: string;
  precision?: number;
  formatValue?: (value: number) => string;
  parseValue?: (input: string) => number;
}

export function Slider({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  displayValue,
  prefix = "",
  suffix = "",
  precision = 2,
  formatValue,
  parseValue,
}: SliderProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  // Format the display value
  const getDisplayValue = useCallback(() => {
    if (displayValue !== undefined) return displayValue;
    if (formatValue) return formatValue(value);
    const formatted = Number.isInteger(step) && step >= 1
      ? value.toLocaleString()
      : value.toFixed(precision);
    return `${prefix}${formatted}${suffix}`;
  }, [displayValue, formatValue, value, step, precision, prefix, suffix]);

  // Handle clicking on the value to edit
  const handleValueClick = () => {
    setIsEditing(true);
    // Set initial input value (just the number, no formatting)
    setInputValue(value.toString());
  };

  // Focus input when editing starts
  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  // Handle input change
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  // Handle input blur or enter key
  const handleInputSubmit = () => {
    let newValue: number;

    if (parseValue) {
      newValue = parseValue(inputValue);
    } else {
      // Remove any non-numeric characters except decimal and minus
      const cleaned = inputValue.replace(/[^0-9.-]/g, "");
      newValue = parseFloat(cleaned);
    }

    if (!isNaN(newValue)) {
      // Clamp to min/max
      newValue = Math.min(max, Math.max(min, newValue));
      onChange(newValue);
    }

    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleInputSubmit();
    } else if (e.key === "Escape") {
      setIsEditing(false);
    }
  };

  // Handle slider change
  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(parseFloat(e.target.value));
  };

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-2">
        {label && (
          <label className="text-sm font-medium text-gray-400">{label}</label>
        )}
        {isEditing ? (
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={handleInputChange}
            onBlur={handleInputSubmit}
            onKeyDown={handleKeyDown}
            className="w-24 px-2 py-0.5 text-sm font-medium text-white text-right bg-gray-700 border border-emerald-500 rounded focus:outline-none focus:ring-1 focus:ring-emerald-500"
          />
        ) : (
          <button
            onClick={handleValueClick}
            className="text-sm font-medium text-white hover:text-emerald-400 hover:underline cursor-text transition-colors"
            title="Click to edit"
          >
            {getDisplayValue()}
          </button>
        )}
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={handleSliderChange}
        className="
          w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer
          [&::-webkit-slider-thumb]:appearance-none
          [&::-webkit-slider-thumb]:w-4
          [&::-webkit-slider-thumb]:h-4
          [&::-webkit-slider-thumb]:bg-emerald-500
          [&::-webkit-slider-thumb]:rounded-full
          [&::-webkit-slider-thumb]:cursor-pointer
          [&::-webkit-slider-thumb]:transition-all
          [&::-webkit-slider-thumb]:hover:bg-emerald-400
          [&::-webkit-slider-thumb]:hover:scale-110
          [&::-moz-range-thumb]:w-4
          [&::-moz-range-thumb]:h-4
          [&::-moz-range-thumb]:bg-emerald-500
          [&::-moz-range-thumb]:border-0
          [&::-moz-range-thumb]:rounded-full
          [&::-moz-range-thumb]:cursor-pointer
        "
      />
    </div>
  );
}
