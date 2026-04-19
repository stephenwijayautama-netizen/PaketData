import React from "react";

const EmptyState = ({ 
  title = "Data Tidak Ditemukan", 
  message = "Maaf, kami tidak dapat menemukan apa yang Anda cari.",
  onReset,
  icon
}) => {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center bg-white rounded-3xl border-2 border-dashed border-gray-100">
      <div className="bg-blue-50 w-20 h-20 rounded-2xl flex items-center justify-center mb-6 text-blue-500">
        {icon || (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
          </svg>
        )}
      </div>
      <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
      <p className="text-gray-500 max-w-xs">{message}</p>
      {onReset && (
        <button 
          onClick={onReset}
          className="mt-8 px-6 py-2 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors"
        >
          Reset Filter
        </button>
      )}
    </div>
  );
};

export default EmptyState;
