import React, { useState } from 'react';
import { ChevronRight, ChevronLeft, Terminal, Loader } from 'lucide-react';

const RightPanel = ({ 
  isOpen, 
  onToggle, 
  output, 
}) => {
  // We only have one tab now (Output), so the component is simplified

  return (
    <>
      <div className={`fixed right-0 top-16 bottom-20 w-80 bg-gray-800 border-l border-gray-700 transform transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'} z-10`}>
        
        {/* Panel Header (Simplified to one tab) */}
        <div className="flex border-b border-gray-700">
          <div 
            className="flex-1 flex items-center justify-center space-x-2 px-4 py-3 text-sm font-medium transition-colors text-white bg-gray-700 border-b-2 border-green-500"
          >
            <Terminal className="w-4 h-4" />
            <span>Execution Output</span>
          </div>
        </div>

        {/* Panel Content (Only Output) */}
        <div className="flex-1 overflow-auto p-4">
            <div>
              <h3 className="text-white font-semibold mb-3">Compiler Output</h3>
              <div className="bg-gray-900/50 rounded-lg p-4 min-h-32">
                {output ? (
                  <pre className="text-gray-300 text-sm whitespace-pre-wrap font-mono">
                    {output}
                  </pre>
                ) : (
                  <p className="text-gray-500 text-sm">
                    Run your code to see the output here...
                  </p>
                )}
              </div>
            </div>
        </div>
      </div>

      {/* Toggle Button */}
      <button
        onClick={onToggle}
        className={`fixed right-0 top-1/2 transform -translate-y-1/2 bg-gray-700 hover:bg-gray-600 text-white p-2 rounded-l-lg transition-all duration-300 z-20 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{ right: isOpen ? '320px' : '0' }}
      >
        {isOpen ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
      </button>
    </>
  );
};

export default RightPanel;