# Speech to Text 

Una aplicación web moderna y minimalista construida con Next.js para convertir archivos de audio en texto.

## Características

- Interfaz de usuario moderna e intuitiva
- Soporte para múltiples formatos de audio
- Conversión precisa de voz a texto usando la API de AssemblyAI
- Descarga de resultados en formato TXT o DOCX
- Diseño responsive adaptado a diferentes dispositivos

## Tecnologías utilizadas

- Next.js 15.2.3
- React 19
- Tailwind CSS
- AssemblyAI API para transcripción
- TypeScript

## Cómo usar

1. Arrastra o selecciona un archivo de audio (MP3, WAV, etc.)
2. Espera a que se complete la transcripción
3. Visualiza el texto resultante
4. Descarga el resultado en formato TXT o DOCX

## Desarrollo local

Para ejecutar este proyecto localmente:

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador para ver la aplicación.

## Variables de entorno

Para usar esta aplicación, necesitas configurar la API key de AssemblyAI:

- `NEXT_PUBLIC_ASSEMBLYAI_API_KEY`: Tu clave de API de AssemblyAI

## Licencia

[MIT](https://choosealicense.com/licenses/mit/)
