'use client';

import { ALL_CATEGORIES, getCategoryCount } from '../lib/gameData';

interface Props {
  selected: string[];
  onChange: (categories: string[]) => void;
}

export default function CategorySelector({ selected, onChange }: Props) {
  const toggle = (cat: string) => {
    if (selected.includes(cat)) {
      onChange(selected.filter((c) => c !== cat));
    } else {
      onChange([...selected, cat]);
    }
  };

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Categories <span className="text-gray-400">({selected.length} selected)</span>
      </label>
      <div className="border border-gray-200 rounded-lg p-3 grid grid-cols-2 gap-2 max-h-56 overflow-y-auto bg-white">
        {ALL_CATEGORIES.map((cat) => {
          const count = getCategoryCount(cat);
          const checked = selected.includes(cat);
          return (
            <label key={cat} className="flex items-center gap-2 cursor-pointer group">
              <input
                type="checkbox"
                checked={checked}
                onChange={() => toggle(cat)}
                className="w-4 h-4 accent-indigo-600"
              />
              <span className={`text-sm ${checked ? 'text-gray-900' : 'text-gray-500'} group-hover:text-gray-800 transition`}>
                {cat} <span className="text-gray-400">({count})</span>
              </span>
            </label>
          );
        })}
      </div>
    </div>
  );
}
