// Sound effects manager for the Sudoku game
class SoundManager {
  constructor() {
    this.muted = false;
    this.audioContext = null;
    this.initialized = false;
  }

  init() {
    if (this.initialized) return;
    try {
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
      this.initialized = true;
    } catch (e) {
      console.warn('Audio not supported');
    }
  }

  setMuted(muted) {
    this.muted = muted;
  }

  isMuted() {
    return this.muted;
  }

  playTone(frequency, duration, type = 'sine', volume = 0.15) {
    if (this.muted || !this.audioContext) return;
    this.init();
    
    const osc = this.audioContext.createOscillator();
    const gain = this.audioContext.createGain();
    
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, this.audioContext.currentTime);
    
    gain.gain.setValueAtTime(volume, this.audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + duration);
    
    osc.connect(gain);
    gain.connect(this.audioContext.destination);
    
    osc.start(this.audioContext.currentTime);
    osc.stop(this.audioContext.currentTime + duration);
  }

  playClick() {
    this.init();
    this.playTone(800, 0.08, 'sine', 0.1);
  }

  playNumber() {
    this.init();
    this.playTone(600, 0.1, 'triangle', 0.12);
  }

  playError() {
    this.init();
    this.playTone(200, 0.15, 'sawtooth', 0.08);
    setTimeout(() => this.playTone(150, 0.2, 'sawtooth', 0.06), 100);
  }

  playSuccess() {
    this.init();
    const notes = [523, 659, 784, 1047];
    notes.forEach((freq, i) => {
      setTimeout(() => this.playTone(freq, 0.2, 'sine', 0.12), i * 120);
    });
  }
}

const soundManager = new SoundManager();
export default soundManager;