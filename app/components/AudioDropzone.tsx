import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';

type AudioDropzoneProps = {
  onFileAccepted: (file: File) => void;
  isProcessing: boolean;
};

const AudioDropzone: React.FC<AudioDropzoneProps> = ({ onFileAccepted, isProcessing }) => {
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      setErrorMessage(null);
      
      if (acceptedFiles.length === 0) {
        return;
      }

      const file = acceptedFiles[0];
      
      // Verificar si es un archivo de audio
      if (!file.type.startsWith('audio/')) {
        setErrorMessage('Por favor sube un archivo de audio válido');
        return;
      }

      onFileAccepted(file);
    },
    [onFileAccepted]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    disabled: isProcessing,
    accept: {
      'audio/*': []
    },
    maxFiles: 1,
  });

  return (
    <div 
      {...getRootProps()} 
      className={`
        dropzone flex flex-col items-center justify-center text-center
        ${isDragActive ? 'border-[rgba(88,166,255,0.7)] bg-[rgba(88,166,255,0.05)]' : 'border-[rgba(255,255,255,0.15)]'} 
        ${isProcessing ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
      `}
    >
      <input {...getInputProps()} />
      
      <div className="mb-5 relative">
        <div className={`absolute inset-0 bg-[rgba(88,166,255,0.2)] rounded-full blur-md ${isDragActive ? 'opacity-100' : 'opacity-0'} transition-opacity`}></div>
        <svg 
          width="56" 
          height="56" 
          viewBox="0 0 24 24" 
          strokeWidth="1.5" 
          fill="none" 
          className={`relative z-10 mx-auto text-white transition-transform ${isDragActive ? 'scale-110' : 'scale-100'}`}
        >
          <path d="M12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
          <path d="M8 12L12 8M12 8L16 12M12 8V16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
        </svg>
      </div>

      {isDragActive ? (
        <p className="text-xl font-medium mb-2 text-[rgb(88,166,255)]">
          Suelta el archivo aquí
        </p>
      ) : (
        <>
          <p className="text-xl font-medium mb-2">
            Haz clic para seleccionar o arrastra y suelta
          </p>
          <p className="text-sm text-gray-400 mb-1 flex items-center gap-1">
            <span className="inline-block w-3 h-3 rounded-full bg-[rgba(88,166,255,0.5)]"></span>
            Audio (MP3, WAV, M4A, etc.) | Máx. 20MB
          </p>
        </>
      )}

      {errorMessage && (
        <div className="mt-4 p-3 bg-red-500/10 text-red-400 rounded-lg border border-red-900/30 w-full max-w-md">
          <div className="flex items-center">
            <svg className="w-4 h-4 mr-2 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            <p>{errorMessage}</p>
          </div>
        </div>
      )}

      {isProcessing && (
        <div className="mt-4 flex items-center">
          <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-[rgb(88,166,255)] mr-2"></div>
          <span>Procesando...</span>
        </div>
      )}
    </div>
  );
};

export default AudioDropzone;
