
import { useState, useRef, useCallback } from 'react';
import { GoogleGenAI, Modality } from "@google/genai";
import { decode, decodeAudioData } from '../utils/audio';

const AudioContext = window.AudioContext || (window as any).webkitAudioContext;

export type TTSStatus = 'idle' | 'loading' | 'speaking';

export const useGeminiTTS = () => {
  const [ttsStatus, setTtsStatus] = useState<TTSStatus>('idle');
  const [error, setError] = useState<string | null>(null);
  const audioCache = useRef<Record<string, AudioBuffer>>({});
  
  // Use a ref to check the current status inside callbacks without making them unstable
  const ttsStatusRef = useRef(ttsStatus);
  ttsStatusRef.current = ttsStatus;

  const playAudioBuffer = useCallback((audioBuffer: AudioBuffer) => {
    if (!AudioContext) return;
    const outputAudioContext = new AudioContext({ sampleRate: 24000 });
    const source = outputAudioContext.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(outputAudioContext.destination);
    
    setTtsStatus('speaking');
    source.start();

    source.onended = () => {
      setTtsStatus('idle');
      outputAudioContext.close();
    };
  }, []);
  
  const generateAndCacheAudio = useCallback(async (text: string): Promise<AudioBuffer | null> => {
      if (audioCache.current[text]) {
          return audioCache.current[text];
      }
      
      try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash-preview-tts",
            contents: [{ parts: [{ text }] }],
            config: {
                responseModalities: [Modality.AUDIO],
                speechConfig: {
                    voiceConfig: {
                        prebuiltVoiceConfig: { voiceName: 'Kore' },
                    },
                },
            },
        });

        const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        if (base64Audio && AudioContext) {
            const tempContext = new AudioContext({ sampleRate: 24000 });
            const decodedBytes = decode(base64Audio);
            const audioBuffer = await decodeAudioData(decodedBytes, tempContext, 24000, 1);
            await tempContext.close();
            
            audioCache.current[text] = audioBuffer;
            return audioBuffer;
        } else {
            throw new Error("No audio data received from API.");
        }
      } catch (err) {
        console.error(`Gemini TTS Error generating audio for: "${text}"`, err);
        return null;
      }
  }, []);

  const speak = useCallback(async (text: string) => {
    if (!text || ttsStatusRef.current !== 'idle') return;

    setError(null);

    if (audioCache.current[text]) {
      playAudioBuffer(audioCache.current[text]);
      return;
    }
    
    setTtsStatus('loading');
    const audioBuffer = await generateAndCacheAudio(text);
    if (audioBuffer) {
        playAudioBuffer(audioBuffer);
    } else {
        setError("Failed to generate or cache audio.");
        setTtsStatus('idle');
    }
  }, [generateAndCacheAudio, playAudioBuffer]);

  const precache = useCallback(async (texts: string[]) => {
      console.log("Precaching audio for instructions...");
      const textsToCache = texts.filter(text => !audioCache.current[text]);
      await Promise.allSettled(textsToCache.map(text => generateAndCacheAudio(text)));
      console.log("Precaching complete.");
  }, [generateAndCacheAudio]);


  return { speak, ttsStatus, error, precache };
};
