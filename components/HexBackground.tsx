import React from 'react';

export const HexBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0 opacity-20 pointer-events-none overflow-hidden flex flex-wrap gap-2 p-4">
      {Array.from({ length: 50 }).map((_, i) => (
        <div 
          key={i} 
          className="hexagon w-16 h-16 border border-orange-500/30 flex items-center justify-center"
          style={{
            marginLeft: i % 2 === 0 ? '2rem' : '0',
            transform: `scale(${0.8 + Math.random() * 0.4})`
          }}
        >
          <div className="w-full h-full bg-orange-500/10"></div>
        </div>
      ))}
    </div>
  );
};