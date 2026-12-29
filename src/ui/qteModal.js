(function (global) {
  class QteModal {
    constructor(overlayEl) {
      this.overlayEl = overlayEl;
      this.rafId = null;
      this.resolved = false;
    }

    open(qte, onResolve, durationMs) {
      const DURATION_MS = durationMs || 3500;
      this.resolved = false;
      const el = this.overlayEl;
      el.innerHTML = '';

      const box = document.createElement('div');
      box.className = 'qte-box';

      const header = document.createElement('div');
      header.className = 'qte-header';
      header.innerHTML = `
        <span class="qte-alert-pill">⚡ 限时嘴硬找补 QTE</span>
        <span class="qte-timer" id="qteTimerText">${(DURATION_MS / 1000).toFixed(1)}s</span>
      `;

      const barTrack = document.createElement('div');
      barTrack.className = 'qte-bar-track';
      const barFill = document.createElement('div');
      barFill.className = 'qte-bar-fill';
      barTrack.appendChild(barFill);

      const askerRow = document.createElement('div');
      askerRow.className = 'qte-asker-row';
      askerRow.innerHTML = `
        <div class="qte-asker-avatar">${qte.askerAvatar || '🧐'}</div>
        <div class="qte-asker-meta">
          <div class="qte-asker-name">${qte.asker} <span class="qte-context">${qte.context || '逻辑质检警报'}</span></div>
          <div class="qte-question">“${qte.question}”</div>
        </div>
      `;

      const prompt = document.createElement('div');
      prompt.className = 'qte-tip';
      prompt.textContent = '限时选出最“俊杰味”的话术反制（答对暴击/回尊严，失误受重击）：';

      const optList = document.createElement('div');
      optList.className = 'qte-options';

      const finish = (chosenOpt, btnEl) => {
        if (this.resolved) return;
        this.resolved = true;
        if (this.rafId) cancelAnimationFrame(this.rafId);

        const allBtns = optList.querySelectorAll('button');
        allBtns.forEach((b) => (b.disabled = true));

        if (chosenOpt && chosenOpt.correct) {
          if (btnEl) btnEl.classList.add('qte-opt-correct');
          if (global.XIJING.Sound) global.XIJING.Sound.qteWin();
          feedback.className = 'qte-feedback qte-feedback-win';
          feedback.textContent = '👑 嘴硬成功！成功保住体面（👑 +15，🫓 大饼 +1）';
        } else {
          if (btnEl) btnEl.classList.add('qte-opt-wrong');
          // Highlight the real Junjie retort
          allBtns.forEach((b, i) => {
            if (qte.options[i] && qte.options[i].correct) {
              b.classList.add('qte-opt-hint');
            }
          });
          if (global.XIJING.Sound) global.XIJING.Sound.qteFail();
          feedback.className = 'qte-feedback qte-feedback-fail';
          feedback.textContent = chosenOpt
            ? '💥 被群友当场拆穿逻辑漏洞！（👑 -15）'
            : '⏰ 超时闭麦！被新石溪当场公开处刑！（👑 -15）';
        }

        setTimeout(() => {
          el.classList.add('hidden');
          onResolve(chosenOpt || null);
        }, 950);
      };

      qte.options.forEach((opt) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'qte-option-btn';
        btn.textContent = opt.text;
        btn.addEventListener('click', () => finish(opt, btn));
        optList.appendChild(btn);
      });

      const feedback = document.createElement('div');
      feedback.className = 'qte-feedback';

      box.appendChild(header);
      box.appendChild(barTrack);
      box.appendChild(askerRow);
      box.appendChild(prompt);
      box.appendChild(optList);
      box.appendChild(feedback);
      el.appendChild(box);
      el.classList.remove('hidden');

      if (global.XIJING.Sound) global.XIJING.Sound.qteAlert();

      const timerText = box.querySelector('#qteTimerText');
      const startTime = performance.now();

      const tick = (now) => {
        if (this.resolved) return;
        const elapsed = now - startTime;
        const left = Math.max(0, DURATION_MS - elapsed);
        const pct = (left / DURATION_MS) * 100;
        barFill.style.width = `${pct}%`;
        timerText.textContent = `${(left / 1000).toFixed(1)}s`;
        if (left <= 1200) {
          barFill.classList.add('urgent');
          timerText.classList.add('urgent');
        }
        if (left <= 0) {
          finish(null, null);
          return;
        }
        this.rafId = requestAnimationFrame(tick);
      };
      this.rafId = requestAnimationFrame(tick);
    }
  }

  global.XIJING = global.XIJING || {};
  global.XIJING.QteModal = QteModal;
})(window);
