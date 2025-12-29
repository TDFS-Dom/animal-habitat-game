---
inclusion: manual
---

# Quản lý Dữ liệu Con vật - Animal Data Management

## 📊 Tổng quan dữ liệu

Game hiện tại có **8 con vật** được phân bổ vào **3 môi trường sống** khác nhau.

## 🐾 Danh sách con vật chi tiết

### 🏠 Môi trường Trang trại (farm) - 3 con vật

| Con vật | File hình | Emoji | Mô tả |
|---------|-----------|-------|-------|
| Gà | `images/ga.jpg` | 🐔 | Con vật nuôi phổ biến |
| Vịt | `images/vit.jpg` | 🦆 | Sống gần nước, nuôi trong trang trại |
| Mèo | `images/meo.jpg` | 🐱 | Thú cưng trong nhà |

### 🌊 Môi trường Ao hồ (pond) - 2 con vật

| Con vật | File hình | Emoji | Mô tả |
|---------|-----------|-------|-------|
| Cá | `images/ca.jpg` | 🐟 | Sống dưới nước |
| Cua | `images/cua.jpg` | 🦀 | Động vật giáp xác nước ngọt |

### 🌲 Môi trường Rừng rậm (forest) - 3 con vật

| Con vật | File hình | Emoji | Mô tả |
|---------|-----------|-------|-------|
| Hổ | `images/ho.jpg` | 🐅 | Động vật hoang dã, săn mồi |
| Voi | `images/voi.jpg` | 🐘 | Động vật lớn nhất trên cạn |
| Sóc | `images/soc.jpg` | 🐿️ | Động vật nhỏ sống trên cây |

## 🔄 Cập nhật dữ liệu

### Thêm con vật mới:

1. **Chuẩn bị hình ảnh:**
   ```bash
   # Thêm file hình vào thư mục images/
   images/ten_con_vat.jpg
   ```

2. **Cập nhật code:**
   ```javascript
   // Trong js/game.js, thêm vào animalsData array:
   { 
     name: "🐶 Chó", 
     src: "images/cho.jpg", 
     habitat: "farm", 
     emoji: "🐶" 
   }
   ```

3. **Cập nhật total count:**
   ```javascript
   // Nếu thay đổi tổng số con vật
   this.total = 9; // Thay đổi từ 8 thành 9
   ```

### Thay đổi môi trường sống:

```javascript
// Chuyển vịt từ farm sang pond
{ name: "🦆 Vịt", src: "images/vit.jpg", habitat: "pond", emoji: "🦆" }
```

### Thêm môi trường mới:

1. **Thêm HTML:**
   ```html
   <div class="habitat" id="sky" style="background-image: url('images/troi.jpg');">
     <h2>Bầu trời</h2>
   </div>
   ```

2. **Thêm con vật cho môi trường mới:**
   ```javascript
   { name: "🦅 Đại bàng", src: "images/dai_bang.jpg", habitat: "sky", emoji: "🦅" }
   ```

## 📁 Quản lý file hình ảnh

### Yêu cầu hình ảnh:
- **Format:** JPG hoặc PNG
- **Kích thước:** Tối thiểu 200x200px
- **Tỷ lệ:** Vuông (1:1) để hiển thị đẹp
- **Dung lượng:** < 500KB để tải nhanh

### Quy tắc đặt tên:
- Sử dụng tên tiếng Việt không dấu
- Chữ thường, thay khoảng trắng bằng gạch dưới
- Ví dụ: `ga.jpg`, `vit.jpg`, `dai_bang.jpg`

### Tối ưu hình ảnh:
```bash
# Compress hình ảnh (nếu có ImageMagick)
convert input.jpg -quality 80 -resize 300x300^ output.jpg
```

## 🎯 Cân bằng game

### Phân bổ con vật theo môi trường:
- **Trang trại:** 3 con vật (37.5%)
- **Ao hồ:** 2 con vật (25%)
- **Rừng rậm:** 3 con vật (37.5%)

### Gợi ý mở rộng:
- Thêm môi trường "Bầu trời" cho chim
- Thêm môi trường "Biển" cho động vật biển
- Thêm môi trường "Sa mạc" cho động vật sa mạc

## 🧪 Testing dữ liệu

### Checklist khi thêm con vật mới:
- [ ] File hình ảnh tồn tại và hiển thị đúng
- [ ] Emoji hiển thị chính xác
- [ ] Habitat ID khớp với môi trường
- [ ] Game logic hoạt động bình thường
- [ ] Responsive trên mobile
- [ ] Âm thanh phát đúng

### Debug commands:
```javascript
// Kiểm tra dữ liệu con vật
console.log('Animals data:', game.animalsData);

// Kiểm tra tổng số con vật
console.log('Total animals:', game.total);

// Kiểm tra phân bổ theo môi trường
const distribution = {};
game.animalsData.forEach(animal => {
  distribution[animal.habitat] = (distribution[animal.habitat] || 0) + 1;
});
console.log('Distribution:', distribution);
```

## 📚 Tài liệu liên quan

- [Game Development Guide](game-development.md)
- [HTML5 Image Best Practices](https://developer.mozilla.org/en-US/docs/Web/Media/images)
- [JavaScript Array Methods](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array)