---
inclusion: manual
---

# Game Modes Guide - Hướng dẫn Chế độ chơi

## 🎯 Tổng quan hai chế độ

Game có hai chế độ chơi được thiết kế để phục vụ mục đích giáo dục khác nhau:

1. **🎮 Chế độ học tập (Learning Mode)**: Kiểm tra kiến thức, chấm điểm
2. **🎨 Chế độ tự do (Free Mode)**: Khuyến khích sáng tạo, không áp lực

## 🎮 Chế độ học tập (Learning Mode)

### Mục đích:
- Kiểm tra kiến thức về môi trường sống của con vật
- Giúp trẻ học và ghi nhớ thông tin chính xác
- Tạo động lực thông qua hệ thống điểm số

### Cách hoạt động:
```javascript
// Trong game.js - Logic kiểm tra đúng/sai
if (this.gameMode === 'normal') {
  if (correctHabitat === targetId) {
    this.handleCorrectDrop(draggedAnimal, target);
  } else {
    this.handleWrongDrop();
  }
}
```

### Tính năng chính:

#### ✅ Kiểm tra đúng/sai:
- **Đúng**: Con vật được thả vào đúng môi trường sống
- **Sai**: Con vật quay về vị trí ban đầu, hiển thị thông báo khuyến khích

#### 📊 Hệ thống điểm số:
```javascript
updateScore() {
  if (this.gameMode === 'normal') {
    this.scoreEl.textContent = `🎮 Điểm: ${this.correctCount}/${this.total} ⭐`;
  }
}
```

#### 🎉 Phản hồi tích cực:
- **Thành công**: "🎉 Tuyệt vời! Đúng rồi! 🥳✨"
- **Sai**: "😅 Sai rồi! Thử lại nhé... 💪"
- **Hoàn thành**: "🎊 HOÀN THÀNH! Bạn giỏi quá! 🏆🌟"

#### 🔊 Âm thanh phản hồi:
- Tiếng vỗ tay khi đúng
- Âm thanh khuyến khích khi sai
- Pháo hoa âm thanh khi hoàn thành

### Luồng chơi:
1. Trẻ kéo con vật vào habitat
2. Game kiểm tra đúng/sai
3. Hiển thị phản hồi tương ứng
4. Cập nhật điểm số
5. Kiểm tra hoàn thành game

### Code implementation:
```javascript
handleCorrectDrop(draggedAnimal, targetHabitat) {
  effectsManager.showSuccessMessage(this.messageEl, "🎉 Tuyệt vời! Đúng rồi! 🥳✨");
  this.correctCount++;
  this.updateScore();
  
  audioManager.playSuccess();
  this.moveAnimalToHabitat(draggedAnimal, targetHabitat);
  
  // Kiểm tra hoàn thành
  if (this.correctCount === this.total) {
    setTimeout(() => {
      effectsManager.showSuccessMessage(this.messageEl, "🎊 HOÀN THÀNH! Bạn giỏi quá! 🏆🌟");
      effectsManager.createFireworks();
      audioManager.playVictory();
    }, 800);
  }
}

handleWrongDrop() {
  effectsManager.showErrorMessage(this.messageEl, "😅 Sai rồi! Thử lại nhé... 💪");
  audioManager.playError();
  
  setTimeout(() => {
    effectsManager.clearMessage(this.messageEl);
  }, 2000);
}
```

## 🎨 Chế độ tự do (Free Mode)

### Mục đích:
- Khuyến khích sáng tạo và tưởng tượng
- Giảm áp lực học tập
- Cho phép trẻ thử nghiệm tự do
- Phát triển tư duy sáng tạo

### Cách hoạt động:
```javascript
// Trong game.js - Không kiểm tra đúng/sai
if (this.gameMode === 'free') {
  this.handleFreeDrop(draggedAnimal, target);
}
```

### Tính năng chính:

#### 🌈 Không kiểm tra đúng/sai:
- Mọi lựa chọn đều được chấp nhận
- Không có khái niệm "sai"
- Khuyến khích mọi hành động

#### 🎨 Hệ thống theo dõi tiến độ:
```javascript
updateScore() {
  if (this.gameMode === 'free') {
    const remainingAnimals = this.container.children.length;
    const placedAnimals = this.total - remainingAnimals;
    this.scoreEl.textContent = `🎨 Đã thả: ${placedAnimals}/${this.total} con 🌈`;
  }
}
```

#### 💫 Phản hồi khuyến khích:
- **Mọi hành động**: "🎨 Tuyệt vời! Bạn thả rất hay! 🌈✨"
- **Hoàn thành**: "🎊 HOÀN THÀNH! Bạn đã thả hết con vật! 🏆🌟"

#### 🎵 Âm thanh tích cực:
- Âm thanh vui tươi cho mọi hành động
- Không có âm thanh "sai"
- Pháo hoa âm thanh khi hoàn thành

### Luồng chơi:
1. Trẻ kéo con vật vào bất kỳ habitat nào
2. Game luôn phản hồi tích cực
3. Cập nhật số lượng đã thả
4. Kiểm tra hoàn thành (tất cả con vật đã được thả)

