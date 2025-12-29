// Audio System - Quản lý âm thanh cho game
class AudioManager {
  constructor() {
    this.audioContext = null;
    this.isSupported = true;
    this.init();
  }

  init() {
    try {
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
    } catch (e) {
      console.log('Audio not supported');
      this.isSupported = false;
    }
  }

  playSound(frequency, duration, type = 'sine') {
    if (!this.isSupported || !this.audioContext) return;
    
    try {
      const oscillator = this.audioContext.createOscillator();
      const gainNode = this.audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(this.audioContext.destination);
      
      oscillator.frequency.value = frequency;
      oscillator.type = type;
      
      gainNode.gain.setValueAtTime(0.3, this.audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration);
      
      oscillator.start(this.audioContext.currentTime);
      oscillator.stop(this.audioContext.currentTime + duration);
    } catch (e) {
      console.log('Error playing sound:', e);
    }
  }

  // Tiếng vỗ tay sinh động
  playApplause() {
    if (!this.isSupported) return;
    
    // Tạo nhiều âm thanh vỗ tay chồng lên nhau
    for (let i = 0; i < 8; i++) {
      setTimeout(() => {
        // Âm thanh vỗ tay (noise burst)
        this.playSound(200 + Math.random() * 100, 0.1, 'sawtooth');
        this.playSound(150 + Math.random() * 50, 0.08, 'square');
      }, i * 100);
    }
    
    // Thêm âm thanh "clap" bằng white noise simulation
    for (let i = 0; i < 5; i++) {
      setTimeout(() => {
        this.playSound(300 + Math.random() * 200, 0.05, 'sawtooth');
      }, i * 150 + 50);
    }
  }

  // Tiếng vỗ tay khi hoàn thành
  playVictoryApplause() {
    if (!this.isSupported) return;
    
    // Vỗ tay dài và nhiều hơn
    for (let i = 0; i < 15; i++) {
      setTimeout(() => {
        this.playSound(180 + Math.random() * 120, 0.12, 'sawtooth');
        this.playSound(120 + Math.random() * 80, 0.1, 'square');
      }, i * 80);
    }
    
    // Thêm tiếng hoan hô
    setTimeout(() => {
      for (let i = 0; i < 3; i++) {
        setTimeout(() => {
          this.playSound(400 + i * 100, 0.3, 'sine');
        }, i * 200);
      }
    }, 500);
  }

  // Âm thanh thành công
  playSuccess() {
    this.playSound(659, 0.2);
    setTimeout(() => this.playSound(784, 0.2), 100);
    setTimeout(() => this.playSound(880, 0.3), 200);
    setTimeout(() => this.playApplause(), 300);
  }

  // Âm thanh chiến thắng
  playVictory() {
    this.playSound(523, 0.3);
    setTimeout(() => this.playSound(659, 0.3), 200);
    setTimeout(() => this.playSound(784, 0.3), 400);
    setTimeout(() => this.playSound(1047, 0.5), 600);
    setTimeout(() => this.playVictoryApplause(), 800);
  }

  // Âm thanh sai
  playError() {
    this.playSound(220, 0.3, 'sawtooth');
  }

  // Âm thanh khi bắt đầu kéo
  playDragStart() {
    this.playSound(440, 0.1);
  }

  // Âm thanh khi hover
  playHover() {
    this.playSound(523, 0.05);
  }

  // Âm thanh reset
  playReset() {
    this.playSound(440, 0.2);
  }

  // Âm thanh hover habitat
  playHabitatHover() {
    this.playSound(330, 0.05);
  }

  // Âm thanh vui vẻ cho chế độ tự do
  playFreeMode() {
    this.playSound(659, 0.2);
    setTimeout(() => this.playSound(784, 0.2), 100);
  }
}

// Export audio manager instance
const audioManager = new AudioManager();