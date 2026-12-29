(function (global) {
  const XIJING = global.XIJING || {};

  async function loadAllData() {
    if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
      try {
        const [a, e, c, r, q, end] = await Promise.all([
          fetch('src/data/acts.json', { cache: 'no-store' }),
          fetch('src/data/events.json', { cache: 'no-store' }),
          fetch('src/data/combat.json', { cache: 'no-store' }),
          fetch('src/data/relics.json', { cache: 'no-store' }),
          fetch('src/data/qte.json', { cache: 'no-store' }),
          fetch('src/data/endings.json', { cache: 'no-store' })
        ]);
        if (a.ok && e.ok && c.ok && r.ok && q.ok && end.ok) {
          return {
            acts: await a.json(),
            events: await e.json(),
            combat: await c.json(),
            relics: await r.json(),
            qte: await q.json(),
            endings: await end.json()
          };
        }
      } catch (err) {
        // Fallback to offline bundle
      }
    }
    if (global.XIJING_DATA) return global.XIJING_DATA;
    throw new Error('游戏数据加载失败');
  }

  function showToast(icon, text) {
    const stack = document.getElementById('toastStack');
    if (!stack) return;
    const item = document.createElement('div');
    item.className = 'toast-item';
    item.innerHTML = `<span style="font-size:15px">${icon}</span><span>${text}</span>`;
    stack.appendChild(item);
    setTimeout(() => {
      item.style.transition = 'opacity 0.25s ease';
      item.style.opacity = '0';
      setTimeout(() => item.remove(), 260);
    }, 2500);
  }

  function formatEffectTags(fx, opt) {
    const tags = [];
    if (fx) {
      if (fx.money) tags.push({ cls: fx.money > 0 ? 'pos' : 'neg', txt: `💰${fx.money > 0 ? '+' : ''}${fx.money}` });
      if (fx.dignity) tags.push({ cls: fx.dignity > 0 ? 'pos' : 'neg', txt: `👑${fx.dignity > 0 ? '+' : ''}${fx.dignity}` });
      if (fx.social) tags.push({ cls: fx.social > 0 ? 'pos' : 'neg', txt: `🤝${fx.social > 0 ? '+' : ''}${fx.social}` });
      if (fx.study) tags.push({ cls: fx.study > 0 ? 'pos' : 'neg', txt: `📘${fx.study > 0 ? '+' : ''}${fx.study}` });
      if (fx.pie) tags.push({ cls: 'neg', txt: `🫓+${fx.pie}` });
      if (fx.frost) tags.push({ cls: 'neu', txt: `🥶+${fx.frost}` });
    }
    if (opt && opt.clearPie) tags.push({ cls: 'pos', txt: '🍖大饼清零' });
    if (opt && opt.grantRelic) tags.push({ cls: 'pos', txt: '🎁得遗物' });
    if (opt && opt.qteId) tags.push({ cls: 'neg', txt: '⚡触发QTE' });
    return tags.map((t) => `<span class="fx-tag ${t.cls}">${t.txt}</span>`).join('');
  }

  async function initApp() {
    const data = await loadAllData();
    const engine = new XIJING.RoguelikeEngine(data);

    const els = {
      actTitle: document.getElementById('actTitle'),
      floorPill: document.getElementById('floorPill'),
      shardCount: document.getElementById('shardCount'),
      dexCount: document.getElementById('dexCount'),
      valMoney: document.getElementById('valMoney'),
      barMoney: document.getElementById('barMoney'),
      valDignity: document.getElementById('valDignity'),
      barDignity: document.getElementById('barDignity'),
      valSocial: document.getElementById('valSocial'),
      barSocial: document.getElementById('barSocial'),
      valStudy: document.getElementById('valStudy'),
      barStudy: document.getElementById('barStudy'),
      tagPie: document.getElementById('tagPie'),
      tagFrost: document.getElementById('tagFrost'),
      tagCert: document.getElementById('tagCert'),
      btnEmperorAscend: document.getElementById('btnEmperorAscend'),
      relicsStrip: document.getElementById('relicsStrip'),
      pixelTheater: document.getElementById('pixelTheater'),
      bigPixelCanvas: document.getElementById('bigPixelCanvas'),
      danmakuLayer: document.getElementById('danmakuLayer'),
      battleHud: document.getElementById('battleHud'),
      hudAp: document.getElementById('hudAp'),
      hudBlock: document.getElementById('hudBlock'),
      hudDebuffs: document.getElementById('hudDebuffs'),
      hudEnemyName: document.getElementById('hudEnemyName'),
      hudEnemyHpText: document.getElementById('hudEnemyHpText'),
      hudEnemyHpBar: document.getElementById('hudEnemyHpBar'),
      stageSceneTag: document.getElementById('stageSceneTag'),
      stageStatusText: document.getElementById('stageStatusText'),
      playArea: document.getElementById('playArea'),
      splashOverlay: document.getElementById('splashOverlay'),
      splashPixelCanvas: document.getElementById('splashPixelCanvas'),
      splashLegacyQuote: document.getElementById('splashLegacyQuote'),
      splashShards: document.getElementById('splashShards'),
      btnStartRun: document.getElementById('btnStartRun'),
      btnSplashTalents: document.getElementById('btnSplashTalents'),
      btnSplashDex: document.getElementById('btnSplashDex'),
      talentOverlay: document.getElementById('talentOverlay'),
      qteOverlay: document.getElementById('qteOverlay'),
      endingOverlay: document.getElementById('endingOverlay'),
      dexOverlay: document.getElementById('dexOverlay'),
      danmakuDrawerOverlay: document.getElementById('danmakuDrawerOverlay'),
      danmakuHistoryList: document.getElementById('danmakuHistoryList'),
      btnHome: document.getElementById('btnHome'),
      btnTalents: document.getElementById('btnTalents'),
      btnDex: document.getElementById('btnDex'),
      btnDanmakuLog: document.getElementById('btnDanmakuLog'),
      btnToggleDanmaku: document.getElementById('btnToggleDanmaku'),
      btnCloseDmDrawer: document.getElementById('btnCloseDmDrawer'),
      btnSound: document.getElementById('btnSound'),
      btnTheme: document.getElementById('btnTheme')
    };

    const stage = new XIJING.BigPixelStage(els.bigPixelCanvas);
    const danmaku = new XIJING.DanmakuLayer(els.danmakuLayer, els.danmakuHistoryList);
    const qteModal = new XIJING.QteModal(els.qteOverlay);

    // Draw animated splash portrait
    let splashPoseIdx = 0;
    const splashPoses = ['idle', 'emperor', 'defend', 'type_one', 'pie', 'freeze', 'study', 'pay'];
    function renderSplashPortrait() {
      const c = els.splashPixelCanvas;
      c.width = 48;
      c.height = 48;
      const ctx = c.getContext('2d');
      ctx.imageSmoothingEnabled = false;
      ctx.fillStyle = '#DCECFB';
      ctx.fillRect(0, 0, 48, 48);
      ctx.fillStyle = '#E5A94C';
      ctx.fillRect(0, 0, 12, 18);
      ctx.fillStyle = '#F2C56D';
      ctx.fillRect(36, 0, 12, 18);
      ctx.fillStyle = '#D8CFC2';
      ctx.fillRect(0, 34, 48, 14);
      XIJING.renderJunjieToCanvas(ctx, 8, 10, 32, splashPoses[splashPoseIdx], 'xijing');
    }
    renderSplashPortrait();
    els.splashPixelCanvas.addEventListener('click', () => {
      splashPoseIdx = (splashPoseIdx + 1) % splashPoses.length;
      renderSplashPortrait();
      XIJING.Sound.msgPop();
    });

    function syncPrefs() {
      const m = engine.meta;
      document.documentElement.setAttribute('data-theme', m.theme);
      els.btnTheme.textContent = m.theme === 'dark' ? '☀️' : '🌙';
      XIJING.Sound.setEnabled(m.soundEnabled);
      els.btnSound.textContent = m.soundEnabled ? '🔊' : '🔇';
      danmaku.setEnabled(m.danmakuEnabled);
      els.btnToggleDanmaku.textContent = m.danmakuEnabled ? '弹幕:开' : '弹幕:关';
      els.shardCount.textContent = String(m.shards);
      els.splashShards.textContent = String(m.shards);
      els.dexCount.textContent = `${m.unlockedEndings.length}/${data.endings.endings.length}`;
      if (m.lastLegacyNote) {
        els.splashLegacyQuote.textContent = `【上一平行时空传承】${m.lastLegacyNote}`;
      }
    }

    function renderHeaderStats() {
      syncPrefs();
      const r = engine.run;
      if (!r) return;
      const act = engine.getCurrentAct();
      els.actTitle.textContent = act.name;
      els.floorPill.textContent = `${act.period.split('·')[1].trim()} · ${r.floorInAct}/7层`;

      els.valMoney.textContent = XIJING.formatMoney(r.money);
      els.barMoney.style.width = `${Math.max(4, Math.min(100, (r.money / 18000) * 100))}%`;
      els.barMoney.classList.toggle('danger', r.money <= 1000);

      els.valDignity.textContent = `${r.dignity}/${r.maxDignity}`;
      const digPct = (r.dignity / r.maxDignity) * 100;
      els.barDignity.style.width = `${digPct}%`;
      els.barDignity.classList.toggle('danger', digPct <= 25);

      els.valSocial.textContent = String(r.social);
      els.barSocial.style.width = `${r.social}%`;
      els.barSocial.classList.toggle('danger', r.social <= 18 || r.social >= 90);

      els.valStudy.textContent = r.chuhuiCertified ? `${r.study}✓` : String(r.study);
      els.barStudy.style.width = `${r.study}%`;

      els.tagPie.textContent = `🫓${r.pie}`;
      els.tagPie.className = r.pie === 0 ? 'mini-tag ok' : 'mini-tag';
      els.tagFrost.textContent = `🥶${r.frost}`;
      els.tagCert.textContent = r.chuhuiCertified ? '🏅初会持证' : `📜综测${r.zongce}`;
      els.tagCert.className = r.chuhuiCertified ? 'mini-tag ok' : 'mini-tag';

      // Controllable Emperor Ascension button when dignity is maxed!
      els.btnEmperorAscend.classList.toggle('hidden', r.dignity < r.maxDignity || r.mode === 'ended');

      // Render Relics
      if (r.relics.length === 0) {
        els.relicsStrip.innerHTML = '<span class="relic-empty">暂无遗物</span>';
      } else {
        els.relicsStrip.innerHTML = r.relics
          .map((id) => {
            const rel = engine.relicsMap[id];
            return rel
              ? `<button type="button" class="relic-pill" data-relic="${rel.id}" title="${rel.name}">${rel.icon}</button>`
              : '';
          })
          .join('');
        els.relicsStrip.querySelectorAll('.relic-pill').forEach((btn) => {
          btn.addEventListener('click', () => {
            const rel = engine.relicsMap[btn.getAttribute('data-relic')];
            if (rel) showToast(rel.icon, `【${rel.name}】${rel.desc}`);
          });
        });
      }
    }

    function notifyAchievements(list) {
      (list || []).forEach((a) => {
        XIJING.Sound.achievement();
        showToast(a.icon, `解锁成就【${a.title}】！`);
        danmaku.shoot('系统', `🏆 解锁成就：${a.title}！`, true);
      });
    }

    // =========================================================================
    // MAIN VIEW ROUTER
    // =========================================================================
    function renderCurrentView() {
      renderHeaderStats();
      const r = engine.run;
      if (!r) return;
      const act = engine.getCurrentAct();

      if (r.mode === 'ended' && r.ending) {
        openEndingModal(r.ending);
        return;
      }

      if (r.mode === 'battle') {
        renderBattleView();
      } else if (r.mode === 'event') {
        renderEventView();
      } else if (r.mode === 'rest') {
        renderRestView();
      } else if (r.mode === 'shop') {
        renderShopView();
      } else if (r.mode === 'reward') {
        renderRewardView();
      } else if (r.mode === 'act_clear') {
        renderActClearView();
      } else {
        renderMapView();
      }
    }

    function renderMapView() {
      const r = engine.run;
      const act = engine.getCurrentAct();
      els.battleHud.classList.add('hidden');
      stage.configure({
        scene: act.defaultScene,
        outfit: act.outfit,
        enemySprite: null,
        relics: r.relics,
        playerAction: r.dignity >= r.maxDignity ? 'emperor' : 'idle'
      });
      els.stageSceneTag.textContent = `🗼 ${act.name}（${act.period}）`;
      els.stageStatusText.textContent = `选择第 ${r.floorInAct + 1} 层前进路线 →`;

      const rowsHtml = r.map
        .map((row, idx) => {
          const floorNum = idx + 1;
          const isCurrent = floorNum === r.floorInAct + 1;
          const isPast = floorNum <= r.floorInAct;
          const nodesHtml = row
            .map((node) => {
              let cls = 'map-node-btn';
              if (isCurrent) {
                cls += ' selectable';
                if (node.type === 'boss') cls += ' boss-node';
              } else if (isPast) {
                cls += node.visited ? ' visited' : ' cleared';
              } else {
                cls += ' locked';
              }
              return `
                <button type="button" class="${cls}" data-floor="${floorNum}" data-id="${node.id}" ${isCurrent ? '' : 'disabled'}>
                  <span class="node-icon">${node.visited ? '✅' : node.icon}</span>
                  <span class="node-label">${node.label}</span>
                </button>
              `;
            })
            .join('');
          return `
            <div class="map-row">
              <div class="floor-num">F${floorNum}</div>
              <div class="floor-nodes">${nodesHtml}</div>
            </div>
          `;
        })
        .join('');

      els.playArea.innerHTML = `
        <div class="act-banner">
          <div class="act-banner-title">
            <span>${act.name}</span>
            <span class="mini-tag">第 ${r.timelineId} 平行时空</span>
          </div>
          <div class="act-banner-desc">${act.intro}</div>
        </div>
        <div class="map-ladder">${rowsHtml}</div>
      `;

      els.playArea.querySelectorAll('.map-node-btn.selectable').forEach((btn) => {
        btn.addEventListener('click', () => {
          const fl = Number(btn.getAttribute('data-floor'));
          const nid = btn.getAttribute('data-id');
          XIJING.Sound.swipe('right');
          const res = engine.enterNode(fl, nid);
          if (res) {
            if (res.mode === 'battle' && engine.run.battle.enemy.danmaku) {
              danmaku.shootBurst(engine.run.battle.enemy.danmaku);
            }
            renderCurrentView();
          }
        });
      });
    }

    function renderEventView() {
      const r = engine.run;
      const act = engine.getCurrentAct();
      const ev = r.currentEvent;
      els.battleHud.classList.add('hidden');
      stage.configure({
        scene: ev.scene || act.defaultScene,
        outfit: act.outfit,
        enemySprite: ev.npcSprite || null,
        relics: r.relics,
        playerAction: 'idle'
      });
      els.stageSceneTag.textContent = `💬 ${ev.speaker}`;
      els.stageStatusText.textContent = '做出你的抉择';

      const optsHtml = ev.options
        .map(
          (opt, idx) => `
          <button type="button" class="option-btn" data-opt="${idx}">
            <div class="option-head"><span>${opt.label}</span></div>
            <div class="option-desc">${opt.desc}</div>
            <div class="fx-tags">${formatEffectTags(opt.effects, opt)}</div>
          </button>
        `
        )
        .join('');

      els.playArea.innerHTML = `
        <div class="panel-card">
          <div class="panel-speaker">${ev.speaker}</div>
          <div class="panel-title">${ev.title}</div>
          <div class="panel-body">${ev.body}</div>
          <div class="option-list">${optsHtml}</div>
        </div>
      `;

      els.playArea.querySelectorAll('.option-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.getAttribute('data-opt'));
          XIJING.Sound.swipe('right');
          const res = engine.applyEventOption(idx);
          if (!res) return;
          if (res.opt.danmaku) danmaku.shootBurst(res.opt.danmaku);
          if (res.grantedRelic) {
            showToast(res.grantedRelic.icon, `获得遗物【${res.grantedRelic.name}】！`);
          }
          notifyAchievements(res.unlockedAchs);

          if (res.ending) {
            renderCurrentView();
            return;
          }
          if (res.qte) {
            stage.playPlayerAction('sweat', 0);
            danmaku.shoot('唐凯杰', '⚡ 逻辑漏洞警报！限时嘴硬找补 QTE！', true);
            qteModal.open(
              res.qte,
              (chosen) => {
                if (chosen && chosen.correct) {
                  engine.run.dignity = Math.min(engine.run.maxDignity, engine.run.dignity + 12);
                  engine.run.pie += 1;
                  engine.run.qteWins += 1;
                  if (engine.run.qteWins >= 3) {
                    notifyAchievements([engine.unlockAchievement('ach_qte_master')].filter(Boolean));
                  }
                  stage.playPlayerAction('emperor', 1200);
                  danmaku.shootBurst(chosen.groupReaction || []);
                } else {
                  engine.run.dignity = Math.max(0, engine.run.dignity - 12);
                  stage.playPlayerAction('hurt', 900);
                  danmaku.shoot('唐凯杰', '逻辑彻底碎了，👑-12！', true);
                }
                const endAfter = engine.checkVitalEndings();
                if (!endAfter) engine.completeCurrentFloor();
                renderCurrentView();
              },
              engine.getQteDurationMs()
            );
            return;
          }
          renderCurrentView();
        });
      });
    }

    function renderBattleView() {
      const r = engine.run;
      const act = engine.getCurrentAct();
      const b = r.battle;
      const intent = engine.getCurrentIntent();

      els.battleHud.classList.remove('hidden');
      els.hudAp.textContent = `⚡ 行动 ${b.ap}/${b.maxAp}`;
      els.hudBlock.textContent = `🛡️ 护盾 ${b.playerBlock}`;
      const debuffHtml = [];
      if (b.debuffs.isolate > 0) debuffHtml.push(`<span class="debuff-badge">孤立${b.debuffs.isolate}</span>`);
      if (b.debuffs.smoke > 0) debuffHtml.push(`<span class="debuff-badge">二手烟${b.debuffs.smoke}</span>`);
      if (b.debuffs.stink > 0) debuffHtml.push(`<span class="debuff-badge">脚臭${b.debuffs.stink}</span>`);
      els.hudDebuffs.innerHTML = debuffHtml.join('');

      els.hudEnemyName.textContent = b.enemy.name;
      els.hudEnemyHpText.textContent = `${b.enemyHp}/${b.enemyMaxHp}${b.enemyBlock > 0 ? ` (+${b.enemyBlock}盾)` : ''}`;
      els.hudEnemyHpBar.style.width = `${(b.enemyHp / b.enemyMaxHp) * 100}%`;

      stage.configure({
        scene: b.enemy.scene || act.defaultScene,
        outfit: act.outfit,
        enemySprite: b.enemy.sprite,
        relics: r.relics
      });
      els.stageSceneTag.textContent = `⚔️ 第 ${b.turn} 回合 · ${b.enemy.title}`;
      els.stageStatusText.textContent = r.dignity >= r.maxDignity ? '👑 皇帝亢奋 (+25%伤)' : '合理分配 2 点行动点！';

      const intentSummary = b.stunEnemy
        ? '😵 已眩晕（本回合无法行动）'
        : intent.type === 'charge'
        ? `⚠️ 蓄力 +${intent.block || 0}盾`
        : intent.type === 'qte_strike'
        ? `⚡ 逻辑突袭 ${intent.dmg}伤`
        : `💥 预计 ${intent.dmg}伤${intent.block ? ` +${intent.block}盾` : ''}`;

      const movesHtml = data.combat.playerMoves
        .map((m) => {
          const calc = engine.computeMoveStats(m);
          const upg = r.moveUpgrades[m.id] || 0;
          const desc = m.desc
            .replace('{dmg}', String(calc.dmg || 0))
            .replace('{block}', String(calc.block || 0))
            .replace('{crit}', String(calc.crit || 0));
          const typeCls =
            m.type === 'defense'
              ? 'move-defense'
              : m.type === 'study_attack'
              ? 'move-study'
              : m.type === 'qte_trick'
              ? 'move-qte'
              : 'move-attack';
          return `
            <button type="button" class="move-card ${typeCls}" data-move="${m.id}" ${b.ap < m.cost ? 'disabled' : ''}>
              <div class="move-head">
                <span>${m.icon} ${m.name}${upg > 0 ? ` +${upg}` : ''}</span>
                <span class="move-cost">⚡${m.cost}</span>
              </div>
              <div class="move-desc">${desc}</div>
            </button>
          `;
        })
        .join('');

      const hasReject = engine.getTalentLevel('t_reject_one') >= 1;
      const hasShenyang = engine.getTalentLevel('t_call_shenyang') >= 1;

      els.playArea.innerHTML = `
        <div class="intent-banner">
          <div class="intent-left">敌人意图：${b.stunEnemy ? '大饼糊脸眩晕中！' : intent.label}</div>
          <span class="intent-badge">${intentSummary}</span>
        </div>
        <div class="moves-grid">${movesHtml}</div>
        <div class="battle-controls">
          ${hasReject ? `<button type="button" class="ult-btn" id="btnUltReject" ${b.rejectUsed ? 'disabled' : ''}>🚫 礼貌拒1</button>` : ''}
          ${hasShenyang ? `<button type="button" class="ult-btn" id="btnUltShenyang" ${b.shenyangUsed ? 'disabled' : ''}>🧠 呼叫沈阳</button>` : ''}
          <button type="button" class="end-turn-btn" id="btnEndTurn">结束回合 ⏭️</button>
        </div>
        <div class="battle-log-box">${b.log.slice(-2).join('<br>')}</div>
      `;

      els.playArea.querySelectorAll('.move-card').forEach((btn) => {
        btn.addEventListener('click', () => {
          const mid = btn.getAttribute('data-move');
          const res = engine.playBattleMove(mid);
          if (!res) return;

          if (res.kind === 'defense') {
            XIJING.Sound.msgPop();
            stage.triggerPlayerShield(`+${res.block}护盾`);
            b.log.push(`👑 发动【体面护盾】，获得 ${res.block} 护盾并回复 ${res.heal} 尊严！`);
            renderCurrentView();
          } else if (res.kind === 'attack') {
            XIJING.Sound.swipe('right');
            stage.triggerPlayerAttack(res.move.action, `-${res.dealt}`, '#FACC15');
            b.log.push(`${res.move.icon} 发动【${res.move.name}】，对对手造成 ${res.dealt} 点打击！`);
            handlePostVictoryOrRefresh(res.victory);
          } else if (res.kind === 'qte_move') {
            stage.playPlayerAction('sweat', 0);
            qteModal.open(
              res.qte,
              (chosen) => {
                const qr = engine.resolveCombatMoveQte(chosen, res.calc);
                notifyAchievements(qr.unlockedAchs);
                if (qr.success) {
                  stage.triggerPlayerAttack('emperor', `暴击-${qr.dealt}!`, '#FDE047');
                  danmaku.shoot('11', '嘴硬反制暴击！大饼糊脸眩晕 1 回合！', true);
                  b.log.push(`🫓 嘴硬暴击！造成 ${qr.dealt} 伤 + ${qr.block} 盾并眩晕对手！`);
                } else {
                  stage.triggerEnemyAttack(`自损-${qr.selfDmg}`, false);
                  danmaku.shoot('唐凯杰', '嘴硬翻车！自损 8 尊严！', true);
                  b.log.push(`💥 嘴硬失败被拆穿，自损 ${qr.selfDmg} 尊严！`);
                }
                if (qr.ending) {
                  renderCurrentView();
                } else {
                  handlePostVictoryOrRefresh(qr.victory);
                }
              },
              engine.getQteDurationMs()
            );
          }
        });
      });

      const btnRej = document.getElementById('btnUltReject');
      if (btnRej) {
        btnRej.addEventListener('click', () => {
          const ur = engine.useUltimate('reject_one');
          if (!ur) return;
          XIJING.Sound.qteWin();
          stage.triggerPlayerAttack('defend', `拒1! -${ur.dealt}`, '#38BDF8');
          danmaku.shoot('11', '🚫 发动大招【礼貌拒 1】！不接盘、不内耗！', true);
          b.log.push(`🚫 礼貌拒 1：净空 Debuff + 22 护盾 + ${ur.dealt} 伤害！`);
          handlePostVictoryOrRefresh(ur.victory);
        });
      }

      const btnSy = document.getElementById('btnUltShenyang');
      if (btnSy) {
        btnSy.addEventListener('click', () => {
          const ur = engine.useUltimate('call_shenyang');
          if (!ur) return;
          XIJING.Sound.achievement();
          stage.triggerPlayerAttack('emperor', `沈阳支援-${ur.dealt}!`, '#60A5FA');
          danmaku.shoot('沈阳', '🧠 铁哥们沈阳空降支援！别怕，照着逻辑干他！', true);
          b.log.push(`🧠 呼叫沈阳支援：造成 ${ur.dealt} 巨额伤害 + 回复 10 尊严！`);
          handlePostVictoryOrRefresh(ur.victory);
        });
      }

      document.getElementById('btnEndTurn').addEventListener('click', () => {
        const er = engine.endPlayerTurn();
        if (!er) return;
        if (er.stunned) {
          danmaku.shoot('cc哥哥', '对手被大饼糊脸晕了一回合，笑死！');
          b.log.push(`😵 ${er.intentLabel}`);
          renderCurrentView();
          return;
        }
        if (er.needEnemyQte) {
          stage.playPlayerAction('sweat', 0);
          danmaku.shoot('唐凯杰', `⚡ 敌人发动逻辑突袭：${er.intent.label}！`, true);
          qteModal.open(
            er.qte,
            (chosen) => {
              const qres = engine.resolveEnemyQte(er.intent, chosen);
              notifyAchievements(qres.unlockedAchs);
              if (qres.victory) {
                danmaku.shoot('11', '嘴硬反杀直接带走对手！', true);
                handlePostVictoryOrRefresh(qres.victory);
                return;
              }
              if (qres.qteSuccess) {
                stage.triggerPlayerAttack('emperor', `反击-${qres.counter}`, '#95EC69');
                b.log.push(`👑 顶住质检！反打 ${qres.counter} 伤并大幅减伤！`);
              } else {
                stage.triggerEnemyAttack(`-${qres.hpLost}`, qres.hpLost === 0);
                b.log.push(`💥 逻辑质检失败！受到 ${qres.hpLost} 点重击！`);
              }
              if (qres.revived) {
                danmaku.shoot('系统', '🛡️ 触发【成年人的体面】免死锁血 22 点！', true);
              }
              renderCurrentView();
            },
            engine.getQteDurationMs()
          );
          return;
        }

        if (er.rawDmg > 0) {
          stage.triggerEnemyAttack(er.hpLost > 0 ? `-${er.hpLost}` : '完美格挡!', er.hpLost === 0);
        }
        b.log.push(
          `👹 对手【${er.intentLabel}】${er.rawDmg > 0 ? `：格挡 ${er.blocked}，损失 ${er.hpLost} 尊严` : ''}${
            er.dotDmg > 0 ? `（持续掉血 -${er.dotDmg}）` : ''
          }`
        );
        if (er.revived) {
          XIJING.Sound.achievement();
          danmaku.shoot('系统', '🛡️ 触发【成年人的体面】免死锁血 22 点 + 20 护盾！', true);
        }
        renderCurrentView();
      });
    }

    function handlePostVictoryOrRefresh(victory) {
      if (!victory) {
        renderCurrentView();
        return;
      }
      XIJING.Sound.achievement();
      showToast('🎉', `战斗胜利！+${XIJING.formatMoney(victory.rewardMoney)}，📘+${victory.rewardStudy}`);
      if (victory.stockNote) showToast('📈', victory.stockNote);
      notifyAchievements(victory.unlockedAchs);
      danmaku.shoot('沈阳', `漂亮！拿下这局！现金+${victory.rewardMoney} 实力+${victory.rewardStudy}`, true);
      setTimeout(() => renderCurrentView(), 320);
    }

    function renderRestView() {
      const r = engine.run;
      const act = engine.getCurrentAct();
      els.battleHud.classList.add('hidden');
      stage.configure({
        scene: 'study',
        outfit: act.outfit,
        enemySprite: 'shenyang',
        relics: r.relics,
        playerAction: 'study'
      });
      els.stageSceneTag.textContent = '📚 图书馆篝火 · 休整强化';
      els.stageStatusText.textContent = '三选一稳健发育';

      els.playArea.innerHTML = `
        <div class="panel-card">
          <div class="panel-speaker">安全区休整 · 暖气十足</div>
          <div class="panel-title">难得的喘息时刻，你打算怎么利用？</div>
          <div class="option-list">
            <button type="button" class="option-btn" data-rest="heal">
              <div class="option-head"><span>💬 找沈阳和盛俊辉语音倒苦水</span><span class="fx-tag pos">👑 +26</span></div>
              <div class="option-desc">在 Black Bean Star 兄弟安全区彻底回血心态，备战精英与 Boss！</div>
            </button>
            <button type="button" class="option-btn" data-rest="study">
              <div class="option-head"><span>📘 图书馆闭关狂刷初会与实务</span><span class="fx-tag pos">📘 大幅提升</span></div>
              <div class="option-desc">手机免打扰！大幅提升【实力降维】伤害并冲刺初级会计合格证！</div>
            </button>
            <button type="button" class="option-btn" data-rest="upgrade">
              <div class="option-head"><span>⚡ 复盘阿鸡哥笔记 · 强化全部招式</span><span class="fx-tag neu">全招式 +1 级</span></div>
              <div class="option-desc">永久强化本局【硬刚立规矩】【体面护盾】【实力降维】数值！</div>
            </button>
          </div>
        </div>
      `;

      els.playArea.querySelectorAll('.option-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const ch = btn.getAttribute('data-rest');
          XIJING.Sound.qteWin();
          const res = engine.applyRestAction(ch);
          showToast('📚', res.msg);
          notifyAchievements(res.unlockedAchs);
          renderCurrentView();
        });
      });
    }

    function renderShopView() {
      const r = engine.run;
      const act = engine.getCurrentAct();
      els.battleHud.classList.add('hidden');
      stage.configure({
        scene: 'campus',
        outfit: act.outfit,
        enemySprite: null,
        relics: r.relics,
        playerAction: 'pay'
      });
      els.stageSceneTag.textContent = '🏪 校园小卖部 & 校外兼职';
      els.stageStatusText.textContent = `当前余额 ${XIJING.formatMoney(r.money)}`;

      const itemsHtml = r.shopItems
        .map(
          (item) => `
          <button type="button" class="option-btn" data-buy="${item.id}" ${item.sold || r.money < item.price ? 'disabled' : ''}>
            <div class="option-head">
              <span>${item.icon} ${item.name}</span>
              <span class="fx-tag ${item.sold ? 'neu' : 'pos'}">${item.sold ? '已购入' : XIJING.formatMoney(item.price)}</span>
            </div>
            <div class="option-desc">${item.desc}</div>
          </button>
        `
        )
        .join('');

      els.playArea.innerHTML = `
        <div class="panel-card">
          <div class="panel-speaker">补给与搞钱站</div>
          <div class="panel-title">购置强力遗物，或打波兼职稳赚现金！</div>
          <div class="option-list">
            ${itemsHtml}
            <button type="button" class="option-btn" id="btnPartTime" ${r.shopWorked ? 'disabled' : ''}>
              <div class="option-head">
                <span>💼 接校外代账 / 家教兼职</span>
                <span class="fx-tag pos">${r.shopWorked ? '本层已完成' : `+${XIJING.formatMoney(1100 + r.actIndex * 450)}`}</span>
              </div>
              <div class="option-desc">花点精力实打实赚一笔现钱并涨 📘4（轻微消耗 4 尊严）</div>
            </button>
          </div>
          <button type="button" class="primary-btn" id="btnLeaveShop">采购完毕，继续爬塔 →</button>
        </div>
      `;

      els.playArea.querySelectorAll('[data-buy]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const res = engine.buyShopItem(btn.getAttribute('data-buy'));
          if (res.ok) {
            XIJING.Sound.qteWin();
            showToast('🛍️', res.msg);
            renderCurrentView();
          } else {
            showToast('⚠️', res.msg);
          }
        });
      });

      const pt = document.getElementById('btnPartTime');
      if (pt) {
        pt.addEventListener('click', () => {
          const res = engine.doShopPartTime();
          if (res.ok) {
            XIJING.Sound.msgPop();
            showToast('💼', res.msg);
            renderCurrentView();
          }
        });
      }

      document.getElementById('btnLeaveShop').addEventListener('click', () => {
        engine.leaveShop();
        renderCurrentView();
      });
    }

    function renderRewardView() {
      const r = engine.run;
      els.battleHud.classList.add('hidden');
      stage.playPlayerAction('pay', 1500);
      els.stageSceneTag.textContent = '🎁 战利品三选一';
      els.stageStatusText.textContent = '挑选一件强力梗味遗物！';

      const relsHtml = r.rewardRelics
        .map(
          (rel) => `
          <button type="button" class="option-btn" data-pick="${rel.id}">
            <div class="option-head">
              <span>${rel.icon} ${rel.name}</span>
              <span class="fx-tag pos">${rel.rarity.toUpperCase()}</span>
            </div>
            <div class="option-desc">${rel.desc}</div>
          </button>
        `
        )
        .join('');

      els.playArea.innerHTML = `
        <div class="panel-card">
          <div class="panel-speaker">精英 / Boss 战利品掉落</div>
          <div class="panel-title">选择 1 件遗物强化你的流派构筑！</div>
          <div class="option-list">${relsHtml}</div>
          <button type="button" class="secondary-btn" id="btnSkipRelic">放弃遗物，改为拿 ¥800 现金</button>
        </div>
      `;

      els.playArea.querySelectorAll('[data-pick]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-pick');
          const rel = engine.relicsMap[id];
          XIJING.Sound.achievement();
          engine.pickRewardRelic(id);
          if (rel) showToast(rel.icon, `装备遗物【${rel.name}】！`);
          renderCurrentView();
        });
      });

      document.getElementById('btnSkipRelic').addEventListener('click', () => {
        engine.run.money += 800;
        engine.pickRewardRelic(null);
        showToast('💰', '改领 ¥800 现金！');
        renderCurrentView();
      });
    }

    function renderActClearView() {
      const r = engine.run;
      const curAct = engine.getCurrentAct();
      const nextAct = engine.acts[r.actIndex + 1];
      els.battleHud.classList.add('hidden');
      stage.playPlayerAction('emperor', 1800);
      els.stageSceneTag.textContent = `🎉 ${curAct.name} 通关！`;
      els.stageStatusText.textContent = `准备迈向：${nextAct.name}`;

      els.playArea.innerHTML = `
        <div class="panel-card">
          <div class="panel-speaker">阶段通关 · 人生进入下一幕</div>
          <div class="panel-title">告别【${curAct.name}】，踏入【${nextAct.name}】</div>
          <div class="panel-body">
            下一阶段：<b>${nextAct.period}</b><br>
            ${nextAct.intro}<br><br>
            进入新幕将自动结算家里托举资金、学费扣缴（按你的天赋与综测/实力享奖学金减免），并回复大量尊严心态，像素俊杰也会换上新阶段造型！
          </div>
          <button type="button" class="primary-btn" id="btnNextAct">迈入 ${nextAct.name} →</button>
        </div>
      `;

      document.getElementById('btnNextAct').addEventListener('click', () => {
        XIJING.Sound.achievement();
        const res = engine.advanceToNextAct();
        if (res && !res.ending) {
          showToast('🎓', `进入${res.act.name}！家里托举+${XIJING.formatMoney(res.support)}，实缴学费-${XIJING.formatMoney(res.tuition)}，回复+${res.heal}尊严`);
          danmaku.shoot('沈阳', `欢迎来到【${res.act.name}】！继续稳住节奏！`, true);
        }
        renderCurrentView();
      });
    }

    // =========================================================================
    // MODALS: TALENTS, DEX, ENDING
    // =========================================================================
    function openTalentModal() {
      const m = engine.meta;
      const branches = ['精神胜利流', '听劝觉醒流', '民办理财流', '兄弟羁绊流'];
      const html = branches
        .map((br) => {
          const items = data.relics.talents
            .filter((t) => t.branch === br)
            .map((t) => {
              const lvl = engine.getTalentLevel(t.id);
              const maxed = lvl >= t.maxLevel;
              const cost = maxed ? 0 : t.costs[lvl];
              return `
                <div class="talent-item">
                  <div class="talent-head">
                    <span>${t.icon} ${t.name} (${lvl}/${t.maxLevel})</span>
                    <button type="button" class="buy-talent-btn" data-tid="${t.id}" ${maxed || m.shards < cost ? 'disabled' : ''}>
                      ${maxed ? '已满级' : `✨ ${cost} 升级`}
                    </button>
                  </div>
                  <div class="talent-desc">${t.desc}</div>
                </div>
              `;
            })
            .join('');
          return `<div style="font-size:12px;font-weight:900;color:var(--wx-green);margin-top:4px">${br}</div>${items}`;
        })
        .join('');

      els.talentOverlay.innerHTML = `
        <div class="sheet-card">
          <div class="sheet-header">
            <span>✨ 平行时空天赋树（碎片：${m.shards}）</span>
            <button type="button" class="icon-btn" id="btnCloseTalents">✕</button>
          </div>
          <div class="sheet-body">
            <div style="font-size:11.5px;color:var(--wx-text-muted)">每局结算自动获得记忆碎片，点亮天赋后在所有新平行时空永久生效！</div>
            ${html}
          </div>
        </div>
      `;
      els.talentOverlay.classList.remove('hidden');

      document.getElementById('btnCloseTalents').addEventListener('click', () => {
        els.talentOverlay.classList.add('hidden');
      });

      els.talentOverlay.querySelectorAll('.buy-talent-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const res = engine.buyTalent(btn.getAttribute('data-tid'));
          if (res.ok) {
            XIJING.Sound.achievement();
            showToast('✨', '平行时空天赋已强化！新开局立刻生效！');
            syncPrefs();
            openTalentModal();
          }
        });
      });
    }

    function openDexModal() {
      const m = engine.meta;
      const unlocked = new Set(m.unlockedEndings);
      const achs = new Set(m.achievements);

      const endHtml = data.endings.endings
        .map((e) => {
          const open = unlocked.has(e.id);
          return `
            <div class="dex-item ${open ? '' : 'locked'}">
              <div class="dex-item-head">
                <span>${open ? e.emoji : '🔒'} ${open ? `《${e.title}》` : '？？？未解锁结局'}</span>
                <span class="tier-pill tier-${e.tier}">${e.badge}</span>
              </div>
              <div class="dex-item-desc">${open ? `“${e.quote}”` : `提示：${e.hint}`}</div>
            </div>
          `;
        })
        .join('');

      const achHtml = data.endings.achievements
        .map((a) => {
          const open = achs.has(a.id);
          return `
            <div class="dex-item ${open ? '' : 'locked'}">
              <div class="dex-item-head">
                <span>${open ? a.icon : '🔒'} ${a.title}</span>
                <span class="mini-tag ${open ? 'ok' : ''}">${open ? '已达成' : '未达成'}</span>
              </div>
              <div class="dex-item-desc">${a.desc}</div>
            </div>
          `;
        })
        .join('');

      els.dexOverlay.innerHTML = `
        <div class="sheet-card">
          <div class="sheet-header">
            <span>🏆 图鉴 (${m.unlockedEndings.length}/${data.endings.endings.length}) · 最高 ${m.bestFloor}/35层</span>
            <button type="button" class="icon-btn" id="btnCloseDex">✕</button>
          </div>
          <div class="sheet-body">
            <div style="font-size:12px;font-weight:900;color:var(--wx-text-muted)">全部结局（10个）</div>
            ${endHtml}
            <div style="font-size:12px;font-weight:900;color:var(--wx-text-muted);margin-top:6px">全成就（${m.achievements.length}/${data.endings.achievements.length}）</div>
            ${achHtml}
          </div>
        </div>
      `;
      els.dexOverlay.classList.remove('hidden');
      document.getElementById('btnCloseDex').addEventListener('click', () => {
        els.dexOverlay.classList.add('hidden');
      });
    }

    function openEndingModal(ending) {
      const r = engine.run;
      const act = engine.getCurrentAct();
      const m = engine.meta;
      const totalE = data.endings.endings.length;

      els.endingOverlay.innerHTML = `
        <div class="ending-modal">
          <div class="ending-top">
            <span style="font-size:12px;font-weight:800;color:var(--wx-text-muted)">第 ${r.timelineId} 平行时空战报</span>
            <span class="tier-pill tier-${ending.tier}">${ending.badge}</span>
          </div>
          <div class="ending-hero">
            <canvas id="endPixelCanvas" class="pixel-canvas" style="width:66px;height:66px;border-radius:12px;border:1.5px solid var(--wx-border);background:#E8F2EC;flex-shrink:0"></canvas>
            <div>
              <div class="ending-title">${ending.emoji} 《${ending.title}》</div>
              <div class="ending-sub">${act.name} · 共闯过 ${r.totalFloorsCleared}/35 层</div>
            </div>
          </div>
          <div class="ending-quote-box">“${ending.quote}”</div>
          <div class="ending-summary">${ending.summary}</div>
          <div class="ending-metrics">
            <div class="metric-box"><div class="metric-box-label">✨ 获得记忆碎片</div><div class="metric-box-val" style="color:var(--wx-green)">+${r.earnedShards}</div></div>
            <div class="metric-box"><div class="metric-box-label">🎒 收集遗物</div><div class="metric-box-val">${r.relics.length} 件</div></div>
            <div class="metric-box"><div class="metric-box-label">🫓 欠大饼</div><div class="metric-box-val">${r.pie} 张</div></div>
          </div>
          <div class="ending-actions">
            <button type="button" class="secondary-btn" id="btnCopyShare">📋 复制战绩文案</button>
            <button type="button" class="secondary-btn" id="btnSavePng">🖼️ 保存海报 PNG</button>
          </div>
          <button type="button" class="primary-btn" id="btnGoTalents">✨ 花费记忆碎片点天赋（现有 ${m.shards}）</button>
          <button type="button" class="secondary-btn" id="btnNextTimeline">↻ 开启第 ${m.timelineCount + 1} 平行时空</button>
        </div>
      `;
      els.endingOverlay.classList.remove('hidden');

      const ec = document.getElementById('endPixelCanvas');
      if (ec) {
        ec.width = 40;
        ec.height = 40;
        const ectx = ec.getContext('2d');
        ectx.imageSmoothingEnabled = false;
        XIJING.renderJunjieToCanvas(ectx, 4, 4, 32, ending.pose || 'idle', act.outfit);
      }

      document.getElementById('btnCopyShare').addEventListener('click', () => {
        const text = XIJING.buildShareText(r, act, ending, m, totalE);
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(() => showToast('📋', '战绩文案已复制！快发群里！'));
        } else {
          showToast('⚠️', '请截屏分享战绩');
        }
      });

      document.getElementById('btnSavePng').addEventListener('click', () => {
        try {
          const canvas = XIJING.renderPosterCanvas(r, act, ending, m, totalE);
          const a = document.createElement('a');
          a.download = `零下三度的皇帝_第${r.timelineId}时空_${ending.id}.png`;
          a.href = canvas.toDataURL('image/png');
          a.click();
          showToast('🖼️', '高清像素战报海报已导出！');
        } catch (e) {
          showToast('⚠️', '导出失败，可直接截屏');
        }
      });

      document.getElementById('btnGoTalents').addEventListener('click', () => {
        openTalentModal();
      });

      document.getElementById('btnNextTimeline').addEventListener('click', () => {
        els.endingOverlay.classList.add('hidden');
        beginNewRun();
      });
    }

    function beginNewRun() {
      danmaku.clearHistory();
      engine.startNewRun();
      renderCurrentView();
      danmaku.shootBurst([
        { sender: '系统', text: `✨ 第 ${engine.run.timelineId} 平行时空启动！回到实验中学发育期！`, pinned: true },
        { sender: '沈阳', text: '新时空开局！记得规划路线，精英怪有遗物掉！' },
        { sender: '唐凯杰', text: '让我看看你这次能不能打赢鼓山班长和西京心魔！' }
      ]);
    }

    // Bind global controls
    els.btnStartRun.addEventListener('click', () => {
      els.splashOverlay.classList.add('hidden');
      beginNewRun();
    });
    els.btnSplashTalents.addEventListener('click', openTalentModal);
    els.btnSplashDex.addEventListener('click', openDexModal);
    els.btnTalents.addEventListener('click', openTalentModal);
    els.btnDex.addEventListener('click', openDexModal);
    els.btnHome.addEventListener('click', () => {
      syncPrefs();
      els.endingOverlay.classList.add('hidden');
      els.splashOverlay.classList.remove('hidden');
    });

    els.btnEmperorAscend.addEventListener('click', () => {
      if (!engine.run || engine.run.dignity < engine.run.maxDignity) return;
      XIJING.Sound.achievement();
      danmaku.shoot('11', '👑 牲畜的血液怎么能沾染皇帝！朕原地登基！', true);
      engine.triggerEmperorAscension();
      renderCurrentView();
    });

    // Click pixel theater to make Junjie emote!
    let emoteIdx = 0;
    const emotes = ['emperor', 'defend', 'type_one', 'pie', 'freeze', 'study', 'pay'];
    els.pixelTheater.addEventListener('click', () => {
      stage.playPlayerAction(emotes[emoteIdx % emotes.length], 1100);
      emoteIdx++;
      XIJING.Sound.msgPop();
    });

    els.btnDanmakuLog.addEventListener('click', () => {
      els.danmakuDrawerOverlay.classList.remove('hidden');
    });
    els.btnCloseDmDrawer.addEventListener('click', () => {
      els.danmakuDrawerOverlay.classList.add('hidden');
    });
    els.btnToggleDanmaku.addEventListener('click', () => {
      engine.setPreference('danmakuEnabled', !engine.meta.danmakuEnabled);
      syncPrefs();
    });
    els.btnSound.addEventListener('click', () => {
      engine.setPreference('soundEnabled', !engine.meta.soundEnabled);
      syncPrefs();
      if (engine.meta.soundEnabled) XIJING.Sound.msgPop();
    });
    els.btnTheme.addEventListener('click', () => {
      engine.setPreference('theme', engine.meta.theme === 'dark' ? 'light' : 'dark');
      syncPrefs();
    });

    [els.talentOverlay, els.dexOverlay, els.danmakuDrawerOverlay].forEach((ov) => {
      ov.addEventListener('click', (e) => {
        if (e.target === ov) ov.classList.add('hidden');
      });
    });

    syncPrefs();
  }

  document.addEventListener('DOMContentLoaded', () => {
    initApp().catch((err) => {
      console.error(err);
      alert(err.message || '初始化失败');
    });
  });
})(window);
