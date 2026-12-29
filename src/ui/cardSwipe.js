(function (global) {
  function attachCardSwipe(cardEl, callbacks) {
    let startX = 0;
    let startY = 0;
    let currentX = 0;
    let isDragging = false;
    let locked = false;
    let activeSide = null;

    const THRESHOLD = 78;

    const stampLeft = cardEl.querySelector('.stamp-left');
    const stampRight = cardEl.querySelector('.stamp-right');

    function resetCard() {
      cardEl.style.transition = 'transform 0.28s cubic-bezier(0.22, 1, 0.36, 1)';
      cardEl.style.transform = 'translate3d(0, 0, 0) rotate(0deg)';
      if (stampLeft) stampLeft.style.opacity = '0';
      if (stampRight) stampRight.style.opacity = '0';
      cardEl.classList.remove('swiping-left', 'swiping-right');
      if (activeSide) {
        activeSide = null;
        if (callbacks.onPreview) callbacks.onPreview(null);
      }
    }

    function commit(side) {
      if (locked) return;
      locked = true;
      const dir = side === 'right' ? 1 : -1;
      cardEl.style.transition = 'transform 0.32s cubic-bezier(0.25, 0.8, 0.25, 1), opacity 0.28s ease';
      cardEl.style.transform = `translate3d(${dir * 420}px, 24px, 0) rotate(${dir * 18}deg)`;
      cardEl.style.opacity = '0';
      if (callbacks.onPreview) callbacks.onPreview(null);
      setTimeout(() => {
        if (callbacks.onCommit) callbacks.onCommit(side);
      }, 250);
    }

    function onPointerDown(e) {
      if (locked) return;
      if (e.button !== undefined && e.button !== 0) return;
      // Ignore drags starting on interactive elements inside card if any
      if (e.target.closest('button')) return;
      isDragging = true;
      startX = e.clientX;
      startY = e.clientY;
      currentX = 0;
      cardEl.style.transition = 'none';
      cardEl.setPointerCapture(e.pointerId);
    }

    function onPointerMove(e) {
      if (!isDragging || locked) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      // Only activate horizontal card drag once dx dominates slightly
      currentX = dx;
      const rot = Math.max(-16, Math.min(16, dx * 0.055));
      const yShift = Math.max(-20, Math.min(20, dy * 0.12));
      cardEl.style.transform = `translate3d(${dx}px, ${yShift}px, 0) rotate(${rot}deg)`;

      const progress = Math.min(1, Math.abs(dx) / THRESHOLD);
      if (dx < -16) {
        if (stampLeft) stampLeft.style.opacity = String(progress);
        if (stampRight) stampRight.style.opacity = '0';
        cardEl.classList.add('swiping-left');
        cardEl.classList.remove('swiping-right');
        if (activeSide !== 'left') {
          activeSide = 'left';
          if (callbacks.onPreview) callbacks.onPreview('left');
        }
      } else if (dx > 16) {
        if (stampRight) stampRight.style.opacity = String(progress);
        if (stampLeft) stampLeft.style.opacity = '0';
        cardEl.classList.add('swiping-right');
        cardEl.classList.remove('swiping-left');
        if (activeSide !== 'right') {
          activeSide = 'right';
          if (callbacks.onPreview) callbacks.onPreview('right');
        }
      } else {
        if (stampLeft) stampLeft.style.opacity = '0';
        if (stampRight) stampRight.style.opacity = '0';
        cardEl.classList.remove('swiping-left', 'swiping-right');
        if (activeSide !== null) {
          activeSide = null;
          if (callbacks.onPreview) callbacks.onPreview(null);
        }
      }
    }

    function onPointerUp(e) {
      if (!isDragging || locked) return;
      isDragging = false;
      try {
        cardEl.releasePointerCapture(e.pointerId);
      } catch (err) {
        // Ignore if not captured
      }
      if (currentX <= -THRESHOLD) {
        commit('left');
      } else if (currentX >= THRESHOLD) {
        commit('right');
      } else {
        resetCard();
      }
    }

    cardEl.addEventListener('pointerdown', onPointerDown);
    cardEl.addEventListener('pointermove', onPointerMove);
    cardEl.addEventListener('pointerup', onPointerUp);
    cardEl.addEventListener('pointercancel', onPointerUp);

    return {
      triggerCommit: commit,
      destroy() {
        cardEl.removeEventListener('pointerdown', onPointerDown);
        cardEl.removeEventListener('pointermove', onPointerMove);
        cardEl.removeEventListener('pointerup', onPointerUp);
        cardEl.removeEventListener('pointercancel', onPointerUp);
      }
    };
  }

  global.XIJING = global.XIJING || {};
  global.XIJING.attachCardSwipe = attachCardSwipe;
})(window);
