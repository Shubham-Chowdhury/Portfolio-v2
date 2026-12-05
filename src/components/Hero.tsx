import React from 'react';
import LiquidGlassCluster from './originkit/ui/glass-icon-custom-style-2';

export const Hero: React.FC = () => {
  return (
    <section className="relative w-full h-[100dvh] min-h-[600px] bg-black overflow-hidden flex items-center justify-center">
      
      {/* Full-Screen WebGL Liquid Glass Cluster */}
      <div className="absolute inset-0 w-full h-full">
        <LiquidGlassCluster
          style={{
            minWidth: 0,
            minHeight: 0,
            width: '100%',
            height: '100%',
            background: '#000000',
            touchAction: 'pan-y',
          }}
          backdrop={{
            type: 'Text',
            text: 'SHUBHAM\nCHOWDHURY',
            textColor: '#FFFFFF',
            font: {
              fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
              fontSize: '110px',
              fontWeight: 800,
              lineHeight: 1.05,
              textAlign: 'center',
            },
          }}
          glass={{
            tint: '#FFFFFF',
            frost: 40,
            chromatic: 80,
          }}
          speed={60}
          size={55}
          shape="Torus"
        />
      </div>

    </section>
  );
};
