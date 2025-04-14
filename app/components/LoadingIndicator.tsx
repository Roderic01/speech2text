import React from 'react';

type LoadingIndicatorProps = {
  fileName?: string;
};

const LoadingIndicator: React.FC<LoadingIndicatorProps> = ({ fileName }) => {
  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="card p-8 backdrop-blur-sm max-w-md w-full relative overflow-hidden">
        {/* Elemento decorativo de fondo */}
        <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-[rgba(88,166,255,0.12)] blur-2xl"></div>
        <div className="absolute -bottom-20 -left-20 w-40 h-40 rounded-full bg-[rgba(88,166,255,0.08)] blur-xl"></div>
        
        {/* Contenido */}
        <div className="relative z-10">
          {/* Spinner */}
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-[rgba(88,166,255,0.1)] rounded-full"></div>
              <div className="absolute top-0 left-0 w-16 h-16 border-4 border-transparent border-t-[rgba(88,166,255,0.8)] rounded-full animate-spin"></div>
            </div>
          </div>
          
          {/* Mensaje */}
          <h3 className="text-xl font-medium text-center mb-3 bg-clip-text text-transparent bg-gradient-to-r from-white to-[#a2c4ff]">
            Transcribiendo audio...
          </h3>
          
          {fileName && (
            <div className="mb-4 text-center p-3 bg-[rgba(0,0,0,0.2)] rounded-lg border border-[rgba(255,255,255,0.05)]">
              <span className="block text-sm text-gray-400 mb-1">Archivo en procesamiento:</span>
              <span className="text-[rgba(88,166,255,0.9)] font-medium">{fileName}</span>
            </div>
          )}
          
          <div className="space-y-2 text-center">
            <p className="text-gray-300 text-sm">
              Este proceso puede tomar algunos minutos dependiendo de la duración del audio.
            </p>
            <p className="text-gray-400 text-xs">
              AssemblyAI está procesando tu archivo para obtener una transcripción completa y precisa.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingIndicator;
