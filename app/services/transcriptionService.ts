import { AssemblyAI } from 'assemblyai';
import { ASSEMBLYAI_API_KEY } from '../utils/env';

const client = new AssemblyAI({
  apiKey: ASSEMBLYAI_API_KEY,
});

export type TranscriptionResult = {
  text: string;
  success: boolean;
  error?: string;
}

// Función para esperar un tiempo determinado
const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const transcribeAudio = async (file: File): Promise<TranscriptionResult> => {
  try {
    // Convertir el archivo en forma que AssemblyAI pueda procesar
    const formData = new FormData();
    formData.append('file', file);

    // Subir el archivo primero para obtener una URL
    const uploadResponse = await fetch('https://api.assemblyai.com/v2/upload', {
      method: 'POST',
      headers: {
        'authorization': ASSEMBLYAI_API_KEY
      },
      body: formData
    });

    if (!uploadResponse.ok) {
      throw new Error('Error al subir el archivo');
    }

    const uploadResult = await uploadResponse.json();
    const audioUrl = uploadResult.upload_url;

    // Iniciar trabajo de transcripción
    const transcriptionResponse = await fetch('https://api.assemblyai.com/v2/transcript', {
      method: 'POST',
      headers: {
        'authorization': ASSEMBLYAI_API_KEY,
        'content-type': 'application/json'
      },
      body: JSON.stringify({
        audio_url: audioUrl,
        language_code: 'es' // Asumimos español, pero podríamos hacerlo configurable
      })
    });

    if (!transcriptionResponse.ok) {
      throw new Error('Error al iniciar la transcripción');
    }

    const transcriptionJob = await transcriptionResponse.json();
    const transcriptId = transcriptionJob.id;

    // Polling - Esperar hasta que la transcripción esté completa
    let transcript = null;
    let status = 'processing';
    
    while (status !== 'completed' && status !== 'error') {
      // Esperar 3 segundos entre cada consulta
      await sleep(3000);
      
      // Verificar estado de la transcripción
      const statusResponse = await fetch(`https://api.assemblyai.com/v2/transcript/${transcriptId}`, {
        method: 'GET',
        headers: {
          'authorization': ASSEMBLYAI_API_KEY
        }
      });
      
      if (!statusResponse.ok) {
        throw new Error('Error al consultar el estado de la transcripción');
      }
      
      transcript = await statusResponse.json();
      status = transcript.status;
      
      if (status === 'error') {
        throw new Error(`Error en AssemblyAI: ${transcript.error}`);
      }
    }

    // La transcripción está completa
    return {
      text: transcript?.text || '',
      success: true,
    };
  } catch (error) {
    console.error('Error en transcripción:', error);
    return {
      text: '',
      success: false,
      error: error instanceof Error ? error.message : 'Error desconocido'
    };
  }
};
