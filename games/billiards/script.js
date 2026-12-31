/* ==========================================================================
   8-BALL BILLIARDS — EVENT-DRIVEN LOW-CPU PHYSICS, SPIN, AIM ASSIST & AI
   - Horizontal (984x544) on Desktop · Automatic Vertical (544x984) on Mobile
   - 0% Idle CPU: rAF runs ONLY while balls roll or AI animates its cue stroke
   - 100% Procedural Web Audio API SFX (Zero external audio files)
   ========================================================================== */

(function () {
    'use strict';

    /* ----------------------------------------------------------------------
       1. BILINGUAL DICTIONARY (EN / TR)
       ---------------------------------------------------------------------- */
    const I18N = {
        en: {
            game_title_badge: '8-BALL BILLIARDS',
            mode_ai: 'vs AI',
            mode_solo: 'Solo',
            btn_back: 'Games',
            lbl_you: 'YOU',
            btn_new_rack: 'New Rack',
            solo_left: 'BALLS LEFT',
            solo_shots: 'SHOTS',
            solo_streak: 'STREAK',
            solo_best: 'BEST',
            lbl_spin: 'SPIN',
            btn_center: 'Center',
            lbl_power: 'POWER',
            lbl_pull: 'PULL',
            stat_pocketed: 'POCKETED',
            stat_max_streak: 'BEST STREAK',
            btn_play_again: 'Play Again',
            aim_on: 'AIM: ON',
            aim_off: 'AIM: OFF',
            sfx_on: 'SFX: ON',
            sfx_off: 'SFX: OFF',
            grp_open: 'OPEN',
            grp_solids: 'SOLIDS 1–7',
            grp_stripes: 'STRIPES 9–15',
            grp_eight: '8-BALL',
            ai_easy: 'AI: EASY',
            ai_normal: 'AI: NORMAL',
            ai_pro: 'AI: PRO',
            st_break: 'Your Turn — Break Shot (Cue Ball Moveable)',
            st_your_turn: 'Your Turn',
            st_ball_in_hand: 'Foul — Ball in Hand (Drag Cue Ball)',
            st_ai_turn: 'Opponent is lining up a shot...',
            st_ai_foul: 'Opponent Foul — Ball in Hand!',
            st_nice_shot: 'Nice Shot — Continue Your Turn',
            st_solo_start: 'Solo Clear — Clear all 15 balls in fewest shots',
            st_solo_turn: 'Solo Mode — Line up your next shot',
            st_solo_foul: 'Scratch — Cue Ball in Hand (+1 Penalty Shot)',
            res_tag_end: 'MATCH COMPLETE',
            res_win_title: 'You Won!',
            res_win_desc: 'You legally pocketed the 8-ball and took the frame.',
            res_win_ai_err: 'Opponent committed a critical 8-ball foul. You win!',
            res_lose_title: 'Opponent Won',
            res_lose_desc: 'The AI cleared its group and sank the 8-ball.',
            res_lose_early8: 'The 8-ball was pocketed before clearing your group.',
            res_lose_scratch8: 'Foul committed while pocketing the 8-ball.',
            res_solo_title: 'Table Cleared!',
            res_solo_desc: 'All 15 object balls pocketed. Try to beat your lowest shot count!'
        },
        tr: {
            game_title_badge: '8-TOP BİLARDO',
            mode_ai: 'vs AI',
            mode_solo: 'Solo',
            btn_back: 'Oyunlar',
            lbl_you: 'SİZ',
            btn_new_rack: 'Yeni Oyun',
            solo_left: 'KALAN TOP',
            solo_shots: 'VURUŞ',
            solo_streak: 'SERİ',
            solo_best: 'EN İYİ',
            lbl_spin: 'FALSO',
            btn_center: 'Merkez',
            lbl_power: 'GÜÇ',
            lbl_pull: 'ÇEK',
            stat_pocketed: 'SOKULAN',
            stat_max_streak: 'EN İYİ SERİ',
            btn_play_again: 'Tekrar Oyna',
            aim_on: 'NİŞAN: AÇIK',
            aim_off: 'NİŞAN: KAPALI',
            sfx_on: 'SES: AÇIK',
            sfx_off: 'SES: KAPALI',
            grp_open: 'AÇIK MASA',
            grp_solids: 'DÜZLER 1–7',
            grp_stripes: 'ÇİZGİLİ 9–15',
            grp_eight: 'SİYAH 8',
            ai_easy: 'AI: KOLAY',
            ai_normal: 'AI: ORTA',
            ai_pro: 'AI: ZOR',
            st_break: 'Sıra Sizde — Açılış Vuruşu (Beyaz Top Taşınabilir)',
            st_your_turn: 'Sıra Sizde',
            st_ball_in_hand: 'Faul — Beyaz Top Elde (İstediğiniz Yere Sürükleyin)',
            st_ai_turn: 'Rakip nişan alıyor...',
            st_ai_foul: 'Rakip Faul Yaptı — Beyaz Top Elde!',
            st_nice_shot: 'İsabetli Vuruş — Sıra Sizde',
            st_solo_start: 'Solo Mod — 15 topu en az vuruşla temizleyin',
            st_solo_turn: 'Solo Mod — Sıradaki vuruşunuzu yapın',
            st_solo_foul: 'Faul — Beyaz Top Elde (+1 Ceza Vuruşu)',
            res_tag_end: 'OYUN TAMAMLANDI',
            res_win_title: 'Kazandınız!',
            res_win_desc: '8 numaralı topu kurallara uygun sokarak maçı kazandınız.',
            res_win_ai_err: 'Rakip 8 numaralı topta kural hatası yaptı. Kazandınız!',
            res_lose_title: 'Rakip Kazandı',
            res_lose_desc: 'Yapay zekâ kendi grubunu tamamlayıp 8 numarayı soktu.',
            res_lose_early8: 'Kendi grubunuz bitmeden 8 numaralı top cebe girdi.',
            res_lose_scratch8: '8 numaralı top vuruşunda beyaz top faul yaptı.',
            res_solo_title: 'Masa Temizlendi!',
            res_solo_desc: '15 topun tamamını temizlediniz. En düşük vuruş rekorunuzu geliştirmeyi deneyin!'
        }
    };

    let lang = localStorage.getItem('fo_lang') === 'tr' ? 'tr' : 'en';

    /* ----------------------------------------------------------------------
       2. TABLE GEOMETRY, BALL PALETTE & FELT THEMES
       ---------------------------------------------------------------------- */
    const LOGICAL_W = 984;
    const LOGICAL_H = 544;
    const RAIL = 52;
    const MIN_X = RAIL;               // 52
    const MAX_X = LOGICAL_W - RAIL;   // 932 (880 inner width)
    const MIN_Y = RAIL;               // 52
    const MAX_Y = LOGICAL_H - RAIL;   // 492 (440 inner height -> exact 2:1)
    const HEAD_X = MIN_X + 220;       // 272 (Head string / kitchen line)
    const FOOT_X = MAX_X - 220;       // 712 (Foot spot apex)
    const CENTER_Y = LOGICAL_H * 0.5; // 272
    const BALL_R = 14.0;
    const MAX_SHOT_SPEED = 2550;      // logical px/s (explosive break & full multi-rail power)

    const POCKETS = [
        { x: MIN_X - 3, y: MIN_Y - 3, r: 24.5, mouth: 35 },
        { x: LOGICAL_W * 0.5, y: MIN_Y - 7, r: 22.5, mouth: 30 },
        { x: MAX_X + 3, y: MIN_Y - 3, r: 24.5, mouth: 35 },
        { x: MIN_X - 3, y: MAX_Y + 3, r: 24.5, mouth: 35 },
        { x: LOGICAL_W * 0.5, y: MAX_Y + 7, r: 22.5, mouth: 30 },
        { x: MAX_X + 3, y: MAX_Y + 3, r: 24.5, mouth: 35 }
    ];

    const BALL_COLORS = {
        0: '#f8fafc',
        1: '#eab308',
        2: '#2563eb',
        3: '#dc2626',
        4: '#7c3aed',
        5: '#ea580c',
        6: '#16a34a',
        7: '#9f1239',
        8: '#111827',
        9: '#eab308',
        10: '#2563eb',
        11: '#dc2626',
        12: '#7c3aed',
        13: '#ea580c',
        14: '#16a34a',
        15: '#9f1239'
    };

    const FELT_THEMES = {
        green: { inner: '#1f7a4c', outer: '#145534', cushion: '#11462b', line: 'rgba(255,255,255,0.2)' },
        blue:  { inner: '#1e6096', outer: '#144168', cushion: '#103556', line: 'rgba(255,255,255,0.2)' },
        slate: { inner: '#2f3847', outer: '#202733', cushion: '#181e28', line: 'rgba(255,255,255,0.16)' }
    };

    /* ----------------------------------------------------------------------
       3. PROCEDURAL WEB AUDIO SYNTHESIZER (ROYALTY-FREE)
       ---------------------------------------------------------------------- */
    let audioCtx = null;
    let isMuted = localStorage.getItem('fo_pool_mute') === '1';
    let lastClackMs = 0;

    function ensureAudio() {
        if (isMuted) return null;
        if (!audioCtx) {
            const AC = window.AudioContext || window.webkitAudioContext;
            if (AC) audioCtx = new AC();
        }
        if (audioCtx && audioCtx.state === 'suspended') {
            audioCtx.resume();
        }
        return audioCtx;
    }

    function playSound(kind, intensity) {
        const ac = ensureAudio();
        if (!ac) return;
        const nowMs = performance.now();
        if (kind === 'clack') {
            if (nowMs - lastClackMs < 18) return;
            lastClackMs = nowMs;
        }

        const vol = Math.max(0.02, Math.min(1, intensity || 0.6));
        const now = ac.currentTime;
        const osc = ac.createOscillator();
        const gain = ac.createGain();
        osc.connect(gain);
        gain.connect(ac.destination);

        if (kind === 'strike') {
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(210 + vol * 90, now);
            osc.frequency.exponentialRampToValueAtTime(65, now + 0.055);
            gain.gain.setValueAtTime(0.22 * vol, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
            osc.start(now);
            osc.stop(now + 0.065);
        } else if (kind === 'clack') {
            // Crisp phenolic resin billiard ball click
            osc.type = 'sine';
            osc.frequency.setValueAtTime(1650 + Math.random() * 220, now);
            osc.frequency.exponentialRampToValueAtTime(520, now + 0.028);
            gain.gain.setValueAtTime(0.2 * vol, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.032);
            osc.start(now);
            osc.stop(now + 0.035);
        } else if (kind === 'cushion') {
            osc.type = 'sine';
            osc.frequency.setValueAtTime(135, now);
            osc.frequency.exponentialRampToValueAtTime(52, now + 0.065);
            gain.gain.setValueAtTime(0.14 * vol, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
            osc.start(now);
            osc.stop(now + 0.075);
        } else if (kind === 'pocket') {
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(290, now);
            osc.frequency.exponentialRampToValueAtTime(95, now + 0.14);
            gain.gain.setValueAtTime(0.16, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
            osc.start(now);
            osc.stop(now + 0.155);
        }
    }

    /* ----------------------------------------------------------------------
       4. GAME STATE & ORIENTATION COORDINATE SYSTEM
       ---------------------------------------------------------------------- */
    const canvas = document.getElementById('pool-canvas');
    const ctx = canvas.getContext('2d', { alpha: true });
    const tableStage = document.getElementById('table-stage');

    const staticTableCanvas = document.createElement('canvas');

    let isVertical = false; // Automatically true on portrait mobile, false on landscape desktop
    let dpr = 1;
    let displayScale = 1;

    let gameMode = localStorage.getItem('fo_pool_mode') === 'solo' ? 'solo' : 'ai';
    let feltName = FELT_THEMES[localStorage.getItem('fo_pool_felt')] ? localStorage.getItem('fo_pool_felt') : 'green';
    let aimAssistOn = localStorage.getItem('fo_pool_aim') !== '0';
    let aiDifficulty = localStorage.getItem('fo_pool_ai') || 'normal'; // 'easy' | 'normal' | 'pro'
    if (!['easy', 'normal', 'pro'].includes(aiDifficulty)) aiDifficulty = 'normal';

    const balls = [];
    const dropAnims = [];

    // Match rules state
    let currentTurn = 'player'; // 'player' | 'ai'
    let isBreakShot = true;
    let ballInHand = true;
    let behindHeadstringOnly = true;
    let playerGroup = null; // null | 'solids' | 'stripes'
    let aiGroup = null;
    let matchOver = false;

    // Shot & Telemetry state
    let aimAngle = 0; // Logical radians (0 = right toward rack)
    let pullPower = 0; // 0..1
    let cueSpin = { x: 0, y: 0 }; // x: side (-1..1), y: -1 follow (top) .. +1 draw (bottom)
    let isSimulating = false;
    let aiAnim = null; // { startAngle, targetAngle, targetPower, t, phase }
    let aiTimerId = 0;

    // Turn resolution tracking
    let shotFirstHitId = null;
    let shotPocketedIds = [];
    let shotCushionAfterContact = false;

    // Stats
    let playerShots = 0;
    let playerPocketedTotal = 0;
    let currentStreak = 0;
    let maxStreak = 0;
    let soloBestShots = parseInt(localStorage.getItem('fo_pool_solo_best') || '0', 10) || 0;

    let statusKey = 'st_break';
    let statusIsFoul = false;
    let rafPending = false;
    let lastTickTime = 0;

    /* Coordinate Transforms: Logical (984x544) <-> Screen (984x544 or 544x984) */
    function logToScr(lx, ly) {
        return isVertical ? { x: ly, y: LOGICAL_W - lx } : { x: lx, y: ly };
    }

    function scrToLog(sx, sy) {
        return isVertical ? { x: LOGICAL_W - sy, y: sx } : { x: sx, y: sy };
    }

    function logAngleToScr(la) {
        return isVertical ? (la - Math.PI * 0.5) : la;
    }

    function clientToLogical(clientX, clientY) {
        const rect = canvas.getBoundingClientRect();
        const sx = (clientX - rect.left) / displayScale;
        const sy = (clientY - rect.top) / displayScale;
        return scrToLog(sx, sy);
    }

    /* ----------------------------------------------------------------------
       5. STATIC TABLE BAKING (OFFSCREEN CANVAS -> NEAR-ZERO PER-FRAME COST)
       ---------------------------------------------------------------------- */
    function updateLayoutAndBakeTable() {
        const rect = tableStage.getBoundingClientRect();
        const availW = Math.max(200, rect.width - 4);
        const availH = Math.max(200, rect.height - 4);

        isVertical = availH > availW * 1.04;
        const viewW = isVertical ? LOGICAL_H : LOGICAL_W;
        const viewH = isVertical ? LOGICAL_W : LOGICAL_H;

        displayScale = Math.min(availW / viewW, availH / viewH);
        dpr = Math.min(window.devicePixelRatio || 1, 2);

        canvas.width = Math.round(viewW * dpr);
        canvas.height = Math.round(viewH * dpr);
        canvas.style.width = Math.round(viewW * displayScale) + 'px';
        canvas.style.height = Math.round(viewH * displayScale) + 'px';

        staticTableCanvas.width = canvas.width;
        staticTableCanvas.height = canvas.height;

        const tCtx = staticTableCanvas.getContext('2d');
        tCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        if (isVertical) {
            // Apply exact rigid transform: sx = ly, sy = LOGICAL_W - lx
            tCtx.setTransform(0, -dpr, dpr, 0, 0, LOGICAL_W * dpr);
        }

        drawStaticTableInLogicalSpace(tCtx);
        requestRender();
    }

    function drawRoundedRect(c, x, y, w, h, r) {
        c.beginPath();
        c.moveTo(x + r, y);
        c.arcTo(x + w, y, x + w, y + h, r);
        c.arcTo(x + w, y + h, x, y + h, r);
        c.arcTo(x, y + h, x, y, r);
        c.arcTo(x, y, x + w, y, r);
        c.closePath();
    }

    function drawStaticTableInLogicalSpace(c) {
        const theme = FELT_THEMES[feltName];

        // 1. Outer Mahogany / Walnut Wood Frame
        const woodGrad = c.createLinearGradient(0, 0, LOGICAL_W, LOGICAL_H);
        woodGrad.addColorStop(0, '#4a2c1a');
        woodGrad.addColorStop(0.5, '#331d11');
        woodGrad.addColorStop(1, '#24130a');
        drawRoundedRect(c, 0, 0, LOGICAL_W, LOGICAL_H, 22);
        c.fillStyle = woodGrad;
        c.fill();

        // Subtle metallic trim border
        c.lineWidth = 2;
        c.strokeStyle = 'rgba(212, 163, 89, 0.28)';
        c.stroke();

        // 2. Cushion Rail Bevel
        drawRoundedRect(c, RAIL - 12, RAIL - 12, (MAX_X - MIN_X) + 24, (MAX_Y - MIN_Y) + 24, 10);
        c.fillStyle = theme.cushion;
        c.fill();

        // 3. Inner Playable Felt Surface
        const feltGrad = c.createRadialGradient(
            LOGICAL_W * 0.5, LOGICAL_H * 0.5, 40,
            LOGICAL_W * 0.5, LOGICAL_H * 0.5, LOGICAL_W * 0.6
        );
        feltGrad.addColorStop(0, theme.inner);
        feltGrad.addColorStop(1, theme.outer);
        c.fillStyle = feltGrad;
        c.fillRect(MIN_X, MIN_Y, MAX_X - MIN_X, MAX_Y - MIN_Y);

        // Inner cushion shadow for depth
        c.strokeStyle = 'rgba(0, 0, 0, 0.34)';
        c.lineWidth = 4;
        c.strokeRect(MIN_X + 2, MIN_Y + 2, (MAX_X - MIN_X) - 4, (MAX_Y - MIN_Y) - 4);

        // 4. Headstring (Baulk Line) & Foot Spot
        c.strokeStyle = theme.line;
        c.lineWidth = 1.4;
        c.beginPath();
        c.moveTo(HEAD_X, MIN_Y);
        c.lineTo(HEAD_X, MAX_Y);
        c.stroke();

        c.fillStyle = theme.line;
        c.beginPath();
        c.arc(HEAD_X, CENTER_Y, 3, 0, Math.PI * 2);
        c.arc(FOOT_X, CENTER_Y, 3, 0, Math.PI * 2);
        c.fill();

        // 5. Rail Diamond Sights (18 classic sights around the rails)
        c.fillStyle = '#d4a359';
        const segX = (MAX_X - MIN_X) / 8;
        for (let i = 1; i <= 7; i++) {
            if (i === 4) continue; // Center pocket
            const dx = MIN_X + segX * i;
            drawDiamond(c, dx, RAIL * 0.44, 3.6);
            drawDiamond(c, dx, LOGICAL_H - RAIL * 0.44, 3.6);
        }
        const segY = (MAX_Y - MIN_Y) / 4;
        for (let i = 1; i <= 3; i++) {
            const dy = MIN_Y + segY * i;
            drawDiamond(c, RAIL * 0.44, dy, 3.6);
            drawDiamond(c, LOGICAL_W - RAIL * 0.44, dy, 3.6);
        }

        // 6. Six Leather-Trimmed Pockets
        for (let i = 0; i < POCKETS.length; i++) {
            const p = POCKETS[i];
            c.fillStyle = '#181310';
            c.beginPath();
            c.arc(p.x, p.y, p.r + 3.5, 0, Math.PI * 2);
            c.fill();

            const pGrad = c.createRadialGradient(p.x, p.y, 3, p.x, p.y, p.r);
            pGrad.addColorStop(0, '#020305');
            pGrad.addColorStop(1, '#0d1014');
            c.fillStyle = pGrad;
            c.beginPath();
            c.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            c.fill();
        }
    }

    function drawDiamond(c, x, y, r) {
        c.beginPath();
        c.moveTo(x, y - r);
        c.lineTo(x + r, y);
        c.lineTo(x, y + r);
        c.lineTo(x - r, y);
        c.closePath();
        c.fill();
    }

    /* ----------------------------------------------------------------------
       6. RACK SETUP & 8-BALL RULES
       ---------------------------------------------------------------------- */
    function setupRack() {
        balls.length = 0;
        dropAnims.length = 0;
        clearTimeout(aiTimerId);
        aiAnim = null;
        isSimulating = false;
        pullPower = 0;
        syncPowerSliderUi(0);
        resetCueSpin();

        // Cue ball (id: 0) placed on head spot
        balls.push({
            id: 0,
            x: HEAD_X,
            y: CENTER_Y,
            vx: 0,
            vy: 0,
            spinVx: 0,
            spinVy: 0,
            sideSpin: 0,
            active: true
        });

        // Official WPA 15-ball rack order (8-ball centered in row 2, split back corners)
        const rackIds = [
            1,
            9, 2,
            3, 8, 10,
            11, 4, 12, 5,
            6, 13, 14, 7, 15
        ];

        const rowDx = BALL_R * Math.sqrt(3) + 0.08;
        const colDy = BALL_R * 2 + 0.08;
        let idx = 0;
        for (let row = 0; row < 5; row++) {
            for (let col = 0; col <= row; col++) {
                // Subtle real-world rack micro-variance so high-power breaks scatter organically
                const jx = row === 0 ? 0 : (Math.random() - 0.5) * 0.26;
                const jy = row === 0 ? 0 : (Math.random() - 0.5) * 0.26;
                const bx = FOOT_X + row * rowDx + jx;
                const by = CENTER_Y + (col - row * 0.5) * colDy + jy;
                balls.push({
                    id: rackIds[idx++],
                    x: bx,
                    y: by,
                    vx: 0,
                    vy: 0,
                    spinVx: 0,
                    spinVy: 0,
                    sideSpin: 0,
                    active: true
                });
            }
        }

        currentTurn = 'player';
        isBreakShot = true;
        ballInHand = true;
        behindHeadstringOnly = true;
        playerGroup = null;
        aiGroup = null;
        matchOver = false;
        aimAngle = 0;

        playerShots = 0;
        playerPocketedTotal = 0;
        currentStreak = 0;
        maxStreak = 0;

        statusKey = gameMode === 'solo' ? 'st_solo_start' : 'st_break';
        statusIsFoul = false;

        document.getElementById('result-overlay').hidden = true;
        updateHudDom();
        requestRender();
    }

    function getBall(id) {
        for (let i = 0; i < balls.length; i++) {
            if (balls[i].id === id) return balls[i];
        }
        return null;
    }

    function getGroupOfBall(id) {
        if (id >= 1 && id <= 7) return 'solids';
        if (id >= 9 && id <= 15) return 'stripes';
        return null;
    }

    function countActiveGroup(grp) {
        let c = 0;
        for (let i = 1; i < balls.length; i++) {
            const b = balls[i];
            if (b.active && getGroupOfBall(b.id) === grp) c++;
        }
        return c;
    }

    function countActiveObjectBalls() {
        let c = 0;
        for (let i = 1; i < balls.length; i++) {
            if (balls[i].active) c++;
        }
        return c;
    }

    function isLegalTargetForActor(ballId, actor) {
        if (ballId === 0) return false;
        if (gameMode === 'solo') return true;
        const grp = actor === 'player' ? playerGroup : aiGroup;
        if (!grp) {
            return ballId !== 8;
        }
        if (countActiveGroup(grp) === 0) {
            return ballId === 8;
        }
        return getGroupOfBall(ballId) === grp;
    }

    function isValidCuePlacement(lx, ly, restrictKitchen) {
        const maxAllowedX = restrictKitchen ? HEAD_X : (MAX_X - BALL_R - 1);
        if (lx < MIN_X + BALL_R + 1 || lx > maxAllowedX) return false;
        if (ly < MIN_Y + BALL_R + 1 || ly > MAX_Y - BALL_R - 1) return false;

        // Avoid pocket mouths
        for (let i = 0; i < POCKETS.length; i++) {
            const p = POCKETS[i];
            if (Math.hypot(lx - p.x, ly - p.y) < p.r + BALL_R + 4) return false;
        }

        // Avoid overlap with active object balls
        const minDist = BALL_R * 2 + 1.5;
        for (let i = 1; i < balls.length; i++) {
            const b = balls[i];
            if (!b.active) continue;
            if (Math.hypot(lx - b.x, ly - b.y) < minDist) return false;
        }
        return true;
    }

    function respawnCueBallCleanly(restrictKitchen) {
        const cue = balls[0];
        cue.vx = 0;
        cue.vy = 0;
        cue.spinVx = 0;
        cue.spinVy = 0;
        cue.sideSpin = 0;
        cue.active = true;

        const baseX = HEAD_X;
        const candidatesY = [CENTER_Y, CENTER_Y - 50, CENTER_Y + 50, CENTER_Y - 100, CENTER_Y + 100, MIN_Y + 50, MAX_Y - 50];
        for (let xOff = 0; xOff <= 200; xOff += 22) {
            const tx = restrictKitchen ? Math.max(MIN_X + BALL_R + 4, baseX - xOff) : (baseX + xOff);
            for (let j = 0; j < candidatesY.length; j++) {
                if (isValidCuePlacement(tx, candidatesY[j], restrictKitchen)) {
                    cue.x = tx;
                    cue.y = candidatesY[j];
                    return;
                }
            }
        }
        cue.x = HEAD_X;
        cue.y = CENTER_Y;
    }

    /* ----------------------------------------------------------------------
       7. SHOT EXECUTION & PHYSICS SUB-STEPPING
       ---------------------------------------------------------------------- */
    function executeShot(angle, powerNorm, spinX, spinY) {
        if (isSimulating || matchOver) return;
        const cue = balls[0];
        if (!cue.active) return;

        const p = Math.max(0.03, Math.min(1, powerNorm));
        const curvedP = 0.22 * p + 0.78 * p * p;
        const speed = curvedP * MAX_SHOT_SPEED;
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);

        cue.vx = dx * speed;
        cue.vy = dy * speed;
        // Longitudinal follow (-spinY > 0) or draw/backspin (-spinY < 0) stored for first contact
        const longSpin = -spinY * speed * 0.68;
        cue.spinVx = dx * longSpin;
        cue.spinVy = dy * longSpin;
        cue.sideSpin = spinX * 0.55;
        cue.spinArmed = true;

        shotFirstHitId = null;
        shotPocketedIds = [];
        shotCushionAfterContact = false;

        ballInHand = false;
        behindHeadstringOnly = false;
        pullPower = 0;
        syncPowerSliderUi(0);

        if (currentTurn === 'player') {
            playerShots++;
        }

        playSound('strike', p);
        isSimulating = true;
        lastTickTime = performance.now();
        requestRender();
    }

    function stepPhysics(dt) {
        let peakSpeed = 0;
        for (let i = 0; i < balls.length; i++) {
            if (balls[i].active) {
                const sp = Math.hypot(balls[i].vx, balls[i].vy);
                if (sp > peakSpeed) peakSpeed = sp;
            }
        }
        const SUBSTEPS = peakSpeed > 1150 ? 12 : (peakSpeed > 520 ? 7 : 4);
        const subDt = dt / SUBSTEPS;
        const dragPerSec = 0.68; // Lively tournament cloth glide
        const stopThreshold = 5.5;

        for (let s = 0; s < SUBSTEPS; s++) {
            // 1. Move & apply cloth friction
            for (let i = 0; i < balls.length; i++) {
                const b = balls[i];
                if (!b.active) continue;

                b.x += b.vx * subDt;
                b.y += b.vy * subDt;

                // Progressive follow/draw spin bite after cue ball hits object ball
                if (i === 0 && !b.spinArmed && (b.spinVx !== 0 || b.spinVy !== 0)) {
                    const transfer = Math.min(1, subDt * 6.5);
                    b.vx += b.spinVx * transfer;
                    b.vy += b.spinVy * transfer;
                    b.spinVx *= (1 - transfer);
                    b.spinVy *= (1 - transfer);
                    if (Math.hypot(b.spinVx, b.spinVy) < 4) {
                        b.spinVx = 0;
                        b.spinVy = 0;
                    }
                }

                const speed = Math.hypot(b.vx, b.vy);
                if (speed > 0) {
                    const decel = (speed * dragPerSec + 22) * subDt;
                    const nextSpeed = Math.max(0, speed - decel);
                    const ratio = nextSpeed / speed;
                    b.vx *= ratio;
                    b.vy *= ratio;
                }
            }

            // 2. Pocket capture check
            for (let i = 0; i < balls.length; i++) {
                const b = balls[i];
                if (!b.active) continue;
                for (let p = 0; p < POCKETS.length; p++) {
                    const pk = POCKETS[p];
                    const dist = Math.hypot(b.x - pk.x, b.y - pk.y);
                    if (dist < pk.r) {
                        b.active = false;
                        b.vx = 0;
                        b.vy = 0;
                        shotPocketedIds.push(b.id);
                        dropAnims.push({
                            id: b.id,
                            x: b.x * 0.4 + pk.x * 0.6,
                            y: b.y * 0.4 + pk.y * 0.6,
                            t: 0
                        });
                        playSound('pocket', 0.8);
                        break;
                    }
                }
            }

            // 3. Cushion bounces (skipping pocket mouth openings)
            for (let i = 0; i < balls.length; i++) {
                const b = balls[i];
                if (!b.active) continue;

                let nearMouth = false;
                for (let p = 0; p < POCKETS.length; p++) {
                    const pk = POCKETS[p];
                    if (Math.hypot(b.x - pk.x, b.y - pk.y) < pk.mouth) {
                        nearMouth = true;
                        break;
                    }
                }
                if (nearMouth) continue;

                let hitRail = false;
                const rest = 0.85;

                if (b.x < MIN_X + BALL_R) {
                    b.x = MIN_X + BALL_R;
                    if (b.vx < 0) {
                        const imp = Math.abs(b.vx);
                        b.vx = -b.vx * rest;
                        if (i === 0 && b.sideSpin) {
                            b.vy += b.sideSpin * imp * 0.35;
                            b.sideSpin *= 0.4;
                        }
                        hitRail = imp > 18;
                    }
                } else if (b.x > MAX_X - BALL_R) {
                    b.x = MAX_X - BALL_R;
                    if (b.vx > 0) {
                        const imp = Math.abs(b.vx);
                        b.vx = -b.vx * rest;
                        if (i === 0 && b.sideSpin) {
                            b.vy -= b.sideSpin * imp * 0.35;
                            b.sideSpin *= 0.4;
                        }
                        hitRail = imp > 18;
                    }
                }

                if (b.y < MIN_Y + BALL_R) {
                    b.y = MIN_Y + BALL_R;
                    if (b.vy < 0) {
                        const imp = Math.abs(b.vy);
                        b.vy = -b.vy * rest;
                        if (i === 0 && b.sideSpin) {
                            b.vx -= b.sideSpin * imp * 0.35;
                            b.sideSpin *= 0.4;
                        }
                        hitRail = imp > 18;
                    }
                } else if (b.y > MAX_Y - BALL_R) {
                    b.y = MAX_Y - BALL_R;
                    if (b.vy > 0) {
                        const imp = Math.abs(b.vy);
                        b.vy = -b.vy * rest;
                        if (i === 0 && b.sideSpin) {
                            b.vx += b.sideSpin * imp * 0.35;
                            b.sideSpin *= 0.4;
                        }
                        hitRail = imp > 18;
                    }
                }

                if (hitRail) {
                    if (shotFirstHitId !== null) shotCushionAfterContact = true;
                    playSound('cushion', Math.min(1, Math.hypot(b.vx, b.vy) / 500));
                }
            }

            // 4. High-Elasticity Multi-Pass Ball-Ball Collisions (Crisp Rack Break Shockwave)
            const minDist = BALL_R * 2;
            const minDistSq = minDist * minDist;

            for (let pass = 0; pass < 2; pass++) {
                for (let i = 0; i < balls.length; i++) {
                    const a = balls[i];
                    if (!a.active) continue;
                    for (let j = i + 1; j < balls.length; j++) {
                        const b = balls[j];
                        if (!b.active) continue;

                        const dx = b.x - a.x;
                        const dy = b.y - a.y;
                        const dSq = dx * dx + dy * dy;

                        if (dSq > 0 && dSq < minDistSq) {
                            const dist = Math.sqrt(dSq);
                            const nx = dx / dist;
                            const ny = dy / dist;

                            // Positional separation
                            const overlap = (minDist - dist) * 0.505;
                            a.x -= nx * overlap;
                            a.y -= ny * overlap;
                            b.x += nx * overlap;
                            b.y += ny * overlap;

                            // Record first ball struck by cue ball
                            if (a.id === 0 && shotFirstHitId === null) {
                                shotFirstHitId = b.id;
                            }
                            if (a.id === 0 && a.spinArmed) {
                                a.spinArmed = false;
                            }

                            // Relative normal velocity
                            const dvx = a.vx - b.vx;
                            const dvy = a.vy - b.vy;
                            const relVel = dvx * nx + dvy * ny;

                            if (relVel > 0) {
                                const impulse = relVel * 0.992;
                                a.vx -= impulse * nx;
                                a.vy -= impulse * ny;
                                b.vx += impulse * nx;
                                b.vy += impulse * ny;

                                if (pass === 0 && relVel > 18) {
                                    playSound('clack', Math.min(1, relVel / 850));
                                }
                            }
                        }
                    }
                }
            }
        }

        // Check if all balls have come to rest
        let anyMoving = false;
        for (let i = 0; i < balls.length; i++) {
            const b = balls[i];
            if (!b.active) continue;
            const sp = Math.hypot(b.vx, b.vy) + Math.hypot(b.spinVx || 0, b.spinVy || 0);
            if (sp > stopThreshold) {
                anyMoving = true;
            } else {
                b.vx = 0;
                b.vy = 0;
                b.spinVx = 0;
                b.spinVy = 0;
            }
        }

        if (!anyMoving) {
            isSimulating = false;
            onShotSettled();
        }
    }

    /* ----------------------------------------------------------------------
       8. TURN & RULE EVALUATION (8-BALL vs AI + SOLO MODE)
       ---------------------------------------------------------------------- */
    function onShotSettled() {
        const scratched = shotPocketedIds.includes(0);
        const sankEight = shotPocketedIds.includes(8);
        const objectPocketed = shotPocketedIds.filter((id) => id !== 0 && id !== 8);

        if (gameMode === 'solo') {
            resolveSoloShot(scratched, shotPocketedIds.filter((id) => id !== 0));
            return;
        }

        const actor = currentTurn;
        const actorGroup = actor === 'player' ? playerGroup : aiGroup;
        const wasBreak = isBreakShot;
        isBreakShot = false;

        // Track player stats
        if (actor === 'player') {
            const legalCount = objectPocketed.filter((id) => !actorGroup || getGroupOfBall(id) === actorGroup).length;
            playerPocketedTotal += legalCount + (sankEight && !scratched ? 1 : 0);
        }

        // Check 8-ball pocketed outcomes
        if (sankEight) {
            if (wasBreak) {
                // Spot 8-ball back on foot spot if pocketed on break
                spotEightBall();
            } else {
                const remainingForActor = actorGroup ? countActiveGroup(actorGroup) : 7;
                if (remainingForActor > 0) {
                    finishMatch(actor === 'player' ? 'lose_early8' : 'win_ai_err');
                    return;
                }
                if (scratched) {
                    finishMatch(actor === 'player' ? 'lose_scratch8' : 'win_ai_err');
                    return;
                }
                finishMatch(actor === 'player' ? 'win' : 'lose');
                return;
            }
        }

        // Evaluate Foul Conditions
        let isFoul = false;
        if (scratched) {
            isFoul = true;
            respawnCueBallCleanly(false);
        } else if (shotFirstHitId === null) {
            isFoul = true;
        } else if (actorGroup) {
            const needEight = countActiveGroup(actorGroup) === 0;
            if (needEight && shotFirstHitId !== 8) {
                isFoul = true;
            } else if (!needEight && getGroupOfBall(shotFirstHitId) !== actorGroup) {
                isFoul = true;
            }
        } else if (!wasBreak && shotFirstHitId === 8) {
            isFoul = true;
        }

        // Assign groups on open table if legal shot pockets solid/stripe after break
        let sankOwnBall = false;
        if (!isFoul && objectPocketed.length > 0) {
            if (!playerGroup && !wasBreak) {
                const firstGrp = getGroupOfBall(objectPocketed[0]);
                if (firstGrp) {
                    if (actor === 'player') {
                        playerGroup = firstGrp;
                        aiGroup = firstGrp === 'solids' ? 'stripes' : 'solids';
                    } else {
                        aiGroup = firstGrp;
                        playerGroup = firstGrp === 'solids' ? 'stripes' : 'solids';
                    }
                    sankOwnBall = true;
                }
            } else if (!playerGroup && wasBreak) {
                // Table remains open after break, actor keeps turn
                sankOwnBall = true;
            } else {
                const curGrp = actor === 'player' ? playerGroup : aiGroup;
                sankOwnBall = objectPocketed.some((id) => getGroupOfBall(id) === curGrp);
            }
        }

        if (actor === 'player') {
            if (!isFoul && sankOwnBall) {
                currentStreak += objectPocketed.length;
                if (currentStreak > maxStreak) maxStreak = currentStreak;
            } else {
                currentStreak = 0;
            }
        }

        if (isFoul) {
            currentTurn = actor === 'player' ? 'ai' : 'player';
            ballInHand = true;
            behindHeadstringOnly = false;
            statusIsFoul = currentTurn === 'ai';
            statusKey = currentTurn === 'player' ? 'st_ai_foul' : 'st_ai_turn';
        } else if (sankOwnBall) {
            statusIsFoul = false;
            statusKey = currentTurn === 'player' ? 'st_nice_shot' : 'st_ai_turn';
        } else {
            currentTurn = actor === 'player' ? 'ai' : 'player';
            statusIsFoul = false;
            statusKey = currentTurn === 'player' ? 'st_your_turn' : 'st_ai_turn';
        }

        resetCueSpin();
        updateHudDom();
        requestRender();

        if (currentTurn === 'ai' && !matchOver) {
            scheduleAiTurn();
        }
    }

    function spotEightBall() {
        const eight = getBall(8);
        if (!eight) return;
        eight.active = true;
        eight.vx = 0;
        eight.vy = 0;
        for (let off = 0; off < 180; off += 16) {
            const tx = Math.min(MAX_X - BALL_R - 4, FOOT_X + off);
            let clear = true;
            for (let i = 0; i < balls.length; i++) {
                if (balls[i].id !== 8 && balls[i].active && Math.hypot(balls[i].x - tx, balls[i].y - CENTER_Y) < BALL_R * 2.1) {
                    clear = false;
                    break;
                }
            }
            if (clear) {
                eight.x = tx;
                eight.y = CENTER_Y;
                return;
            }
        }
        eight.x = FOOT_X;
        eight.y = CENTER_Y;
    }

    function resolveSoloShot(scratched, pocketedObjs) {
        isBreakShot = false;
        if (scratched) {
            playerShots++; // +1 penalty stroke
            currentStreak = 0;
            respawnCueBallCleanly(false);
            ballInHand = true;
            behindHeadstringOnly = false;
            statusKey = 'st_solo_foul';
            statusIsFoul = true;
        } else {
            if (pocketedObjs.length > 0) {
                playerPocketedTotal += pocketedObjs.length;
                currentStreak += pocketedObjs.length;
                if (currentStreak > maxStreak) maxStreak = currentStreak;
                statusKey = 'st_nice_shot';
            } else {
                currentStreak = 0;
                statusKey = 'st_solo_turn';
            }
            statusIsFoul = false;
        }

        if (countActiveObjectBalls() === 0) {
            if (soloBestShots === 0 || playerShots < soloBestShots) {
                soloBestShots = playerShots;
                localStorage.setItem('fo_pool_solo_best', String(soloBestShots));
            }
            finishMatch('solo_clear');
            return;
        }

        resetCueSpin();
        updateHudDom();
        requestRender();
    }

    function finishMatch(outcome) {
        matchOver = true;
        const dict = I18N[lang];
        const overlay = document.getElementById('result-overlay');
        const tagEl = document.getElementById('res-tag');
        const titleEl = document.getElementById('res-title');
        const descEl = document.getElementById('res-desc');

        tagEl.textContent = dict.res_tag_end;
        if (outcome === 'win') {
            titleEl.textContent = dict.res_win_title;
            descEl.textContent = dict.res_win_desc;
        } else if (outcome === 'win_ai_err') {
            titleEl.textContent = dict.res_win_title;
            descEl.textContent = dict.res_win_ai_err;
        } else if (outcome === 'lose_early8') {
            titleEl.textContent = dict.res_lose_title;
            descEl.textContent = dict.res_lose_early8;
        } else if (outcome === 'lose_scratch8') {
            titleEl.textContent = dict.res_lose_title;
            descEl.textContent = dict.res_lose_scratch8;
        } else if (outcome === 'solo_clear') {
            titleEl.textContent = dict.res_solo_title;
            descEl.textContent = dict.res_solo_desc;
        } else {
            titleEl.textContent = dict.res_lose_title;
            descEl.textContent = dict.res_lose_desc;
        }

        document.getElementById('res-shots').textContent = String(playerShots);
        document.getElementById('res-pocketed').textContent = String(playerPocketedTotal);
        document.getElementById('res-streak').textContent = String(maxStreak);

        updateHudDom();
        overlay.hidden = false;
        requestRender();
    }

    /* ----------------------------------------------------------------------
       9. LIGHTWEIGHT GEOMETRIC AI OPPONENT (WITH SMOOTH CUE ANIMATION)
       ---------------------------------------------------------------------- */
    function isPathClearBetween(x0, y0, x1, y1, ignoreIdA, ignoreIdB) {
        const dx = x1 - x0;
        const dy = y1 - y0;
        const len = Math.hypot(dx, dy);
        if (len < 1) return true;
        const ux = dx / len;
        const uy = dy / len;
        const clearance = BALL_R * 2.02;

        for (let i = 0; i < balls.length; i++) {
            const b = balls[i];
            if (!b.active || b.id === ignoreIdA || b.id === ignoreIdB) continue;
            const vx = b.x - x0;
            const vy = b.y - y0;
            const proj = vx * ux + vy * uy;
            if (proj <= 0 || proj >= len) continue;
            const perpSq = (vx * vx + vy * vy) - proj * proj;
            if (perpSq < clearance * clearance) return false;
        }
        return true;
    }

    function scheduleAiTurn() {
        clearTimeout(aiTimerId);
        aiTimerId = setTimeout(() => {
            if (matchOver || currentTurn !== 'ai' || isSimulating) return;
            planAndAnimateAiShot();
        }, 650);
    }

    function planAndAnimateAiShot() {
        const cue = balls[0];

        // Gather legal target balls for AI
        const targets = [];
        for (let i = 1; i < balls.length; i++) {
            const b = balls[i];
            if (b.active && isLegalTargetForActor(b.id, 'ai')) {
                targets.push(b);
            }
        }
        if (targets.length === 0) return;

        // If AI has ball-in-hand, place cue ball at an advantageous clear spot
        if (ballInHand) {
            outerPlace:
            for (let t = 0; t < targets.length; t++) {
                const tb = targets[t];
                for (let p = 0; p < POCKETS.length; p++) {
                    const pk = POCKETS[p];
                    const toPkX = pk.x - tb.x;
                    const toPkY = pk.y - tb.y;
                    const dPk = Math.hypot(toPkX, toPkY) || 1;
                    const placeX = tb.x - (toPkX / dPk) * 125;
                    const placeY = tb.y - (toPkY / dPk) * 125;
                    if (
                        isValidCuePlacement(placeX, placeY, false) &&
                        isPathClearBetween(tb.x, tb.y, pk.x, pk.y, tb.id, 0)
                    ) {
                        cue.x = placeX;
                        cue.y = placeY;
                        break outerPlace;
                    }
                }
            }
            ballInHand = false;
        }

        // Evaluate candidate target-to-pocket ghost-ball shots
        let bestScore = -1e9;
        let bestAngle = 0;
        let bestPower = 0.58;

        for (let t = 0; t < targets.length; t++) {
            const tb = targets[t];
            for (let p = 0; p < POCKETS.length; p++) {
                const pk = POCKETS[p];
                // Aim slightly inside pocket mouth toward felt center
                const aimPx = pk.x + (LOGICAL_W * 0.5 - pk.x) * 0.04;
                const aimPy = pk.y + (LOGICAL_H * 0.5 - pk.y) * 0.04;
                const pDx = aimPx - tb.x;
                const pDy = aimPy - tb.y;
                const distToPocket = Math.hypot(pDx, pDy) || 1;
                const pUx = pDx / distToPocket;
                const pUy = pDy / distToPocket;

                // Ghost ball contact center
                const gx = tb.x - pUx * (BALL_R * 2);
                const gy = tb.y - pUy * (BALL_R * 2);

                if (gx < MIN_X + BALL_R || gx > MAX_X - BALL_R || gy < MIN_Y + BALL_R || gy > MAX_Y - BALL_R) {
                    continue;
                }

                const cDx = gx - cue.x;
                const cDy = gy - cue.y;
                const distCue = Math.hypot(cDx, cDy) || 1;
                const cUx = cDx / distCue;
                const cUy = cDy / distCue;

                const cutCos = cUx * pUx + cUy * pUy; // 1 = straight-in, 0 = 90 deg cut
                if (cutCos < 0.14) continue;

                const clearCue = isPathClearBetween(cue.x, cue.y, gx, gy, 0, tb.id);
                const clearObj = isPathClearBetween(tb.x, tb.y, aimPx, aimPy, tb.id, 0);
                if (!clearCue) continue;

                let shotQuality = cutCos * 120 - distCue * 0.08 - distToPocket * 0.11;
                if (!clearObj) shotQuality -= 140;

                if (shotQuality > bestScore) {
                    bestScore = shotQuality;
                    bestAngle = Math.atan2(cDy, cDx);
                    bestPower = Math.min(0.68, Math.max(0.28, 0.24 + (distCue + distToPocket) / 1850 + (1 - cutCos) * 0.16));
                }
            }
        }

        // Fallback: direct center hit on closest unobstructed legal ball
        if (bestScore < -50) {
            let fallbackBall = targets[0];
            let minD = 1e9;
            for (let i = 0; i < targets.length; i++) {
                const tb = targets[i];
                const d = Math.hypot(tb.x - cue.x, tb.y - cue.y);
                const clear = isPathClearBetween(cue.x, cue.y, tb.x, tb.y, 0, tb.id);
                const scoreD = clear ? d : d + 900;
                if (scoreD < minD) {
                    minD = scoreD;
                    fallbackBall = tb;
                }
            }
            bestAngle = Math.atan2(fallbackBall.y - cue.y, fallbackBall.x - cue.x);
            bestPower = 0.48;
        }

        // Skill-based angular jitter
        const maxJitter = aiDifficulty === 'pro' ? 0.007 : (aiDifficulty === 'normal' ? 0.022 : 0.052);
        const jitter = (Math.random() - 0.5) * 2 * maxJitter;

        // Normalize shortest angle interpolation
        let diff = (bestAngle + jitter) - aimAngle;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;

        aiAnim = {
            startAngle: aimAngle,
            deltaAngle: diff,
            targetPower: bestPower,
            elapsed: 0,
            duration: 0.72
        };
        lastTickTime = performance.now();
        requestRender();
    }

    /* ----------------------------------------------------------------------
       10. EXACT TRAJECTORY RAYCAST FOR TOGGLEABLE AIM ASSIST
       ---------------------------------------------------------------------- */
    function computeAimAssistRay() {
        const cue = balls[0];
        if (!cue || !cue.active) return null;

        const dx = Math.cos(aimAngle);
        const dy = Math.sin(aimAngle);

        // 1. Distance to cushion bounds (inset by BALL_R)
        let bestT = 2000;
        let hitBall = null;

        if (dx > 1e-6) bestT = Math.min(bestT, (MAX_X - BALL_R - cue.x) / dx);
        else if (dx < -1e-6) bestT = Math.min(bestT, (MIN_X + BALL_R - cue.x) / dx);

        if (dy > 1e-6) bestT = Math.min(bestT, (MAX_Y - BALL_R - cue.y) / dy);
        else if (dy < -1e-6) bestT = Math.min(bestT, (MIN_Y + BALL_R - cue.y) / dy);

        // 2. Earliest intersection with active object balls (circle sweep radius = 2 * BALL_R)
        const sumR = BALL_R * 2;
        const sumRSq = sumR * sumR;

        for (let i = 1; i < balls.length; i++) {
            const b = balls[i];
            if (!b.active) continue;
            const fx = b.x - cue.x;
            const fy = b.y - cue.y;
            const proj = fx * dx + fy * dy;
            if (proj <= 0) continue;
            const perpSq = (fx * fx + fy * fy) - proj * proj;
            if (perpSq >= sumRSq) continue;
            const thc = Math.sqrt(sumRSq - perpSq);
            const t0 = proj - thc;
            if (t0 > 0 && t0 < bestT) {
                bestT = t0;
                hitBall = b;
            }
        }

        const gx = cue.x + dx * bestT;
        const gy = cue.y + dy * bestT;

        return { gx, gy, hitBall, dx, dy };
    }

    /* ----------------------------------------------------------------------
       11. RENDERING (BALLS, AIM ASSIST, CUE STICK & POCKET ANIMS)
       ---------------------------------------------------------------------- */
    function renderScene() {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // 1. Blit Pre-Baked Static Table (1 GPU drawImage call)
        ctx.drawImage(staticTableCanvas, 0, 0);

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        // 2. Kitchen Guide Highlight during Break Ball-in-Hand
        if (!isSimulating && !matchOver && currentTurn === 'player' && ballInHand && behindHeadstringOnly) {
            const tl = logToScr(MIN_X, MIN_Y);
            const br = logToScr(HEAD_X, MAX_Y);
            const rx = Math.min(tl.x, br.x);
            const ry = Math.min(tl.y, br.y);
            const rw = Math.abs(br.x - tl.x);
            const rh = Math.abs(br.y - tl.y);
            ctx.fillStyle = 'rgba(255, 255, 255, 0.035)';
            ctx.fillRect(rx, ry, rw, rh);
        }

        // 3. Pocket Drop Shrink Animations
        for (let i = 0; i < dropAnims.length; i++) {
            const da = dropAnims[i];
            const sp = logToScr(da.x, da.y);
            const scale = Math.max(0.1, 1 - da.t);
            ctx.save();
            ctx.globalAlpha = Math.max(0, 1 - da.t);
            drawSingleBallScreen(sp.x, sp.y, BALL_R * scale, da.id);
            ctx.restore();
        }

        // 4. Active Billiard Balls (Drawn in Screen Space so Numbers are Always Upright!)
        for (let i = 0; i < balls.length; i++) {
            const b = balls[i];
            if (!b.active) continue;
            const sp = logToScr(b.x, b.y);
            drawSingleBallScreen(sp.x, sp.y, BALL_R, b.id);
        }

        // 5. Ball-in-Hand Draggable Halo on Cue Ball
        const cue = balls[0];
        if (!isSimulating && !matchOver && currentTurn === 'player' && ballInHand && cue.active) {
            const cs = logToScr(cue.x, cue.y);
            ctx.save();
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
            ctx.lineWidth = 1.5;
            ctx.setLineDash([4, 3]);
            ctx.beginPath();
            ctx.arc(cs.x, cs.y, BALL_R + 5.5, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
        }

        // 6. Toggleable Aim Assist & Cue Stick
        const showCue = !isSimulating && !matchOver && cue.active && (currentTurn === 'player' || aiAnim !== null);
        if (showCue) {
            if (aimAssistOn && currentTurn === 'player') {
                drawAimAssistOverlay(cue);
            }
            drawCueStickScreen(cue);
        }
    }

    function drawSingleBallScreen(sx, sy, r, id) {
        // Soft drop shadow
        ctx.fillStyle = 'rgba(0, 0, 0, 0.34)';
        ctx.beginPath();
        ctx.arc(sx + 2.2, sy + 2.8, r, 0, Math.PI * 2);
        ctx.fill();

        const isStripe = id >= 9 && id <= 15;
        const baseCol = BALL_COLORS[id] || '#f8fafc';

        ctx.save();
        ctx.beginPath();
        ctx.arc(sx, sy, r, 0, Math.PI * 2);
        ctx.clip();

        if (id === 0) {
            ctx.fillStyle = '#f8fafc';
            ctx.fillRect(sx - r, sy - r, r * 2, r * 2);
        } else if (isStripe) {
            // Ivory body + vivid center color band
            ctx.fillStyle = '#f5f5f4';
            ctx.fillRect(sx - r, sy - r, r * 2, r * 2);
            ctx.fillStyle = baseCol;
            ctx.fillRect(sx - r, sy - r * 0.54, r * 2, r * 1.08);
        } else {
            ctx.fillStyle = baseCol;
            ctx.fillRect(sx - r, sy - r, r * 2, r * 2);
        }

        // Number medallion (Always upright on both Desktop & Mobile!)
        if (id > 0 && r > 7) {
            ctx.fillStyle = 'rgba(255, 255, 255, 0.94)';
            ctx.beginPath();
            ctx.arc(sx, sy, r * 0.44, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#0f172a';
            ctx.font = `700 ${Math.round(r * 0.56)}px -apple-system, BlinkMacSystemFont, "Inter", sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(String(id), sx, sy + 0.4);
        }

        // Spherical specular shading & glossy top-left highlight
        const shadeGrad = ctx.createRadialGradient(
            sx - r * 0.32, sy - r * 0.32, r * 0.1,
            sx, sy, r
        );
        shadeGrad.addColorStop(0, 'rgba(255, 255, 255, 0.32)');
        shadeGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0)');
        shadeGrad.addColorStop(1, 'rgba(0, 0, 0, 0.34)');
        ctx.fillStyle = shadeGrad;
        ctx.fillRect(sx - r, sy - r, r * 2, r * 2);

        ctx.restore();
    }

    function drawAimAssistOverlay(cue) {
        const ray = computeAimAssistRay();
        if (!ray) return;

        const cScr = logToScr(cue.x, cue.y);
        const gScr = logToScr(ray.gx, ray.gy);
        const legal = !ray.hitBall || isLegalTargetForActor(ray.hitBall.id, 'player');

        ctx.save();
        // Primary dashed aim line
        ctx.strokeStyle = legal ? 'rgba(255, 255, 255, 0.62)' : 'rgba(239, 68, 68, 0.78)';
        ctx.lineWidth = 1.4;
        ctx.setLineDash([6, 5]);
        ctx.beginPath();
        ctx.moveTo(cScr.x, cScr.y);
        ctx.lineTo(gScr.x, gScr.y);
        ctx.stroke();

        // Ghost Ball Circle
        ctx.setLineDash([]);
        ctx.strokeStyle = legal ? 'rgba(255, 255, 255, 0.78)' : '#ef4444';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(gScr.x, gScr.y, BALL_R, 0, Math.PI * 2);
        ctx.stroke();

        // Post-impact target & cue ball deflection preview vectors
        if (ray.hitBall && legal) {
            const tb = ray.hitBall;
            const nx = (tb.x - ray.gx) / (BALL_R * 2);
            const ny = (tb.y - ray.gy) / (BALL_R * 2);
            const align = Math.max(0, ray.dx * nx + ray.dy * ny);

            // Target ball direction line
            const objLen = 34 + align * 95;
            const objEnd = logToScr(tb.x + nx * objLen, tb.y + ny * objLen);
            const tbScr = logToScr(tb.x, tb.y);

            ctx.strokeStyle = 'rgba(250, 204, 21, 0.85)';
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.moveTo(tbScr.x, tbScr.y);
            ctx.lineTo(objEnd.x, objEnd.y);
            ctx.stroke();

            // Cue ball tangent + follow/draw preview line
            const tx = ray.dx - align * nx - cueSpin.y * ray.dx * 0.42;
            const ty = ray.dy - align * ny - cueSpin.y * ray.dy * 0.42;
            const tLen = Math.hypot(tx, ty);
            if (tLen > 0.06) {
                const cueEnd = logToScr(
                    ray.gx + (tx / tLen) * 52,
                    ray.gy + (ty / tLen) * 52
                );
                ctx.strokeStyle = 'rgba(255, 255, 255, 0.48)';
                ctx.lineWidth = 1.3;
                ctx.beginPath();
                ctx.moveTo(gScr.x, gScr.y);
                ctx.lineTo(cueEnd.x, cueEnd.y);
                ctx.stroke();
            }
        }
        ctx.restore();
    }

    function drawCueStickScreen(cue) {
        const cScr = logToScr(cue.x, cue.y);
        const scrAngle = logAngleToScr(aimAngle);

        const pullPx = BALL_R + 7 + pullPower * 76;
        const cueLen = 255;

        ctx.save();
        ctx.translate(cScr.x, cScr.y);
        ctx.rotate(scrAngle + Math.PI); // Point backward behind cue ball

        // Cue shadow
        ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
        ctx.beginPath();
        ctx.moveTo(pullPx, 1.5);
        ctx.lineTo(pullPx + cueLen, 4.5);
        ctx.lineTo(pullPx + cueLen, 10.5);
        ctx.lineTo(pullPx, 5.5);
        ctx.closePath();
        ctx.fill();

        // Maple shaft
        ctx.fillStyle = '#d9b382';
        ctx.beginPath();
        ctx.moveTo(pullPx, -2.3);
        ctx.lineTo(pullPx + cueLen * 0.62, -3.5);
        ctx.lineTo(pullPx + cueLen * 0.62, 3.5);
        ctx.lineTo(pullPx, 2.3);
        ctx.closePath();
        ctx.fill();

        // Dark rosewood butt
        ctx.fillStyle = '#3b2114';
        ctx.beginPath();
        ctx.moveTo(pullPx + cueLen * 0.62, -3.5);
        ctx.lineTo(pullPx + cueLen, -4.6);
        ctx.lineTo(pullPx + cueLen, 4.6);
        ctx.lineTo(pullPx + cueLen * 0.62, 3.5);
        ctx.closePath();
        ctx.fill();

        // Brass collar ring & blue chalk tip
        ctx.fillStyle = '#d4a359';
        ctx.fillRect(pullPx + cueLen * 0.62 - 2, -3.5, 4, 7);
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(pullPx, -2.3, 4.5, 4.6);
        ctx.fillStyle = '#3b82f6';
        ctx.fillRect(pullPx - 2.2, -2.2, 2.4, 4.4);

        ctx.restore();
    }

    /* ----------------------------------------------------------------------
       12. EVENT-DRIVEN ANIMATION LOOP (HALTS AT 0% CPU WHEN IDLE)
       ---------------------------------------------------------------------- */
    function requestRender() {
        if (!rafPending) {
            rafPending = true;
            requestAnimationFrame(frameTick);
        }
    }

    function frameTick(now) {
        rafPending = false;
        const dt = Math.min(0.04, Math.max(0.001, (now - lastTickTime) * 0.001));
        lastTickTime = now;

        let keepRunning = false;

        if (isSimulating) {
            stepPhysics(dt);
            if (isSimulating) keepRunning = true;
        }

        if (dropAnims.length > 0) {
            for (let i = dropAnims.length - 1; i >= 0; i--) {
                dropAnims[i].t += dt * 4.2;
                if (dropAnims[i].t >= 1) dropAnims.splice(i, 1);
            }
            if (dropAnims.length > 0) keepRunning = true;
        }

        if (aiAnim) {
            aiAnim.elapsed += dt;
            const p = Math.min(1, aiAnim.elapsed / aiAnim.duration);
            if (p < 0.58) {
                const k = p / 0.58;
                const ease = k * (2 - k);
                aimAngle = aiAnim.startAngle + aiAnim.deltaAngle * ease;
                pullPower = 0;
            } else {
                aimAngle = aiAnim.startAngle + aiAnim.deltaAngle;
                const k = (p - 0.58) / 0.42;
                pullPower = aiAnim.targetPower * k;
            }
            syncPowerSliderUi(pullPower);

            if (p >= 1) {
                const fireAngle = aiAnim.startAngle + aiAnim.deltaAngle;
                const firePower = aiAnim.targetPower;
                aiAnim = null;
                executeShot(fireAngle, firePower, 0, 0);
                keepRunning = true;
            } else {
                keepRunning = true;
            }
        }

        renderScene();

        if (keepRunning) {
            requestRender();
        }
    }

    /* ----------------------------------------------------------------------
       13. INPUTS: TABLE AIM / DRAG-SHOOT, BALL-IN-HAND, SPIN & POWER SLIDER
       ---------------------------------------------------------------------- */
    let tableInteraction = null; // null | 'place_cue' | 'desktop_pull' | 'touch_aim'
    let dragStartLog = { x: 0, y: 0 };
    let touchPrevAngle = 0;

    function canPlayerAct() {
        return !isSimulating && !matchOver && currentTurn === 'player' && !aiAnim;
    }

    // Desktop Mouse on Table
    canvas.addEventListener('mousemove', (e) => {
        if (!canPlayerAct()) return;
        const pt = clientToLogical(e.clientX, e.clientY);
        const cue = balls[0];

        if (tableInteraction === 'place_cue') {
            if (isValidCuePlacement(pt.x, pt.y, behindHeadstringOnly)) {
                cue.x = pt.x;
                cue.y = pt.y;
                requestRender();
            }
            return;
        }

        if (tableInteraction === 'desktop_pull') {
            const backX = -Math.cos(aimAngle);
            const backY = -Math.sin(aimAngle);
            const pullDist = (pt.x - dragStartLog.x) * backX + (pt.y - dragStartLog.y) * backY;
            pullPower = Math.max(0, Math.min(1, pullDist / 120));
            syncPowerSliderUi(pullPower);
            requestRender();
            return;
        }

        // Hover aiming (Shift key = 5x fine precision)
        const targetAng = Math.atan2(pt.y - cue.y, pt.x - cue.x);
        if (e.shiftKey) {
            let diff = targetAng - aimAngle;
            while (diff > Math.PI) diff -= Math.PI * 2;
            while (diff < -Math.PI) diff += Math.PI * 2;
            aimAngle += diff * 0.18;
        } else {
            aimAngle = targetAng;
        }
        requestRender();
    });

    canvas.addEventListener('mousedown', (e) => {
        if (e.button !== 0 || !canPlayerAct()) return;
        ensureAudio();
        const pt = clientToLogical(e.clientX, e.clientY);
        const cue = balls[0];

        if (ballInHand && Math.hypot(pt.x - cue.x, pt.y - cue.y) <= BALL_R * 2.1) {
            tableInteraction = 'place_cue';
            return;
        }

        tableInteraction = 'desktop_pull';
        dragStartLog = pt;
        pullPower = 0;
        syncPowerSliderUi(0);
        requestRender();
    });

    window.addEventListener('mouseup', () => {
        if (tableInteraction === 'desktop_pull') {
            const p = pullPower;
            tableInteraction = null;
            if (p >= 0.04 && canPlayerAct()) {
                executeShot(aimAngle, p, cueSpin.x, cueSpin.y);
            } else {
                pullPower = 0;
                syncPowerSliderUi(0);
                requestRender();
            }
        } else if (tableInteraction === 'place_cue') {
            tableInteraction = null;
            requestRender();
        }
    });

    // Touch Aiming & Cue Ball Placement on Table (Zero-Jump Angular Tracking)
    let activeTableTouchId = null;

    canvas.addEventListener('touchstart', (e) => {
        if (!canPlayerAct() || activeTableTouchId !== null) return;
        e.preventDefault();
        ensureAudio();
        const t = e.changedTouches[0];
        activeTableTouchId = t.identifier;
        const pt = clientToLogical(t.clientX, t.clientY);
        const cue = balls[0];

        if (ballInHand && Math.hypot(pt.x - cue.x, pt.y - cue.y) <= BALL_R * 2.8) {
            tableInteraction = 'place_cue';
        } else {
            tableInteraction = 'touch_aim';
            touchPrevAngle = Math.atan2(pt.y - cue.y, pt.x - cue.x);
        }
    }, { passive: false });

    canvas.addEventListener('touchmove', (e) => {
        if (activeTableTouchId === null || !canPlayerAct()) return;
        for (let i = 0; i < e.changedTouches.length; i++) {
            const t = e.changedTouches[i];
            if (t.identifier !== activeTableTouchId) continue;
            e.preventDefault();
            const pt = clientToLogical(t.clientX, t.clientY);
            const cue = balls[0];

            if (tableInteraction === 'place_cue') {
                if (isValidCuePlacement(pt.x, pt.y, behindHeadstringOnly)) {
                    cue.x = pt.x;
                    cue.y = pt.y;
                    requestRender();
                }
            } else if (tableInteraction === 'touch_aim') {
                const curAng = Math.atan2(pt.y - cue.y, pt.x - cue.x);
                let delta = curAng - touchPrevAngle;
                while (delta > Math.PI) delta -= Math.PI * 2;
                while (delta < -Math.PI) delta += Math.PI * 2;
                touchPrevAngle = curAng;
                // Slightly damped rotation when finger is close to cue ball for fine control
                const dist = Math.hypot(pt.x - cue.x, pt.y - cue.y);
                const sens = dist < 95 ? 0.55 : 0.88;
                aimAngle += delta * sens;
                requestRender();
            }
            break;
        }
    }, { passive: false });

    const endTableTouch = (e) => {
        if (activeTableTouchId === null) return;
        for (let i = 0; i < e.changedTouches.length; i++) {
            if (e.changedTouches[i].identifier === activeTableTouchId) {
                activeTableTouchId = null;
                tableInteraction = null;
                break;
            }
        }
    };
    canvas.addEventListener('touchend', endTableTouch);
    canvas.addEventListener('touchcancel', endTableTouch);

    // Keyboard Fine Aiming (Arrow Keys) & Spacebar Shot
    window.addEventListener('keydown', (e) => {
        if (!canPlayerAct()) return;
        const step = e.shiftKey ? 0.005 : 0.025;
        if (e.code === 'ArrowLeft') {
            aimAngle -= step;
            requestRender();
        } else if (e.code === 'ArrowRight') {
            aimAngle += step;
            requestRender();
        }
    });

    // Side Power Cue Slider (Mouse + Touch)
    const powerTrack = document.getElementById('power-track');
    const powerFill = document.getElementById('power-fill');
    const powerStick = document.getElementById('power-cue-stick');
    const powerPct = document.getElementById('power-pct');

    function syncPowerSliderUi(p) {
        const pct = Math.round(p * 100);
        if (powerPct) powerPct.textContent = pct + '%';
        if (powerFill) powerFill.style.height = pct + '%';
        if (powerStick) powerStick.style.top = (10 + p * 54) + 'px';
    }

    function initPowerSlider() {
        let draggingSlider = false;
        let sliderStartY = 0;
        let sliderTouchId = null;

        const updateFromY = (clientY) => {
            const rect = powerTrack.getBoundingClientRect();
            const maxTravel = Math.max(54, (rect.height - 24) * 0.72);
            const p = Math.max(0, Math.min(1, (clientY - sliderStartY) / maxTravel));
            pullPower = p;
            syncPowerSliderUi(p);
            requestRender();
        };

        const releaseSlider = () => {
            if (!draggingSlider) return;
            draggingSlider = false;
            const p = pullPower;
            if (p >= 0.04 && canPlayerAct()) {
                executeShot(aimAngle, p, cueSpin.x, cueSpin.y);
            } else {
                pullPower = 0;
                syncPowerSliderUi(0);
                requestRender();
            }
        };

        powerTrack.addEventListener('mousedown', (e) => {
            if (e.button !== 0 || !canPlayerAct()) return;
            e.preventDefault();
            ensureAudio();
            draggingSlider = true;
            sliderStartY = e.clientY;
            updateFromY(e.clientY);
        });

        window.addEventListener('mousemove', (e) => {
            if (draggingSlider && sliderTouchId === null) updateFromY(e.clientY);
        });

        window.addEventListener('mouseup', () => {
            if (draggingSlider && sliderTouchId === null) releaseSlider();
        });

        powerTrack.addEventListener('touchstart', (e) => {
            if (!canPlayerAct() || sliderTouchId !== null) return;
            e.preventDefault();
            ensureAudio();
            const t = e.changedTouches[0];
            sliderTouchId = t.identifier;
            draggingSlider = true;
            sliderStartY = t.clientY;
            updateFromY(t.clientY);
        }, { passive: false });

        powerTrack.addEventListener('touchmove', (e) => {
            if (sliderTouchId === null) return;
            for (let i = 0; i < e.changedTouches.length; i++) {
                const t = e.changedTouches[i];
                if (t.identifier === sliderTouchId) {
                    e.preventDefault();
                    updateFromY(t.clientY);
                    break;
                }
            }
        }, { passive: false });

        const endSliderTouch = (e) => {
            if (sliderTouchId === null) return;
            for (let i = 0; i < e.changedTouches.length; i++) {
                if (e.changedTouches[i].identifier === sliderTouchId) {
                    sliderTouchId = null;
                    releaseSlider();
                    break;
                }
            }
        };
        powerTrack.addEventListener('touchend', endSliderTouch);
        powerTrack.addEventListener('touchcancel', endSliderTouch);
    }

    // Cue Ball Spin Pad (Follow / Draw / Side English)
    const spinPad = document.getElementById('spin-pad');
    const spinDot = document.getElementById('spin-dot');

    function syncSpinUi() {
        if (!spinDot) return;
        const pctX = 50 + cueSpin.x * 34;
        const pctY = 50 + cueSpin.y * 34;
        spinDot.style.left = pctX + '%';
        spinDot.style.top = pctY + '%';
    }

    window.resetCueSpin = function () {
        cueSpin.x = 0;
        cueSpin.y = 0;
        syncSpinUi();
        requestRender();
    };

    function initSpinPad() {
        let spinActive = false;

        const setFromPoint = (clientX, clientY) => {
            const rect = spinPad.getBoundingClientRect();
            const cx = rect.left + rect.width * 0.5;
            const cy = rect.top + rect.height * 0.5;
            const maxR = rect.width * 0.38;
            let dx = (clientX - cx) / maxR;
            let dy = (clientY - cy) / maxR;
            const len = Math.hypot(dx, dy);
            if (len > 1) {
                dx /= len;
                dy /= len;
            }
            cueSpin.x = dx;
            cueSpin.y = dy;
            syncSpinUi();
            requestRender();
        };

        spinPad.addEventListener('mousedown', (e) => {
            if (!canPlayerAct()) return;
            spinActive = true;
            setFromPoint(e.clientX, e.clientY);
        });
        window.addEventListener('mousemove', (e) => {
            if (spinActive) setFromPoint(e.clientX, e.clientY);
        });
        window.addEventListener('mouseup', () => { spinActive = false; });

        spinPad.addEventListener('touchstart', (e) => {
            if (!canPlayerAct()) return;
            e.preventDefault();
            const t = e.changedTouches[0];
            setFromPoint(t.clientX, t.clientY);
        }, { passive: false });

        spinPad.addEventListener('touchmove', (e) => {
            if (!canPlayerAct()) return;
            e.preventDefault();
            const t = e.changedTouches[0];
            setFromPoint(t.clientX, t.clientY);
        }, { passive: false });
    }

    /* ----------------------------------------------------------------------
       14. HUD & TOP BAR CONTROLS
       ---------------------------------------------------------------------- */
    function renderMiniGroupBalls(container, grp) {
        if (!container) return;
        if (!grp) {
            let placeholders = '';
            for (let i = 0; i < 7; i++) {
                placeholders += '<span class="mini-ball-placeholder"></span>';
            }
            container.innerHTML = placeholders;
            return;
        }
        const start = grp === 'solids' ? 1 : 9;
        let html = '';
        for (let id = start; id < start + 7; id++) {
            const b = getBall(id);
            const active = b && b.active;
            const col = BALL_COLORS[id];
            const bg = id >= 9
                ? `linear-gradient(180deg, #f5f5f4 22%, ${col} 22%, ${col} 78%, #f5f5f4 78%)`
                : col;
            const fg = (id === 1 || id >= 9) ? '#0f172a' : '#ffffff';
            html += `<span class="mini-ball${active ? '' : ' is-pocketed'}" style="background:${bg};color:${fg}">${id}</span>`;
        }
        container.innerHTML = html;
    }

    function formatGroupLabel(grp) {
        const dict = I18N[lang];
        if (!grp) return dict.grp_open;
        if (countActiveGroup(grp) === 0) return dict.grp_eight;
        return grp === 'solids' ? dict.grp_solids : dict.grp_stripes;
    }

    function updateHudDom() {
        const dict = I18N[lang];
        const aiRow = document.getElementById('hud-ai-row');
        const soloRow = document.getElementById('hud-solo-row');

        document.querySelectorAll('.b-seg-btn[data-mode]').forEach((btn) => {
            btn.classList.toggle('active', btn.getAttribute('data-mode') === gameMode);
        });

        // Aim Assist Button
        const aimBtn = document.getElementById('aim-toggle-btn');
        const aimLbl = document.getElementById('aim-toggle-label');
        if (aimBtn && aimLbl) {
            aimBtn.classList.toggle('is-on', aimAssistOn);
            aimLbl.textContent = aimAssistOn ? dict.aim_on : dict.aim_off;
        }

        // Mute Button
        const muteLbl = document.getElementById('mute-label');
        if (muteLbl) muteLbl.textContent = isMuted ? dict.sfx_off : dict.sfx_on;

        // Felt Dots
        document.querySelectorAll('.felt-dot').forEach((d) => {
            d.classList.toggle('active', d.getAttribute('data-felt') === feltName);
        });

        if (gameMode === 'ai') {
            aiRow.hidden = false;
            soloRow.hidden = true;

            document.getElementById('card-player').classList.toggle('is-turn', currentTurn === 'player' && !matchOver);
            document.getElementById('card-ai').classList.toggle('is-turn', currentTurn === 'ai' && !matchOver);

            document.getElementById('p1-group-tag').textContent = formatGroupLabel(playerGroup);
            document.getElementById('p2-group-tag').textContent = formatGroupLabel(aiGroup);

            const diffBtn = document.getElementById('ai-diff-btn');
            if (diffBtn) {
                diffBtn.textContent = aiDifficulty === 'pro' ? dict.ai_pro : (aiDifficulty === 'easy' ? dict.ai_easy : dict.ai_normal);
            }

            renderMiniGroupBalls(document.getElementById('p1-balls'), playerGroup);
            renderMiniGroupBalls(document.getElementById('p2-balls'), aiGroup);

            const stPill = document.getElementById('status-pill');
            if (stPill) {
                stPill.textContent = dict[statusKey] || dict.st_your_turn;
                stPill.classList.toggle('is-foul', statusIsFoul);
            }
        } else {
            aiRow.hidden = true;
            soloRow.hidden = false;

            document.getElementById('solo-left-val').textContent = String(countActiveObjectBalls());
            document.getElementById('solo-shots-val').textContent = String(playerShots);
            document.getElementById('solo-streak-val').textContent = String(currentStreak);
            document.getElementById('solo-best-val').textContent = soloBestShots > 0 ? String(soloBestShots) : '—';

            const soloPill = document.getElementById('solo-status-pill');
            if (soloPill) {
                soloPill.textContent = dict[statusKey] || dict.st_solo_turn;
                soloPill.classList.toggle('is-foul', statusIsFoul);
            }
        }
    }

    function applyTranslations() {
        const dict = I18N[lang];
        document.documentElement.lang = lang;
        document.querySelectorAll('.b-lang-btn').forEach((b) => {
            b.classList.toggle('active', b.getAttribute('data-lang') === lang);
        });
        document.querySelectorAll('[data-i18n]').forEach((el) => {
            const k = el.getAttribute('data-i18n');
            if (dict[k]) el.textContent = dict[k];
        });
        updateHudDom();
    }

    /* Exposed Global Actions */
    window.setPoolLang = function (nextLang) {
        if (!I18N[nextLang]) return;
        lang = nextLang;
        localStorage.setItem('fo_lang', lang);
        applyTranslations();
    };

    window.setPoolMode = function (mode) {
        if (mode !== 'ai' && mode !== 'solo') return;
        if (mode === gameMode) return;
        gameMode = mode;
        localStorage.setItem('fo_pool_mode', mode);
        setupRack();
    };

    window.toggleAimAssist = function () {
        aimAssistOn = !aimAssistOn;
        localStorage.setItem('fo_pool_aim', aimAssistOn ? '1' : '0');
        updateHudDom();
        requestRender();
    };

    window.setFeltTheme = function (theme) {
        if (!FELT_THEMES[theme]) return;
        feltName = theme;
        localStorage.setItem('fo_pool_felt', theme);
        updateHudDom();
        updateLayoutAndBakeTable();
    };

    window.cycleAiDifficulty = function () {
        aiDifficulty = aiDifficulty === 'easy' ? 'normal' : (aiDifficulty === 'normal' ? 'pro' : 'easy');
        localStorage.setItem('fo_pool_ai', aiDifficulty);
        updateHudDom();
    };

    window.togglePoolMute = function () {
        isMuted = !isMuted;
        localStorage.setItem('fo_pool_mute', isMuted ? '1' : '0');
        updateHudDom();
    };

    window.togglePoolFullscreen = function () {
        const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
        const fsLbl = document.getElementById('fs-label');
        if (fsEl) {
            if (document.exitFullscreen) document.exitFullscreen().catch(() => {});
            else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
            if (fsLbl) fsLbl.textContent = '[ ]';
        } else {
            const root = document.documentElement;
            if (root.requestFullscreen) root.requestFullscreen().catch(() => {});
            else if (root.webkitRequestFullscreen) {
                try { root.webkitRequestFullscreen(); } catch (_) {}
            }
            if (fsLbl) fsLbl.textContent = '><';
        }
    };

    document.addEventListener('fullscreenchange', () => {
        const fsLbl = document.getElementById('fs-label');
        if (fsLbl) fsLbl.textContent = document.fullscreenElement ? '><' : '[ ]';
        setTimeout(updateLayoutAndBakeTable, 60);
    });

    window.startNewRack = function () {
        setupRack();
    };

    /* ----------------------------------------------------------------------
       15. INITIALIZATION & RESIZE OBSERVER
       ---------------------------------------------------------------------- */
    initPowerSlider();
    initSpinPad();
    applyTranslations();
    setupRack();
    updateLayoutAndBakeTable();

    if (typeof ResizeObserver === 'function') {
        const ro = new ResizeObserver(() => {
            updateLayoutAndBakeTable();
        });
        ro.observe(tableStage);
    } else {
        window.addEventListener('resize', updateLayoutAndBakeTable, { passive: true });
    }
})();
