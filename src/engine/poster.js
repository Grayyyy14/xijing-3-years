(function (global) {
  function drawRoundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function wrapText(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
    const chars = Array.from(text);
    let line = '';
    let lineCount = 0;
    let curY = y;

    for (let i = 0; i < chars.length; i++) {
      const testLine = line + chars[i];
      if (ctx.measureText(testLine).width > maxWidth && line !== '') {
        lineCount++;
        if (maxLines && lineCount >= maxLines) {
          ctx.fillText(line.slice(0, -1) + '…', x, curY);
          return curY + lineHeight;
        }
        ctx.fillText(line, x, curY);
        line = chars[i];
        curY += lineHeight;
      } else {
        line = testLine;
      }
    }
    if (line) {
      ctx.fillText(line, x, curY);
      curY += lineHeight;
    }
    return curY;
  }

  function renderPosterCanvas(state, ending, unlockedCount, totalEndings) {
    const W = 750;
    const H = 1120;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    // Background
    const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
    if (ending.tier === 'ssr') {
      bgGrad.addColorStop(0, '#141B29');
      bgGrad.addColorStop(1, '#261C12');
    } else if (ending.tier === 'sr') {
      bgGrad.addColorStop(0, '#132422');
      bgGrad.addColorStop(1, '#1A1F2B');
    } else {
      bgGrad.addColorStop(0, '#1C1E24');
      bgGrad.addColorStop(1, '#2B2F3A');
    }
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // Subtle decorative snow dots
    ctx.fillStyle = 'rgba(255,255,255,0.06)';
    for (let i = 0; i < 36; i++) {
      const rx = (i * 97) % W;
      const ry = (i * 151) % 340;
      const rr = (i % 4) + 2;
      ctx.beginPath();
      ctx.arc(rx, ry, rr, 0, Math.PI * 2);
      ctx.fill();
    }

    // Header tag
    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    drawRoundRect(ctx, 48, 44, 300, 42, 21);
    ctx.fill();
    ctx.fillStyle = '#D8E2EC';
    ctx.font = '600 21px "Microsoft YaHei", "PingFang SC", sans-serif';
    ctx.fillText('西京三年 · 官方生存鉴定报告', 70, 72);

    // Rarity badge
    const badgeColor =
      ending.tier === 'ssr'
        ? '#F5B041'
        : ending.tier === 'sr'
        ? '#38B2AC'
        : ending.tier === 'r'
        ? '#63B3ED'
        : '#F56565';
    ctx.fillStyle = badgeColor;
    drawRoundRect(ctx, W - 246, 44, 198, 42, 21);
    ctx.fill();
    ctx.fillStyle = '#111827';
    ctx.font = 'bold 20px "Microsoft YaHei", "PingFang SC", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(ending.badge, W - 147, 72);
    ctx.textAlign = 'left';

    // White main card
    ctx.fillStyle = '#FFFFFF';
    drawRoundRect(ctx, 40, 114, W - 80, 916, 28);
    ctx.fill();

    // Top accent strip inside card
    ctx.fillStyle = badgeColor;
    drawRoundRect(ctx, 40, 114, W - 80, 12, 6);
    ctx.fill();

    // Pixel Junjie Portrait & Title
    const poseMap = {
      emperor_ascension: 'emperor',
      true_ending: 'pay',
      good_ending: 'study',
      frost_god_ending: 'freeze',
      depressed_ending: 'freeze',
      toolman_ending: 'type_one',
      pie_king_ending: 'pie',
      bankrupt_ending: 'sweat',
      ktv_slap_ending: 'sweat',
      zilong_2_ending: 'freeze',
      isolated_ending: 'sweat',
      unemployed_ending: 'sweat'
    };
    const pose = poseMap[ending.id] || 'idle';
    if (global.XIJING && global.XIJING.renderJunjieToCanvas) {
      ctx.fillStyle = '#E8F2EC';
      drawRoundRect(ctx, 72, 146, 86, 86, 16);
      ctx.fill();
      global.XIJING.renderJunjieToCanvas(ctx, 75, 149, 80, pose, 0);
    } else {
      ctx.font = '64px "Segoe UI Emoji", "Apple Color Emoji", sans-serif';
      ctx.fillText(ending.emoji, 76, 206);
    }

    ctx.fillStyle = '#111827';
    ctx.font = 'bold 34px "Microsoft YaHei", "PingFang SC", sans-serif';
    const afterTitleY = wrapText(ctx, `《${ending.title}》`, 174, 178, 495, 44, 2);

    ctx.fillStyle = '#6B7280';
    ctx.font = '500 22px "Microsoft YaHei", "PingFang SC", sans-serif';
    const endDate = global.XIJING.formatMonth(state.month);
    ctx.fillText(`存活：${state.month} / 36 个月（止步 ${endDate}）`, 76, Math.max(afterTitleY + 26, 256));

    // Quote Box (WeChat green tint)
    const quoteTop = 286;
    ctx.fillStyle = '#F2F9EE';
    drawRoundRect(ctx, 72, quoteTop, W - 144, 126, 16);
    ctx.fill();
    ctx.strokeStyle = '#95EC69';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#07C160';
    ctx.font = 'bold 20px "Microsoft YaHei", "PingFang SC", sans-serif';
    ctx.fillText('年度语录 · 11', 96, quoteTop + 34);

    ctx.fillStyle = '#1F2937';
    ctx.font = 'italic 23px "Microsoft YaHei", "PingFang SC", sans-serif';
    wrapText(ctx, `“${ending.quote}”`, 96, quoteTop + 72, W - 192, 32, 2);

    // Summary
    ctx.fillStyle = '#374151';
    ctx.font = '400 23px "Microsoft YaHei", "PingFang SC", sans-serif';
    wrapText(ctx, ending.summary, 76, 454, W - 152, 34, 5);

    // Divider
    ctx.strokeStyle = '#E5E7EB';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(72, 646);
    ctx.lineTo(W - 72, 646);
    ctx.stroke();

    // 4 core stats grid
    const stats = [
      { label: '💰 最终余额', val: global.XIJING.formatMoney(state.money), pct: Math.max(0, Math.min(100, (state.money / 35000) * 100)), color: '#07C160' },
      { label: '👑 皇帝尊严', val: `${state.dignity} / 100`, pct: state.dignity, color: '#F59E0B' },
      { label: '🤝 社交安全感', val: `${state.social} / 100`, pct: state.social, color: '#3B82F6' },
      { label: '📘 初会/实力', val: `${state.study} / 100${state.chuhuiCertified ? ' (持证)' : ''}`, pct: state.study, color: '#8B5CF6' }
    ];

    stats.forEach((s, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const sx = 72 + col * 314;
      const sy = 674 + row * 94;

      ctx.fillStyle = '#F9FAFB';
      drawRoundRect(ctx, sx, sy, 292, 78, 14);
      ctx.fill();

      ctx.fillStyle = '#4B5563';
      ctx.font = '600 20px "Microsoft YaHei", "PingFang SC", sans-serif';
      ctx.fillText(s.label, sx + 16, sy + 30);

      ctx.fillStyle = '#111827';
      ctx.font = 'bold 21px "Microsoft YaHei", "PingFang SC", sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(s.val, sx + 276, sy + 30);
      ctx.textAlign = 'left';

      // Progress track
      ctx.fillStyle = '#E5E7EB';
      drawRoundRect(ctx, sx + 16, sy + 48, 260, 12, 6);
      ctx.fill();

      ctx.fillStyle = s.color;
      drawRoundRect(ctx, sx + 16, sy + 48, Math.max(10, (260 * s.pct) / 100), 12, 6);
      ctx.fill();
    });

    // Hidden counters row
    const badges = [
      { title: '🫓 欠兄弟大饼', val: `${state.pie} 张` },
      { title: '🥶 空教室打卡', val: `${state.frost} 夜` },
      { title: '🏆 结局收集度', val: `${unlockedCount} / ${totalEndings}` }
    ];
    badges.forEach((b, idx) => {
      const bx = 72 + idx * 208;
      const by = 884;
      ctx.fillStyle = '#F3F4F6';
      drawRoundRect(ctx, bx, by, 192, 92, 16);
      ctx.fill();

      ctx.fillStyle = '#6B7280';
      ctx.font = '500 19px "Microsoft YaHei", "PingFang SC", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(b.title, bx + 96, by + 34);

      ctx.fillStyle = '#111827';
      ctx.font = 'bold 28px "Microsoft YaHei", "PingFang SC", sans-serif';
      ctx.fillText(b.val, bx + 96, by + 74);
    });
    ctx.textAlign = 'left';

    // Footer
    ctx.fillStyle = '#9CA3AF';
    ctx.font = '500 20px "Microsoft YaHei", "PingFang SC", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('《西京三年：零下三度的皇帝》 · 新石溪荣誉出品', W / 2, 1076);
    ctx.textAlign = 'left';

    return canvas;
  }

  function buildShareText(state, ending, unlockedCount, totalEndings) {
    const endDate = global.XIJING.formatMonth(state.month);
    const cert = state.chuhuiCertified ? '✅已拿初会证' : '❌未过初会';
    return [
      `【西京三年：零下三度的皇帝 · 生存鉴定】`,
      `🏆 达成结局：《${ending.title}》（${ending.badge}）`,
      `📅 存活时长：${state.month}/36个月（止步${endDate}）`,
      `💰 余额 ${global.XIJING.formatMoney(state.money)} ｜ 👑 尊严 ${state.dignity} ｜ 🤝 社交 ${state.social} ｜ 📘 实力 ${state.study} (${cert})`,
      `🫓 欠兄弟请客大饼：${state.pie}张 ｜ 🥶 空教室打卡：${state.frost}夜`,
      `💬 年度语录：“${ending.quote}”`,
      `📚 结局图鉴进度：${unlockedCount}/${totalEndings} —— 来新石溪比比你能熬几个月！`
    ].join('\n');
  }

  global.XIJING = global.XIJING || {};
  global.XIJING.renderPosterCanvas = renderPosterCanvas;
  global.XIJING.buildShareText = buildShareText;
})(window);
