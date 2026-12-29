(function (global) {
  const STORAGE_KEY = 'xijing_3years_save_v1';

  const ACHIEVEMENTS = {
    frost_god: {
      id: 'frost_god',
      title: '零下三度战神',
      icon: '🥶',
      desc: '累计在零下三度空教室打卡 5 个深夜'
    },
    chuhui_master: {
      id: 'chuhui_master',
      title: '初级会计持证人',
      icon: '📘',
      desc: '终于考出拖了五年的初级会计职称证书'
    },
    pie_cleared: {
      id: 'pie_cleared',
      title: '终于不画饼了',
      icon: '🍖',
      desc: '痛快扫码请新石溪兄弟吃饭，大饼清零'
    },
    qte_king: {
      id: 'qte_king',
      title: '知网查重辩手',
      icon: '🗣️',
      desc: '单局成功通过 3 次逻辑质检嘴硬 QTE'
    },
    scholarship_winner: {
      id: 'scholarship_winner',
      title: '西京奖学金猎手',
      icon: '🏅',
      desc: '成功拿到 10,000 元三分之一学费奖学金减免'
    }
  };

  function formatMonth(monthIndex) {
    // monthIndex 1 => 2026年9月, 36 => 2029年6月
    const baseYear = 2026;
    const baseMonth = 8; // 0-indexed September
    const total = baseYear * 12 + baseMonth + (monthIndex - 1);
    const year = Math.floor(total / 12);
    const month = (total % 12) + 1;
    return `${year}年${month}月`;
  }

  function formatMoney(amount) {
    const sign = amount < 0 ? '-' : '';
    return `${sign}¥${Math.abs(Math.round(amount)).toLocaleString('zh-CN')}`;
  }

  function loadSave() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return {
          unlockedEndings: [],
          achievements: [],
          bestMonths: 0,
          playCount: 0,
          theme: 'light',
          soundEnabled: true
        };
      }
      const parsed = JSON.parse(raw);
      return {
        unlockedEndings: Array.isArray(parsed.unlockedEndings) ? parsed.unlockedEndings : [],
        achievements: Array.isArray(parsed.achievements) ? parsed.achievements : [],
        bestMonths: typeof parsed.bestMonths === 'number' ? parsed.bestMonths : 0,
        playCount: typeof parsed.playCount === 'number' ? parsed.playCount : 0,
        theme: parsed.theme === 'dark' ? 'dark' : 'light',
        soundEnabled: parsed.soundEnabled !== false
      };
    } catch (e) {
      return {
        unlockedEndings: [],
        achievements: [],
        bestMonths: 0,
        playCount: 0,
        theme: 'light',
        soundEnabled: true
      };
    }
  }

  function persistSave(save) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(save));
    } catch (e) {
      // Ignore storage quota / privacy mode errors
    }
  }

  class GameEngine {
    constructor(data) {
      this.eventsData = data.events;
      this.qteList = data.qte;
      this.endingsList = data.endings;
      this.endingsMap = {};
      this.endingsList.forEach((e) => {
        this.endingsMap[e.id] = e;
      });
      this.save = loadSave();
      this.reset();
    }

    reset() {
      this.state = {
        month: 1,
        maxMonths: 36,
        money: 32000,
        dignity: 50,
        social: 50,
        study: 10,
        pie: 2,
        frost: 0,
        zongce: 0,
        chuhuiCertified: false,
        qteWins: 0,
        qteSeenIds: [],
        usedRandomIds: [],
        currentEvent: null,
        ended: false,
        ending: null,
        pendingAchievements: [],
        history: [],
        highlightQuotes: []
      };
      this.save.playCount += 1;
      persistSave(this.save);
      this.state.currentEvent = this.pickEventForMonth(1);
      return this.state;
    }

    getSave() {
      return this.save;
    }

    setTheme(theme) {
      this.save.theme = theme === 'dark' ? 'dark' : 'light';
      persistSave(this.save);
    }

    setSoundEnabled(enabled) {
      this.save.soundEnabled = !!enabled;
      persistSave(this.save);
    }

    unlockAchievement(id) {
      if (!ACHIEVEMENTS[id]) return null;
      if (!this.save.achievements.includes(id)) {
        this.save.achievements.push(id);
        persistSave(this.save);
        return ACHIEVEMENTS[id];
      }
      return null;
    }

    pickEventForMonth(month) {
      const fixed = this.eventsData.fixedEvents.find((ev) => ev.fixedMonth === month);
      if (fixed) {
        // Clone so we can dynamically annotate tuition / exam cards
        const card = JSON.parse(JSON.stringify(fixed));
        if (card.special === 'tuition_scholarship') {
          const qualified = this.checkScholarshipQualified();
          if (qualified) {
            card.body += '\n\n【系统捷报】你的综测与学业实力达标，已触发 1/3 奖学金减免（直接抵扣 ¥10,000）！';
          } else {
            card.body += '\n\n【审核提示】当前综测/实力尚未达标（需综测≥3或实力≥65），本次需全额缴纳。';
          }
        }
        if (card.special === 'chuhui_exam') {
          if (this.state.chuhuiCertified) {
            card.title = `${formatMonth(month)}：税务师 / 考公冲刺模考`;
            card.body = '你已经拿下初级会计合格证！本次五月考期转为税务实务与公考行测冲刺，实力值继续稳步抬升！';
          } else {
            card.body += `\n\n【当前实力值】📘 ${this.state.study} / 80（达到 80 即可当场通过拿证！）`;
          }
        }
        return card;
      }

      // Pick from unused random events
      let pool = this.eventsData.randomEvents.filter(
        (ev) => !this.state.usedRandomIds.includes(ev.id)
      );
      if (pool.length === 0) {
        this.state.usedRandomIds = [];
        pool = this.eventsData.randomEvents.slice();
      }
      // Subtle weighting: avoid money-draining events when month <= 3 if balance is super low
      const chosen = pool[Math.floor(Math.random() * pool.length)];
      this.state.usedRandomIds.push(chosen.id);
      return JSON.parse(JSON.stringify(chosen));
    }

    checkScholarshipQualified() {
      return this.state.zongce >= 3 || this.state.study >= 65 || this.state.chuhuiCertified;
    }

    getPreviewStats(side) {
      const ev = this.state.currentEvent;
      if (!ev) return [];
      const option = ev[side];
      if (!option || !option.effects) return [];
      const affected = [];
      ['money', 'dignity', 'social', 'study'].forEach((k) => {
        if (option.effects[k] && option.effects[k] !== 0) {
          affected.push(k);
        }
      });
      return affected;
    }

    applyChoice(side) {
      if (this.state.ended || !this.state.currentEvent) return null;
      const ev = this.state.currentEvent;
      const option = ev[side];
      if (!option) return null;

      const fx = Object.assign({}, option.effects || {});
      const extraMessages = [];
      const newlyUnlockedAchievements = [];
      let forcedEndingId = null;

      // Special: Scholarship reduction on Year 2 / Year 3 tuition
      if (ev.special === 'tuition_scholarship' && this.checkScholarshipQualified()) {
        fx.money = (fx.money || 0) + 10000;
        extraMessages.push({
          sender: '系统通知',
          isSystem: true,
          text: '🏅 恭喜！触发西京学院 1/3 奖学金减免，本次学费直减 ¥10,000！'
        });
        const ach = this.unlockAchievement('scholarship_winner');
        if (ach) newlyUnlockedAchievements.push(ach);
      }

      // Apply stat changes
      const deltas = {
        money: fx.money || 0,
        dignity: fx.dignity || 0,
        social: fx.social || 0,
        study: fx.study || 0,
        pie: fx.pie || 0,
        frost: fx.frost || 0,
        zongce: fx.zongce || 0
      };

      this.state.money += deltas.money;
      this.state.dignity = Math.max(0, Math.min(100, this.state.dignity + deltas.dignity));
      this.state.social = Math.max(0, Math.min(100, this.state.social + deltas.social));
      this.state.study = Math.max(0, Math.min(100, this.state.study + deltas.study));
      this.state.pie = Math.max(0, this.state.pie + deltas.pie);
      this.state.frost = Math.max(0, this.state.frost + deltas.frost);
      this.state.zongce = Math.max(0, this.state.zongce + deltas.zongce);

      // Record quote
      if (option.junjieSay) {
        this.state.highlightQuotes.push(option.junjieSay);
      }

      // Special: Clear pies when treating brothers
      if (option.special === 'clear_pie' && this.state.money > 0) {
        const cleared = this.state.pie;
        this.state.pie = 0;
        deltas.pie = -cleared;
        extraMessages.push({
          sender: '系统通知',
          isSystem: true,
          text: '🍖 痛快扫码买单！欠兄弟请客大饼数已全部清零！'
        });
        const ach = this.unlockAchievement('pie_cleared');
        if (ach) newlyUnlockedAchievements.push(ach);
      }

      // Special: Chuhui exam check
      if (ev.special === 'chuhui_exam') {
        if (!this.state.chuhuiCertified) {
          if (this.state.study >= 80) {
            this.state.chuhuiCertified = true;
            this.state.study = 100;
            this.state.dignity = Math.min(98, this.state.dignity + 10);
            extraMessages.push({
              sender: '系统通知',
              isSystem: true,
              text: '📘 捷报！！【初级会计职称考试】顺利通过！解锁【初级会计合格证】里程碑！'
            });
            const ach = this.unlockAchievement('chuhui_master');
            if (ach) newlyUnlockedAchievements.push(ach);
          } else {
            extraMessages.push({
              sender: '系统通知',
              isSystem: true,
              text: `📉 初级会计成绩未过线（当前实力 ${this.state.study}/80），明年五月再战！`
            });
          }
        } else {
          this.state.study = 100;
          extraMessages.push({
            sender: '系统通知',
            isSystem: true,
            text: '📘 已持初会证，本次税务/考公加练让你的简历含金量暴涨！'
          });
        }
      } else if (!this.state.chuhuiCertified && this.state.study >= 100) {
        // Also unlock cert milestone if study hits 100 directly!
        this.state.chuhuiCertified = true;
        extraMessages.push({
          sender: '系统通知',
          isSystem: true,
          text: '📘 实力值拉满 100！解锁【初级会计合格证】里程碑，开启上岸真结局线！'
        });
        const ach = this.unlockAchievement('chuhui_master');
        if (ach) newlyUnlockedAchievements.push(ach);
      }

      // Achievement: Empty classroom 5 nights
      if (this.state.frost >= 5) {
        const ach = this.unlockAchievement('frost_god');
        if (ach) newlyUnlockedAchievements.push(ach);
      }

      // Special: Blind-box dorm swap 50% trap
      if (option.special === 'blindbox_dorm') {
        if (Math.random() < 0.5) {
          forcedEndingId = 'zilong_2_ending';
        } else {
          extraMessages.push({
            sender: '系统通知',
            isSystem: true,
            text: '🍀 盲盒居然没踩雷！新室友勉强能处，逃过子龙 2.0 一劫！'
          });
        }
      }

      // Special: KTV slap special ending when dignity sinks low
      if (option.special === 'ktv_slap' && this.state.dignity <= 28) {
        forcedEndingId = 'ktv_slap_ending';
      }

      this.state.history.push({
        month: this.state.month,
        eventId: ev.id,
        title: ev.title,
        side,
        label: option.label
      });

      // Check immediate ending triggers
      const ending = this.evaluateEnding(forcedEndingId, ev.special === 'final_reckoning');

      // Decide whether to trigger 3-second QTE (only if game hasn't ended yet)
      let qte = null;
      if (!ending && option.qteTrigger) {
        // 45% trigger chance on logic-flaw choices so players experience this signature mechanic reliably!
        const triggerChance = this.state.qteSeenIds.length === 0 ? 0.65 : 0.42;
        if (Math.random() < triggerChance) {
          qte = this.pickQteForEvent(ev);
        }
      }

      return {
        event: ev,
        option,
        deltas,
        extraMessages,
        newlyUnlockedAchievements,
        qte,
        ending
      };
    }

    pickQteForEvent(ev) {
      const tags = ev.tags || [];
      let candidates = this.qteList.filter(
        (q) =>
          !this.state.qteSeenIds.includes(q.id) &&
          q.triggerTags.some((t) => tags.includes(t))
      );
      if (candidates.length === 0) {
        candidates = this.qteList.filter((q) => !this.state.qteSeenIds.includes(q.id));
      }
      if (candidates.length === 0) {
        this.state.qteSeenIds = [];
        candidates = this.qteList.slice();
      }
      const picked = candidates[Math.floor(Math.random() * candidates.length)];
      this.state.qteSeenIds.push(picked.id);
      // Shuffle options for freshness
      const clone = JSON.parse(JSON.stringify(picked));
      for (let i = clone.options.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = clone.options[i];
        clone.options[i] = clone.options[j];
        clone.options[j] = tmp;
      }
      return clone;
    }

    resolveQte(qte, chosenOption) {
      const newlyUnlockedAchievements = [];
      let deltas = { dignity: 0, pie: 0 };
      let success = false;
      let junjieReply = [];
      let groupReaction = [];

      if (chosenOption && chosenOption.correct) {
        success = true;
        deltas.dignity = 15;
        deltas.pie = 1;
        this.state.dignity = Math.min(100, this.state.dignity + 15);
        this.state.pie += 1;
        this.state.qteWins += 1;
        junjieReply = chosenOption.junjieReply || [];
        groupReaction = chosenOption.groupReaction || [];
        if (junjieReply.length > 0) {
          this.state.highlightQuotes.push(junjieReply[0]);
        }
        if (this.state.qteWins >= 3) {
          const ach = this.unlockAchievement('qte_king');
          if (ach) newlyUnlockedAchievements.push(ach);
        }
      } else {
        success = false;
        deltas.dignity = -15;
        this.state.dignity = Math.max(0, this.state.dignity - 15);
        if (chosenOption) {
          junjieReply = chosenOption.junjieReply || [];
          groupReaction = chosenOption.groupReaction || [];
        } else {
          junjieReply = ['（3秒已过，嘴硬失败陷入沉默……）'];
          groupReaction = [
            { sender: '...', text: '咋不说话了？逻辑闭环碎了一地？' },
            { sender: 'cc', text: '现场沉默三秒，皇帝光速下线' }
          ];
        }
      }

      const ending = this.evaluateEnding(null, false);
      return {
        success,
        deltas,
        junjieReply,
        groupReaction,
        newlyUnlockedAchievements,
        ending
      };
    }

    evaluateEnding(forcedEndingId, isFinalMonth) {
      let endingId = forcedEndingId || null;

      if (!endingId) {
        if (this.state.money <= 0) {
          endingId = 'bankrupt_ending';
        } else if (this.state.dignity <= 0) {
          endingId = 'depressed_ending';
        } else if (this.state.dignity >= 100) {
          endingId = 'emperor_ascension';
        } else if (this.state.social <= 0) {
          endingId = 'isolated_ending';
        } else if (this.state.social >= 100) {
          endingId = 'toolman_ending';
        } else if (this.state.frost >= 7) {
          endingId = 'frost_god_ending';
        } else if (this.state.pie >= 8) {
          endingId = 'pie_king_ending';
        } else if (isFinalMonth || this.state.month >= this.state.maxMonths) {
          if (this.state.chuhuiCertified && this.state.pie === 0 && this.state.money >= 2000) {
            endingId = 'true_ending';
          } else if (this.state.chuhuiCertified || this.state.study >= 100) {
            endingId = 'good_ending';
          } else {
            endingId = 'unemployed_ending';
          }
        }
      }

      if (!endingId) return null;

      const ending = this.endingsMap[endingId] || this.endingsList[0];
      this.state.ended = true;
      this.state.ending = ending;

      // Update save record
      if (!this.save.unlockedEndings.includes(ending.id)) {
        this.save.unlockedEndings.push(ending.id);
      }
      if (this.state.month > this.save.bestMonths) {
        this.save.bestMonths = this.state.month;
      }
      persistSave(this.save);
      return ending;
    }

    advanceMonth() {
      if (this.state.ended) return null;
      this.state.month += 1;
      if (this.state.month > this.state.maxMonths) {
        return this.evaluateEnding(null, true);
      }
      this.state.currentEvent = this.pickEventForMonth(this.state.month);
      return this.state.currentEvent;
    }
  }

  global.XIJING = global.XIJING || {};
  global.XIJING.GameEngine = GameEngine;
  global.XIJING.ACHIEVEMENTS = ACHIEVEMENTS;
  global.XIJING.formatMonth = formatMonth;
  global.XIJING.formatMoney = formatMoney;
})(window);
