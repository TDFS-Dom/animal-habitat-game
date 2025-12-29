// Game Logic - Logic chính của trò chơi
class AnimalGame {
  constructor() {
    this.gameMode = 'normal'; // 'normal' hoặc 'free'
    this.correctCount = 0;
    this.total = 8;
    
    // DOM elements
    this.habitats = document.querySelectorAll('.habitat');
    this.container = document.getElementById('animals-container');
    this.messageEl = document.getElementById('message');
    this.scoreEl = document.getElementById('score');
    
    // Touch support
    this.draggedElement = null;
    this.touchOffset = { x: 0, y: 0 };
    this.isDragging = false;
    
    // Dữ liệu con vật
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
    
    this.init();
  }

  init() {
    this.setupEventListeners();
    this.createAnimals();
  }

  // Thiết lập event listeners
  setupEventListeners() {
    // Gắn sự kiện cho các khu vực thả
    this.habitats.forEach(habitat => {
      habitat.addEventListener('dragover', this.dragOver.bind(this));
      habitat.addEventListener('dragenter', this.dragEnter.bind(this));
      habitat.addEventListener('dragleave', this.dragLeave.bind(this));
      habitat.addEventListener('drop', this.drop.bind(this));
      
      // Hover effect
      habitat.addEventListener('mouseenter', () => {
        audioManager.playHabitatHover();
      });
    });
  }

  // Thay đổi chế độ game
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

  // Cập nhật điểm số
  updateScore() {
    if (this.gameMode === 'free') {
      const remainingAnimals = this.container.children.length;
      const placedAnimals = this.total - remainingAnimals;
      this.scoreEl.textContent = `🎨 Đã thả: ${placedAnimals}/${this.total} con 🌈`;
    } else {
      this.scoreEl.textContent = `🎮 Điểm: ${this.correctCount}/${this.total} ⭐`;
    }
  }

  // Phát hiện loại device
  detectDeviceType() {
    // Kiểm tra user agent cho tablet/mobile
    const userAgent = navigator.userAgent.toLowerCase();
    const isMobile = /android|webos|iphone|ipod|blackberry|iemobile|opera mini/i.test(userAgent);
    const isTablet = /ipad|android(?!.*mobile)|tablet/i.test(userAgent);
    const hasTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    
    // Improved logic:
    // - Mobile phones: always touch
    // - Tablets (iPad, Android tablets): always touch  
    // - Desktop with touch (Surface, touchscreen laptops): HTML5 drag & drop
    // - Desktop without touch: HTML5 drag & drop
    
    if (isMobile || isTablet) {
      console.log('Mobile/Tablet detected - using touch events');
      return 'touch';
    }
    
    // Desktop - always use HTML5 drag & drop (even with touch support)
    console.log('Desktop detected - using HTML5 drag & drop');
    return 'desktop';
  }

  // Tạo các con vật
  createAnimals() {
    this.container.innerHTML = '';
    this.correctCount = 0;
    this.updateScore();
    
    const deviceType = this.detectDeviceType();
    console.log('Device type detected:', deviceType); // Debug log
    
    this.animalsData.forEach((animal, index) => {
      const div = document.createElement('div');
      div.className = 'animal';
      div.style.backgroundImage = `url(${animal.src})`;
      div.dataset.habitat = animal.habitat;
      div.title = animal.name;
      div.style.animationDelay = (index * 0.1) + 's';

      if (deviceType === 'desktop') {
        // Desktop: HTML5 Drag & Drop only
        div.draggable = true;
        div.style.webkitUserDrag = 'element'; // Enable drag on webkit
        div.addEventListener('dragstart', (e) => this.dragStart(e));
        div.addEventListener('dragend', (e) => this.dragEnd(e));
        console.log('Desktop drag & drop enabled for element'); // Debug log
      } else {
        // Mobile/Tablet: Touch Events only
        div.draggable = false;
        div.style.webkitUserDrag = 'none'; // Disable drag on webkit
        div.addEventListener('touchstart', (e) => this.touchStart(e), { passive: false });
        div.addEventListener('touchmove', (e) => this.touchMove(e), { passive: false });
        div.addEventListener('touchend', (e) => this.touchEnd(e), { passive: false });
        console.log('Touch events enabled for element'); // Debug log
      }
      
      // Ngăn context menu trên mobile
      div.addEventListener('contextmenu', (e) => e.preventDefault());
      
      this.container.appendChild(div);
    });
  }

  // Desktop Drag & Drop Events
  dragStart(e) {
    console.log('Desktop drag start - HTML5 API'); // Debug log
    e.dataTransfer.setData('text/plain', e.target.dataset.habitat);
    e.dataTransfer.effectAllowed = 'move';
    
    // Store reference to dragged element
    this.draggedElement = e.target;
    
    effectsManager.startDragEffect(e.target);
    audioManager.playDragStart();
  }

  dragEnd(e) {
    console.log('Desktop drag end - HTML5 API'); // Debug log
    effectsManager.endDragEffect(e.target);
    
    // Clear reference
    this.draggedElement = null;
  }

  dragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  }

  dragEnter(e) {
    e.preventDefault();
    const target = e.target.closest('.habitat');
    if (target) {
      effectsManager.addGlowEffect(target);
      audioManager.playHover();
    }
  }

  dragLeave(e) {
    const target = e.target.closest('.habitat');
    if (target) {
      effectsManager.removeGlowEffect(target);
    }
  }

  drop(e) {
    e.preventDefault();
    const target = e.target.closest('.habitat');
    if (!target) return;

    console.log('Desktop drop - HTML5 API'); // Debug log
    effectsManager.removeGlowEffect(target);
    const correctHabitat = e.dataTransfer.getData('text/plain');
    const targetId = target.id;

    console.log('Correct habitat:', correctHabitat, 'Target ID:', targetId); // Debug log

    if (this.gameMode === 'free') {
      // Chế độ tự do - không kiểm tra đúng sai
      if (this.draggedElement) {
        this.handleFreeDrop(this.draggedElement, target);
      }
    } else {
      // Chế độ học tập - kiểm tra đúng sai
      if (correctHabitat === targetId) {
        if (this.draggedElement) {
          this.handleCorrectDrop(this.draggedElement, target);
        }
      } else {
        this.handleWrongDrop();
      }
    }
  }

  // Touch Events
  touchStart(e) {
    console.log('Touch start triggered'); // Debug log
    e.preventDefault();
    e.stopPropagation();
    
    this.draggedElement = e.target;
    this.isDragging = true;
    
    const touch = e.touches[0];
    const rect = this.draggedElement.getBoundingClientRect();
    this.touchOffset.x = touch.clientX - rect.left;
    this.touchOffset.y = touch.clientY - rect.top;
    
    console.log('Touch offset:', this.touchOffset); // Debug log
    
    effectsManager.startDragEffect(this.draggedElement);
    effectsManager.createDragClone(this.draggedElement, touch, this.touchOffset);
    
    audioManager.playDragStart();
  }

  touchMove(e) {
    if (!this.isDragging || !this.draggedElement) return;
    console.log('Touch move'); // Debug log
    e.preventDefault();
    e.stopPropagation();
    
    const touch = e.touches[0];
    effectsManager.updateDragClone(touch, this.touchOffset);
    
    // Highlight habitat under touch
    const elementBelow = document.elementFromPoint(touch.clientX, touch.clientY);
    const habitat = elementBelow?.closest('.habitat');
    
    // Remove all highlights
    effectsManager.removeAllGlowEffects(this.habitats);
    
    // Add highlight to current habitat
    if (habitat) {
      effectsManager.addGlowEffect(habitat);
      audioManager.playHover();
    }
  }

  touchEnd(e) {
    if (!this.isDragging || !this.draggedElement) return;
    console.log('Touch end'); // Debug log
    e.preventDefault();
    e.stopPropagation();
    
    const touch = e.changedTouches[0];
    const elementBelow = document.elementFromPoint(touch.clientX, touch.clientY);
    const habitat = elementBelow?.closest('.habitat');
    
    console.log('Element below:', elementBelow, 'Habitat:', habitat); // Debug log
    
    // Remove clone and restore original element
    effectsManager.removeDragClone();
    effectsManager.endDragEffect(this.draggedElement);
    
    // Remove all highlights
    effectsManager.removeAllGlowEffects(this.habitats);
    
    if (habitat) {
      const correctHabitat = this.draggedElement.dataset.habitat;
      const targetId = habitat.id;
      
      console.log('Correct habitat:', correctHabitat, 'Target ID:', targetId); // Debug log
      
      if (this.gameMode === 'free') {
        // Chế độ tự do - không kiểm tra đúng sai
        this.handleFreeDrop(this.draggedElement, habitat);
      } else {
        // Chế độ học tập - kiểm tra đúng sai
        if (correctHabitat === targetId) {
          this.handleCorrectDrop(this.draggedElement, habitat);
        } else {
          this.handleWrongDrop();
        }
      }
    }
    
    // Reset dragged element
    this.draggedElement = null;
    this.isDragging = false;
  }

  // Xử lý khi thả đúng
  handleCorrectDrop(draggedAnimal, targetHabitat) {
    effectsManager.showSuccessMessage(this.messageEl, "🎉 Tuyệt vời! Đúng rồi! 🥳✨");
    this.correctCount++;
    this.updateScore();
    
    audioManager.playSuccess();
    
    // Chuyển con vật vào khu vực đúng với hiệu ứng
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

  // Xử lý chế độ tự do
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

  // Xử lý khi thả sai
  handleWrongDrop() {
    effectsManager.showErrorMessage(this.messageEl, "😅 Sai rồi! Thử lại nhé... 💪");
    audioManager.playError();
    
    setTimeout(() => {
      effectsManager.clearMessage(this.messageEl);
    }, 2000);
  }

  // Di chuyển con vật vào habitat
  moveAnimalToHabitat(draggedAnimal, targetHabitat) {
    draggedAnimal.classList.remove('dragging');
    draggedAnimal.classList.add('in-habitat');
    draggedAnimal.draggable = false;
    draggedAnimal.style.left = Math.random() * (targetHabitat.offsetWidth - 80) + 'px';
    draggedAnimal.style.top = Math.random() * (targetHabitat.offsetHeight - 80) + 'px';
    draggedAnimal.style.zIndex = '10';
    targetHabitat.appendChild(draggedAnimal);
    
    // Hiệu ứng bounce khi thả
    effectsManager.animateAnimalDrop(draggedAnimal);
  }

  // Chơi lại
  resetGame() {
    this.correctCount = 0;
    effectsManager.clearMessage(this.messageEl);
    
    // Xóa tất cả con vật trong habitats và đưa về container
    this.habitats.forEach(habitat => {
      const animals = habitat.querySelectorAll('.animal');
      animals.forEach(animal => {
        animal.remove();
      });
    });
    
    this.createAnimals();
    audioManager.playReset();
  }
}

// Global functions for HTML onclick events
function setMode(mode) {
  if (window.game) {
    window.game.setMode(mode);
  }
}

function resetGame() {
  if (window.game) {
    window.game.resetGame();
  }
}

// Initialize game when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  window.game = new AnimalGame();
});