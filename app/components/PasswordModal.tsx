import React, { useState } from 'react';

type PasswordModalProps = {
  onSubmit: (password: string) => void;
  onCancel: () => void;
  fileName: string;
};

const PasswordModal: React.FC<PasswordModalProps> = ({ onSubmit, onCancel, fileName }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (password === '6302R') {
      onSubmit(password);
    } else {
      setError(true);
      setTimeout(() => setError(false), 3000);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="card p-6 max-w-md w-full relative overflow-hidden">
        {/* Elementos decorativos de fondo */}
        <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-[rgba(88,166,255,0.05)] blur-2xl"></div>
        
        <div className="relative z-10">
          <h3 className="text-xl font-semibold mb-4">Verificación de seguridad</h3>
          
          <div className="mb-4 p-3 bg-[rgba(0,0,0,0.2)] rounded-lg border border-[rgba(255,255,255,0.05)]">
            <span className="block text-sm text-gray-400 mb-1">Archivo seleccionado:</span>
            <span className="text-[rgba(88,166,255,0.9)] font-medium">{fileName}</span>
          </div>
          
          <p className="text-gray-300 mb-4">
            Ingresa la contraseña para iniciar la transcripción
          </p>
          
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full bg-[rgba(0,0,0,0.3)] border ${error ? 'border-[rgb(248,113,113)]' : 'border-[rgba(255,255,255,0.1)]'} rounded-lg p-3 text-white focus:outline-none focus:border-[rgba(88,166,255,0.5)]`}
                placeholder="Contraseña"
                autoFocus
              />
              {error && (
                <p className="text-[rgb(248,113,113)] text-sm mt-2">
                  Contraseña incorrecta. Intenta nuevamente.
                </p>
              )}
            </div>
            
            <div className="flex justify-between gap-3">
              <button
                type="button"
                onClick={onCancel}
                className="btn-secondary flex-1"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="btn-primary flex-1"
              >
                Confirmar
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default PasswordModal;
