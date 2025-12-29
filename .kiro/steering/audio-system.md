---
inclusion: manual
---

# Audio System Guide - Hướng dẫn Hệ thống Âm thanh

## 🔊 Tổng quan hệ thống âm thanh

Game sử dụng **Web Audio API** để tạo ra âm thanh sinh động và tương tác, giúp tăng cường trải nghiệm chơi game cho trẻ em.

## 🎵 Cấu trúc AudioManager

### Class AudioManager:
```javascript
// Trong js/audio.js
class AudioManager {
  constructor() {
    this.audioContext = null;
    this.masterVolume = 0.3;
    this.init();
  }

  init() {
    try {
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
    } catch (error) {
      console.log('Web Audio API not supported');
    }
  }
}
```

### Khởi tạo Audio Context:
- Sử dụng Web Audio API hiện đại
- Fallback cho webkit browsers
- Error handling khi không hỗ trợ

## 🎼 Các loại âm thanh trong game

### 1. 🎯 Âm thanh Drag & Drop

#### Bắt đầu kéo:
```javascript
playDragStart() {
  this.playSound(400, 0.1, 'sine');
}
```
- **Frequency**: 400Hz (âm trung bình)
- **Duration**: 0.1s (ngắn gọn)
- **Type**: Sine wave (êm ái)

#### Hover trên habitat:
```javascript
playHover() {
  this.playSound(600, 0.05, 'triangle');
}
```
- **Frequency**: 600Hz (cao hơn một chút)
- **Duration**: 0.05s (rất ngắn)
- **Type**: Triangle wave (mềm mại)

#### Hover trên habitat (đặc biệt):
```javascript
playHabitatHover() {
  this.playSound(500, 0.08, 'sine');
}
```

### 2. ✅ Âm thanh phản hồi

#### Thả đúng - Tiếng vỗ tay:
```javascript
playSuccess() {
  // Tạo tiếng vỗ tay bằng white noise
  const duration = 0.3;
  const bufferSize = this.audioContext.sampleRate * duration;
  const buffer = this.audioContext.createBuffer(1, bufferSize, this.audioContext.sampleRate);
  const output = buffer.getChannelData(0);
  
  for (let i = 0; i < bufferSize; i++) {
    output[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.1));
  }
  
  // Phát âm thanh với envelope
  const source = this.audioContext.createBufferSource();
  const gainNode = this.audioContext.createGain();
  
  source.buffer = buffer;
  source.connect(gainNode);
  gainNode.connect(this.audioContext.destination);
  
  // Envelope cho tiếng vỗ tay
  gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
  gainNode.gain.linearRampToValueAtTime(this.masterVolume * 0.8, this.audioContext.currentTime + 0.01);
  gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration);
  
  source.start();
}
```

#### Thả sai:
```javascript
playError() {
  // Âm thanh khuyến khích, không harsh
  this.playSound(300, 0.2, 'triangle');
  setTimeout(() => {
    this.playSound(350, 0.2, 'triangle');
  }, 100);
}
```

### 3. 🎨 Âm thanh chế độ tự do

#### Free mode drop:
```javascript
playFreeMode() {
  // Âm thanh vui tươi, tích cực
  this.playSound(500, 0.15, 'sine');
  setTimeout(() => {
    this.playSound(600, 0.15, 'sine');
  }, 50);
  setTimeout(() => {
    this.playSound(700, 0.15, 'sine');
  }, 100);
}
```

### 4. 🏆 Âm thanh hoàn thành

#### Victory - Chế độ học tập:
```javascript
playVictory() {
  // Giai điệu chiến thắng
  const notes = [523, 659, 784, 1047]; // C5, E5, G5, C6
  notes.forEach((freq, index) => {
    setTimeout(() => {
      this.playSound(freq, 0.4, 'sine');
    }, index * 150);
  });
}
```

#### Victory Applause - Chế độ tự do:
```javascript
playVictoryApplause() {
  // Tiếng vỗ tay kéo dài
  for (let i = 0; i < 5; i++) {
    setTimeout(() => {
      this.playSuccess();
    }, i * 200);
  }
}
```

### 5. 🔄 Âm thanh hệ thống

#### Reset game:
```javascript
playReset() {
  this.playSound(400, 0.2, 'square');
}
```

## 🎛️ Core Audio Functions

### Hàm tạo âm thanh cơ bản:
```javascript
playSound(frequency, duration, type = 'sine') {
  if (!this.audioContext) return;
  
  try {
    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(this.audioContext.destination);
    
    oscillator.frequency.setValueAtTime(frequency, this.audioContext.currentTime);
    oscillator.type = type;
    
    // Envelope để tránh click sounds
    gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
    gainNode.gain.linearRampToValueAtTime(this.masterVolume, this.audioContext.currentTime + 0.01);
    gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration);
    
    oscillator.start();
    oscillator.stop(this.audioContext.currentTime + duration);
  } catch (error) {
    console.log('Audio playback error:', error);
  }
}
```

### Các loại waveform:
- **sine**: Âm thanh mềm mại, êm ái
- **triangle**: Âm thanh ấm áp, tự nhiên
- **square**: Âm thanh sắc nét, rõ ràng
- **sawtooth**: Âm thanh sắc, có cá tính

## 🎚️ Volume Control

### Master Volume:
```javascript
constructor() {
  this.masterVolume = 0.3; // 30% volume
}
```

### Dynamic Volume:
```javascript
// Âm thanh quan trọng to hơn
gainNode.gain.linearRampToValueAtTime(this.masterVolume * 0.8, ...); // Success
gainNode.gain.linearRampToValueAtTime(this.masterVolume * 0.5, ...); // Hover
```

## 🔧 Audio Context Management

