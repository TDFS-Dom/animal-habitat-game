---
inclusion: manual
---

# Dual Drag & Drop Implementation Guide

## 🎯 Tổng quan hệ thống

Game sử dụng **dual drag & drop system** để hỗ trợ tối ưu cho cả desktop và mobile:

- **Desktop**: HTML5 Drag & Drop API (native browser support)
- **Mobile/Tablet**: Touch Events API (custom implementation)

## 🖥️ Desktop Implementation (HTML5 Drag & Drop)

### Setup cơ bản:
```javascript
// Trong createAnimals()
div.draggable = true;
div.addEventListener('dragstart', (e) => this.dragStart(e));
div.addEventListener('dragend', (e) => this.dragEnd(e));
```

### Event handlers:
```javascript
// Bắt đầu kéo
dragStart(e) {
  console.log('Desktop drag start');
  e.dataTransfer.setData('text/plain', e.target.dataset.habitat);
  effectsManager.startDragEffect(e.target);
  audioManager.playDragStart();
}

// Kết thúc kéo
dragEnd(e) {
  console.log('Desktop drag end');
  effectsManager.endDragEffect(e.target);
}

// Cho phép thả
dragOver(e) {
  e.preventDefault();
}

// Vào vùng thả
dragEnter(e) {
  e.preventDefault();
  const target = e.target.closest('.habitat');
  if (target) {
    effectsManager.addGlowEffect(target);
    audioManager.playHover();
  }
}

// Ra khỏi vùng thả
dragLeave(e) {
  const target = e.target.closest('.habitat');
  if (target) {
    effectsManager.removeGlowEffect(target);
  }
}

// Thả xuống
drop(e) {
  e.preventDefault();
  const target = e.target.closest('.habitat');
  if (!target) return;

  console.log('Desktop drop');
  effectsManager.removeGlowEffect(target);
  const correctHabitat = e.dataTransfer.getData('text/plain');
  const targetId = target.id;
  
  // Xử lý logic game...
}
```

### Ưu điểm HTML5 Drag & Drop:
- ✅ Native browser support
- ✅ Hiệu suất cao
- ✅ Tự động hiển thị ghost image
- ✅ Built-in data transfer
- ✅ Cross-browser compatibility

## 📱 Mobile Implementation (Touch Events)

### Setup cơ bản:
```javascript
// Trong createAnimals()
div.addEventListener('touchstart', (e) => this.touchStart(e), { passive: false });
div.addEventListener('touchmove', (e) => this.touchMove(e), { passive: false });
div.addEventListener('touchend', (e) => this.touchEnd(e), { passive: false });
```

### Event handlers:
```javascript
// Bắt đầu chạm
touchStart(e) {
  console.log('Touch start triggered');
  e.preventDefault();
  e.stopPropagation();
  
  this.draggedElement = e.target;
  this.isDragging = true;
  
  const touch = e.touches[0];
  const rect = this.draggedElement.getBoundingClientRect();
  this.touchOffset.x = touch.clientX - rect.left;
  this.touchOffset.y = touch.clientY - rect.top;
  
  effectsManager.startDragEffect(this.draggedElement);
  effectsManager.createDragClone(this.draggedElement, touch, this.touchOffset);
  
  audioManager.playDragStart();
}

// Di chuyển
touchMove(e) {
  if (!this.isDragging || !this.draggedElement) return;
  console.log('Touch move');
  e.preventDefault();
  e.stopPropagation();
  
  const touch = e.touches[0];
  effectsManager.updateDragClone(touch, this.touchOffset);
  
  // Highlight habitat under touch
  const elementBelow = document.elementFromPoint(touch.clientX, touch.clientY);
  const habitat = elementBelow?.closest('.habitat');
  
  effectsManager.removeAllGlowEffects(this.habitats);
  
  if (habitat) {
    effectsManager.addGlowEffect(habitat);
    audioManager.playHover();
  }
}

// Kết thúc chạm
touchEnd(e) {
  if (!this.isDragging || !this.draggedElement) return;
  console.log('Touch end');
  e.preventDefault();
  e.stopPropagation();
  
  const touch = e.changedTouches[0];
  const elementBelow = document.elementFromPoint(touch.clientX, touch.clientY);
  const habitat = elementBelow?.closest('.habitat');
  
  console.log('Element below:', elementBelow, 'Habitat:', habitat);
  
  // Remove clone and restore original element
  effectsManager.removeDragClone();
  effectsManager.endDragEffect(this.draggedElement);
  effectsManager.removeAllGlowEffects(this.habitats);
  
  if (habitat) {
    const correctHabitat = this.draggedElement.dataset.habitat;
    const targetId = habitat.id;
    
    // Xử lý logic game...
  }
  
  // Reset
  this.draggedElement = null;
  this.isDragging = false;
}
```

