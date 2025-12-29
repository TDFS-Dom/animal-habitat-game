# Game Development Guide - Trò chơi Nhận biết Con vật

## 📋 Tổng quan dự án

Đây là một trò chơi giáo dục dành cho trẻ em để học về con vật và môi trường sống của chúng. Game được thiết kế với giao diện thân thiện, âm thanh sinh động và hỗ trợ đầy đủ cho thiết bị di động.

## 🏗️ Cấu trúc dự án

```
project/
├── index.html              # File HTML chính
├── css/
│   └── styles.css          # Tất cả CSS styles
├── js/
│   ├── audio.js           # Quản lý âm thanh
│   ├── effects.js         # Hiệu ứng thị giác
│   └── game.js            # Logic game chính
├── images/                # Hình ảnh con vật và môi trường
└── .kiro/steering/        # Tài liệu hướng dẫn
```

## 🎮 Tính năng chính

### Hai chế độ chơi:
1. **Chế độ học tập**: Kiểm tra đúng/sai, chấm điểm
2. **Chế độ tự do**: Không kiểm tra, khuyến khích sáng tạo

### Hỗ trợ đa nền tảng:
- **Desktop**: HTML5 Drag & Drop API
- **Mobile/Tablet**: Touch Events với clone element
- **Dual System**: Cả hai hoạt động song song, không xung đột
- **Responsive design**: Tự động điều chỉnh cho mọi kích thước màn hình

### Âm thanh sinh động:
- Tiếng vỗ tay khi đúng
- Âm thanh khuyến khích
- Pháo hoa âm thanh khi hoàn thành

## 🐾 Dữ liệu con vật hiện tại

### Danh sách con vật trong game:
```javascript
this.animalsData = [
  { name: "🐔 Gà", src: "images/ga.jpg", habitat: "farm", emoji: "🐔" },
  { name: "🦆 Vịt", src: "images/vit.jpg", habitat: "farm", emoji: "🦆" },
  { name: "🐱 Mèo", src: "images/meo.jpg", habitat: "farm", emoji: "🐱" },
  { name: "🐟 Cá", src: "images/ca.jpg", habitat: "pond", emoji: "🐟" },
  { name: "🐅 Hổ", src: "images/ho.jpg", habitat: "forest", emoji: "🐅" },
  { name: "🐘 Voi", src: "images/voi.jpg", habitat: "forest", emoji: "🐘" },
  { name: "🦀 Cua", src: "images/cua.jpg", habitat: "pond", emoji: "🦀" },
  { name: "🐿️ Sóc", src: "images/soc.jpg", habitat: "forest", emoji: "🐿️" },
];
```

### Phân loại theo môi trường:

**🏠 Trang trại (farm):**
- 🐔 Gà (ga.jpg)
- 🦆 Vịt (vit.jpg) 
- 🐱 Mèo (meo.jpg)

**🌊 Ao hồ (pond):**
- 🐟 Cá (ca.jpg)
- 🦀 Cua (cua.jpg)

**🌲 Rừng rậm (forest):**
- 🐅 Hổ (ho.jpg)
- 🐘 Voi (voi.jpg)
- 🐿️ Sóc (soc.jpg)

### Cấu trúc dữ liệu:
- `name`: Tên hiển thị với emoji
- `src`: Đường dẫn hình ảnh
- `habitat`: ID môi trường sống (farm/pond/forest)
- `emoji`: Emoji đại diện

## 🔧 Cách thêm tính năng mới

### Thêm con vật mới:
```javascript
// Trong js/game.js, thêm vào animalsData array:
{ name: "🐶 Chó", src: "images/cho.jpg", habitat: "farm", emoji: "🐶" }
```

**Lưu ý khi thêm con vật:**
1. Đảm bảo file hình ảnh tồn tại trong thư mục `images/`
2. Chọn `habitat` phù hợp: `farm`, `pond`, hoặc `forest`
3. Sử dụng emoji phù hợp với con vật
4. Cập nhật `total` nếu thay đổi số lượng con vật

### Thêm môi trường mới:
1. Thêm HTML trong index.html:
```html
<div class="habitat" id="mountain" style="background-image: url('images/nui.jpg');">
  <h2>Núi cao</h2>
</div>
```

2. Cập nhật CSS cho responsive
3. Thêm con vật với habitat: "mountain"

### Thêm âm thanh mới:
```javascript
// Trong js/audio.js, thêm method mới:
playNewSound() {
  this.playSound(frequency, duration, type);
}
```

## 🎨 Tùy chỉnh giao diện

### Thay đổi màu sắc:
- Chỉnh sửa CSS variables trong `css/styles.css`
- Gradient background: `background: linear-gradient(...)`
- Màu nút: `background: linear-gradient(...)`

### Thay đổi font:
- Cập nhật Google Fonts import
- Thay đổi `font-family` trong CSS

### Thêm hiệu ứng:
- Tạo keyframes animation mới trong CSS
- Thêm methods trong `js/effects.js`

