'use client';

import { Check } from 'lucide-react';

interface ProgressCheckboxProps {
  label: string;
  checked: boolean;
  onChange: () => void;
}

export default function ProgressCheckbox({ label, checked, onChange }: ProgressCheckboxProps) {
  return (
    <button
      onClick={onChange}
      className={`w-full flex items-center gap-4 p-4 rounded-2xl border transition-all text-left ${
        checked
          ? 'bg-accent-light border-accent/30 shadow-sm'
          : 'bg-white border-gray-100 hover:border-gray-200'
      }`}
    >
      <div
        className={`flex-shrink-0 w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all ${
          checked
            ? 'bg-accent border-accent'
            : 'border-gray-300 bg-white'
        }`}
      >
        {checked && <Check size={14} className="text-white" strokeWidth={3} />}
      </div>
      <span className={`text-sm font-medium ${checked ? 'text-accent-dark' : 'text-gray-700'}`}>
        {label}
      </span>
    </button>
  );
}
