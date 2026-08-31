// Web Speech API 기반 고품질 영어 TTS(발음 듣기) 서비스
class TTSService {
  constructor() {
    this.synth = window.speechSynthesis;
    this.voices = [];
    this.rate = 0.9; // 기본 속도 (학생 학습용으로 살짝 또렷하게)
    this.pitch = 1.0;
    this.lang = 'en-US';
    this.isSpeaking = false;
    this.initVoices();
  }

  initVoices() {
    if (!this.synth) return;
    const updateVoices = () => {
      this.voices = this.synth.getVoices().filter(v => v.lang.startsWith('en'));
    };
    updateVoices();
    if (speechSynthesis.onvoiceschanged !== undefined) {
      speechSynthesis.onvoiceschanged = updateVoices;
    }
  }

  setRate(rate) {
    this.rate = Math.max(0.5, Math.min(1.5, rate));
  }

  setLang(lang) {
    this.lang = lang; // 'en-US' or 'en-GB'
  }

  speak(text, onEnd = null) {
    if (!this.synth) {
      console.warn('SpeechSynthesis is not supported on this browser.');
      if (onEnd) onEnd();
      return;
    }

    // 기존 발음 중지
    this.synth.cancel();

    if (!text || text.trim() === '') {
      if (onEnd) onEnd();
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text.trim());
    utterance.rate = this.rate;
    utterance.pitch = this.pitch;
    utterance.lang = this.lang;

    // 선호하는 영미권 목소리 탐색 (Google US English, Samantha, Daniel 등)
    if (this.voices.length > 0) {
      const preferredVoice = this.voices.find(v => 
        (this.lang === 'en-US' && (v.name.includes('Google') || v.name.includes('Natural') || v.name.includes('Samantha') || v.name.includes('Zira') || v.name.includes('US'))) ||
        (this.lang === 'en-GB' && (v.name.includes('Daniel') || v.name.includes('George') || v.name.includes('UK')))
      ) || this.voices[0];
      
      if (preferredVoice) {
        utterance.voice = preferredVoice;
      }
    }

    utterance.onstart = () => {
      this.isSpeaking = true;
    };

    utterance.onend = () => {
      this.isSpeaking = false;
      if (onEnd) onEnd();
    };

    utterance.onerror = (e) => {
      console.warn('TTS playback notice:', e);
      this.isSpeaking = false;
      if (onEnd) onEnd();
    };

    this.synth.speak(utterance);
  }

  stop() {
    if (this.synth) {
      this.synth.cancel();
      this.isSpeaking = false;
    }
  }
}

export const tts = new TTSService();
