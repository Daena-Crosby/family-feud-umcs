// Sound effects using Web Audio API
class SoundManager {
  constructor() {
    this.audioContext = null;
    this.enabled = true;
    this.initAudioContext();
  }

  initAudioContext() {
    try {
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
    } catch (e) {
      console.warn('Web Audio API not supported');
      this.enabled = false;
    }
  }

  playTone(frequency, duration, type = 'sine', volume = 0.3) {
    if (!this.enabled || !this.audioContext) return;

    try {
      const oscillator = this.audioContext.createOscillator();
      const gainNode = this.audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(this.audioContext.destination);

      oscillator.frequency.value = frequency;
      oscillator.type = type;

      gainNode.gain.setValueAtTime(volume, this.audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration);

      oscillator.start(this.audioContext.currentTime);
      oscillator.stop(this.audioContext.currentTime + duration);
    } catch (e) {
      // Silently fail if audio context is not available
    }
  }

  playAnswerReveal() {
    // Upward sweep - success sound
    this.playTone(200, 0.2, 'sine', 0.2);
    setTimeout(() => this.playTone(400, 0.2, 'sine', 0.2), 50);
    setTimeout(() => this.playTone(600, 0.2, 'sine', 0.2), 100);
  }

  playStrike() {
    // Low buzz - error sound
    this.playTone(150, 0.3, 'sawtooth', 0.4);
  }

  playRoundTransition() {
    // Fanfare - multiple tones
    this.playTone(523, 0.15, 'sine', 0.3); // C
    setTimeout(() => this.playTone(659, 0.15, 'sine', 0.3), 100); // E
    setTimeout(() => this.playTone(784, 0.15, 'sine', 0.3), 200); // G
    setTimeout(() => this.playTone(1047, 0.3, 'sine', 0.3), 300); // C
  }

  playTimerWarning() {
    // Beep beep
    this.playTone(800, 0.1, 'square', 0.5);
  }

  playGameOver() {
    // Victory fanfare
    this.playTone(523, 0.2, 'sine', 0.3);
    setTimeout(() => this.playTone(659, 0.2, 'sine', 0.3), 150);
    setTimeout(() => this.playTone(784, 0.2, 'sine', 0.3), 300);
    setTimeout(() => this.playTone(1047, 0.4, 'sine', 0.4), 450);
  }
}

export const soundManager = new SoundManager();
