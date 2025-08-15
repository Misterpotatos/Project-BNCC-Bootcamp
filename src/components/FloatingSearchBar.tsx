import React from 'react';
import { Search, X } from 'lucide-react';

interface FloatingSearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onClear: () => void;
  placeholder?: string;
}

const FloatingSearchBar: React.FC<FloatingSearchBarProps> = ({
  value,
  onChange,
  onClear,
  placeholder = 'Search countries...'
}) => {
  return (
    <div className="fixed top-4 left-1/2 transform -translate-x-1/2 w-11/12 max-w-2xl z-50">
      <div className="relative">
        <div className="absolute inset-0 bg-white/30 backdrop-blur-lg rounded-xl shadow-lg"></div>
        <div className="relative flex items-center bg-white/70 backdrop-blur-sm rounded-xl shadow-inner">
          <Search className="w-5 h-5 ml-4 text-gray-500" />
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className="w-full px-4 py-3 bg-transparent border-none focus:outline-none text-gray-800 placeholder-gray-500"
          />
          {value && (
            <button
              onClick={onClear}
              className="p-2 mr-2 text-gray-500 hover:text-gray-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default FloatingSearchBar;
