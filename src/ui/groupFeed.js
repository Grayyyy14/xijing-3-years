(function (global) {
  const MEMBER_META = {
    '11': { name: '11 (你)', avatar: '🦆', bg: '#07C160', isSelf: true },
    Gray: { name: 'Gray', avatar: '🧠', bg: '#3B82F6' },
    '...': { name: '...', avatar: '🧐', bg: '#8B5CF6' },
    pursue: { name: 'pursue', avatar: '🔥', bg: '#EF4444' },
    唐老板: { name: '唐老板', avatar: '💰', bg: '#F59E0B' },
    cc: { name: 'cc', avatar: '🎮', bg: '#10B981' },
    系统通知: { name: '系统通知', avatar: '📢', bg: '#64748B', isSystem: true }
  };

  class GroupFeed {
    constructor(miniListEl, drawerListEl, badgeEl, statusEl) {
      this.miniListEl = miniListEl;
      this.drawerListEl = drawerListEl;
      this.badgeEl = badgeEl;
      this.statusEl = statusEl;
      this.messages = [];
      this.timers = [];
    }

    clear() {
      this.timers.forEach((t) => clearTimeout(t));
      this.timers = [];
      this.messages = [];
      this.miniListEl.innerHTML = '';
      this.drawerListEl.innerHTML = '';
      if (this.badgeEl) this.badgeEl.textContent = '0';
    }

    pushImmediate(msg) {
      this.messages.push(msg);
      const miniNode = this.createMiniNode(msg);
      this.miniListEl.appendChild(miniNode);
      // Keep mini feed snappy (max 14 rendered in mini bar, all in full drawer)
      while (this.miniListEl.children.length > 14) {
        this.miniListEl.removeChild(this.miniListEl.firstChild);
      }
      this.miniListEl.scrollTop = this.miniListEl.scrollHeight;

      const fullNode = this.createDrawerNode(msg);
      this.drawerListEl.appendChild(fullNode);
      this.drawerListEl.scrollTop = this.drawerListEl.scrollHeight;

      if (this.badgeEl) {
        this.badgeEl.textContent = String(this.messages.length);
      }
    }

    streamMessages(msgs, playSound) {
      let delay = 0;
      msgs.forEach((msg, idx) => {
        const t1 = setTimeout(() => {
          if (this.statusEl && !msg.isSystem && msg.sender !== '11') {
            this.statusEl.textContent = `${msg.sender} 正在输入...`;
          }
        }, delay);
        this.timers.push(t1);

        delay += idx === 0 ? 120 : 420;
        const t2 = setTimeout(() => {
          this.pushImmediate(msg);
          if (playSound && global.XIJING.Sound) {
            global.XIJING.Sound.msgPop();
          }
          if (this.statusEl && idx === msgs.length - 1) {
            this.statusEl.textContent = '在线 6 人';
          }
        }, delay);
        this.timers.push(t2);
      });
    }

    createMiniNode(msg) {
      const div = document.createElement('div');
      if (msg.isSystem) {
        div.className = 'mini-msg mini-msg-system';
        div.textContent = msg.text;
        return div;
      }
      const meta = MEMBER_META[msg.sender] || { name: msg.sender, avatar: '💬', bg: '#6B7280' };
      div.className = meta.isSelf ? 'mini-msg mini-msg-self' : 'mini-msg';

      const avatar = document.createElement('span');
      avatar.className = 'mini-avatar';
      avatar.style.background = meta.bg;
      if (meta.isSelf && global.XIJING && global.XIJING.createJunjieAvatar) {
        if (!this._selfAvatarUrl) {
          this._selfAvatarUrl = global.XIJING.createJunjieAvatar('idle');
        }
        const img = document.createElement('img');
        img.className = 'pixel-avatar-img';
        img.src = this._selfAvatarUrl;
        img.alt = '11';
        avatar.appendChild(img);
      } else {
        avatar.textContent = meta.avatar;
      }

      const content = document.createElement('div');
      content.className = 'mini-content';

      const senderSpan = document.createElement('span');
      senderSpan.className = 'mini-sender';
      senderSpan.textContent = meta.name;

      const bubble = document.createElement('span');
      bubble.className = meta.isSelf ? 'mini-bubble self-bubble' : 'mini-bubble';
      bubble.textContent = msg.text;

      content.appendChild(senderSpan);
      content.appendChild(bubble);
      div.appendChild(avatar);
      div.appendChild(content);
      return div;
    }

    createDrawerNode(msg) {
      const div = document.createElement('div');
      if (msg.isSystem) {
        div.className = 'drawer-msg drawer-msg-system';
        div.textContent = msg.text;
        return div;
      }
      const meta = MEMBER_META[msg.sender] || { name: msg.sender, avatar: '💬', bg: '#6B7280' };
      div.className = meta.isSelf ? 'drawer-msg drawer-msg-self' : 'drawer-msg';

      const avatar = document.createElement('div');
      avatar.className = 'drawer-avatar';
      avatar.style.background = meta.bg;
      if (meta.isSelf && global.XIJING && global.XIJING.createJunjieAvatar) {
        if (!this._selfAvatarUrl) {
          this._selfAvatarUrl = global.XIJING.createJunjieAvatar('idle');
        }
        const img = document.createElement('img');
        img.className = 'pixel-avatar-img';
        img.src = this._selfAvatarUrl;
        img.alt = '11';
        avatar.appendChild(img);
      } else {
        avatar.textContent = meta.avatar;
      }

      const body = document.createElement('div');
      body.className = 'drawer-body';

      const name = document.createElement('div');
      name.className = 'drawer-name';
      name.textContent = meta.name;

      const bubble = document.createElement('div');
      bubble.className = meta.isSelf ? 'drawer-bubble self-bubble' : 'drawer-bubble';
      bubble.textContent = msg.text;

      body.appendChild(name);
      body.appendChild(bubble);
      div.appendChild(avatar);
      div.appendChild(body);
      return div;
    }
  }

  global.XIJING = global.XIJING || {};
  global.XIJING.GroupFeed = GroupFeed;
})(window);
