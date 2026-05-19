import { useEffect, useMemo, useRef, useState } from 'react';

type WaveType = 'sine' | 'square' | 'sawtooth' | 'triangle';

interface ToneStep {
  at: number;
  duration: number;
  frequency: number;
  volume?: number;
  type?: WaveType;
}

function createTonePattern(kind: 'tap' | 'roll' | 'success' | 'fail' | 'upgrade' | 'tick' | 'countdown'): ToneStep[] {
  switch (kind) {
    case 'roll':
      return [
        { at: 0, duration: 0.08, frequency: 280, volume: 0.05, type: 'triangle' },
        { at: 0.08, duration: 0.08, frequency: 360, volume: 0.06, type: 'triangle' },
        { at: 0.16, duration: 0.1, frequency: 460, volume: 0.07, type: 'square' }
      ];
    case 'success':
      return [
        { at: 0, duration: 0.08, frequency: 420, volume: 0.06, type: 'square' },
        { at: 0.08, duration: 0.1, frequency: 560, volume: 0.07, type: 'square' },
        { at: 0.18, duration: 0.14, frequency: 700, volume: 0.08, type: 'triangle' }
      ];
    case 'fail':
      return [
        { at: 0, duration: 0.14, frequency: 280, volume: 0.05, type: 'sawtooth' },
        { at: 0.14, duration: 0.16, frequency: 210, volume: 0.05, type: 'square' }
      ];
    case 'upgrade':
      return [
        { at: 0, duration: 0.08, frequency: 392, volume: 0.05, type: 'triangle' },
        { at: 0.08, duration: 0.08, frequency: 523, volume: 0.06, type: 'triangle' },
        { at: 0.16, duration: 0.1, frequency: 659, volume: 0.07, type: 'triangle' },
        { at: 0.26, duration: 0.16, frequency: 784, volume: 0.08, type: 'square' }
      ];
    case 'tick':
      return [{ at: 0, duration: 0.06, frequency: 880, volume: 0.04, type: 'square' }];
    case 'countdown':
      return [
        { at: 0, duration: 0.05, frequency: 960, volume: 0.04, type: 'square' },
        { at: 0.06, duration: 0.05, frequency: 720, volume: 0.04, type: 'square' },
        { at: 0.12, duration: 0.06, frequency: 1040, volume: 0.05, type: 'triangle' }
      ];
    case 'tap':
    default:
      return [
        { at: 0, duration: 0.05, frequency: 480, volume: 0.04, type: 'square' },
        { at: 0.05, duration: 0.06, frequency: 620, volume: 0.05, type: 'triangle' }
      ];
  }
}

export function useArcadeAudio() {
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const contextRef = useRef<AudioContext | null>(null);
  const lastAnnouncementRef = useRef<string>('');

  const getAudioContext = () => {
    if (typeof window === 'undefined') {
      return null;
    }

    const AudioCtor =
      window.AudioContext ??
      (window as Window & typeof globalThis & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtor) {
      return null;
    }

    if (!contextRef.current) {
      contextRef.current = new AudioCtor();
    }

    if (contextRef.current.state === 'suspended') {
      void contextRef.current.resume();
    }

    return contextRef.current;
  };

  const playPattern = (pattern: ToneStep[]) => {
    if (!audioEnabled) {
      return;
    }

    const audioContext = getAudioContext();
    if (!audioContext) {
      return;
    }

    const startTime = audioContext.currentTime + 0.01;

    pattern.forEach((step) => {
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();

      oscillator.type = step.type ?? 'square';
      oscillator.frequency.setValueAtTime(step.frequency, startTime + step.at);
      gain.gain.setValueAtTime(0.0001, startTime + step.at);
      gain.gain.exponentialRampToValueAtTime(step.volume ?? 0.05, startTime + step.at + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + step.at + step.duration);

      oscillator.connect(gain);
      gain.connect(audioContext.destination);
      oscillator.start(startTime + step.at);
      oscillator.stop(startTime + step.at + step.duration + 0.03);
    });
  };

  const announce = (text: string, key?: string) => {
    if (!voiceEnabled || typeof window === 'undefined' || !window.speechSynthesis) {
      return;
    }

    const announcementKey = key ?? text;
    if (lastAnnouncementRef.current === announcementKey) {
      return;
    }

    lastAnnouncementRef.current = announcementKey;
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'zh-CN';
    utterance.rate = 1.05;
    utterance.pitch = 1.06;
    utterance.volume = 0.92;
    window.speechSynthesis.speak(utterance);
  };

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }

      if (contextRef.current) {
        void contextRef.current.close();
        contextRef.current = null;
      }
    };
  }, []);

  return useMemo(
    () => ({
      audioEnabled,
      voiceEnabled,
      toggleAudio: () => setAudioEnabled((value) => !value),
      toggleVoice: () => setVoiceEnabled((value) => !value),
      playTap: () => playPattern(createTonePattern('tap')),
      playRoll: () => playPattern(createTonePattern('roll')),
      playSuccess: () => playPattern(createTonePattern('success')),
      playFail: () => playPattern(createTonePattern('fail')),
      playUpgrade: () => playPattern(createTonePattern('upgrade')),
      playTick: () => playPattern(createTonePattern('tick')),
      playCountdown: () => playPattern(createTonePattern('countdown')),
      announce
    }),
    [audioEnabled, voiceEnabled]
  );
}
