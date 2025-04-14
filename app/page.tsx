'use client';

import { useState } from 'react';
import AudioDropzone from './components/AudioDropzone';
import TranscriptionResult from './components/TranscriptionResult';
import LoadingIndicator from './components/LoadingIndicator';
import PasswordModal from './components/PasswordModal';
import { transcribeAudio } from './services/transcriptionService';

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [fileName, setFileName] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [transcriptionText, setTranscriptionText] = useState('');
  const [error, setError] = useState('');

  const handleFileAccepted = (file: File) => {
    setError('');
    setSelectedFile(file);
    setFileName(file.name);
    setShowPasswordModal(true);
  };

  const handlePasswordSubmit = async () => {
    if (!selectedFile) return;
    
    setShowPasswordModal(false);
    setIsLoading(true);
    setTranscriptionText('');
    
    try {
      const result = await transcribeAudio(selectedFile);
      
      if (result.success) {
        setTranscriptionText(result.text);
      } else {
        setError(result.error || 'Ocurrió un error durante la transcripción');
      }
    } catch (err) {
      setError('Error inesperado al procesar el archivo');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePasswordCancel = () => {
    setShowPasswordModal(false);
    setSelectedFile(null);
    setFileName('');
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-[#0d1117] to-[#131b2e]">
      {isLoading && <LoadingIndicator fileName={fileName} />}
      {showPasswordModal && (
        <PasswordModal 
          onSubmit={handlePasswordSubmit}
          onCancel={handlePasswordCancel}
          fileName={fileName}
        />
      )}
      
      <header className="py-6 px-6 md:px-12 flex justify-center border-b border-[rgba(255,255,255,0.06)]">
        <div className="container max-w-5xl">
          <h1 className="text-3xl md:text-4xl font-bold text-white">
            Speech to Text <span className="ml-1">🗣️</span>
          </h1>
        </div>
      </header>
      
      <main className="flex-1 py-8 md:py-12 px-6 md:px-12 flex flex-col items-center">
        <div className="container max-w-5xl flex flex-col items-center">
          <div className="text-center mb-12">
            <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
              Convierte fácilmente archivos de audio a texto en formato TXT o DOCX
            </p>
          </div>
          
          <div className="w-full max-w-2xl card p-8 backdrop-blur-sm">
            <AudioDropzone 
              onFileAccepted={handleFileAccepted}
              isProcessing={isLoading || showPasswordModal}
            />
          </div>
          
          {error && (
            <div className="mt-8 p-4 bg-red-500/10 text-red-400 rounded-lg max-w-2xl w-full border border-red-900/30">
              <div className="flex items-start">
                <svg className="w-5 h-5 mr-2 mt-0.5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <p>{error}</p>
              </div>
            </div>
          )}
          
          {transcriptionText && !isLoading && (
            <div className="mt-12 w-full">
              <TranscriptionResult 
                text={transcriptionText} 
                fileName={fileName}
              />
            </div>
          )}
        </div>
      </main>

      <footer className="py-6 px-6 md:px-12 border-t border-[rgba(255,255,255,0.06)]">
        <div className="container max-w-5xl mx-auto text-center">
          <p className="text-sm text-gray-400">
            {new Date().getFullYear()} Speech to Text - Construido con Next.js
          </p>
        </div>
      </footer>
    </div>
  );
}
