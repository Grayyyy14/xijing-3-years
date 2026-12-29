(function (global) {
  const SENDER_COLORS = {
    沈阳: '#60A5FA',
    唐凯杰: '#C084FC',
    盛俊辉: '#2DD4BF',
    孔老师: '#F87171',
    cc哥哥: '#4ADE80',
    阿鸡哥: '#FBBF24',
    '张磊(磊磊)': '#818CF8',
    '11': '#95EC69',
    系统: '#FDE047'
  };

  class DanmakuLayer {
    constructor(layerEl, historyEl) {
      this.layerEl = layerEl;
      this.historyEl = historyEl;
      this.enabled = true;
      this.history = [];
      this.lanes = [6, 26, 46, 66];
      this.laneIdx = 0;
    }

    setEnabled(flag) {
      this.enabled = !!flag;
      this.layerEl.style.opacity = this.enabled ? '1' : '0';
    }

    clearHistory() {
      this.history = [];
      this.layerEl.innerHTML = '';
      if (this.historyEl) this.historyEl.innerHTML = '';
    }

    shoot(sender, text, isPinned) {
      const color = SENDER_COLORS[sender] || '#FFFFFF';
      this.history.push({ sender, text, color, time: new Date().toLocaleTimeString().slice(0, 5) });
      if (this.history.length > 120) this.history.shift();
      this.appendHistoryDom(sender, text, color);

      if (!this.enabled || !this.layerEl) return;

      const node = document.createElement('div');
      if (isPinned) {
        node.className = 'dm-item dm-pinned';
        node.innerHTML = `<span class="dm-sender" style="color:${color}">${sender}：</span>${text}`;
        this.layerEl.appendChild(node);
        setTimeout(() => node.remove(), 2600);
        return;
      }

      const laneTop = this.lanes[this.laneIdx % this.lanes.length];
      this.laneIdx++;
      node.className = 'dm-item dm-scroll';
      node.style.top = `${laneTop}px`;
      const dur = 5.2 + Math.random() * 1.8;
      node.style.animationDuration = `${dur.toFixed(2)}s`;
      node.innerHTML = `<span class="dm-sender" style="color:${color}">[${sender}]</span> ${text}`;
      this.layerEl.appendChild(node);
      setTimeout(() => node.remove(), Math.ceil(dur * 1000) + 120);
    }

    shootBurst(list) {
      if (!Array.isArray(list)) return;
      list.forEach((item, idx) => {
        setTimeout(() => {
          this.shoot(item.sender || '系统', item.text, !!item.pinned);
        }, idx * 420);
      });
    }

    appendHistoryDom(sender, text, color) {
      if (!this.historyEl) return;
      const row = document.createElement('div');
      row.className = 'dm-log-row';
      row.innerHTML = `<span class="dm-log-sender" style="color:${color}">${sender}</span><span class="dm-log-text">${text}</span>`;
      this.historyEl.appendChild(row);
      this.historyEl.scrollTop = this.historyEl.scrollHeight;
    }
  }

  global.XIJING = global.XIJING || {};
  global.XIJING.DanmakuLayer = DanmakuLayer;
})(window);
