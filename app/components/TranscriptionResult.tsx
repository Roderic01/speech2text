import React from 'react';
import { saveAs } from 'file-saver';
import { Document, Packer, Paragraph } from 'docx';

type TranscriptionResultProps = {
  text: string;
  fileName: string;
};

const TranscriptionResult: React.FC<TranscriptionResultProps> = ({ text, fileName }) => {
  const baseFileName = fileName.split('.')[0] || 'transcripcion';

  const downloadAsTxt = () => {
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    saveAs(blob, `${baseFileName}.txt`);
  };

  const downloadAsDocx = async () => {
    // Crear un documento DOCX
    const doc = new Document({
      sections: [
        {
          properties: {},
          children: [
            new Paragraph({
              text: text,
            }),
          ],
        },
      ],
    });

    // Generar y descargar el documento
    const buffer = await Packer.toBuffer(doc);
    const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
    saveAs(blob, `${baseFileName}.docx`);
  };

  return (
    <div className="w-full card overflow-hidden">
      <div className="border-b border-[rgba(255,255,255,0.1)] p-5 flex justify-between items-center flex-wrap gap-4">
        <div>
          <h3 className="text-xl font-semibold">Resultado de la transcripción</h3>
          <p className="text-gray-400 text-sm mt-1">
            Archivo original: <span className="text-[rgba(88,166,255,0.8)]">{fileName}</span>
          </p>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={downloadAsTxt}
            className="btn-secondary flex items-center gap-2"
            title="Descargar como TXT"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-gray-300">
              <path d="M12 2v8m0 0l-4-4m4 4l4-4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 12v7a3 3 0 003 3h14a3 3 0 003-3v-7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M9 13H5a2 2 0 010-4h5m9 4h-5a2 2 0 010-4h4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            TXT
          </button>
          <button
            onClick={downloadAsDocx}
            className="btn-primary flex items-center gap-2"
            title="Descargar como DOCX"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M12 2v8m0 0l-4-4m4 4l4-4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 12v7a3 3 0 003 3h14a3 3 0 003-3v-7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M9 13H5a2 2 0 010-4h5m9 4h-5a2 2 0 010-4h4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            DOCX
          </button>
        </div>
      </div>
      <div className="p-5">
        <div className="bg-[rgba(0,0,0,0.2)] p-5 rounded-lg max-h-96 overflow-y-auto border border-[rgba(255,255,255,0.05)] text-gray-200">
          <p className="whitespace-pre-wrap leading-relaxed">{text}</p>
        </div>
      </div>
    </div>
  );
};

export default TranscriptionResult;
