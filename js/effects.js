// Visual Effects - Quản lý hiệu ứng thị giác
class EffectsManager {
  constructor() {
    this.particlesContainer = null;
    this.init();
  }

  init() {
    this.particlesContainer = document.getElementById('particles');
    this.createParticles();
  }

  // Tạo hiệu ứng particles
  createParticles() {
    if (!this.particlesContainer) return;
    
    for (let i = 0; i < 20; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.animationDelay = Math.random() * 3 + 's';
      particle.style.animationDuration = (Math.random() * 3 + 2) + 's';
      this.particlesContainer.appendChild(particle);
    }
  }

  // Tạo hiệu ứng pháo hoa
  createFireworks() {
    for (let i = 0; i < 50; i++) {
      const firework = document.createElement('div');
      firework.style.position = 'fixed';
      firework.style.left = Math.random() * window.innerWidth + 'px';
      firework.style.top = Math.random() * window.innerHeight + 'px';
      firework.style.width = '6px';
      firework.style.height = '6px';
      firework.style.background = `hsl(${Math.random() * 360}, 100%, 50%)`;
      firework.style.borderRadius = '50%';
      firework.style.pointerEvents = 'none';
      firework.style.zIndex = '9999';
      document.body.appendChild(firework);
      
      const animation = firework.animate([
        { transform: 'scale(0) rotate(0deg)', opacity: 1 },
        { transform: 'scale(1) rotate(180deg)', opacity: 1, offset: 0.7 },
        { transform: 'scale(0) rotate(360deg)', opacity: 0 }
      ], {
        duration: 1000,
        easing: 'ease-out'
      });
      
      animation.onfinish = () => firework.remove();
    }
  }

  // Hiệu ứng bounce cho con vật khi thả
  animateAnimalDrop(element) {
    return element.animate([
      { transform: 'scale(0.8) rotate(0deg)' },
      { transform: 'scale(1.1) rotate(10deg)' },
      { transform: 'scale(0.8) rotate(0deg)' }
    ], {
      duration: 500,
      easing: 'ease-out'
    });
  }

  // Hiệu ứng glow cho habitat
  addGlowEffect(element) {
    element.classList.add('highlight');
  }

  removeGlowEffect(element) {
    element.classList.remove('highlight');
  }

  // Xóa tất cả glow effects
  removeAllGlowEffects(elements) {
    elements.forEach(element => {
      element.classList.remove('highlight');
    });
  }

  // Tạo clone element cho touch drag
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

  // Cập nhật vị trí clone
  updateDragClone(touch, touchOffset) {
    const clone = document.getElementById('drag-clone');
    if (clone) {
      clone.style.left = (touch.clientX - touchOffset.x) + 'px';
      clone.style.top = (touch.clientY - touchOffset.y) + 'px';
    }
  }

  // Xóa clone
  removeDragClone() {
    const clone = document.getElementById('drag-clone');
    if (clone) {
      clone.remove();
    }
  }

  // Hiệu ứng khi bắt đầu drag
  startDragEffect(element) {
    element.classList.add('dragging');
    element.style.opacity = '0.3';
  }

  // Hiệu ứng khi kết thúc drag
  endDragEffect(element) {
    element.classList.remove('dragging');
    element.style.opacity = '1';
  }

  // Hiệu ứng thành công cho message
  showSuccessMessage(messageElement, text) {
    messageElement.innerHTML = text;
    messageElement.className = 'message correct';
  }

  // Hiệu ứng lỗi cho message
  showErrorMessage(messageElement, text) {
    messageElement.innerHTML = text;
    messageElement.className = 'message wrong';
  }

  // Hiệu ứng neutral cho message
  showNeutralMessage(messageElement, text, color = '#ff6b6b') {
    messageElement.innerHTML = text;
    messageElement.className = 'message';
    messageElement.style.color = color;
  }

  // Xóa message
  clearMessage(messageElement) {
    messageElement.textContent = '';
    messageElement.className = 'message';
    messageElement.style.color = '';
  }
}

// Export effects manager instance
const effectsManager = new EffectsManager();