### Code implementation:
```javascript
handleFreeDrop(draggedAnimal, targetHabitat) {
  // Chế độ tự do - không kiểm tra đúng sai, chỉ khuyến khích
  effectsManager.showNeutralMessage(this.messageEl, "🎨 Tuyệt vời! Bạn thả rất hay! 🌈✨");
  
  this.updateScore();
  audioManager.playFreeMode();
  
  // Chuyển con vật vào khu vực
  this.moveAnimalToHabitat(draggedAnimal, targetHabitat);

  // Kiểm tra hoàn thành (đếm tất cả con vật đã thả)
  const remainingAnimals = this.container.children.length;
  if (remainingAnimals === 0) {
    setTimeout(() => {
      effectsManager.showSuccessMessage(this.messageEl, "🎊 HOÀN THÀNH! Bạn đã thả hết con vật! 🏆🌟");
      effectsManager.createFireworks();
      audioManager.playVictoryApplause();
    }, 800);
  }
}
```

## 🔄 Chuyển đổi chế độ

### UI Controls:
```html
<div class="mode-selector">
  <button class="mode-btn active" id="normal-mode" onclick="setMode('normal')">
    🎯 Chế độ học tập
  </button>
  <button class="mode-btn" id="free-mode" onclick="setMode('free')">
    🎨 Chế độ tự do
  </button>
</div>
```

### JavaScript Logic:
```javascript
setMode(mode) {
  this.gameMode = mode;
  
  // Cập nhật UI
  document.querySelectorAll('.mode-btn').forEach(btn => btn.classList.remove('active'));
  document.getElementById(mode + '-mode').classList.add('active');
  
  // Cập nhật hướng dẫn
  const subtitle = document.querySelector('.subtitle');
  if (mode === 'free') {
    subtitle.innerHTML = '🎨 Thả con vật vào bất kỳ đâu bạn thích! Không có đúng sai! 🌈';
  } else {
    subtitle.innerHTML = '🎯 Kéo từng con vật vào đúng ngôi nhà của nó nhé! 🏠';
  }
  
  // Reset game
  this.resetGame();
  audioManager.playReset();
}
```

## 📊 So sánh hai chế độ

| Tính năng | Chế độ học tập | Chế độ tự do |
|-----------|----------------|--------------|
| **Mục đích** | Giáo dục, kiểm tra kiến thức | Sáng tạo, giải trí |
| **Kiểm tra đúng/sai** | ✅ Có | ❌ Không |
| **Hệ thống điểm** | Điểm đúng/tổng số | Số lượng đã thả |
| **Phản hồi sai** | Khuyến khích thử lại | Không có |
| **Áp lực** | Có (tích cực) | Không |
| **Âm thanh sai** | Có | Không |
| **Hoàn thành** | Tất cả đúng | Tất cả đã thả |
| **Phù hợp** | Học tập có cấu trúc | Chơi tự do |

## 🎯 Lợi ích giáo dục

### Chế độ học tập:
- **Củng cố kiến thức**: Giúp trẻ nhớ đúng thông tin
- **Phản hồi tức thì**: Biết ngay đúng/sai
- **Động lực học tập**: Hệ thống điểm số
- **Kiên trì**: Khuyến khích thử lại khi sai

### Chế độ tự do:
- **Tự tin**: Không sợ làm sai
- **Sáng tạo**: Tự do thử nghiệm
- **Giảm stress**: Không áp lực điểm số
- **Khám phá**: Tự do khám phá các khả năng

## 🔧 Tùy chỉnh chế độ chơi

### Thêm chế độ mới:
```javascript
// Trong game.js, thêm logic cho chế độ mới
if (this.gameMode === 'challenge') {
  // Logic cho chế độ thử thách
  this.handleChallengeDrop(draggedAnimal, target);
}
```

### Thay đổi thông báo:
```javascript
// Tùy chỉnh message cho từng chế độ
const messages = {
  normal: {
    correct: "🎉 Tuyệt vời! Đúng rồi! 🥳✨",
    wrong: "😅 Sai rồi! Thử lại nhé... 💪"
  },
  free: {
    any: "🎨 Tuyệt vời! Bạn thả rất hay! 🌈✨"
  }
};
```

### Thêm tính năng:
- **Timer**: Thêm đồng hồ đếm ngược
- **Hints**: Gợi ý khi trẻ gặp khó khăn
- **Levels**: Nhiều cấp độ khó khăn
- **Achievements**: Hệ thống thành tích

## 🎨 UI/UX Design

### Visual Indicators:
- **Active Mode**: Button có background gradient
- **Mode Switch**: Smooth transition animation
- **Subtitle Change**: Dynamic text update

### CSS Styling:
```css
.mode-btn.active {
  background: linear-gradient(135deg, #6a1b9a, #8e24aa);
  color: white;
  border-color: #fff;
  box-shadow: 0 4px 15px rgba(106,27,154,0.4);
}
```

### Responsive Design:
- Mobile: Buttons stack vertically
- Tablet: Horizontal layout
- Desktop: Full horizontal layout

## 📱 Mobile Considerations

### Touch-friendly:
- Large buttons (min 44px height)
- Clear visual feedback
- No hover states (use active states)

### Performance:
- Minimal DOM manipulation during mode switch
- Efficient event listener management
- Smooth animations

## 🧪 Testing Checklist

### Functionality:
- [ ] Mode switching works correctly
- [ ] Game logic changes appropriately
- [ ] UI updates properly
- [ ] Audio changes correctly

### User Experience:
- [ ] Clear visual feedback
- [ ] Appropriate messages
- [ ] Smooth transitions
- [ ] Responsive design

### Edge Cases:
- [ ] Mode switch during drag
- [ ] Multiple rapid mode switches
- [ ] Mode switch with animals in habitats