### Khởi tạo:
```javascript
init() {
  try {
    this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
  } catch (error) {
    console.log('Web Audio API not supported');
  }
}
```

### Resume Context (cho mobile):
```javascript
// Trong game events, resume audio context nếu cần
if (this.audioContext && this.audioContext.state === 'suspended') {
  this.audioContext.resume();
}
```

## 📱 Mobile Audio Considerations

### iOS Safari Issues:
- Audio context bị suspend ban đầu
- Cần user interaction để activate
- Resume context trong touch events

### Android Chrome:
- Tương đối ổn định
- Cần kiểm tra autoplay policy

### Solution:
```javascript
// Trong touch/click events
resumeAudioContext() {
  if (this.audioContext && this.audioContext.state === 'suspended') {
    this.audioContext.resume().then(() => {
      console.log('Audio context resumed');
    });
  }
}
```

## 🎵 Advanced Audio Features

### 1. Envelope Shaping:
```javascript
// ADSR Envelope
gainNode.gain.setValueAtTime(0, currentTime); // Attack start
gainNode.gain.linearRampToValueAtTime(maxVolume, currentTime + attackTime); // Attack
gainNode.gain.linearRampToValueAtTime(sustainVolume, currentTime + attackTime + decayTime); // Decay
gainNode.gain.setValueAtTime(sustainVolume, currentTime + attackTime + decayTime + sustainTime); // Sustain
gainNode.gain.exponentialRampToValueAtTime(0.01, currentTime + totalDuration); // Release
```

### 2. Frequency Modulation:
```javascript
// Tạo hiệu ứng vibrato
const lfo = this.audioContext.createOscillator();
const lfoGain = this.audioContext.createGain();

lfo.frequency.setValueAtTime(5, this.audioContext.currentTime); // 5Hz vibrato
lfoGain.gain.setValueAtTime(10, this.audioContext.currentTime); // 10Hz depth

lfo.connect(lfoGain);
lfoGain.connect(oscillator.frequency);
```

### 3. Filter Effects:
```javascript
// Low-pass filter cho âm thanh mềm mại hơn
const filter = this.audioContext.createBiquadFilter();
filter.type = 'lowpass';
filter.frequency.setValueAtTime(1000, this.audioContext.currentTime);

oscillator.connect(filter);
filter.connect(gainNode);
```

## 🎼 Sound Design Principles

### 1. Child-Friendly:
- Tần số không quá cao (tránh harsh sounds)
- Volume vừa phải (không gây giật mình)
- Âm thanh tích cực, khuyến khích

### 2. Feedback Clarity:
- Âm thanh đúng khác biệt rõ với âm thanh sai
- Immediate feedback (không delay)
- Consistent sound mapping

### 3. Emotional Design:
- Success sounds: Vui tươi, tích cực
- Error sounds: Nhẹ nhàng, khuyến khích
- Hover sounds: Subtle, không phiền nhiễu

## 🔊 Audio Performance

### Optimization:
```javascript
// Reuse oscillators khi có thể
// Cleanup audio nodes sau khi dùng
oscillator.onended = () => {
  oscillator.disconnect();
  gainNode.disconnect();
};
```

### Memory Management:
- Disconnect audio nodes sau khi sử dụng
- Không tạo quá nhiều audio context
- Cleanup trong page unload

## 🧪 Testing Audio

### Cross-browser Testing:
- Chrome: Full Web Audio API support
- Firefox: Good support
- Safari: Cần resume context
- Mobile browsers: Autoplay restrictions

### Testing Checklist:
- [ ] All sounds play correctly
- [ ] Volume levels appropriate
- [ ] No audio artifacts (clicks, pops)
- [ ] Mobile compatibility
- [ ] Performance impact minimal

## 🎚️ Customization Options

### Adding New Sounds:
```javascript
// Trong AudioManager class
playNewSound() {
  // Custom sound logic
  this.playSound(frequency, duration, type);
}
```

### Sound Themes:
```javascript
// Different sound sets
const soundThemes = {
  default: { success: 400, error: 300 },
  happy: { success: 500, error: 350 },
  calm: { success: 300, error: 250 }
};
```

### User Preferences:
```javascript
// Volume control
setMasterVolume(volume) {
  this.masterVolume = Math.max(0, Math.min(1, volume));
}

// Mute functionality
toggleMute() {
  this.isMuted = !this.isMuted;
}
```

## 🎵 Future Enhancements

### Possible Additions:
1. **Animal Sounds**: Thêm tiếng kêu của từng con vật
2. **Background Music**: Nhạc nền nhẹ nhàng
3. **Sound Effects**: Hiệu ứng âm thanh cho animations
4. **Voice Narration**: Hướng dẫn bằng giọng nói
5. **Multilingual Audio**: Hỗ trợ nhiều ngôn ngữ

### Implementation Ideas:
```javascript
// Animal sounds
playAnimalSound(animalType) {
  const animalSounds = {
    chicken: () => this.playSound(800, 0.2, 'square'),
    duck: () => this.playSound(400, 0.3, 'triangle'),
    cat: () => this.playSound(600, 0.25, 'sine')
  };
  
  if (animalSounds[animalType]) {
    animalSounds[animalType]();
  }
}
```

## 📚 Web Audio API Resources

### Documentation:
- [MDN Web Audio API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API)
- [Web Audio API Specification](https://www.w3.org/TR/webaudio/)

### Tools:
- [Web Audio Playground](https://webaudioplayground.appspot.com/)
- [Tone.js](https://tonejs.github.io/) - Advanced audio library

### Best Practices:
- Always handle audio context state
- Provide user controls for audio
- Test on multiple devices and browsers
- Consider accessibility (hearing impaired users)