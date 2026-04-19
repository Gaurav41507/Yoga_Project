// src/components/common/SearchBar.jsx
import React from "react";
import { FiSearch } from "react-icons/fi";

/**
 * SearchBar
 * Props:
 *  - value, onChange (value string, onChange(newValue))
 *  - placeholder, buttonLabel, onButtonClick
 */
function SearchBar({ value, onChange, placeholder = "Search", buttonLabel, onButtonClick }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div className="flex items-center bg-white rounded-full px-4 sm:px-5 py-2 shadow-sm w-full sm:max-w-xl border border-gray-100">
        <FiSearch className="text-gray-400 text-lg mr-3 flex-shrink-0" />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full outline-none text-sm text-gray-700 placeholder:text-gray-400 bg-transparent"
        />
      </div>

      {buttonLabel && (
        <div className="w-full sm:w-auto">
          <button
            type="button"
            onClick={onButtonClick}
            className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-emerald-500 text-white text-sm font-medium shadow-sm hover:bg-emerald-600 transition-colors"
          >
            {buttonLabel}
          </button>
        </div>
      )}
    </div>
  );
}

export default SearchBar;
