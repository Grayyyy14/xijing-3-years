(function (global) {
  function px(ctx, x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }

  // =========================================================================
  // 10 ANIMATED PIXEL SCENES (240 x 104 logical pixels)
  // =========================================================================
  function drawScene(ctx, scene, tick) {
    const W = 240;
    const H = 104;

    if (scene === 'shiyan') {
      // Act 1: Sunlit Experimental Middle School courtyard & classroom wall
      px(ctx, 0, 0, W, 68, '#CBE8FF');
      px(ctx, 0, 68, W, 36, '#D9D2C5');
      // Clouds drifting
      const cx1 = (24 + Math.floor(tick * 0.5)) % (W + 40) - 20;
      const cx2 = (140 + Math.floor(tick * 0.35)) % (W + 40) - 20;
      px(ctx, cx1, 10, 26, 7, '#FFFFFF');
      px(ctx, cx1 + 5, 7, 16, 4, '#FFFFFF');
      px(ctx, cx2, 16, 22, 6, '#FFFFFF');
      // School building silhouette with windows
      px(ctx, 18, 28, 204, 40, '#F5EFE6');
      px(ctx, 16, 25, 208, 4, '#B94A3E');
      for (let wx = 30; wx < 210; wx += 26) {
        px(ctx, wx, 36, 14, 14, '#7DD3FC');
        px(ctx, wx + 6, 36, 2, 14, '#F5EFE6');
        px(ctx, wx, 42, 14, 2, '#F5EFE6');
      }
      // Red banner: 实验中学
      px(ctx, 88, 29, 64, 5, '#DC2626');
      // Green bushes
      px(ctx, 4, 58, 32, 12, '#4ADE80');
      px(ctx, 204, 58, 32, 12, '#4ADE80');
      return;
    }

    if (scene === 'gushan') {
      // Act 2: Gushan High School tense dusk classroom & corridor
      px(ctx, 0, 0, W, 68, '#D6DCE5');
      px(ctx, 0, 68, W, 36, '#B8C0CC');
      // Blackboard in center
      px(ctx, 64, 14, 112, 38, '#1B3B2B');
      px(ctx, 62, 12, 116, 2, '#78563A');
      px(ctx, 62, 52, 116, 3, '#78563A');
      // Chalk scribbles
      px(ctx, 74, 22, 28, 2, 'rgba(255,255,255,0.5)');
      px(ctx, 74, 29, 44, 2, 'rgba(255,255,255,0.35)');
      px(ctx, 134, 22, 26, 2, 'rgba(250,204,21,0.55)');
      // Windows with late-afternoon amber sun
      px(ctx, 10, 14, 36, 40, '#FDE68A');
      px(ctx, 12, 16, 15, 17, '#F59E0B');
      px(ctx, 29, 16, 15, 17, '#F59E0B');
      px(ctx, 194, 14, 36, 40, '#FDE68A');
      px(ctx, 196, 16, 15, 17, '#F59E0B');
      px(ctx, 213, 16, 15, 17, '#F59E0B');
      // Desks row
      for (let dx = 18; dx < 218; dx += 52) {
        px(ctx, dx, 60, 32, 4, '#9A704D');
        px(ctx, dx + 3, 64, 3, 10, '#6E4F35');
        px(ctx, dx + 26, 64, 3, 10, '#6E4F35');
      }
      return;
    }

    if (scene === 'dorm') {
      // Act 4: Midnight 00:15 4-person dorm with glaring light & Zilong's shower
      px(ctx, 0, 0, W, 70, '#202330');
      px(ctx, 0, 70, W, 34, '#2B2F40');
      // Glaring ceiling fluorescent tube
      px(ctx, 88, 6, 64, 4, '#FEFCE8');
      px(ctx, 74, 10, 92, 12, 'rgba(254, 249, 195, 0.12)');
      // Bunk bed on left
      px(ctx, 12, 16, 4, 56, '#64748B');
      px(ctx, 68, 16, 4, 56, '#64748B');
      px(ctx, 12, 38, 60, 4, '#64748B');
      px(ctx, 16, 30, 48, 8, '#475569');
      // Bathroom door glowing yellow on right (00:15 shower!)
      px(ctx, 176, 14, 44, 56, '#141720');
      px(ctx, 180, 18, 36, 48, tick % 6 < 3 ? '#FEF08A' : '#FDE047');
      px(ctx, 186, 22, 24, 40, 'rgba(255,255,255,0.4)');
      // Steam puffs
      const sy = 14 - (tick % 6);
      px(ctx, 192, sy, 6, 3, 'rgba(255,255,255,0.35)');
      px(ctx, 202, sy + 2, 5, 3, 'rgba(255,255,255,0.28)');
      return;
    }

    if (scene === 'classroom') {
      // -3C freezing empty classroom at night with falling snow
      px(ctx, 0, 0, W, 70, '#132033');
      px(ctx, 0, 70, W, 34, '#1D2F4A');
      // Frosty windows
      px(ctx, 148, 10, 74, 44, '#0B1524');
      px(ctx, 152, 14, 31, 36, '#1B3657');
      px(ctx, 187, 14, 31, 36, '#1B3657');
      // Blackboard
      px(ctx, 16, 12, 92, 38, '#17302A');
      px(ctx, 14, 10, 96, 2, '#64748B');
      px(ctx, 14, 50, 96, 3, '#64748B');
      // Falling snowflakes
      for (let i = 0; i < 20; i++) {
        const sx = (i * 19 + tick * 2) % W;
        const sy = (i * 13 + tick * 3) % 72;
        px(ctx, sx, sy, 2, 2, 'rgba(224, 242, 254, 0.72)');
      }
      return;
    }

    if (scene === 'shimen') {
      // Mentor office / print room with paper stacks
      px(ctx, 0, 0, W, 68, '#ECE7DF');
      px(ctx, 0, 68, W, 36, '#D4CCC0');
      // Projector screen
      px(ctx, 76, 10, 88, 42, '#FFFFFF');
      px(ctx, 74, 8, 92, 3, '#475569');
      px(ctx, 84, 18, 40, 3, '#94A3B8');
      px(ctx, 84, 26, 62, 3, '#CBD5E1');
      px(ctx, 84, 34, 50, 3, '#07C160');
      // Paper stacks & printer on right
      px(ctx, 184, 46, 38, 22, '#64748B');
      px(ctx, 190, 40, 26, 6, '#FFFFFF');
      px(ctx, 16, 48, 22, 20, '#FFFFFF');
      px(ctx, 16, 52, 22, 1, '#CBD5E1');
      px(ctx, 16, 58, 22, 1, '#CBD5E1');
      return;
    }

    if (scene === 'ktv') {
      // Moody neon KTV lounge
      px(ctx, 0, 0, W, 70, '#180E26');
      px(ctx, 0, 70, W, 34, '#241638');
      const c1 = tick % 6 < 3 ? '#EC4899' : '#38BDF8';
      const c2 = tick % 6 < 3 ? '#A855F7' : '#F472B6';
      px(ctx, 20, 10, 52, 4, c1);
      px(ctx, 168, 10, 52, 4, c2);
      // Giant KTV screen
      px(ctx, 82, 14, 76, 38, '#0F172A');
      px(ctx, 86, 18, 68, 30, '#312E81');
      px(ctx, 94, 30, 52, 4, c1);
      // Sparkling light dots
      for (let i = 0; i < 12; i++) {
        const lx = (i * 23 + tick * 3) % W;
        const ly = (i * 11 + 14) % 52;
        px(ctx, lx, ly, 2, 2, i % 2 === 0 ? c1 : c2);
      }
      return;
    }

    if (scene === 'study') {
      // Warm library / Chuhui exam hall
      px(ctx, 0, 0, W, 68, '#EFE6D5');
      px(ctx, 0, 68, W, 36, '#D9C7AD');
      for (let bx = 14; bx < 220; bx += 76) {
        px(ctx, bx, 10, 58, 48, '#9A724C');
        px(ctx, bx + 4, 15, 50, 12, '#5C4028');
        px(ctx, bx + 4, 32, 50, 12, '#5C4028');
        const cols = ['#2563EB', '#DC2626', '#16A34A', '#7C3AED', '#D97706', '#0891B2'];
        for (let k = 0; k < 6; k++) {
          px(ctx, bx + 6 + k * 8, 17, 6, 10, cols[k]);
          px(ctx, bx + 6 + k * 8, 34, 6, 10, cols[(k + 2) % 6]);
        }
      }
      return;
    }

    if (scene === 'bbq') {
      // Late-night hometown BBQ street stall (新石溪大排档!)
      px(ctx, 0, 0, W, 68, '#1E1B2E');
      px(ctx, 0, 68, W, 36, '#342E42');
      // Red hanging lanterns
      for (let lx = 26; lx < 220; lx += 56) {
        px(ctx, lx, 8, 14, 16, '#DC2626');
        px(ctx, lx + 2, 10, 10, 12, '#EF4444');
        px(ctx, lx + 4, 6, 6, 2, '#FACC15');
        px(ctx, lx + 4, 24, 6, 2, '#FACC15');
      }
      // Grill embers
      px(ctx, 94, 52, 52, 16, '#475569');
      px(ctx, 98, 54, 44, 4, tick % 4 < 2 ? '#F97316' : '#EF4444');
      for (let i = 0; i < 6; i++) {
        px(ctx, 102 + i * 7, 48 - ((tick + i) % 8), 2, 2, '#FACC15');
      }
      return;
    }

    if (scene === 'interview') {
      // Autumn recruitment hall / graduation auditorium
      px(ctx, 0, 0, W, 68, '#E2E8F0');
      px(ctx, 0, 68, W, 36, '#CBD5E1');
      // Red recruitment banner
      px(ctx, 30, 10, 180, 18, '#B91C1C');
      px(ctx, 44, 16, 152, 5, '#FEF08A');
      // Columns
      px(ctx, 10, 10, 14, 58, '#94A3B8');
      px(ctx, 216, 10, 14, 58, '#94A3B8');
      return;
    }

    // Default: Sunlit Xi'an autumn campus trees (homage to Junjie's photo!)
    px(ctx, 0, 0, W, 66, '#D8ECFC');
    px(ctx, 0, 56, W, 14, '#C6E0BE');
    px(ctx, 0, 68, W, 36, '#D8CFC2');
    const foliage = [
      [6, 12, 42, 34, '#E5A94C'],
      [26, 4, 38, 28, '#F2C56D'],
      [0, 28, 32, 22, '#C98338'],
      [184, 10, 48, 36, '#E09D42'],
      [204, 2, 36, 26, '#F4CC76'],
      [172, 28, 34, 22, '#BA7630']
    ];
    foliage.forEach(([fx, fy, fw, fh, col]) => px(ctx, fx, fy, fw, fh, col));
    px(ctx, 24, 44, 6, 24, '#7C5A43');
    px(ctx, 206, 44, 6, 24, '#7C5A43');
    // Drifting autumn leaves
    for (let i = 0; i < 4; i++) {
      const lx = (45 + i * 42 + tick * 2) % 160 + 36;
      const ly = (12 + i * 11 + tick) % 52;
      px(ctx, lx, ly, 3, 2, '#D97706');
    }
  }

  // =========================================================================
  // 32x32 PIXEL JUNJIE (3 LIFE OUTFITS + 10 ACTIONS + RELIC OVERLAYS)
  // =========================================================================
  function drawJunjie(ctx, ox, oy, outfit, action, frame, relics) {
    const hasHeadphones = relics && relics.includes('relic_anc_headphones');
    const hasCrownRelic = relics && relics.includes('relic_paper_crown');
    const isFreeze = action === 'freeze';
    const isEmperor = action === 'emperor';
    const isSweat = action === 'sweat' || action === 'hurt';
    const isDefend = action === 'defend';
    const isPay = action === 'pay';
    const isType = action === 'type_one';
    const isStudy = action === 'study';
    const isPie = action === 'pie';

    let bobY = frame % 2 === 1 ? 1 : 0;
    let shakeX = 0;
    if (isFreeze) { shakeX = frame % 2 === 0 ? -1 : 1; bobY = 0; }
    else if (action === 'hurt') { shakeX = frame % 2 === 0 ? -2 : 2; bobY = 0; }
    else if (isSweat) { shakeX = frame % 2 === 0 ? 0 : 1; }
    else if (isPay) { bobY = frame % 2 === 0 ? -2 : 0; }
    else if (isEmperor) { bobY = frame % 4 < 2 ? -1 : 0; }

    const x = ox + shakeX;
    const y = oy + bobY;

    // Ground shadow
    px(ctx, ox + 9, oy + 30, 14, 2, 'rgba(15, 23, 42, 0.28)');

    // Auras / Cape
    if (isEmperor) {
      px(ctx, x + 5, y + 4, 22, 24, frame % 2 === 0 ? 'rgba(250,204,21,0.34)' : 'rgba(245,158,11,0.2)');
      px(ctx, x + 5, y + 20, 4, 9, '#B91C1C');
      px(ctx, x + 23, y + 20, 4, 9, '#B91C1C');
    } else if (isDefend) {
      px(ctx, x + 6, y + 5, 20, 23, 'rgba(56,189,248,0.26)');
    }

    // Legs & Shoes
    px(ctx, x + 11, y + 27, 4, 3, outfit === 'middle' ? '#1E3A8A' : '#2B3040');
    px(ctx, x + 17, y + 27, 4, 3, outfit === 'middle' ? '#1E3A8A' : '#2B3040');
    px(ctx, x + 10, y + 29, 5, 2, '#1F2430');
    px(ctx, x + 17, y + 29, 5, 2, '#1F2430');
    px(ctx, x + 10, y + 30, 5, 1, '#E5E7EB');
    px(ctx, x + 17, y + 30, 5, 1, '#E5E7EB');

    // Torso (3 distinct life outfits!)
    px(ctx, x + 8, y + 19, 16, 9, '#232028');
    if (outfit === 'middle') {
      // Act 1: Blue-and-white Experimental Middle School tracksuit!
      px(ctx, x + 9, y + 20, 14, 7, '#EFF6FF');
      px(ctx, x + 9, y + 20, 4, 7, '#2563EB');
      px(ctx, x + 19, y + 20, 4, 7, '#2563EB');
      px(ctx, x + 15, y + 20, 2, 7, '#93C5FD');
    } else if (outfit === 'highschool') {
      // Act 2: Gushan High School navy uniform jacket
      px(ctx, x + 9, y + 20, 14, 7, '#1E293B');
      px(ctx, x + 13, y + 20, 6, 7, '#F8FAFC');
      px(ctx, x + 15, y + 21, 2, 4, '#DC2626');
    } else {
      // Act 3-5: Signature photo outfit! Cream button-up shirt + White jacket + warm brown inner collar!
      px(ctx, x + 9, y + 20, 14, 7, '#F7F6F2');
      px(ctx, x + 9, y + 25, 14, 2, '#E5E2DA');
      px(ctx, x + 10, y + 19, 3, 8, '#8D7262');
      px(ctx, x + 19, y + 19, 3, 8, '#8D7262');
      px(ctx, x + 9, y + 19, 2, 3, '#6F5648');
      px(ctx, x + 21, y + 19, 2, 3, '#6F5648');
      px(ctx, x + 13, y + 19, 6, 8, '#F4E8D8');
      px(ctx, x + 13, y + 20, 2, 2, '#E3D0B8');
      px(ctx, x + 17, y + 20, 2, 2, '#E3D0B8');
      px(ctx, x + 15, y + 21, 1, 1, '#B89F84');
      px(ctx, x + 15, y + 24, 1, 1, '#B89F84');
    }

    const sleeveCol = outfit === 'middle' ? '#2563EB' : outfit === 'highschool' ? '#1E293B' : '#F7F6F2';

    // Arms
    if (isType) {
      px(ctx, x + 8, y + 21, 3, 4, sleeveCol);
      px(ctx, x + 21, y + 21, 3, 4, sleeveCol);
      const hs = frame % 2 === 0 ? 0 : 1;
      px(ctx, x + 11, y + 23 + hs, 3, 2, '#F7CEB0');
      px(ctx, x + 18, y + 24 - hs, 3, 2, '#F7CEB0');
      px(ctx, x + 14, y + 22, 4, 5, '#1E293B');
      px(ctx, x + 15, y + 23, 2, 3, '#95EC69');
    } else if (isDefend) {
      px(ctx, x + 7, y + 20, 3, 6, sleeveCol);
      px(ctx, x + 7, y + 25, 2, 2, '#F7CEB0');
      px(ctx, x + 22, y + 15, 3, 6, sleeveCol);
      px(ctx, x + 21, y + 13, 2, 3, '#F7CEB0');
    } else if (isPie) {
      px(ctx, x + 7, y + 20, 3, 6, sleeveCol);
      px(ctx, x + 22, y + 15, 3, 6, sleeveCol);
      px(ctx, x + 23, y + 13, 2, 2, '#F7CEB0');
    } else if (isStudy) {
      px(ctx, x + 8, y + 21, 3, 5, sleeveCol);
      px(ctx, x + 21, y + 21, 3, 5, sleeveCol);
      px(ctx, x + 11, y + 22, 10, 6, '#2563EB');
      px(ctx, x + 12, y + 23, 8, 4, '#EFF6FF');
      px(ctx, x + 15, y + 22, 2, 6, '#1D4ED8');
    } else if (isPay) {
      px(ctx, x + 6, y + 15, 3, 6, sleeveCol);
      px(ctx, x + 6, y + 13, 2, 2, '#F7CEB0');
      px(ctx, x + 23, y + 15, 3, 6, sleeveCol);
      px(ctx, x + 24, y + 13, 2, 2, '#F7CEB0');
    } else if (isFreeze) {
      px(ctx, x + 8, y + 20, 4, 5, '#CBD5E1');
      px(ctx, x + 20, y + 20, 4, 5, '#CBD5E1');
      px(ctx, x + 11, y + 22, 10, 3, '#94A3B8');
    } else {
      px(ctx, x + 7, y + 20, 3, 6, sleeveCol);
      px(ctx, x + 22, y + 20, 3, 6, sleeveCol);
      px(ctx, x + 7, y + 25, 2, 2, '#F7CEB0');
      px(ctx, x + 23, y + 25, 2, 2, '#F7CEB0');
    }

    // Head
    px(ctx, x + 9, y + 5, 14, 14, '#1B1922');
    px(ctx, x + 8, y + 7, 16, 10, '#1B1922');
    const skin = isFreeze ? '#EAD7D3' : '#FAD5B8';
    px(ctx, x + 10, y + 7, 12, 11, skin);
    px(ctx, x + 9, y + 9, 14, 7, skin);
    px(ctx, x + 8, y + 12, 1, 3, '#EBB896');
    px(ctx, x + 23, y + 12, 1, 3, '#EBB896');

    // Wispy black fringe hair
    px(ctx, x + 9, y + 5, 14, 4, '#1D1E26');
    px(ctx, x + 8, y + 6, 16, 4, '#1D1E26');
    px(ctx, x + 11, y + 4, 10, 2, '#1D1E26');
    px(ctx, x + 11, y + 6, 4, 1, '#3A3E52');
    px(ctx, x + 17, y + 6, 3, 1, '#3A3E52');
    px(ctx, x + 9, y + 9, 1, 4, '#1D1E26');
    px(ctx, x + 22, y + 9, 1, 4, '#1D1E26');
    px(ctx, x + 10, y + 9, 2, 2, '#1D1E26');
    px(ctx, x + 13, y + 9, 2, 2, '#1D1E26');
    px(ctx, x + 16, y + 9, 1, 2, '#1D1E26');
    px(ctx, x + 18, y + 9, 2, 2, '#1D1E26');
    px(ctx, x + 21, y + 9, 1, 2, '#1D1E26');

    // Brows & Eyes
    px(ctx, x + 11, y + 10, 3, 1, '#232028');
    px(ctx, x + 18, y + 10, 3, 1, '#232028');

    const blink = action === 'idle' && frame % 8 === 7;
    if (isPay) {
      px(ctx, x + 11, y + 12, 1, 1, '#1A1A22');
      px(ctx, x + 12, y + 11, 1, 1, '#1A1A22');
      px(ctx, x + 13, y + 12, 1, 1, '#1A1A22');
      px(ctx, x + 18, y + 12, 1, 1, '#1A1A22');
      px(ctx, x + 19, y + 11, 1, 1, '#1A1A22');
      px(ctx, x + 20, y + 12, 1, 1, '#1A1A22');
    } else if (isFreeze || action === 'hurt') {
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
      px(ctx, x + 11, y + 11, 3, 2, '#17171F');
      px(ctx, x + 18, y + 11, 3, 2, '#17171F');
      px(ctx, x + 11, y + 11, 1, 1, '#FFFFFF');
      px(ctx, x + 18, y + 11, 1, 1, '#FFFFFF');
    }

    // Browline tortoiseshell glasses (worn from High School onwards!)
    if (outfit !== 'middle') {
      px(ctx, x + 10, y + 11, 5, 3, 'rgba(210, 238, 255, 0.28)');
      px(ctx, x + 17, y + 11, 5, 3, 'rgba(210, 238, 255, 0.28)');
      px(ctx, x + 10, y + 10, 5, 1, '#4A3329');
      px(ctx, x + 17, y + 10, 5, 1, '#4A3329');
      px(ctx, x + 15, y + 11, 2, 1, '#A1A1AA');
      px(ctx, x + 10, y + 11, 1, 3, '#6B4F41');
      px(ctx, x + 21, y + 11, 1, 3, '#6B4F41');
      px(ctx, x + 11, y + 13, 3, 1, 'rgba(161, 161, 170, 0.75)');
      px(ctx, x + 18, y + 13, 3, 1, 'rgba(161, 161, 170, 0.75)');
      if ((isDefend || isEmperor) && frame % 2 === 0) {
        px(ctx, x + 11, y + 11, 3, 2, 'rgba(255,255,255,0.85)');
        px(ctx, x + 18, y + 11, 3, 2, 'rgba(255,255,255,0.85)');
      }
    }

    // Black pleated mask (Act 3-5) OR bare mouth (Act 1-2)
    if (outfit === 'xijing') {
      px(ctx, x + 9, y + 14, 1, 1, '#262830');
      px(ctx, x + 22, y + 14, 1, 1, '#262830');
      px(ctx, x + 10, y + 14, 12, 4, '#22242D');
      px(ctx, x + 11, y + 18, 10, 1, '#17181F');
      px(ctx, x + 11, y + 15, 10, 1, '#313442');
      px(ctx, x + 12, y + 17, 8, 1, '#2C2F3C');
    } else {
      // Youthful mouth
      px(ctx, x + 14, y + 16, 4, 1, isSweat ? '#DC2626' : '#B46952');
    }

    // Optional visual relic: ANC Headphones!
    if (hasHeadphones) {
      px(ctx, x + 7, y + 10, 2, 5, '#0EA5E9');
      px(ctx, x + 23, y + 10, 2, 5, '#0EA5E9');
      px(ctx, x + 9, y + 4, 14, 1, '#38BDF8');
    }

    // Crown (emperor action or paper crown relic)
    if (isEmperor || hasCrownRelic) {
      px(ctx, x + 11, y + 1, 10, 4, '#F59E0B');
      px(ctx, x + 11, y + 0, 2, 2, '#FACC15');
      px(ctx, x + 15, y + 0, 2, 2, '#FACC15');
      px(ctx, x + 19, y + 0, 2, 2, '#FACC15');
      px(ctx, x + 15, y + 2, 2, 1, '#EF4444');
    }

    // Action FX props
    if (isSweat) {
      const dy = y + 7 + (frame % 3);
      px(ctx, x + 23, dy, 2, 3, '#38BDF8');
    }
    if (isFreeze) {
      const ps = frame % 3;
      px(ctx, x + 23 + ps, y + 12 - ps, 3, 2, 'rgba(241,245,249,0.85)');
    }
    if (isType) {
      const r = frame % 3;
      px(ctx, x + 24, y + 10 - r * 2, 2, 5, '#07C160');
    }
    if (isPie) {
      px(ctx, x + 22, y + 6, 8, 8, '#D97706');
      px(ctx, x + 23, y + 7, 6, 6, '#F59E0B');
      px(ctx, x + 24, y + 8, 4, 4, '#FCD34D');
    }
    if (isStudy) {
      px(ctx, x + 24, y + 4, 3, 3, frame % 2 === 0 ? '#FACC15' : '#FEF08A');
    }
    if (isPay) {
      px(ctx, x + 4, y + 7, 3, 3, '#FACC15');
      px(ctx, x + 25, y + 6, 3, 3, '#07C160');
    }
  }

  // =========================================================================
  // 16+ DISTINCT 32x32 PIXEL ENEMIES & NPCs
  // =========================================================================
  function drawEnemy(ctx, ox, oy, spriteId, frame, hurtFlash) {
    const bob = frame % 2 === 1 ? 1 : 0;
    const x = ox + (hurtFlash ? (frame % 2 === 0 ? 2 : -2) : 0);
    const y = oy + bob;

    // Ground shadow
    px(ctx, ox + 8, oy + 30, 16, 2, 'rgba(15, 23, 42, 0.28)');

    if (spriteId === 'fake_junjie') {
      // Purple glitch mirror of Junjie!
      drawJunjie(ctx, x, y, 'highschool', 'idle', frame, null);
      px(ctx, x + 8, y + 5, 16, 24, frame % 2 === 0 ? 'rgba(168,85,247,0.34)' : 'rgba(139,92,246,0.2)');
      px(ctx, x + 6, y + 8, 4, 1, '#C084FC');
      px(ctx, x + 22, y + 18, 5, 1, '#E879F9');
      return;
    }

    if (spriteId === 'inner_self') {
      // Dark shadowy mirror boss of Junjie in -3C frost cape!
      drawJunjie(ctx, x, y, 'xijing', 'emperor', frame, null);
      px(ctx, x + 5, y + 2, 22, 28, frame % 2 === 0 ? 'rgba(30,27,75,0.48)' : 'rgba(88,28,135,0.42)');
      px(ctx, x + 11, y + 11, 3, 2, '#EF4444'); // glowing red eyes
      px(ctx, x + 18, y + 11, 3, 2, '#EF4444');
      return;
    }

    if (spriteId === 'zilong') {
      // Ultra-skinny stick-figure Zilong in tank top + slippers + smoke/sound waves!
      px(ctx, x + 12, y + 6, 8, 10, '#1B1922');
      px(ctx, x + 13, y + 7, 6, 8, '#F5CBA7');
      px(ctx, x + 12, y + 5, 8, 3, '#1F2937');
      px(ctx, x + 13, y + 10, 2, 1, '#111827');
      px(ctx, x + 17, y + 10, 2, 1, '#111827');
      // Super skinny torso & stick limbs
      px(ctx, x + 13, y + 16, 6, 10, '#FFFFFF');
      px(ctx, x + 11, y + 17, 2, 7, '#F5CBA7');
      px(ctx, x + 19, y + 17, 2, 7, '#F5CBA7');
      px(ctx, x + 13, y + 26, 2, 4, '#334155');
      px(ctx, x + 17, y + 26, 2, 4, '#334155');
      // Sound/shower waves & cigarette smoke!
      const sw = frame % 3;
      px(ctx, x + 5 - sw, y + 9, 2, 5, '#38BDF8');
      px(ctx, x + 23 + sw, y + 8 - sw, 4, 3, 'rgba(148,163,184,0.75)');
      return;
    }

    if (spriteId === 'chen_jiahao') {
      // Big-head hot-tempered Chen Jiahao ("大头")!
      px(ctx, x + 6, y + 3, 20, 15, '#1B1922');
      px(ctx, x + 7, y + 4, 18, 13, '#F3B895');
      px(ctx, x + 6, y + 3, 20, 4, '#111827'); // buzzcut
      // Angry slanted eyebrows & eyes
      px(ctx, x + 10, y + 9, 4, 2, '#111827');
      px(ctx, x + 18, y + 9, 4, 2, '#111827');
      px(ctx, x + 13, y + 14, 6, 2, '#991B1B'); // shouting mouth
      // Black leather jacket
      px(ctx, x + 9, y + 18, 14, 9, '#1F2937');
      px(ctx, x + 14, y + 18, 4, 9, '#DC2626');
      px(ctx, x + 11, y + 27, 4, 3, '#111827');
      px(ctx, x + 17, y + 27, 4, 3, '#111827');
      // Anger flame icon
      px(ctx, x + 25, y + 4 + (frame % 2), 3, 3, '#EF4444');
      px(ctx, x + 26, y + 3 + (frame % 2), 1, 2, '#FACC15');
      return;
    }

    if (spriteId === 'lv_wenjie') {
      // Lv Wenjie in basketball jersey + green stink cloud rising from sneakers!
      px(ctx, x + 10, y + 6, 12, 11, '#1B1922');
      px(ctx, x + 11, y + 7, 10, 9, '#F7CEB0');
      px(ctx, x + 10, y + 5, 12, 3, '#27272A');
      px(ctx, x + 12, y + 10, 2, 2, '#111827');
      px(ctx, x + 18, y + 10, 2, 2, '#111827');
      px(ctx, x + 9, y + 17, 14, 10, '#EA580C'); // jersey
      px(ctx, x + 14, y + 19, 4, 5, '#FFFFFF');
      px(ctx, x + 11, y + 27, 4, 3, '#1E293B');
      px(ctx, x + 17, y + 27, 4, 3, '#1E293B');
      // Iconic green stink waves rising from shoes!
      const rise = frame % 4;
      px(ctx, x + 5, y + 26 - rise * 2, 4, 3, 'rgba(132, 204, 22, 0.8)');
      px(ctx, x + 23, y + 25 - rise * 2, 4, 3, 'rgba(163, 230, 53, 0.75)');
      return;
    }

    if (spriteId === 'boss_monitor') {
      // Imposing Gushan Class Monitor with red armband & smug glare
      px(ctx, x + 9, y + 4, 14, 13, '#1B1922');
      px(ctx, x + 10, y + 5, 12, 11, '#FAD5B8');
      px(ctx, x + 9, y + 3, 14, 4, '#18181B');
      px(ctx, x + 11, y + 9, 3, 2, '#111827');
      px(ctx, x + 18, y + 9, 3, 2, '#111827');
      px(ctx, x + 14, y + 13, 5, 1, '#991B1B');
      px(ctx, x + 7, y + 17, 18, 10, '#1E293B');
      px(ctx, x + 7, y + 20, 4, 3, '#DC2626'); // Class monitor red armband!
      px(ctx, x + 8, y + 21, 2, 1, '#FACC15');
      px(ctx, x + 11, y + 27, 4, 3, '#0F172A');
      px(ctx, x + 17, y + 27, 4, 3, '#0F172A');
      return;
    }

    if (spriteId === 'sunjing' || spriteId === 'doudou' || spriteId === 'leilei') {
      // Female NPC/enemy sprite (hair/outfit tinted by character)
      const hair = spriteId === 'sunjing' ? '#1F2937' : spriteId === 'doudou' ? '#5C3A21' : '#27272A';
      const topCol = spriteId === 'sunjing' ? '#334155' : spriteId === 'doudou' ? '#F472B6' : '#60A5FA';
      px(ctx, x + 9, y + 5, 14, 14, hair);
      px(ctx, x + 10, y + 7, 12, 10, '#FDE2CC');
      px(ctx, x + 8, y + 8, 2, 11, hair); // long hair sides
      px(ctx, x + 22, y + 8, 2, 11, hair);
      px(ctx, x + 12, y + 10, 2, 2, '#111827');
      px(ctx, x + 18, y + 10, 2, 2, '#111827');
      px(ctx, x + 9, y + 17, 14, 10, topCol);
      px(ctx, x + 11, y + 27, 4, 3, '#1F2937');
      px(ctx, x + 17, y + 27, 4, 3, '#1F2937');
      if (spriteId === 'sunjing') {
        // Green voice bubble prop
        px(ctx, x + 2, y + 10, 7, 5, '#95EC69');
        px(ctx, x + 4, y + 12, 3, 1, '#14532D');
      } else if (spriteId === 'doudou') {
        // Milk tea cup prop
        px(ctx, x + 3, y + 18, 4, 6, '#FDE68A');
        px(ctx, x + 4, y + 15, 1, 3, '#111827');
      }
      return;
    }

    if (spriteId === 'dongll_laoer') {
      // Duo: Dong ll (left) + tall boyfriend "Laoer" (right)!
      // Dong ll
      px(ctx, x + 4, y + 8, 10, 11, '#27272A');
      px(ctx, x + 5, y + 10, 8, 7, '#FDE2CC');
      px(ctx, x + 5, y + 18, 8, 9, '#F9A8D4');
      px(ctx, x + 6, y + 27, 6, 3, '#334155');
      // Tall Laoer
      px(ctx, x + 16, y + 4, 11, 11, '#18181B');
      px(ctx, x + 17, y + 6, 9, 8, '#F5CBA7');
      px(ctx, x + 15, y + 15, 13, 12, '#3B82F6');
      px(ctx, x + 17, y + 27, 9, 3, '#1E293B');
      // Heart floating between them
      px(ctx, x + 13, y + 4 + (frame % 2), 3, 3, '#EC4899');
      return;
    }

    if (spriteId === 'ktv_drunk') {
      // Flushed drunk roommate raising glowing red slap hand!
      px(ctx, x + 10, y + 6, 12, 11, '#451A03');
      px(ctx, x + 11, y + 7, 10, 9, '#FCA5A5'); // drunk red blush face
      px(ctx, x + 12, y + 10, 2, 2, '#111827');
      px(ctx, x + 18, y + 10, 2, 2, '#111827');
      px(ctx, x + 9, y + 17, 14, 10, '#7C3AED');
      px(ctx, x + 11, y + 27, 4, 3, '#1F2937');
      px(ctx, x + 17, y + 27, 4, 3, '#1F2937');
      // Big glowing slap palm!
      px(ctx, x + 2, y + 12 + (frame % 2), 6, 6, '#EF4444');
      px(ctx, x + 3, y + 13 + (frame % 2), 4, 4, '#FECACA');
      return;
    }

    if (spriteId === 'boss_tkj') {
      // Tang Kaijie: Boss sunglasses + golden debt ledger + magnifying glass!
      px(ctx, x + 9, y + 5, 14, 12, '#1B1922');
      px(ctx, x + 10, y + 6, 12, 10, '#FAD5B8');
      px(ctx, x + 9, y + 4, 14, 4, '#18181B');
      px(ctx, x + 10, y + 9, 12, 3, '#0F172A'); // boss sunglasses
      px(ctx, x + 12, y + 10, 3, 1, '#FACC15');
      px(ctx, x + 8, y + 17, 16, 10, '#1E293B');
      px(ctx, x + 14, y + 18, 4, 8, '#F59E0B'); // gold tie
      px(ctx, x + 11, y + 27, 4, 3, '#0F172A');
      px(ctx, x + 17, y + 27, 4, 3, '#0F172A');
      // Floating pie debt book
      px(ctx, x + 2, y + 16, 6, 7, '#F59E0B');
      px(ctx, x + 3, y + 18, 4, 3, '#FEF08A');
      return;
    }

    if (spriteId === 'zhecai_duo') {
      // Ajige (ZCFE accounting prodigy + stock ticker!)
      px(ctx, x + 9, y + 5, 14, 12, '#1B1922');
      px(ctx, x + 10, y + 6, 12, 10, '#FAD5B8');
      px(ctx, x + 9, y + 4, 14, 4, '#1E293B');
      px(ctx, x + 11, y + 9, 4, 3, '#38BDF8'); // smart glasses
      px(ctx, x + 17, y + 9, 4, 3, '#38BDF8');
      px(ctx, x + 8, y + 17, 16, 10, '#0F172A'); // sleek suit
      px(ctx, x + 14, y + 18, 4, 7, '#10B981');
      px(ctx, x + 11, y + 27, 4, 3, '#0F172A');
      px(ctx, x + 17, y + 27, 4, 3, '#0F172A');
      // Glowing stock K-line up arrow
      px(ctx, x + 2, y + 10, 2, 6, '#EF4444');
      px(ctx, x + 5, y + 8, 2, 8, '#EF4444');
      return;
    }

    if (spriteId === 'exam_boss' || spriteId === 'tuition_monster' || spriteId === 'boss_tiaoji') {
      // Giant floating Exam / Tuition Bill / Countdown Monster!
      const col = spriteId === 'tuition_monster' ? '#FEF08A' : spriteId === 'boss_tiaoji' ? '#FCA5A5' : '#FFFFFF';
      const border = spriteId === 'tuition_monster' ? '#D97706' : spriteId === 'boss_tiaoji' ? '#DC2626' : '#2563EB';
      px(ctx, x + 5, y + 4, 22, 24, border);
      px(ctx, x + 7, y + 6, 18, 20, col);
      // Angry monster eyes on the paper
      px(ctx, x + 10, y + 11, 3, 3, '#111827');
      px(ctx, x + 19, y + 11, 3, 3, '#111827');
      px(ctx, x + 11, y + 18, 10, 3, '#DC2626');
      px(ctx, x + 10, y + 8, 12, 1, border);
      return;
    }

    // Default clean humanoid NPC/Enemy (Shenyang / CFO / Chen Zimo / Student / Agent)
    const suit =
      spriteId === 'shenyang'
        ? '#2563EB'
        : spriteId === 'cfo_boss'
        ? '#0F172A'
        : spriteId === 'chen_zimo'
        ? '#0D9488'
        : spriteId === 'scam_agent'
        ? '#4F46E5'
        : '#475569';
    px(ctx, x + 9, y + 5, 14, 12, '#1B1922');
    px(ctx, x + 10, y + 6, 12, 10, '#FAD5B8');
    px(ctx, x + 9, y + 4, 14, 4, '#1F2937');
    px(ctx, x + 12, y + 10, 2, 2, '#111827');
    px(ctx, x + 18, y + 10, 2, 2, '#111827');
    px(ctx, x + 8, y + 17, 16, 10, suit);
    px(ctx, x + 14, y + 18, 4, 7, '#FFFFFF');
    px(ctx, x + 11, y + 27, 4, 3, '#1E293B');
    px(ctx, x + 17, y + 27, 4, 3, '#1E293B');
  }

  // =========================================================================
  // BIG PIXEL STAGE CONTROLLER (240 x 104 logical canvas)
  // =========================================================================
  class BigPixelStage {
    constructor(canvasEl) {
      this.canvas = canvasEl;
      this.ctx = canvasEl.getContext('2d');
      this.canvas.width = 240;
      this.canvas.height = 104;
      this.ctx.imageSmoothingEnabled = false;

      this.scene = 'shiyan';
      this.outfit = 'middle';
      this.playerAction = 'idle';
      this.enemySprite = null;
      this.relics = [];
      this.tick = 0;

      this.playerLunge = 0;
      this.enemyLunge = 0;
      this.enemyHurtTicks = 0;
      this.playerHurtTicks = 0;
      this.playerShieldTicks = 0;
      this.floatTexts = [];
      this.revertTimer = null;

      this.intervalId = setInterval(() => {
        this.tick = (this.tick + 1) % 1000;
        if (this.playerLunge > 0) this.playerLunge = Math.max(0, this.playerLunge - 4);
        if (this.enemyLunge > 0) this.enemyLunge = Math.max(0, this.enemyLunge - 4);
        if (this.enemyHurtTicks > 0) this.enemyHurtTicks--;
        if (this.playerHurtTicks > 0) this.playerHurtTicks--;
        if (this.playerShieldTicks > 0) this.playerShieldTicks--;
        this.floatTexts = this.floatTexts
          .map((ft) => Object.assign({}, ft, { y: ft.y - 1.5, life: ft.life - 1 }))
          .filter((ft) => ft.life > 0);
        this.render();
      }, 150);
    }

    configure(cfg) {
      if (cfg.scene) this.scene = cfg.scene;
      if (cfg.outfit) this.outfit = cfg.outfit;
      if (cfg.enemySprite !== undefined) this.enemySprite = cfg.enemySprite;
      if (cfg.relics) this.relics = cfg.relics;
      if (cfg.playerAction) this.playerAction = cfg.playerAction;
      this.render();
    }

    playPlayerAction(action, holdMs) {
      if (this.revertTimer) clearTimeout(this.revertTimer);
      this.playerAction = action;
      this.render();
      if (holdMs) {
        this.revertTimer = setTimeout(() => {
          this.playerAction = 'idle';
          this.render();
        }, holdMs);
      }
    }

    triggerPlayerAttack(action, dmgText, color) {
      this.playerLunge = 20;
      this.enemyHurtTicks = 3;
      this.playPlayerAction(action || 'defend', 900);
      if (dmgText) {
        this.spawnFloat(172, 40, dmgText, color || '#FACC15');
      }
    }

    triggerPlayerShield(blockText) {
      this.playerShieldTicks = 6;
      this.playPlayerAction('emperor', 900);
      if (blockText) {
        this.spawnFloat(54, 38, blockText, '#38BDF8');
      }
    }

    triggerEnemyAttack(dmgText, blocked) {
      this.enemyLunge = 20;
      if (!blocked) {
        this.playerHurtTicks = 3;
        this.playPlayerAction('hurt', 700);
      } else {
        this.playerShieldTicks = 4;
      }
      if (dmgText) {
        this.spawnFloat(56, 38, dmgText, blocked ? '#38BDF8' : '#FA5151');
      }
    }

    spawnFloat(x, y, text, color) {
      this.floatTexts.push({ x, y, text, color, life: 9 });
    }

    render() {
      const ctx = this.ctx;
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, 240, 104);

      drawScene(ctx, this.scene, this.tick);

      // Draw Junjie on left (scaled cleanly 1.6x -> 52x52 or crisp 1.5x -> 48x48? Wait: 2x is 64x64!)
      // Let's draw 32x32 sprites at 2x (64x64) inside 240x104 so every pixel is HUGE, RAZOR SHARP, and readable!
      const pOff = document.createElement('canvas');
      pOff.width = 32;
      pOff.height = 32;
      const pctx = pOff.getContext('2d');
      pctx.imageSmoothingEnabled = false;
      drawJunjie(pctx, 0, 0, this.outfit, this.playerAction, Math.floor(this.tick / 2), this.relics);

      const pxX = (this.enemySprite ? 24 : 88) + this.playerLunge;
      const pxY = 34;
      ctx.drawImage(pOff, pxX, pxY, 64, 64);

      // Shield bubble FX around Junjie
      if (this.playerShieldTicks > 0) {
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.85)';
        ctx.lineWidth = 2;
        ctx.strokeRect(pxX + 4, pxY + 4, 56, 56);
      }

      // Draw Enemy / NPC on right (if present)
      if (this.enemySprite) {
        const eOff = document.createElement('canvas');
        eOff.width = 32;
        eOff.height = 32;
        const ectx = eOff.getContext('2d');
        ectx.imageSmoothingEnabled = false;
        drawEnemy(ectx, 0, 0, this.enemySprite, Math.floor(this.tick / 2), this.enemyHurtTicks > 0);
        const ex = 152 - this.enemyLunge;
        const ey = 34;
        ctx.drawImage(eOff, ex, ey, 64, 64);

        if (this.enemyHurtTicks > 0) {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
          ctx.fillRect(ex + 8, ey + 8, 48, 48);
        }
      }

      // Floating combat/stat texts
      this.floatTexts.forEach((ft) => {
        ctx.font = 'bold 11px "Microsoft YaHei", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#000000';
        ctx.fillText(ft.text, ft.x + 1, ft.y + 1);
        ctx.fillStyle = ft.color;
        ctx.fillText(ft.text, ft.x, ft.y);
      });
      ctx.textAlign = 'left';
    }
  }

  function renderJunjieToCanvas(targetCtx, dx, dy, size, pose, outfit) {
    const off = document.createElement('canvas');
    off.width = 32;
    off.height = 32;
    const octx = off.getContext('2d');
    octx.imageSmoothingEnabled = false;
    drawJunjie(octx, 0, 0, outfit || 'xijing', pose || 'idle', 0, null);
    targetCtx.save();
    targetCtx.imageSmoothingEnabled = false;
    targetCtx.drawImage(off, dx, dy, size, size);
    targetCtx.restore();
  }

  global.XIJING = global.XIJING || {};
  global.XIJING.BigPixelStage = BigPixelStage;
  global.XIJING.renderJunjieToCanvas = renderJunjieToCanvas;
  global.XIJING.drawJunjieSprite = drawJunjie;
})(window);
