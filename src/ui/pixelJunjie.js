(function (global) {
  // Crisp 32x32 anime chibi pixel-art renderer for 石俊杰 (11)
  // Visual signature: wispy black fringe hair, browline tortoiseshell glasses,
  // black pleated face mask, cream collared button-up shirt, white puffer jacket
  // with warm taupe-brown upturned inner collar.

  const ACTION_META = {
    idle: {
      label: '待机中',
      lines: [
        '西京学院日常营业中…',
        '今天也要保住成年人的体面',
        '刷两道初会题，还是先打把游戏？',
        '只要不惹事，应该没事吧…'
      ]
    },
    type_one: {
      label: '光速扣 1',
      lines: [
        '1，好嘞师姐，小事一桩！',
        '秒回 1，转头兄弟群喊急救！',
        '手速拉满：1 1 1 收到！'
      ]
    },
    freeze: {
      label: '零下三度',
      lines: [
        '三楼空教室好冷…手指僵了',
        '羽绒服拉链拉到下巴，继续硬撑',
        '话是讲给人听的，冻着也体面'
      ]
    },
    emperor: {
      label: '原地登基',
      lines: [
        '牲畜的血液怎么能沾染皇帝！',
        '朕已登基，凡人退下！',
        '如果骂牲畜会听，那就没有畜牧业了'
      ]
    },
    study: {
      label: '爆肝初会',
      lines: [
        '有借必有贷，借贷必相等！',
        '这次真闭关刷题，绝不鸽了！',
        '初会实务分录全拿下！'
      ]
    },
    sweat: {
      label: '逻辑告急',
      lines: [
        '汗流浃背了…怎么圆回来？',
        '别盘我逻辑啊，当我神仙什么都知道！',
        '不知道，关我屁事！'
      ]
    },
    pie: {
      label: '大饼发射',
      lines: [
        '放假回去绝对请顿大的！',
        '等发了奖学金，这次一定不鸽！',
        '大饼热乎出炉，哥几个先看着！'
      ]
    },
    defend: {
      label: '硬刚觉醒',
      lines: [
        '推推眼镜：这次绝不当软柿子！',
        '守住底线，不再无条件扣 1！',
        '只有真正的实力才能赢得尊重！'
      ]
    },
    pay: {
      label: '痛快买单',
      lines: [
        '这顿我扫！大饼全部清零！',
        '真金白银到账，腰杆硬起来了！',
        'Black Bean Star，今晚管饱！'
      ]
    }
  };

  function px(ctx, x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }

  // Draw pixel-art scene backdrop on a 120x44 pixel canvas
  function drawSceneBackdrop(ctx, scene, tick) {
    const W = 120;
    const H = 44;

    if (scene === 'classroom' || scene === 'freeze') {
      // Frosty night empty classroom (cold blue atmosphere + snowflakes + blackboard)
      px(ctx, 0, 0, W, H, '#1A273A');
      px(ctx, 0, 32, W, 12, '#24344D');
      // Frosted window on right
      px(ctx, 76, 4, 34, 22, '#0F1B2E');
      px(ctx, 78, 6, 14, 18, '#203B5C');
      px(ctx, 94, 6, 14, 18, '#203B5C');
      // Blackboard on left
      px(ctx, 6, 5, 36, 18, '#1E3A2F');
      px(ctx, 5, 4, 38, 1, '#7C5A3B');
      px(ctx, 5, 23, 38, 2, '#7C5A3B');
      // Tiny chalk text
      px(ctx, 10, 9, 12, 1, 'rgba(255,255,255,0.45)');
      px(ctx, 10, 13, 18, 1, 'rgba(255,255,255,0.35)');
      // Falling snowflakes
      for (let i = 0; i < 9; i++) {
        const sx = (i * 15 + tick * 1) % W;
        const sy = (i * 9 + tick * 2) % 34;
        px(ctx, sx, sy, 1, 1, 'rgba(219, 234, 254, 0.75)');
      }
      // Desk edge
      px(ctx, 48, 29, 24, 3, '#8B6240');
      px(ctx, 50, 32, 2, 10, '#6B492D');
      px(ctx, 68, 32, 2, 10, '#6B492D');
      return;
    }

    if (scene === 'dorm') {
      // Late-night 4-person dorm (harsh white light at 00:15, bunk bed rail)
      px(ctx, 0, 0, W, H, '#272936');
      px(ctx, 0, 33, W, 11, '#323546');
      // Harsh ceiling fluorescent bar
      px(ctx, 48, 2, 24, 2, '#FEFCE8');
      px(ctx, 44, 4, 32, 4, 'rgba(254, 249, 195, 0.14)');
      // Bunk bed metal frame on left
      px(ctx, 8, 6, 2, 28, '#64748B');
      px(ctx, 36, 6, 2, 28, '#64748B');
      px(ctx, 8, 16, 30, 2, '#64748B');
      px(ctx, 10, 12, 24, 4, '#475569'); // pillow/quilt
      // Bathroom light strip on right (Zilong showering at 12am!)
      px(ctx, 90, 6, 20, 27, '#1E202B');
      px(ctx, 92, 8, 16, 23, tick % 8 < 4 ? '#FEF08A' : '#FDE047');
      px(ctx, 95, 10, 10, 19, 'rgba(255,255,255,0.45)');
      return;
    }

    if (scene === 'ktv' || scene === 'romance') {
      // Moody neon KTV / evening dusk
      px(ctx, 0, 0, W, H, '#1D142B');
      px(ctx, 0, 33, W, 11, '#281C3A');
      const glow = tick % 6 < 3 ? '#EC4899' : '#8B5CF6';
      px(ctx, 14, 5, 22, 2, glow);
      px(ctx, 84, 5, 22, 2, tick % 6 < 3 ? '#38BDF8' : '#F472B6');
      // Disco / night stars
      for (let i = 0; i < 8; i++) {
        const sx = (i * 17 + 7) % W;
        const sy = (i * 5 + 9) % 24;
        px(ctx, sx, sy, 2, 1, 'rgba(244, 114, 182, 0.32)');
      }
      return;
    }

    if (scene === 'study' || scene === 'exam') {
      // Warm library / study hall
      px(ctx, 0, 0, W, H, '#EDE4D3');
      px(ctx, 0, 33, W, 11, '#D8C7AE');
      // Bookshelves
      for (let bx = 8; bx < 110; bx += 42) {
        px(ctx, bx, 6, 28, 22, '#A37B54');
        px(ctx, bx + 2, 8, 24, 5, '#6B4F35');
        px(ctx, bx + 2, 15, 24, 5, '#6B4F35');
        // Colorful pixel books
        px(ctx, bx + 3, 9, 4, 4, '#2563EB');
        px(ctx, bx + 8, 9, 3, 4, '#DC2626');
        px(ctx, bx + 12, 9, 5, 4, '#16A34A');
        px(ctx, bx + 4, 16, 5, 4, '#7C3AED');
        px(ctx, bx + 11, 16, 4, 4, '#D97706');
      }
      return;
    }

    // Default: Sunlit Xi'an autumn campus trees (inspired directly by Junjie's photo!)
    px(ctx, 0, 0, W, H, '#DCECFB');
    px(ctx, 0, 26, W, 8, '#CBE2C1');
    px(ctx, 0, 33, W, 11, '#D8CFC2');
    // Warm sunlit golden-amber autumn foliage on left & right
    const leaves = [
      [4, 8, 18, 16, '#E5A94C'],
      [14, 4, 16, 14, '#F2C56D'],
      [2, 16, 14, 10, '#C98338'],
      [88, 6, 22, 18, '#E09D42'],
      [98, 2, 20, 14, '#F4CC76'],
      [84, 16, 16, 10, '#BA7630']
    ];
    leaves.forEach(([lx, ly, lw, lh, col]) => px(ctx, lx, ly, lw, lh, col));
    // Tree trunks
    px(ctx, 12, 22, 3, 12, '#7C5A43');
    px(ctx, 98, 22, 3, 12, '#7C5A43');
    // Drifting autumn leaf
    const leafX = (25 + tick * 2) % 70 + 20;
    const leafY = (tick % 16) + 6;
    px(ctx, leafX, leafY, 2, 1, '#D97706');
  }

  // Draw 32x32 anime pixel Junjie at offset (ox, oy)
  function drawJunjieSprite(ctx, ox, oy, action, frame) {
    const isFreeze = action === 'freeze';
    const isEmperor = action === 'emperor';
    const isSweat = action === 'sweat';
    const isDefend = action === 'defend';
    const isPay = action === 'pay';
    const isType = action === 'type_one';
    const isStudy = action === 'study';
    const isPie = action === 'pie';

    // Animation offsets
    let bobY = frame % 2 === 1 ? 1 : 0;
    let shakeX = 0;
    if (isFreeze) {
      shakeX = frame % 2 === 0 ? -1 : 1;
      bobY = 0;
    } else if (isSweat) {
      shakeX = frame % 2 === 0 ? 0 : 1;
    } else if (isPay) {
      bobY = frame % 2 === 0 ? -2 : 0;
    } else if (isEmperor) {
      bobY = frame % 4 < 2 ? -1 : 0;
    }

    const x = ox + shakeX;
    const y = oy + bobY;

    // Ground shadow (stays anchored)
    px(ctx, ox + 10, oy + 30, 12, 2, 'rgba(15, 23, 42, 0.24)');

    // Aura effects behind body
    if (isEmperor) {
      const auraCol = frame % 2 === 0 ? 'rgba(250, 204, 21, 0.35)' : 'rgba(245, 158, 11, 0.22)';
      px(ctx, x + 5, y + 4, 22, 24, auraCol);
      // Golden cape fluttering behind
      px(ctx, x + 5, y + 20, 4, 9, '#B91C1C');
      px(ctx, x + 23, y + 20, 4, 9, '#B91C1C');
      px(ctx, x + 4, y + 23, 2, 6, '#DC2626');
      px(ctx, x + 26, y + 23, 2, 6, '#DC2626');
    } else if (isDefend) {
      const auraCol = frame % 2 === 0 ? 'rgba(56, 189, 248, 0.28)' : 'rgba(14, 165, 233, 0.18)';
      px(ctx, x + 6, y + 5, 20, 23, auraCol);
    }

    // --- LEGS & SHOES (rows 27..30) ---
    px(ctx, x + 11, y + 27, 4, 3, '#2B3040');
    px(ctx, x + 17, y + 27, 4, 3, '#2B3040');
    // Shoes
    px(ctx, x + 10, y + 29, 5, 2, '#1F2430');
    px(ctx, x + 17, y + 29, 5, 2, '#1F2430');
    px(ctx, x + 10, y + 30, 5, 1, '#E5E7EB');
    px(ctx, x + 17, y + 30, 5, 1, '#E5E7EB');

    // --- TORSO: Cream collared shirt + White puffer jacket with warm taupe-brown inner collar ---
    // Outer outline
    px(ctx, x + 8, y + 19, 16, 9, '#232028');
    // White outer jacket / puffer sides
    px(ctx, x + 9, y + 20, 14, 7, '#F7F6F2');
    px(ctx, x + 9, y + 25, 14, 2, '#E5E2DA');
    // Warm taupe-brown upturned inner jacket collar & lapel trim (iconic from photo!)
    px(ctx, x + 10, y + 19, 3, 8, '#8D7262');
    px(ctx, x + 19, y + 19, 3, 8, '#8D7262');
    px(ctx, x + 9, y + 19, 2, 3, '#6F5648');
    px(ctx, x + 21, y + 19, 2, 3, '#6F5648');
    // Cream button-up collared shirt center
    px(ctx, x + 13, y + 19, 6, 8, '#F4E8D8');
    px(ctx, x + 13, y + 20, 2, 2, '#E3D0B8'); // left collar fold
    px(ctx, x + 17, y + 20, 2, 2, '#E3D0B8'); // right collar fold
    // Shirt buttons
    px(ctx, x + 15, y + 21, 1, 1, '#B89F84');
    px(ctx, x + 15, y + 24, 1, 1, '#B89F84');

    // --- ARMS (pose-dependent) ---
    if (isType) {
      // Both arms forward tapping phone
      px(ctx, x + 8, y + 21, 3, 4, '#F7F6F2');
      px(ctx, x + 21, y + 21, 3, 4, '#F7F6F2');
      const handShift = frame % 2 === 0 ? 0 : 1;
      px(ctx, x + 11, y + 23 + handShift, 3, 2, '#F7CEB0');
      px(ctx, x + 18, y + 24 - handShift, 3, 2, '#F7CEB0');
      // Glowing smartphone
      px(ctx, x + 14, y + 22, 4, 5, '#1E293B');
      px(ctx, x + 15, y + 23, 2, 3, '#95EC69');
    } else if (isDefend) {
      // Left arm down, right arm raised pushing up browline glasses!
      px(ctx, x + 7, y + 20, 3, 6, '#F7F6F2');
      px(ctx, x + 7, y + 25, 2, 2, '#F7CEB0');
      px(ctx, x + 22, y + 16, 3, 6, '#F7F6F2');
      px(ctx, x + 21, y + 13, 2, 3, '#F7CEB0');
    } else if (isPie) {
      // Holding up a big golden flatbread!
      px(ctx, x + 7, y + 20, 3, 6, '#F7F6F2');
      px(ctx, x + 22, y + 15, 3, 6, '#F7F6F2');
      px(ctx, x + 23, y + 13, 2, 2, '#F7CEB0');
    } else if (isStudy) {
      // Holding blue 初会 book in front
      px(ctx, x + 8, y + 21, 3, 5, '#F7F6F2');
      px(ctx, x + 21, y + 21, 3, 5, '#F7F6F2');
      px(ctx, x + 11, y + 22, 10, 6, '#2563EB');
      px(ctx, x + 12, y + 23, 8, 4, '#EFF6FF');
      px(ctx, x + 15, y + 22, 2, 6, '#1D4ED8'); // spine
      px(ctx, x + 10, y + 24, 2, 2, '#F7CEB0');
      px(ctx, x + 20, y + 24, 2, 2, '#F7CEB0');
    } else if (isPay) {
      // Both arms raised cheering!
      px(ctx, x + 6, y + 15, 3, 6, '#F7F6F2');
      px(ctx, x + 6, y + 13, 2, 2, '#F7CEB0');
      px(ctx, x + 23, y + 15, 3, 6, '#F7F6F2');
      px(ctx, x + 24, y + 13, 2, 2, '#F7CEB0');
    } else if (isFreeze) {
      // Arms hugged tightly across chest shivering
      px(ctx, x + 8, y + 20, 4, 5, '#E2E8F0');
      px(ctx, x + 20, y + 20, 4, 5, '#E2E8F0');
      px(ctx, x + 11, y + 22, 10, 3, '#CBD5E1');
    } else {
      // Standard resting arms
      px(ctx, x + 7, y + 20, 3, 6, '#F7F6F2');
      px(ctx, x + 22, y + 20, 3, 6, '#F7F6F2');
      px(ctx, x + 7, y + 25, 2, 2, '#F7CEB0');
      px(ctx, x + 23, y + 25, 2, 2, '#F7CEB0');
    }

    // --- HEAD (rows 5..19, cols 8..23) ---
    // Head outline
    px(ctx, x + 9, y + 5, 14, 14, '#1B1922');
    px(ctx, x + 8, y + 7, 16, 10, '#1B1922');
    // Skin base (warm anime peach, slightly pale when freezing)
    const skin = isFreeze ? '#EAD7D3' : '#FAD5B8';
    const skinShade = isFreeze ? '#D4BDC2' : '#EBB896';
    px(ctx, x + 10, y + 7, 12, 11, skin);
    px(ctx, x + 9, y + 9, 14, 7, skin);
    // Ears
    px(ctx, x + 8, y + 12, 1, 3, skinShade);
    px(ctx, x + 23, y + 12, 1, 3, skinShade);
    // Soft anime cheek blush on happy/idle
    if (isPay || action === 'idle') {
      px(ctx, x + 10, y + 14, 2, 1, 'rgba(244, 114, 182, 0.35)');
      px(ctx, x + 20, y + 14, 2, 1, 'rgba(244, 114, 182, 0.35)');
    }

    // --- SHORT STRAIGHT BLACK HAIR WITH WISPY FRINGE (exact photo match!) ---
    px(ctx, x + 9, y + 5, 14, 4, '#1D1E26');
    px(ctx, x + 8, y + 6, 16, 4, '#1D1E26');
    // Hair top volume & gentle dark sheen
    px(ctx, x + 11, y + 4, 10, 2, '#1D1E26');
    px(ctx, x + 11, y + 6, 4, 1, '#3A3E52');
    px(ctx, x + 17, y + 6, 3, 1, '#3A3E52');
    // Sideburns
    px(ctx, x + 9, y + 9, 1, 4, '#1D1E26');
    px(ctx, x + 22, y + 9, 1, 4, '#1D1E26');
    // Wispy separated straight bangs dipping over forehead (gaps let skin peek through!)
    px(ctx, x + 10, y + 9, 2, 2, '#1D1E26');
    px(ctx, x + 13, y + 9, 2, 2, '#1D1E26');
    px(ctx, x + 16, y + 9, 1, 2, '#1D1E26');
    px(ctx, x + 18, y + 9, 2, 2, '#1D1E26');
    px(ctx, x + 21, y + 9, 1, 2, '#1D1E26');

    // --- EYEBROWS & EYES (rows 10..13) ---
    // Expressive eyebrows
    px(ctx, x + 11, y + 10, 3, 1, '#232028');
    px(ctx, x + 18, y + 10, 3, 1, '#232028');

    const blink = action === 'idle' && frame % 8 === 7;
    if (isPay) {
      // Happy curved ^ ^ eyes
      px(ctx, x + 11, y + 12, 1, 1, '#1A1A22');
      px(ctx, x + 12, y + 11, 1, 1, '#1A1A22');
      px(ctx, x + 13, y + 12, 1, 1, '#1A1A22');
      px(ctx, x + 18, y + 12, 1, 1, '#1A1A22');
      px(ctx, x + 19, y + 11, 1, 1, '#1A1A22');
      px(ctx, x + 20, y + 12, 1, 1, '#1A1A22');
    } else if (isFreeze) {
      // Shivering > < eyes
      px(ctx, x + 11, y + 11, 2, 1, '#1A1A22');
      px(ctx, x + 12, y + 12, 2, 1, '#1A1A22');
      px(ctx, x + 11, y + 13, 2, 1, '#1A1A22');
      px(ctx, x + 19, y + 11, 2, 1, '#1A1A22');
      px(ctx, x + 18, y + 12, 2, 1, '#1A1A22');
      px(ctx, x + 19, y + 13, 2, 1, '#1A1A22');
    } else if (blink) {
      px(ctx, x + 11, y + 12, 3, 1, '#1A1A22');
      px(ctx, x + 18, y + 12, 3, 1, '#1A1A22');
    } else {
      // Anime dark eyes with crisp white highlight
      px(ctx, x + 11, y + 11, 3, 2, '#17171F');
      px(ctx, x + 18, y + 11, 3, 2, '#17171F');
      px(ctx, x + 11, y + 11, 1, 1, '#FFFFFF');
      px(ctx, x + 18, y + 11, 1, 1, '#FFFFFF');
      if (isSweat) {
        // Wide flustered whites
        px(ctx, x + 13, y + 12, 1, 1, '#FFFFFF');
        px(ctx, x + 20, y + 12, 1, 1, '#FFFFFF');
      }
    }

    // --- SIGNATURE BROWLINE TORTOISESHELL GLASSES (rows 10..14) ---
    // Glass tint
    px(ctx, x + 10, y + 11, 5, 3, 'rgba(210, 238, 255, 0.28)');
    px(ctx, x + 17, y + 11, 5, 3, 'rgba(210, 238, 255, 0.28)');
    // Thick dark-brown top browline rim
    px(ctx, x + 10, y + 10, 5, 1, '#4A3329');
    px(ctx, x + 17, y + 10, 5, 1, '#4A3329');
    // Subtle silver metal bridge & lower rim
    px(ctx, x + 15, y + 11, 2, 1, '#A1A1AA');
    px(ctx, x + 10, y + 11, 1, 3, '#6B4F41');
    px(ctx, x + 21, y + 11, 1, 3, '#6B4F41');
    px(ctx, x + 11, y + 13, 3, 1, 'rgba(161, 161, 170, 0.75)');
    px(ctx, x + 18, y + 13, 3, 1, 'rgba(161, 161, 170, 0.75)');

    // Anime white glasses flash for defend / emperor!
    if ((isDefend || isEmperor) && frame % 2 === 0) {
      px(ctx, x + 11, y + 11, 3, 2, 'rgba(255, 255, 255, 0.85)');
      px(ctx, x + 18, y + 11, 3, 2, 'rgba(255, 255, 255, 0.85)');
    } else if (frame % 6 === 0) {
      px(ctx, x + 14, y + 11, 1, 1, 'rgba(255, 255, 255, 0.75)');
      px(ctx, x + 21, y + 11, 1, 1, 'rgba(255, 255, 255, 0.75)');
    }

    // --- SIGNATURE BLACK PLEATED FACE MASK (rows 14..18) ---
    // Ear loops
    px(ctx, x + 9, y + 14, 1, 1, '#262830');
    px(ctx, x + 22, y + 14, 1, 1, '#262830');
    // Main black pleated mask body
    px(ctx, x + 10, y + 14, 12, 4, '#22242D');
    px(ctx, x + 11, y + 18, 10, 1, '#17181F');
    // Horizontal pleat highlights for tactile realism
    px(ctx, x + 11, y + 15, 10, 1, '#313442');
    px(ctx, x + 12, y + 17, 8, 1, '#2C2F3C');

    // --- FOREGROUND ACTION PROPS & PARTICLES ---
    if (isEmperor) {
      // Golden pixel crown sitting right atop hair!
      px(ctx, x + 11, y + 1, 10, 4, '#F59E0B');
      px(ctx, x + 11, y + 0, 2, 2, '#FACC15');
      px(ctx, x + 15, y + 0, 2, 2, '#FACC15');
      px(ctx, x + 19, y + 0, 2, 2, '#FACC15');
      px(ctx, x + 12, y + 3, 8, 1, '#FEF08A');
      px(ctx, x + 15, y + 2, 2, 1, '#EF4444'); // ruby gem
      // Floating sparkles
      if (frame % 2 === 0) {
        px(ctx, x + 4, y + 6, 2, 2, '#FACC15');
        px(ctx, x + 26, y + 9, 2, 2, '#FEF08A');
      } else {
        px(ctx, x + 6, y + 3, 2, 2, '#FEF08A');
        px(ctx, x + 25, y + 4, 2, 2, '#FACC15');
      }
    }

    if (isSweat) {
      // Big anime sweat drop sliding down temple
      const dropY = y + 7 + (frame % 3);
      px(ctx, x + 23, dropY, 2, 3, '#38BDF8');
      px(ctx, x + 23, dropY + 1, 1, 1, '#E0F2FE');
      // Panic marks on left
      px(ctx, x + 5, y + 6, 2, 1, '#FA5151');
      px(ctx, x + 4, y + 9, 2, 1, '#FA5151');
    }

    if (isFreeze) {
      // White breath puff drifting up-right
      const puffShift = frame % 3;
      px(ctx, x + 23 + puffShift, y + 12 - puffShift, 3, 2, 'rgba(241, 245, 249, 0.85)');
      px(ctx, x + 25 + puffShift, y + 10 - puffShift, 2, 2, 'rgba(226, 232, 240, 0.55)');
    }

    if (isType) {
      // Floating green pixel "1" rising from phone!
      const rise = frame % 3;
      px(ctx, x + 24, y + 11 - rise * 2, 2, 5, '#07C160');
      px(ctx, x + 23, y + 12 - rise * 2, 1, 1, '#07C160');
      px(ctx, x + 5, y + 14 - rise * 2, 2, 4, '#95EC69');
    }

    if (isPie) {
      // Giant steaming golden flatbread (大饼) held in right hand!
      px(ctx, x + 22, y + 6, 8, 8, '#D97706');
      px(ctx, x + 23, y + 7, 6, 6, '#F59E0B');
      px(ctx, x + 24, y + 8, 4, 4, '#FCD34D');
      // Sesame / grill dots
      px(ctx, x + 24, y + 9, 1, 1, '#92400E');
      px(ctx, x + 27, y + 10, 1, 1, '#92400E');
      px(ctx, x + 25, y + 11, 1, 1, '#92400E');
    }

    if (isStudy) {
      // Glowing lightbulb / insight sparkle above head
      const glow = frame % 2 === 0 ? '#FACC15' : '#FEF08A';
      px(ctx, x + 24, y + 5, 3, 3, glow);
      px(ctx, x + 25, y + 8, 1, 1, '#94A3B8');
      px(ctx, x + 25, y + 3, 1, 1, glow);
    }

    if (isPay) {
      // Floating golden coins & green sparkle
      const dy = frame % 2 === 0 ? 0 : -2;
      px(ctx, x + 4, y + 8 + dy, 3, 3, '#FACC15');
      px(ctx, x + 5, y + 9 + dy, 1, 1, '#FEF9C3');
      px(ctx, x + 25, y + 7 - dy, 3, 3, '#07C160');
      px(ctx, x + 26, y + 8 - dy, 1, 1, '#DCFCE7');
    }
  }

  // Render a standalone portrait PNG dataURL for WeChat avatar / Canvas poster
  function createAvatarDataURL(action) {
    const c = document.createElement('canvas');
    c.width = 32;
    c.height = 32;
    const ctx = c.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    // Soft sunlit autumn avatar background
    px(ctx, 0, 0, 32, 32, '#E6F2EC');
    px(ctx, 0, 0, 10, 14, '#F2C56D');
    px(ctx, 22, 0, 10, 14, '#E5A94C');
    drawJunjieSprite(ctx, 0, 1, action || 'idle', 0);
    return c.toDataURL('image/png');
  }

  function renderSpriteToCanvas(targetCtx, dx, dy, size, action, frame) {
    const off = document.createElement('canvas');
    off.width = 32;
    off.height = 32;
    const octx = off.getContext('2d');
    octx.imageSmoothingEnabled = false;
    drawJunjieSprite(octx, 0, 0, action || 'idle', frame || 0);
    targetCtx.save();
    targetCtx.imageSmoothingEnabled = false;
    targetCtx.drawImage(off, dx, dy, size, size);
    targetCtx.restore();
  }

  // Animated stage controller (used for the live in-game diorama AND splash hero)
  class PixelStage {
    constructor(canvasEl, options) {
      this.canvas = canvasEl;
      this.ctx = canvasEl.getContext('2d');
      this.mode = (options && options.mode) || 'diorama'; // 'diorama' (120x44) or 'hero' (48x44)
      this.action = 'idle';
      this.scene = 'campus';
      this.tick = 0;
      this.revertTimer = null;
      this.intervalId = null;

      if (this.mode === 'diorama') {
        this.canvas.width = 120;
        this.canvas.height = 44;
      } else {
        this.canvas.width = 48;
        this.canvas.height = 44;
      }
      this.ctx.imageSmoothingEnabled = false;
      this.start();
    }

    start() {
      if (this.intervalId) clearInterval(this.intervalId);
      this.render();
      this.intervalId = setInterval(() => {
        this.tick = (this.tick + 1) % 64;
        this.render();
      }, 240);
    }

    setScene(scene) {
      this.scene = scene || 'campus';
      this.render();
    }

    setAction(action, holdMs, fallbackAction) {
      if (this.revertTimer) {
        clearTimeout(this.revertTimer);
        this.revertTimer = null;
      }
      this.action = ACTION_META[action] ? action : 'idle';
      this.render();
      if (holdMs && holdMs > 0) {
        this.revertTimer = setTimeout(() => {
          this.action = fallbackAction || 'idle';
          this.render();
        }, holdMs);
      }
    }

    render() {
      const ctx = this.ctx;
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

      if (this.mode === 'diorama') {
        drawSceneBackdrop(ctx, this.scene, this.tick);
        drawJunjieSprite(ctx, 44, 11, this.action, this.tick);
      } else {
        // Hero card backdrop (autumn sunlit frame)
        px(ctx, 0, 0, 48, 44, '#DCECFB');
        px(ctx, 0, 28, 48, 16, '#D8CFC2');
        px(ctx, 0, 2, 12, 16, '#E5A94C');
        px(ctx, 36, 2, 12, 16, '#F2C56D');
        drawJunjieSprite(ctx, 8, 10, this.action, this.tick);
      }
    }

    getCaption(customLine) {
      const meta = ACTION_META[this.action] || ACTION_META.idle;
      const line =
        customLine || meta.lines[Math.floor(Math.random() * meta.lines.length)];
      return { label: meta.label, line };
    }
  }

  global.XIJING = global.XIJING || {};
  global.XIJING.PixelStage = PixelStage;
  global.XIJING.createJunjieAvatar = createAvatarDataURL;
  global.XIJING.renderJunjieToCanvas = renderSpriteToCanvas;
  global.XIJING.JUNJIE_ACTIONS = ACTION_META;
})(window);
