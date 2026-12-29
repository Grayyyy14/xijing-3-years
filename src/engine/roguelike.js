(function (global) {
  const SAVE_KEY = 'xijing_roguelike_v2';

  function formatMoney(amount) {
    const sign = amount < 0 ? '-' : '';
    return `${sign}¥${Math.abs(Math.round(amount)).toLocaleString('zh-CN')}`;
  }

  function loadMeta() {
    const defaults = {
      shards: 0,
      talents: {},
      unlockedEndings: [],
      achievements: [],
      bestFloor: 0,
      timelineCount: 0,
      lastLegacyNote: '',
      theme: 'light',
      soundEnabled: true,
      danmakuEnabled: true
    };
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return defaults;
      const parsed = JSON.parse(raw);
      return Object.assign(defaults, parsed, {
        talents: parsed.talents || {},
        unlockedEndings: Array.isArray(parsed.unlockedEndings) ? parsed.unlockedEndings : [],
        achievements: Array.isArray(parsed.achievements) ? parsed.achievements : []
      });
    } catch (e) {
      return defaults;
    }
  }

  function saveMeta(meta) {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(meta));
    } catch (e) {
      // Ignore storage errors
    }
  }

  class RoguelikeEngine {
    constructor(data) {
      this.acts = data.acts;
      this.events = data.events;
      this.combatData = data.combat;
      this.relicsData = data.relics;
      this.qteList = data.qte;
      this.endingsList = data.endings.endings;
      this.achievementsList = data.endings.achievements;

      this.relicsMap = {};
      this.relicsData.relics.forEach((r) => (this.relicsMap[r.id] = r));
      this.talentsMap = {};
      this.relicsData.talents.forEach((t) => (this.talentsMap[t.id] = t));
      this.endingsMap = {};
      this.endingsList.forEach((e) => (this.endingsMap[e.id] = e));
      this.achMap = {};
      this.achievementsList.forEach((a) => (this.achMap[a.id] = a));

      this.meta = loadMeta();
      this.run = null;
    }

    getTalentLevel(id) {
      return this.meta.talents[id] || 0;
    }

    buyTalent(id) {
      const t = this.talentsMap[id];
      if (!t) return { ok: false, reason: '未知天赋' };
      const lvl = this.getTalentLevel(id);
      if (lvl >= t.maxLevel) return { ok: false, reason: '已点满' };
      const cost = t.costs[lvl];
      if (this.meta.shards < cost) return { ok: false, reason: '记忆碎片不足' };
      this.meta.shards -= cost;
      this.meta.talents[id] = lvl + 1;
      saveMeta(this.meta);
      return { ok: true, newLevel: lvl + 1, cost };
    }

    setPreference(key, val) {
      this.meta[key] = val;
      saveMeta(this.meta);
    }

    unlockAchievement(id) {
      if (!this.achMap[id]) return null;
      if (!this.meta.achievements.includes(id)) {
        this.meta.achievements.push(id);
        saveMeta(this.meta);
        if (this.run) this.run.runAchievements.push(id);
        return this.achMap[id];
      }
      return null;
    }

    hasRelic(id) {
      return this.run && this.run.relics.includes(id);
    }

    grantRelic(id) {
      if (!this.run || !this.relicsMap[id]) return null;
      if (this.run.relics.includes(id)) return null;
      this.run.relics.push(id);
      return this.relicsMap[id];
    }

    getQteDurationMs() {
      const lvl = this.getTalentLevel('t_qte_time');
      return 3500 + lvl * 1000; // 3.5s -> 4.5s -> 5.5s
    }

    startNewRun() {
      this.meta.timelineCount += 1;
      saveMeta(this.meta);

      const capLvl = this.getTalentLevel('t_dignity_cap');
      const studyLvl = this.getTalentLevel('t_study_boost');
      const moneyLvl = this.getTalentLevel('t_start_money');

      const maxDignity = 80 + capLvl * 10;
      const startDignity = Math.min(maxDignity, 64 + capLvl * 8);

      this.run = {
        timelineId: this.meta.timelineCount,
        actIndex: 0, // 0..4
        floorInAct: 0, // 0 = before floor 1, 1..7
        totalFloorsCleared: 0,
        maxDignity,
        dignity: startDignity,
        money: 1200 + moneyLvl * 1500,
        social: 55,
        study: 12 + studyLvl * 6,
        pie: 0,
        frost: 0,
        zongce: 0,
        chuhuiCertified: false,
        toolmanWarned: false,
        reviveUsed: false,
        qteWins: 0,
        bossesDefeated: 0,
        relics: [],
        usedEventIds: [],
        usedEnemyIds: [],
        runAchievements: [],
        moveUpgrades: { strike: 0, shield: 0, accounting: 0, bluff_pie: 0 },
        map: [],
        mode: 'map', // map | event | battle | rest | shop | reward | act_clear | ended
        currentNode: null,
        currentEvent: null,
        battle: null,
        shopItems: [],
        rewardRelics: [],
        ending: null,
        earnedShards: 0
      };

      // Starting relic talent
      if (this.getTalentLevel('t_start_relic') >= 1) {
        const pool = this.relicsData.relics.filter((r) => r.rarity === 'rare' || r.rarity === 'common');
        const picked = pool[Math.floor(Math.random() * pool.length)];
        if (picked) this.run.relics.push(picked.id);
      }

      this.generateActMap(0);
      return this.run;
    }

    getCurrentAct() {
      return this.acts[this.run.actIndex];
    }

    generateActMap(actIdx) {
      const act = this.acts[actIdx];
      // 7 structured floors per Act (branching roguelike choices!)
      const templates = [
        [{ type: 'event', icon: '💬', label: '校园事件' }, { type: 'battle', icon: '⚔️', label: '街头遭遇' }],
        [{ type: 'battle', icon: '⚔️', label: '对手切磋' }, { type: 'event', icon: '💬', label: '奇遇抉择' }],
        [{ type: 'elite', icon: '🔥', label: '精英修罗场' }, { type: 'event', icon: '💬', label: '日常事件' }, { type: 'shop', icon: '🏪', label: '小卖部/兼职' }],
        [{ type: 'battle', icon: '⚔️', label: '硬仗遭遇' }, { type: 'rest', icon: '📚', label: '图书馆休整' }],
        [{ type: 'elite', icon: '🔥', label: '精英修罗场' }, { type: 'shop', icon: '🏪', label: '小卖部/兼职' }, { type: 'event', icon: '❓', label: '盲盒奇遇' }],
        [{ type: 'rest', icon: '📚', label: '考前篝火' }, { type: 'battle', icon: '⚔️', label: '热身实战' }],
        [{ type: 'boss', icon: '👹', label: `关底 Boss` }]
      ];
      // First floor of Act 1 is always iconic Black Bean Star / growth opener; Act 5 floor 5 guarantees BBQ pie-clear event!
      this.run.map = templates.map((row, rIdx) =>
        row.map((node, nIdx) => ({
          id: `a${act.act}_f${rIdx + 1}_n${nIdx}`,
          floor: rIdx + 1,
          type: node.type,
          icon: node.icon,
          label: node.type === 'boss' ? `Boss：${this.combatData.enemies[act.boss].name.slice(0, 9)}` : node.label,
          visited: false
        }))
      );
      this.run.floorInAct = 0;
      this.run.mode = 'map';
    }

    enterNode(floor, nodeId) {
      if (!this.run || this.run.mode !== 'map') return null;
      if (floor !== this.run.floorInAct + 1) return null;
      const row = this.run.map[floor - 1];
      const node = row.find((n) => n.id === nodeId);
      if (!node) return null;

      node.visited = true;
      this.run.floorInAct = floor;
      this.run.currentNode = node;

      if (node.type === 'event') {
        this.run.currentEvent = this.pickActEvent();
        this.run.mode = 'event';
      } else if (node.type === 'battle' || node.type === 'elite' || node.type === 'boss') {
        this.startBattle(node.type);
      } else if (node.type === 'rest') {
        this.run.mode = 'rest';
      } else if (node.type === 'shop') {
        this.prepareShop();
        this.run.mode = 'shop';
      }

      return { mode: this.run.mode, node };
    }

    pickActEvent() {
      const actNum = this.getCurrentAct().act;
      let pool = this.events.filter((e) => e.act === actNum && !this.run.usedEventIds.includes(e.id));
      if (pool.length === 0) {
        pool = this.events.filter((e) => e.act === actNum);
      }
      // Guarantee key Act 5 BBQ pie-clear event before boss if not seen yet
      if (actNum === 5 && !this.run.usedEventIds.includes('ev_a5_bbq_clear_pie')) {
        const bbq = pool.find((e) => e.id === 'ev_a5_bbq_clear_pie');
        if (bbq) {
          this.run.usedEventIds.push(bbq.id);
          return JSON.parse(JSON.stringify(bbq));
        }
      }
      const chosen = pool[Math.floor(Math.random() * pool.length)] || this.events[0];
      this.run.usedEventIds.push(chosen.id);
      return JSON.parse(JSON.stringify(chosen));
    }

    applyEventOption(optIndex) {
      const ev = this.run.currentEvent;
      if (!ev || !ev.options[optIndex]) return null;
      const opt = ev.options[optIndex];
      const fx = opt.effects || {};
      const unlockedAchs = [];
      let grantedRelic = null;

      this.modifyStats(fx);

      if (opt.clearPie) {
        this.run.pie = 0;
      }
      if (opt.grantRelic) {
        grantedRelic = this.grantRelic(opt.grantRelic);
      }
      if (opt.achievementId) {
        const a = this.unlockAchievement(opt.achievementId);
        if (a) unlockedAchs.push(a);
      }
      this.checkCertAndFrostAchievements(unlockedAchs);

      const ending = this.checkVitalEndings();
      let qte = null;
      if (!ending && opt.qteId) {
        qte = this.getQteById(opt.qteId);
      }
      if (!ending && !qte) {
        this.completeCurrentFloor();
      }
      return { opt, unlockedAchs, grantedRelic, qte, ending };
    }

    // =========================================================================
    // TURN-BASED PIXEL COMBAT ENGINE
    // =========================================================================
    startBattle(tier) {
      const act = this.getCurrentAct();
      let enemyId;
      if (tier === 'boss') {
        enemyId = act.boss;
      } else if (tier === 'elite') {
        const pool = act.elites.filter((id) => !this.run.usedEnemyIds.includes(id));
        const list = pool.length ? pool : act.elites;
        enemyId = list[Math.floor(Math.random() * list.length)];
      } else {
        const pool = act.enemies.filter((id) => !this.run.usedEnemyIds.includes(id));
        const list = pool.length ? pool : act.enemies;
        enemyId = list[Math.floor(Math.random() * list.length)];
      }
      this.run.usedEnemyIds.push(enemyId);
      const tpl = this.combatData.enemies[enemyId];

      const startShield = this.hasRelic('relic_erp_cert') ? 8 : 0;
      if (this.hasRelic('relic_hand_warmer')) {
        this.run.dignity = Math.min(this.run.maxDignity, this.run.dignity + 6);
      }

      const pieShield = this.hasRelic('relic_iron_pie') ? this.run.pie * 3 : 0;
      const ancShield = this.hasRelic('relic_anc_headphones') ? 3 : 0;

      this.run.battle = {
        enemy: JSON.parse(JSON.stringify(tpl)),
        enemyHp: tpl.maxHp,
        enemyMaxHp: tpl.maxHp,
        enemyBlock: 0,
        intentIdx: 0,
        turn: 1,
        ap: 2 + (this.hasRelic('relic_relay_spikes') ? 1 : 0),
        maxAp: 2,
        playerBlock: startShield + pieShield + ancShield,
        debuffs: { isolate: 0, smoke: 0, stink: 0 },
        rejectUsed: false,
        shenyangUsed: false,
        stunEnemy: false,
        log: [tpl.introQuote]
      };
      this.run.mode = 'battle';
    }

    getCurrentIntent() {
      const b = this.run.battle;
      if (!b) return null;
      return b.enemy.intents[b.intentIdx % b.enemy.intents.length];
    }

    computeMoveStats(move) {
      const b = this.run.battle;
      const upg = this.run.moveUpgrades[move.id] || 0;
      const talentDmg = this.getTalentLevel('t_power_strike') * 3;
      const downBonus = this.hasRelic('relic_thick_down') ? this.run.frost * 2 : 0;
      const bbBonus = this.hasRelic('relic_black_bean') ? 4 : 0;
      const emperorMult = this.run.dignity >= this.run.maxDignity ? 1.25 : 1.0;
      const isolateMult = b && b.debuffs.isolate > 0 && !this.hasRelic('relic_black_bean') ? 0.75 : 1.0;

      if (move.type === 'defense') {
        let blk = move.baseBlock + upg * 4;
        if (this.hasRelic('relic_paper_crown')) blk += 5;
        return { block: blk, heal: move.healDignity || 3 };
      }

      let dmg = (move.baseDmg || 10) + upg * 4 + talentDmg + downBonus + bbBonus;
      if (move.type === 'study_attack') {
        dmg = Math.round(move.baseDmg + this.run.study * move.studyScale) + upg * 5 + talentDmg + downBonus + bbBonus;
        if (this.hasRelic('relic_dongao_book')) dmg = Math.round(dmg * 1.25);
        if (this.hasRelic('relic_ajige_notes')) dmg += 10;
      }
      if (move.id === 'strike' && this.hasRelic('relic_counselor_phone')) {
        dmg += 6;
      }
      if (
        this.hasRelic('relic_cnki_voucher') &&
        b &&
        ['sunjing_senior', 'pie_senior', 'scam_agent'].includes(b.enemy.id)
      ) {
        dmg += 6;
      }
      dmg = Math.max(4, Math.round(dmg * emperorMult * isolateMult));
      const crit = dmg + 14 + this.getTalentLevel('t_qte_time') * 5;
      return { dmg, crit };
    }

    playBattleMove(moveId) {
      const b = this.run.battle;
      if (!b || b.ap <= 0) return null;
      const move = this.combatData.playerMoves.find((m) => m.id === moveId);
      if (!move || b.ap < move.cost) return null;

      b.ap -= move.cost;
      const calc = this.computeMoveStats(move);

      if (move.type === 'defense') {
        b.playerBlock += calc.block;
        this.run.dignity = Math.min(this.run.maxDignity, this.run.dignity + calc.heal);
        return { kind: 'defense', move, block: calc.block, heal: calc.heal };
      }

      if (move.type === 'qte_trick') {
        // Trigger a crisp QTE right in combat!
        const qte = this.getQteById(b.enemy.qteId) || this.pickRandomQte();
        return { kind: 'qte_move', move, calc, qte };
      }

      // Direct attack
      if (move.type === 'study_attack' && this.hasRelic('relic_ajige_notes')) {
        this.run.dignity = Math.min(this.run.maxDignity, this.run.dignity + 3);
      }
      const dealt = this.dealDamageToEnemy(calc.dmg);
      const victory = b.enemyHp <= 0 ? this.finishBattleVictory() : null;
      return { kind: 'attack', move, dealt, victory };
    }

    resolveCombatMoveQte(chosenOpt, calc) {
      const b = this.run.battle;
      const unlockedAchs = [];
      if (chosenOpt && chosenOpt.correct) {
        this.run.qteWins += 1;
        this.run.pie += 1;
        if (this.run.qteWins >= 3) {
          const a = this.unlockAchievement('ach_qte_master');
          if (a) unlockedAchs.push(a);
        }
        if (this.hasRelic('relic_paper_crown')) {
          this.run.dignity = Math.min(this.run.maxDignity, this.run.dignity + 6);
        }
        b.playerBlock += 9;
        b.stunEnemy = true;
        const dealt = this.dealDamageToEnemy(calc.crit);
        const victory = b.enemyHp <= 0 ? this.finishBattleVictory() : null;
        return { success: true, dealt, block: 9, stunned: true, unlockedAchs, victory };
      } else {
        // Embarrassment backlash
        this.run.dignity = Math.max(0, this.run.dignity - 8);
        const dealt = this.dealDamageToEnemy(4);
        const ending = this.checkVitalEndings();
        const victory = !ending && b.enemyHp <= 0 ? this.finishBattleVictory() : null;
        return { success: false, dealt, selfDmg: 8, ending, victory, unlockedAchs };
      }
    }

    useUltimate(ultId) {
      const b = this.run.battle;
      if (!b) return null;
      if (ultId === 'reject_one' && this.getTalentLevel('t_reject_one') >= 1 && !b.rejectUsed) {
        b.rejectUsed = true;
        b.playerBlock += 22;
        b.debuffs = { isolate: 0, smoke: 0, stink: 0 };
        const dealt = this.dealDamageToEnemy(18);
        const victory = b.enemyHp <= 0 ? this.finishBattleVictory() : null;
        return { ultId, block: 22, dealt, victory };
      }
      if (ultId === 'call_shenyang' && this.getTalentLevel('t_call_shenyang') >= 1 && !b.shenyangUsed) {
        b.shenyangUsed = true;
        this.run.dignity = Math.min(this.run.maxDignity, this.run.dignity + 10);
        const dealt = this.dealDamageToEnemy(28);
        const victory = b.enemyHp <= 0 ? this.finishBattleVictory() : null;
        return { ultId, heal: 10, dealt, victory };
      }
      return null;
    }

    dealDamageToEnemy(rawDmg) {
      const b = this.run.battle;
      let dmg = rawDmg;
      if (b.enemyBlock > 0) {
        const absorbed = Math.min(b.enemyBlock, dmg);
        b.enemyBlock -= absorbed;
        dmg -= absorbed;
      }
      b.enemyHp = Math.max(0, b.enemyHp - dmg);
      return rawDmg;
    }

    endPlayerTurn() {
      const b = this.run.battle;
      if (!b || b.enemyHp <= 0) return null;

      // Check enemy stun
      if (b.stunEnemy) {
        b.stunEnemy = false;
        b.intentIdx += 1;
        this.startNextPlayerTurn();
        return { stunned: true, intentLabel: '对手被大饼糊脸眩晕了一回合！' };
      }

      const intent = this.getCurrentIntent();
      b.enemyBlock = 0;

      // If enemy triggers QTE strike, let UI run QTE first!
      if (intent.type === 'qte_strike') {
        const qte = this.getQteById(b.enemy.qteId) || this.pickRandomQte();
        return { needEnemyQte: true, intent, qte };
      }

      return this.executeEnemyIntent(intent, 1.0);
    }

    resolveEnemyQte(intent, chosenOpt) {
      const unlockedAchs = [];
      if (chosenOpt && chosenOpt.correct) {
        this.run.qteWins += 1;
        this.run.pie += 1;
        if (this.run.qteWins >= 3) {
          const a = this.unlockAchievement('ach_qte_master');
          if (a) unlockedAchs.push(a);
        }
        // Successful bluff completely halves damage and counter-hits enemy!
        const counter = this.dealDamageToEnemy(12);
        const victory = this.run.battle.enemyHp <= 0 ? this.finishBattleVictory() : null;
        if (victory) return { qteSuccess: true, counter, victory, unlockedAchs };
        const res = this.executeEnemyIntent(intent, 0.35);
        return Object.assign(res, { qteSuccess: true, counter, unlockedAchs });
      }
      // Failed QTE -> 1.25x heavy embarrassment hit!
      const res = this.executeEnemyIntent(intent, 1.25);
      return Object.assign(res, { qteSuccess: false, unlockedAchs });
    }

    executeEnemyIntent(intent, dmgMult) {
      const b = this.run.battle;
      let rawDmg = Math.round((intent.dmg || 0) * (dmgMult || 1));
      if (intent.block) b.enemyBlock += intent.block;

      if (intent.debuff && intent.debuffTurns) {
        if ((intent.debuff === 'smoke' || intent.debuff === 'stink') && this.hasRelic('relic_anc_headphones')) {
          // Immunized by ANC Headphones!
        } else if (intent.debuff === 'isolate' && this.hasRelic('relic_black_bean')) {
          // Immunized by Black Bean Star!
        } else {
          b.debuffs[intent.debuff] = Math.max(b.debuffs[intent.debuff] || 0, intent.debuffTurns);
        }
      }

      let blocked = 0;
      let hpLost = 0;
      if (rawDmg > 0) {
        blocked = Math.min(b.playerBlock, rawDmg);
        b.playerBlock -= blocked;
        hpLost = rawDmg - blocked;
        this.run.dignity = Math.max(0, this.run.dignity - hpLost);
      }

      // Tick ongoing smoke/stink DoT
      let dotDmg = 0;
      if ((b.debuffs.smoke > 0 || b.debuffs.stink > 0) && !this.hasRelic('relic_anc_headphones')) {
        dotDmg = 4;
        this.run.dignity = Math.max(0, this.run.dignity - dotDmg);
      }
      ['isolate', 'smoke', 'stink'].forEach((k) => {
        if (b.debuffs[k] > 0) b.debuffs[k]--;
      });

      // Check revive shield talent before ending!
      let revived = false;
      if (this.run.dignity <= 0 && this.getTalentLevel('t_revive_shield') >= 1 && !this.run.reviveUsed) {
        this.run.reviveUsed = true;
        this.run.dignity = 22;
        b.playerBlock = 20;
        revived = true;
      }

      const ending = this.checkVitalEndings();
      if (!ending) {
        b.intentIdx += 1;
        this.startNextPlayerTurn();
      }

      return {
        intentLabel: intent.label,
        rawDmg,
        blocked,
        hpLost,
        dotDmg,
        revived,
        ending
      };
    }

    startNextPlayerTurn() {
      const b = this.run.battle;
      if (!b) return;
      b.turn += 1;
      b.ap = b.maxAp;
      const pieShield = this.hasRelic('relic_iron_pie') ? this.run.pie * 3 : 0;
      const ancShield = this.hasRelic('relic_anc_headphones') ? 3 : 0;
      b.playerBlock = pieShield + ancShield;
    }

    finishBattleVictory() {
      const b = this.run.battle;
      const e = b.enemy;
      const unlockedAchs = [];

      let rewardMoney = e.rewardMoney || 600;
      if (this.hasRelic('relic_wechat_collect')) {
        rewardMoney = Math.round(rewardMoney * 1.25);
      }
      let stockNote = null;
      if (this.hasRelic('relic_stock_kline')) {
        if (Math.random() < 0.5) {
          rewardMoney += 1200;
          stockNote = '📈 阿鸡哥K线翻红！股票暴赚 +¥1,200！';
        } else {
          rewardMoney = Math.max(0, rewardMoney - 200);
          stockNote = '📉 大A小回调 -¥200';
        }
      }

      let rewardStudy = e.rewardStudy || 5;
      if (this.hasRelic('relic_dongao_book')) rewardStudy += 4;

      this.run.money += rewardMoney;
      this.run.study = Math.min(100, this.run.study + rewardStudy);
      this.run.dignity = Math.min(this.run.maxDignity, this.run.dignity + 6);

      // Enemy-specific achievements!
      if (e.id === 'fake_junjie') {
        const a = this.unlockAchievement('ach_fake_junjie');
        if (a) unlockedAchs.push(a);
      } else if (e.id === 'boss_monitor') {
        const a = this.unlockAchievement('ach_revenge_monitor');
        if (a) unlockedAchs.push(a);
      } else if (e.id === 'dongll_laoer') {
        const a = this.unlockAchievement('ach_sansan');
        if (a) unlockedAchs.push(a);
      } else if (e.id === 'zhecai_awkward') {
        const a = this.unlockAchievement('ach_zhecai_air');
        if (a) unlockedAchs.push(a);
      }

      this.checkCertAndFrostAchievements(unlockedAchs);

      if (e.isBoss) {
        this.run.bossesDefeated += 1;
      }

      // Final Boss Victory!
      if (e.isFinalBoss) {
        const a = this.unlockAchievement('ach_true_clear');
        if (a) unlockedAchs.push(a);
        const ending = this.triggerFinalVictoryEnding();
        return { rewardMoney, rewardStudy, stockNote, unlockedAchs, finalEnding: ending };
      }

      // Offer 3-choice Relic reward on Elite or Boss!
      if (e.isElite || e.isBoss) {
        const unowned = this.relicsData.relics.filter((r) => !this.run.relics.includes(r.id));
        const shuffled = unowned.slice().sort(() => Math.random() - 0.5);
        this.run.rewardRelics = shuffled.slice(0, 3);
        this.run.mode = 'reward';
      } else {
        this.completeCurrentFloor();
      }

      return {
        rewardMoney,
        rewardStudy,
        stockNote,
        unlockedAchs,
        offerRelics: this.run.mode === 'reward'
      };
    }

    pickRewardRelic(relicId) {
      if (relicId) this.grantRelic(relicId);
      this.run.rewardRelics = [];
      this.completeCurrentFloor();
    }

    // =========================================================================
    // REST (LIBRARY CAMPFIRE) & SHOP
    // =========================================================================
    applyRestAction(choice) {
      const unlockedAchs = [];
      let msg = '';
      if (choice === 'heal') {
        const amt = 26;
        this.run.dignity = Math.min(this.run.maxDignity, this.run.dignity + amt);
        msg = `找沈阳和盛俊辉深夜语音复盘，心态稳住，回复 +${amt} 尊严！`;
      } else if (choice === 'study') {
        const base = 15 + (this.hasRelic('relic_dongao_book') ? 4 : 0);
        const mult = 1 + this.getTalentLevel('t_study_boost') * 0.3;
        const gain = Math.round(base * mult);
        this.run.study = Math.min(100, this.run.study + gain);
        msg = `在暖气图书馆闭关狂刷分录，📘实力 +${gain}！`;
      } else if (choice === 'upgrade') {
        // Upgrade a random or primary move (strike & accounting)
        this.run.moveUpgrades.strike += 1;
        this.run.moveUpgrades.shield += 1;
        this.run.moveUpgrades.accounting += 1;
        msg = `整理阿鸡哥与沈阳的实战笔记，全套战斗招式等级 +1！`;
      }
      this.checkCertAndFrostAchievements(unlockedAchs);
      this.completeCurrentFloor();
      return { msg, unlockedAchs };
    }

    prepareShop() {
      const disc = this.hasRelic('relic_lv_admission') ? 0.8 : 1.0;
      const unowned = this.relicsData.relics
        .filter((r) => !this.run.relics.includes(r.id))
        .sort(() => Math.random() - 0.5)
        .slice(0, 3);
      this.run.shopItems = unowned.map((r) => ({
        id: r.id,
        name: r.name,
        icon: r.icon,
        desc: r.desc,
        price: Math.round(r.price * disc),
        sold: false
      }));
      this.run.shopWorked = false;
    }

    buyShopItem(id) {
      const item = this.run.shopItems.find((i) => i.id === id && !i.sold);
      if (!item) return { ok: false, msg: '商品不存在' };
      if (this.run.money < item.price) return { ok: false, msg: '余额不足！先打个兼职吧' };
      this.run.money -= item.price;
      item.sold = true;
      this.grantRelic(item.id);
      return { ok: true, msg: `入手遗物【${item.icon} ${item.name}】！` };
    }

    doShopPartTime() {
      if (this.run.shopWorked) return { ok: false, msg: '本层已经打过工啦' };
      this.run.shopWorked = true;
      const pay = 1100 + this.run.actIndex * 450;
      this.run.money += pay;
      this.run.study = Math.min(100, this.run.study + 4);
      this.run.dignity = Math.max(10, this.run.dignity - 4);
      return { ok: true, msg: `接了一波代账/家教兼职，实打实入账 ${formatMoney(pay)} + 📘4！` };
    }

    leaveShop() {
      this.completeCurrentFloor();
    }

    // =========================================================================
    // FLOOR PROGRESSION, ACT TRANSITIONS & ENDINGS
    // =========================================================================
    completeCurrentFloor() {
      this.run.totalFloorsCleared += 1;
      if (this.run.totalFloorsCleared > this.meta.bestFloor) {
        this.meta.bestFloor = this.run.totalFloorsCleared;
        saveMeta(this.meta);
      }

      if (this.run.floorInAct >= 7) {
        if (this.run.actIndex < this.acts.length - 1) {
          this.run.mode = 'act_clear';
        } else {
          this.triggerFinalVictoryEnding();
        }
      } else {
        this.run.mode = 'map';
      }
    }

    advanceToNextAct() {
      const nextIdx = this.run.actIndex + 1;
      if (nextIdx >= this.acts.length) return null;
      this.run.actIndex = nextIdx;
      const act = this.acts[nextIdx];

      const moneyLvl = this.getTalentLevel('t_start_money');
      const scholLvl = this.getTalentLevel('t_scholarship');
      const meritDisc = this.run.zongce >= 3 || this.run.study >= 65 ? 0.25 : 0;
      const totalDisc = Math.min(0.55, scholLvl * 0.15 + meritDisc);

      const tuition = Math.round(act.tuitionCost * (1 - totalDisc));
      const support = act.familySupport + moneyLvl * 1000 + (this.hasRelic('relic_sister_scarf') ? 1000 : 0);
      const net = support - tuition;
      this.run.money += net;

      const heal = 16 + (this.hasRelic('relic_sister_scarf') ? 18 : 0);
      this.run.dignity = Math.min(this.run.maxDignity, this.run.dignity + heal);

      const ending = this.checkVitalEndings();
      if (!ending) {
        this.generateActMap(nextIdx);
      }
      return { act, tuition, support, net, heal, ending };
    }

    modifyStats(fx) {
      if (fx.money) this.run.money += fx.money;
      if (fx.dignity) this.run.dignity = Math.max(0, Math.min(this.run.maxDignity, this.run.dignity + fx.dignity));
      if (fx.social) this.run.social = Math.max(0, Math.min(100, this.run.social + fx.social));
      if (fx.study) this.run.study = Math.max(0, Math.min(100, this.run.study + fx.study));
      if (fx.pie) this.run.pie = Math.max(0, this.run.pie + fx.pie);
      if (fx.frost) this.run.frost = Math.max(0, this.run.frost + fx.frost);
      if (fx.zongce) this.run.zongce = Math.max(0, this.run.zongce + fx.zongce);
    }

    checkCertAndFrostAchievements(list) {
      if (!this.run.chuhuiCertified && this.run.study >= 80) {
        this.run.chuhuiCertified = true;
        const a = this.unlockAchievement('ach_chuhui_cert');
        if (a) list.push(a);
      }
      if (this.run.frost >= 4) {
        const a = this.unlockAchievement('ach_frost_god');
        if (a) list.push(a);
      }
    }

    triggerEmperorAscension() {
      return this.finalizeEnding('emperor_ascension');
    }

    triggerFinalVictoryEnding() {
      if (this.run.chuhuiCertified && this.run.pie === 0) {
        return this.finalizeEnding('true_ending');
      } else if (this.run.chuhuiCertified) {
        return this.finalizeEnding('good_ending');
      }
      return this.finalizeEnding('unemployed_ending');
    }

    checkVitalEndings() {
      if (this.run.money < 0) return this.finalizeEnding('bankrupt_ending');
      if (this.run.dignity <= 0) return this.finalizeEnding('depressed_ending');
      if (this.run.social <= 0) return this.finalizeEnding('isolated_ending');
      if (this.run.social >= 100) {
        if (this.run.toolmanWarned) return this.finalizeEnding('toolman_ending');
        this.run.toolmanWarned = true;
        this.run.social = 92; // Warning buffer once!
      }
      if (this.run.frost >= 6) return this.finalizeEnding('frost_god_ending');
      if (this.run.pie >= 8) return this.finalizeEnding('pie_king_ending');
      return null;
    }

    finalizeEnding(endingId) {
      const ending = this.endingsMap[endingId] || this.endingsList[0];
      const isNewEnding = !this.meta.unlockedEndings.includes(ending.id);
      if (isNewEnding) this.meta.unlockedEndings.push(ending.id);

      // Award Parallel Timeline Memory Shards!
      const shards =
        25 +
        this.run.totalFloorsCleared * 10 +
        this.run.bossesDefeated * 30 +
        this.run.runAchievements.length * 20 +
        (isNewEnding ? 40 : 0);

      this.meta.shards += shards;
      this.meta.lastLegacyNote = `第 ${this.run.timelineId} 平行时空止步于【${this.getCurrentAct().name} 第${this.run.floorInAct}层】：“${ending.quote}”`;
      saveMeta(this.meta);

      this.run.earnedShards = shards;
      this.run.ending = ending;
      this.run.mode = 'ended';
      return ending;
    }

    getQteById(id) {
      if (!id) return null;
      const found = this.qteList.find((q) => q.id === id);
      return found ? this.shuffleQte(found) : null;
    }

    pickRandomQte() {
      const picked = this.qteList[Math.floor(Math.random() * this.qteList.length)];
      return this.shuffleQte(picked);
    }

    shuffleQte(q) {
      const clone = JSON.parse(JSON.stringify(q));
      for (let i = clone.options.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const t = clone.options[i];
        clone.options[i] = clone.options[j];
        clone.options[j] = t;
      }
      return clone;
    }
  }

  global.XIJING = global.XIJING || {};
  global.XIJING.RoguelikeEngine = RoguelikeEngine;
  global.XIJING.formatMoney = formatMoney;
})(window);