## 📱 Tối ưu mobile và Desktop

### Dual Drag & Drop System:

**🖥️ Desktop (HTML5 Drag & Drop):**
```javascript
// Trong createAnimals()
div.draggable = true;
div.addEventListener('dragstart', (e) => this.dragStart(e));
div.addEventListener('dragend', (e) => this.dragEnd(e));

// Events xử lý
dragStart(e) {
  e.dataTransfer.setData('text/plain', e.target.dataset.habitat);
}

drop(e) {
  const correctHabitat = e.dataTransfer.getData('text/plain');
  // Xử lý logic thả
}
```

**📱 Mobile/Tablet (Touch Events):**
```javascript
// Trong createAnimals()
div.addEventListener('touchstart', (e) => this.touchStart(e), { passive: false });
div.addEventListener('touchmove', (e) => this.touchMove(e), { passive: false });
div.addEventListener('touchend', (e) => this.touchEnd(e), { passive: false });

// Events xử lý
touchStart(e) {
  // Tạo clone element
  effectsManager.createDragClone(element, touch, offset);
}

touchEnd(e) {
  // Detect element dưới touch point
  const elementBelow = document.elementFromPoint(touch.clientX, touch.clientY);
  const habitat = elementBelow?.closest('.habitat');
}
```

### So sánh hai hệ thống:

| Tính năng | Desktop | Mobile/Tablet |
|-----------|---------|---------------|
| **API** | HTML5 Drag & Drop | Touch Events |
| **Hiển thị khi kéo** | Browser native | Clone element |
| **Data transfer** | dataTransfer | Element properties |
| **Drop detection** | Drop events | elementFromPoint() |
| **Performance** | Tối ưu | Tốt |
| **Tương thích** | Modern browsers | iOS/Android |

### Touch Events chi tiết:
- `touchstart`: Bắt đầu kéo, tạo clone
- `touchmove`: Di chuyển clone theo ngón tay
- `touchend`: Phát hiện habitat và xử lý thả

### HTML5 Drag & Drop chi tiết:
- `dragstart`: Bắt đầu kéo, set data
- `dragover`: Cho phép thả
- `drop`: Xử lý khi thả
- `dragend`: Kết thúc kéo

### Responsive Breakpoints:
- `@media (max-width: 768px)`: Tablet
- `@media (max-width: 480px)`: Mobile
- `@media (orientation: landscape)`: Landscape mode

## 🐛 Debug và Testing

### Debug logs cho dual system:
```javascript
// Desktop drag & drop
console.log('Desktop drag start');
console.log('Desktop drop');

// Mobile touch events  
console.log('Touch start triggered');
console.log('Touch move');
console.log('Touch end');
console.log('Element below:', elementBelow, 'Habitat:', habitat);
```

### Testing checklist:
- [ ] **Desktop**: Kéo thả bằng chuột hoạt động
- [ ] **Mobile**: Chạm và kéo bằng ngón tay hoạt động  
- [ ] **Tablet**: Touch events hoạt động mượt mà
- [ ] **Responsive**: Layout phù hợp mọi kích thước
- [ ] **Cross-browser**: Test trên Chrome, Safari, Firefox
- [ ] **Performance**: Không lag khi kéo thả

### Kiểm tra platform:
```javascript
// Phát hiện touch device
if ('ontouchstart' in window) {
  console.log('Touch device detected');
} else {
  console.log('Desktop device detected');
}

// Kiểm tra cả hai hệ thống hoạt động
console.log('Drag events:', div.draggable);
console.log('Touch events:', div.ontouchstart !== undefined);
```

### Common issues và solutions:
```javascript
// Issue: Touch events không hoạt động
// Solution: Kiểm tra passive: false
div.addEventListener('touchstart', handler, { passive: false });

// Issue: Desktop drag không hoạt động  
// Solution: Đảm bảo draggable="true" và enable webkit drag
div.draggable = true;
div.style.webkitUserDrag = 'element'; // Enable drag on webkit

// Issue: CSS disable drag globally
// Solution: Không dùng -webkit-user-drag: none trong * selector
// Thay vào đó set riêng cho từng element

// Issue: Xung đột giữa touch và drag
// Solution: Cả hai hoạt động độc lập, không can thiệp
```

## 🚀 Deployment

### Chuẩn bị files:
1. Kiểm tra tất cả đường dẫn hình ảnh
2. Test trên nhiều thiết bị
3. Optimize hình ảnh (compress)
4. Minify CSS/JS nếu cần

### Upload:
- Upload tất cả files giữ nguyên cấu trúc thư mục
- Đảm bảo server hỗ trợ MIME types cho audio

## 📚 Tài liệu tham khảo

- [HTML5 Drag and Drop API](https://developer.mozilla.org/en-US/docs/Web/API/HTML_Drag_and_Drop_API)
- [Touch Events](https://developer.mozilla.org/en-US/docs/Web/API/Touch_events)
- [Web Audio API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API)
- [CSS Animations](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Animations)