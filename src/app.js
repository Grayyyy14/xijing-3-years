(function (global) {
  const XIJING = global.XIJING || {};

  async function loadGameData() {
    // Prefer fetching live JSON when served over http(s) so群友 can hot-edit events.json;
    // gracefully fall back to window.XIJING_DATA when double-clicked via file://.
    if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
      try {
        const [evRes, qteRes, endRes] = await Promise.all([
          fetch('src/data/events.json', { cache: 'no-store' }),
          fetch('src/data/qte.json', { cache: 'no-store' }),
          fetch('src/data/endings.json', { cache: 'no-store' })
        ]);
        if (evRes.ok && qteRes.ok && endRes.ok) {
          return {
            events: await evRes.json(),
            qte: await qteRes.json(),
            endings: await endRes.json()
          };
        }
      } catch (err) {
        // Fall through to bundled offline data
      }
    }
    if (global.XIJING_DATA) {
      return global.XIJING_DATA;
    }
    throw new Error('无法加载游戏数据文件（请运行 sync-data.ps1 或使用本地服务器打开）。');
  }

  function showToast(icon, text) {
    const stack = document.getElementById('toastStack');
    if (!stack) return;
    const item = document.createElement('div');
    item.className = 'toast-item';
    item.innerHTML = `<span style="font-size:16px">${icon}</span><span>${text}</span>`;
    stack.appendChild(item);
    setTimeout(() => {
      item.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
      item.style.opacity = '0';
      item.style.transform = 'translateY(-8px)';
      setTimeout(() => item.remove(), 300);
    }, 2600);
  }

  function showDeltaPopup(statKey, delta) {
    if (!delta || delta === 0) return;
    const statItem = document.querySelector(`.stat-item[data-stat="${statKey}"]`);
    if (!statItem) return;
    const pop = document.createElement('span');
    pop.className = `delta-float ${delta > 0 ? 'pos' : 'neg'}`;
    if (statKey === 'money') {
      const sign = delta > 0 ? '+' : '-';
      pop.textContent = `${sign}¥${Math.abs(delta).toLocaleString('zh-CN')}`;
    } else {
      pop.textContent = delta > 0 ? `+${delta}` : `${delta}`;
    }
    statItem.appendChild(pop);
    setTimeout(() => pop.remove(), 1100);
  }

  async function initApp() {
    const data = await loadGameData();
    const engine = new XIJING.GameEngine(data);

    const els = {
      phoneShell: document.getElementById('phoneShell'),
      monthDate: document.getElementById('monthDate'),
      monthProgress: document.getElementById('monthProgress'),
      dexCount: document.getElementById('dexCount'),
      valMoney: document.getElementById('valMoney'),
      barMoney: document.getElementById('barMoney'),
      valDignity: document.getElementById('valDignity'),
      barDignity: document.getElementById('barDignity'),
      valSocial: document.getElementById('valSocial'),
      barSocial: document.getElementById('barSocial'),
      valStudy: document.getElementById('valStudy'),
      barStudy: document.getElementById('barStudy'),
      badgePie: document.getElementById('badgePie'),
      badgeFrost: document.getElementById('badgeFrost'),
      badgeCert: document.getElementById('badgeCert'),
      cardStage: document.getElementById('cardStage'),
      btnChoiceLeft: document.getElementById('btnChoiceLeft'),
      btnChoiceRight: document.getElementById('btnChoiceRight'),
      descChoiceLeft: document.getElementById('descChoiceLeft'),
      descChoiceRight: document.getElementById('descChoiceRight'),
      btnRestart: document.getElementById('btnRestart'),
      btnDex: document.getElementById('btnDex'),
      btnSound: document.getElementById('btnSound'),
      btnTheme: document.getElementById('btnTheme'),
      splashOverlay: document.getElementById('splashOverlay'),
      btnStartGame: document.getElementById('btnStartGame'),
      btnSplashDex: document.getElementById('btnSplashDex'),
      qteOverlay: document.getElementById('qteOverlay'),
      endingOverlay: document.getElementById('endingOverlay'),
      dexOverlay: document.getElementById('dexOverlay'),
      chatDrawerOverlay: document.getElementById('chatDrawerOverlay'),
      groupFeedBar: document.getElementById('groupFeedBar'),
      btnCloseDrawer: document.getElementById('btnCloseDrawer'),
      groupMiniList: document.getElementById('groupMiniList'),
      groupDrawerList: document.getElementById('groupDrawerList'),
      msgCount: document.getElementById('msgCount'),
      groupStatus: document.getElementById('groupStatus'),
      pixelStageBar: document.getElementById('pixelStageBar'),
      pixelDioramaCanvas: document.getElementById('pixelDioramaCanvas'),
      pixelActionBadge: document.getElementById('pixelActionBadge'),
      pixelSpeechLine: document.getElementById('pixelSpeechLine'),
      splashPixelCanvas: document.getElementById('splashPixelCanvas')
    };

    const feed = new XIJING.GroupFeed(
      els.groupMiniList,
      els.groupDrawerList,
      els.msgCount,
      els.groupStatus
    );
    const qteModal = new XIJING.QteModal(els.qteOverlay);

    const pixelStage = new XIJING.PixelStage(els.pixelDioramaCanvas, { mode: 'diorama' });
    const splashStage = new XIJING.PixelStage(els.splashPixelCanvas, { mode: 'hero' });
    const interactiveActions = ['emperor', 'type_one', 'defend', 'freeze', 'pie', 'study', 'pay', 'sweat'];
    let easterIdx = 0;
    let currentBaseAction = 'idle';
    let reactionUntil = 0;
    let reactionRevertTimer = null;

    function updatePixelCaption(action, customLine) {
      const meta = (XIJING.JUNJIE_ACTIONS && XIJING.JUNJIE_ACTIONS[action]) || {
        label: '待机中',
        lines: ['西京学院日常营业中…']
      };
      els.pixelActionBadge.textContent = meta.label;
      els.pixelActionBadge.className = 'pixel-action-badge';
      if (action === 'sweat' || action === 'freeze') {
        els.pixelActionBadge.classList.add('mood-warn');
      } else if (action === 'emperor' || action === 'pie' || action === 'pay') {
        els.pixelActionBadge.classList.add('mood-gold');
      }
      els.pixelSpeechLine.textContent =
        customLine || meta.lines[Math.floor(Math.random() * meta.lines.length)];
    }

    function determineSceneForEvent(ev) {
      if (!ev) return 'campus';
      const tags = ev.tags || [];
      if (tags.includes('classroom')) return 'classroom';
      if (ev.chatType === 'dorm' || ev.category === '寝室') return 'dorm';
      if (tags.includes('doudou') || tags.includes('romance')) return 'ktv';
      if (ev.category === '学业' || tags.includes('exam')) return 'study';
      return 'campus';
    }

    function determineBaseAction(ev, s) {
      if (s && s.dignity >= 80) return 'emperor';
      if (ev && ev.tags && ev.tags.includes('classroom')) return 'freeze';
      if (ev && ev.category === '学业') return 'study';
      return 'idle';
    }

    function determineChoiceAction(ev, side, deltas) {
      if (!ev || !ev[side]) return 'idle';
      const opt = ev[side];
      const fx = deltas || opt.effects || {};
      if (opt.special === 'clear_pie' || (fx.money || 0) >= 1200) return 'pay';
      if ((fx.frost || 0) > 0) return 'freeze';
      if ((fx.pie || 0) > 0) return 'pie';
      if ((fx.study || 0) >= 10) return 'study';
      if (side === 'left' && (ev.category === '师门' || (opt.label && opt.label.indexOf('1') !== -1))) {
        return 'type_one';
      }
      if (side === 'right' && (fx.dignity || 0) >= 10) return 'defend';
      if ((fx.dignity || 0) <= -8) return 'sweat';
      return side === 'left' ? 'type_one' : 'defend';
    }

    function setPixelReaction(action, holdMs, customLine) {
      if (reactionRevertTimer) {
        clearTimeout(reactionRevertTimer);
        reactionRevertTimer = null;
      }
      pixelStage.setAction(action, 0);
      updatePixelCaption(action, customLine);
      if (holdMs && holdMs > 0) {
        reactionUntil = Date.now() + holdMs;
        reactionRevertTimer = setTimeout(() => {
          reactionUntil = 0;
          pixelStage.setAction(currentBaseAction, 0);
          updatePixelCaption(currentBaseAction);
        }, holdMs);
      } else {
        reactionUntil = 0;
      }
    }

    let currentSwipeCtrl = null;
    let inputLocked = false;

    // Apply saved theme & sound settings
    function syncPreferencesUI() {
      const save = engine.getSave();
      document.documentElement.setAttribute('data-theme', save.theme);
      els.btnTheme.textContent = save.theme === 'dark' ? '☀️' : '🌙';
      XIJING.Sound.setEnabled(save.soundEnabled);
      els.btnSound.textContent = save.soundEnabled ? '🔊' : '🔇';
      els.dexCount.textContent = `${save.unlockedEndings.length}/${data.endings.length}`;
    }

    function setPreviewDots(side) {
      document.querySelectorAll('.stat-item').forEach((item) => {
        item.classList.remove('preview-active');
      });
      if (!side) {
        if (Date.now() >= reactionUntil) {
          pixelStage.setAction(currentBaseAction, 0);
          updatePixelCaption(currentBaseAction);
        }
        return;
      }
      const stats = engine.getPreviewStats(side);
      stats.forEach((key) => {
        const el = document.querySelector(`.stat-item[data-stat="${key}"]`);
        if (el) el.classList.add('preview-active');
      });
      const ev = engine.state.currentEvent;
      if (ev && ev[side]) {
        const previewAct = determineChoiceAction(ev, side);
        pixelStage.setAction(previewAct, 0);
        updatePixelCaption(previewAct, `准备：${ev[side].label}…`);
      }
    }

    function renderStats(deltas) {
      const s = engine.state;
      els.monthDate.textContent = XIJING.formatMonth(s.month);
      els.monthProgress.textContent = `第 ${s.month}/${s.maxMonths} 月`;

      els.valMoney.textContent = XIJING.formatMoney(s.money);
      const moneyPct = Math.max(0, Math.min(100, (s.money / 35000) * 100));
      els.barMoney.style.width = `${moneyPct}%`;
      els.barMoney.classList.toggle('danger', s.money <= 3500);

      els.valDignity.textContent = String(s.dignity);
      els.barDignity.style.width = `${s.dignity}%`;
      els.barDignity.classList.toggle('danger', s.dignity <= 18 || s.dignity >= 88);

      els.valSocial.textContent = String(s.social);
      els.barSocial.style.width = `${s.social}%`;
      els.barSocial.classList.toggle('danger', s.social <= 18 || s.social >= 88);

      els.valStudy.textContent = s.chuhuiCertified ? '100✓' : String(s.study);
      els.barStudy.style.width = `${s.study}%`;

      els.badgePie.textContent = `🫓 欠大饼: ${s.pie}`;
      els.badgePie.classList.toggle('warn-chip', s.pie >= 5);
      els.badgePie.classList.toggle('cert-ok', s.pie === 0);

      els.badgeFrost.textContent = `🥶 空教室: ${s.frost}夜`;
      els.badgeFrost.classList.toggle('warn-chip', s.frost >= 4);

      if (s.chuhuiCertified) {
        els.badgeCert.textContent = '🏅 初会已持证';
        els.badgeCert.className = 'badge-chip cert-ok';
      } else {
        els.badgeCert.textContent = `📜 综测:${s.zongce} ${engine.checkScholarshipQualified() ? '·奖学金✓' : ''}`;
        els.badgeCert.className = engine.checkScholarshipQualified() ? 'badge-chip cert-ok' : 'badge-chip';
      }

      if (deltas) {
        ['money', 'dignity', 'social', 'study'].forEach((k) => {
          if (deltas[k]) showDeltaPopup(k, deltas[k]);
        });
      }
      syncPreferencesUI();
    }

    function renderCurrentCard() {
      if (currentSwipeCtrl) {
        currentSwipeCtrl.destroy();
        currentSwipeCtrl = null;
      }
      const oldCard = els.cardStage.querySelector('.event-card');
      if (oldCard) oldCard.remove();

      const ev = engine.state.currentEvent;
      if (!ev) return;

      pixelStage.setScene(determineSceneForEvent(ev));
      currentBaseAction = determineBaseAction(ev, engine.state);
      if (Date.now() >= reactionUntil) {
        pixelStage.setAction(currentBaseAction, 0);
        updatePixelCaption(currentBaseAction);
      }

      const card = document.createElement('div');
      card.className = 'event-card';
      const isFixed = typeof ev.fixedMonth === 'number';

      card.innerHTML = `
        <div class="swipe-stamp stamp-left">${ev.left.label}</div>
        <div class="swipe-stamp stamp-right">${ev.right.label}</div>
        <div class="card-meta">
          <div class="card-avatar">${ev.avatar || '💬'}</div>
          <div class="card-speaker-wrap">
            <div class="card-speaker">${ev.speaker}</div>
            <div class="card-cat-row">
              <span class="cat-tag ${isFixed ? 'fixed' : ''}">${isFixed ? '★ 必触发节点' : ev.category}</span>
              <span class="cat-tag">${XIJING.formatMonth(engine.state.month)}</span>
            </div>
          </div>
        </div>
        <h2 class="card-title">${ev.title}</h2>
        <div class="card-body">${ev.body}</div>
        <div class="card-swipe-hint">
          <span>← 左滑：${ev.left.label}</span>
          <span>右滑：${ev.right.label} →</span>
        </div>
      `;

      els.cardStage.appendChild(card);

      els.descChoiceLeft.textContent = ev.left.text;
      els.descChoiceRight.textContent = ev.right.text;
      els.btnChoiceLeft.querySelector('.choice-btn-head span').textContent = `← ${ev.left.label}`;
      els.btnChoiceRight.querySelector('.choice-btn-head span').textContent = `${ev.right.label} →`;

      currentSwipeCtrl = XIJING.attachCardSwipe(card, {
        onPreview(side) {
          setPreviewDots(side);
        },
        onCommit(side) {
          handleDecision(side);
        }
      });
    }

    function handleDecision(side) {
      if (inputLocked || engine.state.ended) return;
      inputLocked = true;
      setPreviewDots(null);
      XIJING.Sound.swipe(side);

      const res = engine.applyChoice(side);
      if (!res) {
        inputLocked = false;
        return;
      }

      renderStats(res.deltas);

      // Play reactive Pixel Junjie animation for the chosen action!
      const chosenAction = determineChoiceAction(res.event, side, res.deltas);
      setPixelReaction(chosenAction, 1800, res.option.junjieSay || null);

      // Show achievement toasts
      (res.newlyUnlockedAchievements || []).forEach((ach) => {
        XIJING.Sound.achievement();
        showToast(ach.icon, `解锁成就【${ach.title}】：${ach.desc}`);
      });

      // Stream Junjie's message + extra system notices + brothers' comments
      const feedBatch = [];
      if (res.option.junjieSay) {
        feedBatch.push({ sender: '11', text: res.option.junjieSay });
      }
      (res.extraMessages || []).forEach((m) => feedBatch.push(m));
      (res.option.comments || []).forEach((c) => feedBatch.push(c));
      feed.streamMessages(feedBatch, true);

      // Branch 1: Ended immediately
      if (res.ending) {
        setTimeout(() => {
          openEndingModal(res.ending);
          inputLocked = false;
        }, 650);
        return;
      }

      // Branch 2: Trigger 3-second QTE
      if (res.qte) {
        setTimeout(() => {
          setPixelReaction('sweat', 0, '逻辑质检警报！汗流浃背了…');
          qteModal.open(res.qte, (chosenOpt) => {
            const qteRes = engine.resolveQte(res.qte, chosenOpt);
            renderStats(qteRes.deltas);
            if (qteRes.success) {
              setPixelReaction('emperor', 2200, '嘴硬成功！朕的体面保住了！');
            } else {
              setPixelReaction('sweat', 1800, '被群友拆穿了…光速闭麦');
            }
            (qteRes.newlyUnlockedAchievements || []).forEach((ach) => {
              XIJING.Sound.achievement();
              showToast(ach.icon, `解锁成就【${ach.title}】：${ach.desc}`);
            });

            const qteMsgs = [];
            (qteRes.junjieReply || []).forEach((line) => qteMsgs.push({ sender: '11', text: line }));
            (qteRes.groupReaction || []).forEach((m) => qteMsgs.push(m));
            feed.streamMessages(qteMsgs, true);

            if (qteRes.ending) {
              setTimeout(() => {
                openEndingModal(qteRes.ending);
                inputLocked = false;
              }, 700);
            } else {
              engine.advanceMonth();
              renderStats();
              renderCurrentCard();
              inputLocked = false;
            }
          });
        }, 520);
        return;
      }

      // Branch 3: Normal progression to next month
      setTimeout(() => {
        const next = engine.advanceMonth();
        if (engine.state.ended && engine.state.ending) {
          openEndingModal(engine.state.ending);
        } else if (next) {
          renderStats();
          renderCurrentCard();
        }
        inputLocked = false;
      }, 280);
    }

    function openEndingModal(ending) {
      const s = engine.state;
      const save = engine.getSave();
      const unlockedCount = save.unlockedEndings.length;
      const totalEndings = data.endings.length;
      const tierClass = `tier-${ending.tier || 'be'}`;

      els.endingOverlay.innerHTML = `
        <div class="ending-modal">
          <div class="ending-top">
            <span style="font-size:12px;font-weight:700;color:var(--wx-text-muted)">西京三年 · 官方鉴定报告</span>
            <span class="tier-pill ${tierClass}">${ending.badge}</span>
          </div>
          <div class="ending-hero">
            <canvas id="endingPixelCanvas" class="pixel-canvas" style="width:66px;height:60px;border-radius:12px;border:1.5px solid var(--wx-border);flex-shrink:0"></canvas>
            <div>
              <div class="ending-title">${ending.emoji} 《${ending.title}》</div>
              <div class="ending-sub">存活 ${s.month} / 36 个月 · 止步 ${XIJING.formatMonth(s.month)}</div>
            </div>
          </div>
          <div class="ending-quote-box">“${ending.quote}”</div>
          <div class="ending-summary">${ending.summary}</div>
          <div class="ending-metrics">
            <div class="metric-box">
              <div class="metric-box-label">💰 最终余额</div>
              <div class="metric-box-val">${XIJING.formatMoney(s.money)}</div>
            </div>
            <div class="metric-box">
              <div class="metric-box-label">🫓 欠兄弟大饼</div>
              <div class="metric-box-val">${s.pie} 张</div>
            </div>
            <div class="metric-box">
              <div class="metric-box-label">🥶 空教室打卡</div>
              <div class="metric-box-val">${s.frost} 夜</div>
            </div>
          </div>
          <div class="ending-metrics">
            <div class="metric-box">
              <div class="metric-box-label">👑 尊严值</div>
              <div class="metric-box-val">${s.dignity}</div>
            </div>
            <div class="metric-box">
              <div class="metric-box-label">🤝 社交安全</div>
              <div class="metric-box-val">${s.social}</div>
            </div>
            <div class="metric-box">
              <div class="metric-box-label">📘 初会实力</div>
              <div class="metric-box-val">${s.study}${s.chuhuiCertified ? ' ✓' : ''}</div>
            </div>
          </div>
          <div class="ending-actions">
            <button type="button" class="secondary-btn" id="btnCopyReport">📋 复制群聊战绩</button>
            <button type="button" class="secondary-btn" id="btnSavePoster">🖼️ 保存鉴定海报</button>
          </div>
          <button type="button" class="primary-btn" id="btnPlayAgain">再来一局（图鉴 ${unlockedCount}/${totalEndings}）</button>
          <button type="button" class="secondary-btn" id="btnEndingDex">🏆 查看全部结局图鉴</button>
        </div>
      `;

      els.endingOverlay.classList.remove('hidden');

      const endingPoseMap = {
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
      const endCanvas = document.getElementById('endingPixelCanvas');
      if (endCanvas) {
        const endStage = new XIJING.PixelStage(endCanvas, { mode: 'hero' });
        endStage.setAction(endingPoseMap[ending.id] || 'idle', 0);
      }

      document.getElementById('btnCopyReport').addEventListener('click', () => {
        const text = XIJING.buildShareText(s, ending, unlockedCount, totalEndings);
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(
            () => showToast('📋', '战绩文案已复制！快发去新石溪群里炫耀！'),
            () => fallbackCopy(text)
          );
        } else {
          fallbackCopy(text);
        }
      });

      document.getElementById('btnSavePoster').addEventListener('click', () => {
        try {
          const canvas = XIJING.renderPosterCanvas(s, ending, unlockedCount, totalEndings);
          const link = document.createElement('a');
          link.download = `西京三年鉴定报告_${ending.id}.png`;
          link.href = canvas.toDataURL('image/png');
          link.click();
          showToast('🖼️', '高清鉴定海报 PNG 已生成并开始下载！');
        } catch (err) {
          showToast('⚠️', '海报导出失败，请直接截屏分享');
        }
      });

      document.getElementById('btnPlayAgain').addEventListener('click', () => {
        els.endingOverlay.classList.add('hidden');
        startNewRun();
      });

      document.getElementById('btnEndingDex').addEventListener('click', () => {
        openDexModal();
      });
    }

    function fallbackCopy(text) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        showToast('📋', '战绩文案已复制到剪贴板！');
      } catch (e) {
        showToast('⚠️', '复制受限，请手动截屏分享');
      }
      ta.remove();
    }

    function openDexModal() {
      const save = engine.getSave();
      const unlocked = new Set(save.unlockedEndings);
      const achUnlocked = new Set(save.achievements);

      const endingItemsHtml = data.endings
        .map((e) => {
          const isOpen = unlocked.has(e.id);
          return `
            <div class="dex-item ${isOpen ? '' : 'locked'}">
              <div class="dex-item-head">
                <span>${isOpen ? e.emoji : '🔒'} ${isOpen ? `《${e.title}》` : '？？？未解锁结局'}</span>
                <span class="tier-pill tier-${e.tier}">${e.badge}</span>
              </div>
              <div class="dex-item-desc">
                ${isOpen ? `“${e.quote}”` : `解锁提示：${e.hint}`}
              </div>
            </div>
          `;
        })
        .join('');

      const achHtml = Object.values(XIJING.ACHIEVEMENTS)
        .map((a) => {
          const isOpen = achUnlocked.has(a.id);
          return `
            <div class="dex-item ${isOpen ? '' : 'locked'}">
              <div class="dex-item-head">
                <span>${isOpen ? a.icon : '🔒'} ${a.title}</span>
                <span class="cat-tag">${isOpen ? '已获得' : '未达成'}</span>
              </div>
              <div class="dex-item-desc">${a.desc}</div>
            </div>
          `;
        })
        .join('');

      els.dexOverlay.innerHTML = `
        <div class="sheet-card">
          <div class="sheet-header">
            <span>🏆 结局图鉴 (${save.unlockedEndings.length}/${data.endings.length}) · 最高 ${save.bestMonths} 月</span>
            <button type="button" class="icon-btn" id="btnCloseDex">✕</button>
          </div>
          <div class="sheet-body">
            <div style="font-size:12px;font-weight:800;color:var(--wx-text-muted)">全部结局（12个）</div>
            ${endingItemsHtml}
            <div style="font-size:12px;font-weight:800;color:var(--wx-text-muted);margin-top:6px">隐藏成就（${save.achievements.length}/5）</div>
            ${achHtml}
          </div>
        </div>
      `;
      els.dexOverlay.classList.remove('hidden');

      document.getElementById('btnCloseDex').addEventListener('click', () => {
        els.dexOverlay.classList.add('hidden');
      });
    }

    function startNewRun() {
      inputLocked = false;
      engine.reset();
      feed.clear();
      renderStats();
      renderCurrentCard();
      feed.streamMessages(
        [
          { sender: '系统通知', isSystem: true, text: '📅 2026年9月 · 压哨调剂进入西京学院会计专硕' },
          { sender: 'Gray', text: '西京三年正式开局！先守住学费和初会，别乱扣1啊兄弟' },
          { sender: '唐老板', text: '温馨提示：你目前还欠着升学宴和考研上岸饭 2 张大饼 🫓' }
        ],
        false
      );
    }

    // Bind interactive controls
    els.btnChoiceLeft.addEventListener('click', () => {
      if (inputLocked || engine.state.ended) return;
      if (currentSwipeCtrl) currentSwipeCtrl.triggerCommit('left');
      else handleDecision('left');
    });
    els.btnChoiceRight.addEventListener('click', () => {
      if (inputLocked || engine.state.ended) return;
      if (currentSwipeCtrl) currentSwipeCtrl.triggerCommit('right');
      else handleDecision('right');
    });

    // Hover preview dots on desktop buttons
    els.btnChoiceLeft.addEventListener('mouseenter', () => setPreviewDots('left'));
    els.btnChoiceLeft.addEventListener('mouseleave', () => setPreviewDots(null));
    els.btnChoiceRight.addEventListener('mouseenter', () => setPreviewDots('right'));
    els.btnChoiceRight.addEventListener('mouseleave', () => setPreviewDots(null));

    // Keyboard support (Left/A, Right/D)
    document.addEventListener('keydown', (e) => {
      if (
        inputLocked ||
        engine.state.ended ||
        !els.splashOverlay.classList.contains('hidden') ||
        !els.qteOverlay.classList.contains('hidden') ||
        !els.dexOverlay.classList.contains('hidden') ||
        !els.chatDrawerOverlay.classList.contains('hidden')
      ) {
        return;
      }
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        if (currentSwipeCtrl) currentSwipeCtrl.triggerCommit('left');
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        if (currentSwipeCtrl) currentSwipeCtrl.triggerCommit('right');
      }
    });

    els.btnStartGame.addEventListener('click', () => {
      els.splashOverlay.classList.add('hidden');
      startNewRun();
    });

    // Interactive click easter eggs on Pixel Junjie (both splash and in-game stage)
    els.splashPixelCanvas.addEventListener('click', () => {
      const nextAct = interactiveActions[easterIdx % interactiveActions.length];
      easterIdx++;
      splashStage.setAction(nextAct, 2200, 'idle');
      XIJING.Sound.msgPop();
    });

    els.pixelStageBar.addEventListener('click', () => {
      const nextAct = interactiveActions[easterIdx % interactiveActions.length];
      easterIdx++;
      setPixelReaction(nextAct, 2000);
      XIJING.Sound.msgPop();
    });

    els.btnSplashDex.addEventListener('click', openDexModal);
    els.btnDex.addEventListener('click', openDexModal);

    els.btnRestart.addEventListener('click', () => {
      els.endingOverlay.classList.add('hidden');
      els.qteOverlay.classList.add('hidden');
      startNewRun();
      showToast('↻', '已重新入学西京学院（2026年9月）！');
    });

    els.btnTheme.addEventListener('click', () => {
      const nextTheme = engine.getSave().theme === 'dark' ? 'light' : 'dark';
      engine.setTheme(nextTheme);
      syncPreferencesUI();
    });

    els.btnSound.addEventListener('click', () => {
      const nextSound = !engine.getSave().soundEnabled;
      engine.setSoundEnabled(nextSound);
      syncPreferencesUI();
      if (nextSound) XIJING.Sound.msgPop();
    });

    els.groupFeedBar.addEventListener('click', () => {
      els.chatDrawerOverlay.classList.remove('hidden');
      els.groupDrawerList.scrollTop = els.groupDrawerList.scrollHeight;
    });

    els.btnCloseDrawer.addEventListener('click', () => {
      els.chatDrawerOverlay.classList.add('hidden');
    });

    // Click backdrop to close passive overlays
    [els.dexOverlay, els.chatDrawerOverlay].forEach((ov) => {
      ov.addEventListener('click', (e) => {
        if (e.target === ov) ov.classList.add('hidden');
      });
    });

    syncPreferencesUI();
    renderStats();
    renderCurrentCard();
  }

  document.addEventListener('DOMContentLoaded', () => {
    initApp().catch((err) => {
      console.error(err);
      alert(err.message || '游戏初始化失败');
    });
  });
})(window);
