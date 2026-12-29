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

  function renderPosterCanvas(run, act, ending, meta, totalEndings) {
    const W = 750;
    const H = 1120;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
    if (ending.tier === 'ssr') {
      bgGrad.addColorStop(0, '#141B29');
      bgGrad.addColorStop(1, '#2B1F0F');
    } else if (ending.tier === 'sr') {
      bgGrad.addColorStop(0, '#132624');
      bgGrad.addColorStop(1, '#1B2030');
    } else {
      bgGrad.addColorStop(0, '#191C24');
      bgGrad.addColorStop(1, '#292D3A');
    }
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // Header pill
    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    drawRoundRect(ctx, 44, 42, 370, 44, 22);
    ctx.fill();
    ctx.fillStyle = '#E2E8F0';
    ctx.font = '600 20px "Microsoft YaHei", "PingFang SC", sans-serif';
    ctx.fillText(`第 ${run.timelineId} 平行时空 · 爬塔鉴定战报`, 68, 71);

    const badgeColor =
      ending.tier === 'ssr' ? '#F5B041' : ending.tier === 'sr' ? '#38B2AC' : ending.tier === 'r' ? '#63B3ED' : '#F56565';
    ctx.fillStyle = badgeColor;
    drawRoundRect(ctx, W - 246, 42, 202, 44, 22);
    ctx.fill();
    ctx.fillStyle = '#111827';
    ctx.font = 'bold 20px "Microsoft YaHei", "PingFang SC", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(ending.badge, W - 145, 71);
    ctx.textAlign = 'left';

    // White Card
    ctx.fillStyle = '#FFFFFF';
    drawRoundRect(ctx, 38, 112, W - 76, 922, 28);
    ctx.fill();
    ctx.fillStyle = badgeColor;
    drawRoundRect(ctx, 38, 112, W - 76, 12, 6);
    ctx.fill();

    // Pixel Junjie portrait
    if (global.XIJING && global.XIJING.renderJunjieToCanvas) {
      ctx.fillStyle = '#E8F2EC';
      drawRoundRect(ctx, 70, 146, 92, 92, 18);
      ctx.fill();
      global.XIJING.renderJunjieToCanvas(ctx, 76, 152, 80, ending.pose || 'idle', act ? act.outfit : 'xijing');
    }

    ctx.fillStyle = '#111827';
    ctx.font = 'bold 32px "Microsoft YaHei", "PingFang SC", sans-serif';
    const afterTitleY = wrapText(ctx, `${ending.emoji} 《${ending.title}》`, 178, 178, 496, 42, 2);

    ctx.fillStyle = '#6B7280';
    ctx.font = '500 21px "Microsoft YaHei", "PingFang SC", sans-serif';
    ctx.fillText(
      `到达：${act ? act.name : '终章'} · 共闯过 ${run.totalFloorsCleared} / 35 层`,
      70,
      Math.max(afterTitleY + 26, 266)
    );

    // Quote Box
    ctx.fillStyle = '#F2F9EE';
    drawRoundRect(ctx, 68, 292, W - 136, 122, 16);
    ctx.fill();
    ctx.strokeStyle = '#95EC69';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#07C160';
    ctx.font = 'bold 19px "Microsoft YaHei", "PingFang SC", sans-serif';
    ctx.fillText('平行时空语录 · 石俊杰 (11)', 92, 326);

    ctx.fillStyle = '#1F2937';
    ctx.font = 'italic 22px "Microsoft YaHei", "PingFang SC", sans-serif';
    wrapText(ctx, `“${ending.quote}”`, 92, 362, W - 184, 30, 2);

    // Summary
    ctx.fillStyle = '#374151';
    ctx.font = '400 22px "Microsoft YaHei", "PingFang SC", sans-serif';
    wrapText(ctx, ending.summary, 70, 456, W - 140, 33, 5);

    // Divider
    ctx.strokeStyle = '#E5E7EB';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(68, 642);
    ctx.lineTo(W - 68, 642);
    ctx.stroke();

    // 4 Core Stats
    const stats = [
      { label: '💰 最终余额', val: global.XIJING.formatMoney(run.money), pct: Math.max(0, Math.min(100, (run.money / 25000) * 100)), color: '#07C160' },
      { label: '👑 尊严心态', val: `${run.dignity} / ${run.maxDignity}`, pct: (run.dignity / run.maxDignity) * 100, color: '#F59E0B' },
      { label: '🤝 社交安全', val: `${run.social} / 100`, pct: run.social, color: '#3B82F6' },
      { label: '📘 初会实力', val: `${run.study}${run.chuhuiCertified ? ' (持证)' : ''}`, pct: run.study, color: '#8B5CF6' }
    ];

    stats.forEach((s, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const sx = 68 + col * 316;
      const sy = 670 + row * 94;
      ctx.fillStyle = '#F9FAFB';
      drawRoundRect(ctx, sx, sy, 298, 78, 14);
      ctx.fill();
      ctx.fillStyle = '#4B5563';
      ctx.font = '600 19px "Microsoft YaHei", sans-serif';
      ctx.fillText(s.label, sx + 16, sy + 30);
      ctx.fillStyle = '#111827';
      ctx.font = 'bold 20px "Microsoft YaHei", sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(s.val, sx + 282, sy + 30);
      ctx.textAlign = 'left';
      ctx.fillStyle = '#E5E7EB';
      drawRoundRect(ctx, sx + 16, sy + 48, 266, 12, 6);
      ctx.fill();
      ctx.fillStyle = s.color;
      drawRoundRect(ctx, sx + 16, sy + 48, Math.max(10, (266 * s.pct) / 100), 12, 6);
      ctx.fill();
    });

    // Bottom badges
    const badges = [
      { title: '🎒 遗物构筑', val: `${run.relics.length} 件` },
      { title: '🫓 欠兄弟大饼', val: `${run.pie} 张` },
      { title: '✨ 获记忆碎片', val: `+${run.earnedShards}` }
    ];
    badges.forEach((b, idx) => {
      const bx = 68 + idx * 210;
      const by = 882;
      ctx.fillStyle = '#F3F4F6';
      drawRoundRect(ctx, bx, by, 194, 92, 16);
      ctx.fill();
      ctx.fillStyle = '#6B7280';
      ctx.font = '500 18px "Microsoft YaHei", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(b.title, bx + 97, by + 34);
      ctx.fillStyle = '#111827';
      ctx.font = 'bold 28px "Microsoft YaHei", sans-serif';
      ctx.fillText(b.val, bx + 97, by + 74);
    });
    ctx.textAlign = 'left';

    ctx.fillStyle = '#9CA3AF';
    ctx.font = '500 19px "Microsoft YaHei", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`《零下三度的皇帝 v2.0 · 平行时空爬塔》 · 结局图鉴 ${meta.unlockedEndings.length}/${totalEndings}`, W / 2, 1078);
    ctx.textAlign = 'left';

    return canvas;
  }

  function buildShareText(run, act, ending, meta, totalEndings) {
    const cert = run.chuhuiCertified ? '✅已拿初会证' : '❌未过初会';
    return [
      `【零下三度的皇帝 v2.0 · 第${run.timelineId}平行时空战报】`,
      `🏆 达成结局：《${ending.title}》（${ending.badge}）`,
      `🗼 爬塔进度：${act ? act.name : '终章'} · 闯过 ${run.totalFloorsCleared}/35 层`,
      `💰 余额 ${global.XIJING.formatMoney(run.money)} ｜ 👑 尊严 ${run.dignity}/${run.maxDignity} ｜ 📘 实力 ${run.study}(${cert})`,
      `🎒 携带遗物：${run.relics.length}件 ｜ 🫓 欠大饼：${run.pie}张 ｜ ✨ 结算记忆碎片：+${run.earnedShards}`,
      `💬 年度语录：“${ending.quote}”`,
      `📚 结局图鉴：${meta.unlockedEndings.length}/${totalEndings} —— 来新石溪比比谁先通关鼓山班长和西京心魔！`
    ].join('\n');
  }

  global.XIJING = global.XIJING || {};
  global.XIJING.renderPosterCanvas = renderPosterCanvas;
  global.XIJING.buildShareText = buildShareText;
})(window);