### Ưu điểm Touch Events:
- ✅ Hoạt động trên mọi touch device
- ✅ Kiểm soát hoàn toàn UI/UX
- ✅ Custom visual feedback
- ✅ Không bị giới hạn bởi browser
- ✅ Smooth performance trên mobile

## 🔄 Effects Manager Support

### Clone element cho touch:
```javascript
// Trong effects.js
createDragClone(originalElement, touch, touchOffset) {
  const clone = originalElement.cloneNode(true);
  clone.id = 'drag-clone';
  clone.style.position = 'fixed';
  clone.style.pointerEvents = 'none';
  clone.style.zIndex = '9999';
  clone.style.opacity = '0.8';
  clone.style.transform = 'scale(1.1) rotate(5deg)';
  clone.style.left = (touch.clientX - touchOffset.x) + 'px';
  clone.style.top = (touch.clientY - touchOffset.y) + 'px';
  document.body.appendChild(clone);
  return clone;
}

updateDragClone(touch, touchOffset) {
  const clone = document.getElementById('drag-clone');
  if (clone) {
    clone.style.left = (touch.clientX - touchOffset.x) + 'px';
    clone.style.top = (touch.clientY - touchOffset.y) + 'px';
  }
}

removeDragClone() {
  const clone = document.getElementById('drag-clone');
  if (clone) {
    clone.remove();
  }
}
```

## 🎨 CSS Support

### Touch-friendly styles:
```css
.animal {
  touch-action: none; /* Ngăn scroll khi drag */
  cursor: grab;
  -webkit-user-drag: none; /* Tắt native drag trên webkit */
}

.animal:active {
  cursor: grabbing;
}

.animal.dragging {
  opacity: 0.3; /* Visual feedback */
}

body {
  touch-action: manipulation; /* Cho phép scroll page */
}
```

## 🧪 Testing Strategy

### Desktop testing:
```javascript
// Test HTML5 drag & drop
console.log('Draggable:', element.draggable);
console.log('DataTransfer support:', 'dataTransfer' in new DragEvent('drag'));
```

### Mobile testing:
```javascript
// Test touch events
console.log('Touch support:', 'ontouchstart' in window);
console.log('Touch events bound:', element.ontouchstart !== null);
```

### Cross-platform testing:
- Chrome DevTools device emulation
- Real device testing (iOS Safari, Android Chrome)
- Different screen sizes and orientations

## 🚨 Common Issues & Solutions

### Issue 1: Touch events không hoạt động
```javascript
// ❌ Wrong
div.addEventListener('touchstart', handler);

// ✅ Correct
div.addEventListener('touchstart', handler, { passive: false });
```

### Issue 2: Desktop drag bị disable
```javascript
// ❌ Wrong - CSS globally disables drag
* {
  -webkit-user-drag: none;
}

// ✅ Correct - Set per element in JavaScript
div.draggable = true;
div.style.webkitUserDrag = 'element'; // Enable drag on webkit
```

### Issue 3: Xung đột giữa touch và drag
```javascript
// ✅ Solution: Cả hai hoạt động độc lập
// Desktop sử dụng HTML5 drag & drop
// Mobile sử dụng touch events
// Không can thiệp lẫn nhau
```

### Issue 4: Performance trên mobile
```javascript
// ✅ Optimization
e.preventDefault(); // Ngăn default behaviors
e.stopPropagation(); // Ngăn event bubbling
requestAnimationFrame(() => {
  // Update UI
});
```

## 📊 Performance Comparison

| Metric | HTML5 Drag & Drop | Touch Events |
|--------|-------------------|--------------|
| **Setup complexity** | Low | Medium |
| **Performance** | Excellent | Good |
| **Customization** | Limited | Full control |
| **Browser support** | Modern browsers | Universal |
| **Mobile experience** | Poor | Excellent |
| **Maintenance** | Low | Medium |

## 🎯 Best Practices

1. **Always use both systems** - Đảm bảo tương thích đa nền tảng
2. **Test on real devices** - Emulator không thể thay thế testing thực tế
3. **Optimize for touch** - Mobile users chiếm đa số
4. **Provide visual feedback** - Clone, highlight, animations
5. **Handle edge cases** - Multi-touch, orientation change, etc.
6. **Debug with console logs** - Essential cho development
7. **Performance monitoring** - Đặc biệt quan trọng trên mobile

## 📚 References

- [HTML5 Drag and Drop API](https://developer.mozilla.org/en-US/docs/Web/API/HTML_Drag_and_Drop_API)
- [Touch Events API](https://developer.mozilla.org/en-US/docs/Web/API/Touch_events)
- [Mobile Web Best Practices](https://developers.google.com/web/fundamentals/design-and-ux/input/touch)