/* ==========================================================================
   BASTION TD — ISOMETRIC PIXEL-ART TOWER DEFENSE
   - Large 27x27 random map (2-3 roads) with pan / zoom camera + minimap
   - Economy: stable +2 coin/s, multiplied by workers sent to forests, mines, ponds
   - Fixed build pads · tower merge (level-up + hybrids) · card bar with cooldowns
   - Procedural Web Audio (no files) with separate KILL SFX switch
   ========================================================================== */
(function () {
    'use strict';

    /* ----------------------------------------------------------------------
       1. i18n
       ---------------------------------------------------------------------- */
    const I18N = {
        en: {
            btn_back: 'Games', btn_pause: 'Pause', btn_resume: 'Resume', btn_newmap: 'New Map', btn_send: 'Send Now',
            lbl_wave: 'WAVE', lbl_keep: 'KEEP', lbl_coins: 'COINS', lbl_next: 'NEXT', lbl_kills: 'KILLS', lbl_best: 'BEST', lbl_workers: 'WORKERS',
            sfx_on: 'SFX: ON', sfx_off: 'SFX: OFF', kill_on: 'KILL SFX: ON', kill_off: 'KILL SFX: OFF',
            card_worker: 'Worker', card_gunner: 'Gunner', card_mortar: 'Mortar', card_frost: 'Frost',
            card_air: 'Airstrike', card_drop: 'Shock Drop', card_mines: 'Minefield', card_guard: 'Garrison',
            sub_worker: 'Gathers coins', sub_gunner: 'Rapid fire', sub_mortar: 'Area blast', sub_frost: 'Slows foes',
            sub_air: 'Air · bombs', sub_drop: 'Air · stun', sub_mines: 'Ground · mines', sub_guard: 'Ground · troops',
            tn_G: 'Gunner Turret', tn_M: 'Mortar Battery', tn_F: 'Frost Tower',
            tn_FL: 'Flak Cannon', tn_SN: 'Sniper Nest', tn_SG: 'Siege Howitzer',
            lv: 'Lv', tp_tip: 'Drag onto another tower to merge.', btn_sell: 'Sell',
            hint_idle: 'Drag the map to look around. Drag cards onto pads; send workers to forests, mines and ponds.',
            hint_pick: 'Card selected — tap a pad, node or target on the map.',
            hint_place: 'Release to build',
            hint_merge: 'Release to merge → {0}',
            hint_move: 'Release to move tower',
            hint_nomerge: 'Cannot merge: levels must match (or incompatible types)',
            hint_nopad: 'Drop on a stone pad',
            hint_path: 'Drop closer to a road',
            hint_area: 'Release to deploy',
            hint_node: 'Drop on a forest, mine or fishing pond',
            hint_full: 'This spot is full (4/4)',
            hint_worker: 'Release to send worker',
            hint_poor: 'Not enough coins',
            hint_cd: 'Card is recharging',
            menu_title: 'BASTION TD',
            menu_desc: 'Defend the central keep on a huge random map with 2–3 roads. Income is a steady +2 coins/s — send workers to forests, mines and fishing ponds to multiply it. Drag the map to explore, drag cards onto pads, merge towers into hybrids and call one-shot air and ground support.',
            paused_title: 'PAUSED', paused_desc: 'Game paused.',
            over_title: 'KEEP DESTROYED', over_desc: 'Your keep fell on wave {0}.',
            btn_start: 'Start Defense', btn_again: 'New Map'
        },
        tr: {
            btn_back: 'Oyunlar', btn_pause: 'Duraklat', btn_resume: 'Devam', btn_newmap: 'Yeni Harita', btn_send: 'Şimdi Gönder',
            lbl_wave: 'DALGA', lbl_keep: 'KALE', lbl_coins: 'ALTIN', lbl_next: 'SONRAKİ', lbl_kills: 'ÖLDÜRME', lbl_best: 'REKOR', lbl_workers: 'İŞÇİ',
            sfx_on: 'SES: AÇIK', sfx_off: 'SES: KAPALI', kill_on: 'ÖLÜM SESİ: AÇIK', kill_off: 'ÖLÜM SESİ: KAPALI',
            card_worker: 'İşçi', card_gunner: 'Nişancı', card_mortar: 'Havan', card_frost: 'Buz',
            card_air: 'Hava Saldırısı', card_drop: 'Şok Paketi', card_mines: 'Mayın Hattı', card_guard: 'Muhafız',
            sub_worker: 'Altın toplar', sub_gunner: 'Seri atış', sub_mortar: 'Alan hasarı', sub_frost: 'Yavaşlatır',
            sub_air: 'Hava · bomba', sub_drop: 'Hava · sersem', sub_mines: 'Kara · mayın', sub_guard: 'Kara · birlik',
            tn_G: 'Nişancı Kulesi', tn_M: 'Havan Bataryası', tn_F: 'Buz Kulesi',
            tn_FL: 'Flak Topu', tn_SN: 'Keskin Nişancı', tn_SG: 'Kuşatma Havanı',
            lv: 'Sv', tp_tip: 'Birleştirmek için başka bir kulenin üstüne sürükleyin.', btn_sell: 'Sat',
            hint_idle: 'Etrafa bakmak için haritayı sürükleyin. Kartları yuvalara sürükleyin; işçileri orman, maden ve göllere gönderin.',
            hint_pick: 'Kart seçildi — haritada bir yuvaya, kaynağa veya hedefe dokunun.',
            hint_place: 'İnşa etmek için bırakın',
            hint_merge: 'Birleştirmek için bırakın → {0}',
            hint_move: 'Kuleyi taşımak için bırakın',
            hint_nomerge: 'Birleşemez: seviyeler eşit olmalı (veya uyumsuz tür)',
            hint_nopad: 'Taş bir yuvanın üstüne bırakın',
            hint_path: 'Bir yola daha yakın bırakın',
            hint_area: 'Konuşlandırmak için bırakın',
            hint_node: 'Orman, maden veya balık gölünün üstüne bırakın',
            hint_full: 'Bu nokta dolu (4/4)',
            hint_worker: 'İşçiyi göndermek için bırakın',
            hint_poor: 'Yeterli altın yok',
            hint_cd: 'Kart yeniden doluyor',
            menu_title: 'BASTION TD',
            menu_desc: '2–3 yollu dev bir rastgele haritada merkezdeki kaleyi savunun. Gelir sabit saniyede +2 altındır — çarpanı artırmak için işçileri orman, maden ve balık göllerine gönderin. Haritayı sürükleyerek gezin, kartları yuvalara sürükleyin, kuleleri melezlere dönüştürün ve tek kullanımlık hava / kara desteği çağırın.',
            paused_title: 'DURAKLATILDI', paused_desc: 'Oyun duraklatıldı.',
            over_title: 'KALE YIKILDI', over_desc: 'Kaleniz {0}. dalgada düştü.',
            btn_start: 'Savunmayı Başlat', btn_again: 'Yeni Harita'
        }
    };

    let lang = localStorage.getItem('fo_lang') === 'tr' ? 'tr' : 'en';
    function T(k) {
        let s = (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k;
        for (let i = 1; i < arguments.length; i++) s = s.replace('{' + (i - 1) + '}', arguments[i]);
        return s;
    }

    /* ----------------------------------------------------------------------
       2. CONSTANTS, CANVAS, CAMERA & PIXEL HELPERS
       ---------------------------------------------------------------------- */
    const N = 27, CEN = 13, OX = N * 16, OY = 60;
    const WW = N * 32, WH = OY + N * 16 + 24;          // playable world size in pixels
    const GX0 = 672, GY0 = 360, OUT = 24;              // outlands offscreen margin
    const ZOOM_MAX = 3.5;
    let zoomScale = 2, zoomAuto = true;
    let stageW = 480, stageH = 300;
    let VW = 480, VH = 300, camX = 0, camY = 0;        // view size (logical px) and camera

    const $ = (id) => document.getElementById(id);
    const canvas = $('td-canvas');
    const ctx = canvas.getContext('2d', { alpha: false });
    ctx.imageSmoothingEnabled = false;
    const groundCv = document.createElement('canvas');
    groundCv.width = WW + GX0 * 2; groundCv.height = WH + GY0 * 2;
    const gctx = groundCv.getContext('2d');

    let C = ctx; // current drawing context (swapped for icons / ground bake)

    const ix = (gx, gy) => OX + (gx - gy) * 16;
    const iy = (gx, gy) => OY + (gx + gy) * 8;
    const toGrid = (x, y) => {
        const u = (x - OX) / 16, v = (y - OY) / 8;
        return { x: (u + v) / 2, y: (v - u) / 2 };
    };
    const inPlaza = (x, y) => Math.abs(x - CEN) <= 1 && Math.abs(y - CEN) <= 1;
    const key = (x, y) => y * N + x;
    const KEEPX = ix(CEN + 0.5, CEN + 0.5), KEEPY = iy(CEN + 0.5, CEN + 0.5);

    function R(x, y, w, h, c) { C.fillStyle = c; C.fillRect(Math.round(x), Math.round(y), w, h); }

    function diamond(cx, cy, col) {
        C.fillStyle = col;
        for (let t = 0; t < 16; t++) {
            const hf = (t < 8 ? t + 1 : 16 - t) * 2;
            C.fillRect(cx - hf, cy - 8 + t, hf * 2, 1);
        }
    }

    function isoBlock(cx, cy, hw, h, cT, cL, cR) {
        const hh = hw >> 1, ty = cy - h;
        C.fillStyle = cL;
        for (let i = 0; i < hw; i++) C.fillRect(cx - hw + i, ty + (i >> 1), 1, h);
        C.fillStyle = cR;
        for (let i = 0; i < hw; i++) C.fillRect(cx + i, ty + hh - ((i + 1) >> 1), 1, h);
        C.fillStyle = cT;
        for (let t = 0; t < hh * 2; t++) {
            const hf = (t < hh ? t + 1 : hh * 2 - t) * 2;
            C.fillRect(cx - hf, ty - hh + t, hf * 2, 1);
        }
    }

    function pxLine(x0, y0, x1, y1, c, th) {
        const dx = x1 - x0, dy = y1 - y0;
        const n = Math.max(1, Math.ceil(Math.max(Math.abs(dx), Math.abs(dy))));
        C.fillStyle = c;
        const o = th > 1 ? -(th >> 1) : 0;
        for (let s = 0; s <= n; s++) {
            C.fillRect(Math.round(x0 + dx * s / n) + o, Math.round(y0 + dy * s / n) + o, th, th);
        }
    }

    function pxEllipse(cx, cy, rx, ry, c, dashed) {
        C.fillStyle = c;
        const step = 1 / Math.max(rx, ry, 1);
        let k = 0;
        for (let a = 0; a < Math.PI * 2; a += step, k++) {
            if (dashed && ((k >> 2) & 1)) continue;
            C.fillRect(Math.round(cx + Math.cos(a) * rx), Math.round(cy + Math.sin(a) * ry), 1, 1);
        }
    }
    const rangeEllipse = (gx, gy, r, c, dashed) => pxEllipse(Math.round(ix(gx, gy)), Math.round(iy(gx, gy)), r * 22.6, r * 11.3, c, dashed);

    let rngState = 1, mapSeed = 1;
    function rng() {
        rngState = (rngState + 0x6D2B79F5) | 0;
        let t = Math.imul(rngState ^ (rngState >>> 15), 1 | rngState);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
    function cellHash(x, y) {
        let h = (Math.imul(x, 374761393) + Math.imul(y, 668265263) + mapSeed) | 0;
        h = Math.imul(h ^ (h >>> 13), 1274126177);
        return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
    }
    function outNoise(x, y) {
        const xi = Math.floor(x), yi = Math.floor(y);
        const xf = x - xi, yf = y - yi;
        const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
        const a = cellHash(xi, yi), b = cellHash(xi + 1, yi);
        const c = cellHash(xi, yi + 1), d = cellHash(xi + 1, yi + 1);
        return (a * (1 - u) + b * u) * (1 - v) + (c * (1 - u) + d * u) * v;
    }
    function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

    /* ----------------------------------------------------------------------
       3. GAME DATA
       ---------------------------------------------------------------------- */
    const STAT = {
        G:  [{ d: 7, r: 3.2, R: 3.2 }, { d: 13, r: 3.8, R: 3.5 }, { d: 22, r: 4.6, R: 3.9 }],
        M:  [{ d: 30, r: 0.65, R: 3.8, sp: 1.1 }, { d: 58, r: 0.7, R: 4.1, sp: 1.25 }, { d: 105, r: 0.8, R: 4.5, sp: 1.4 }],
        F:  [{ d: 3, r: 1.3, R: 3.0, slow: 0.40, st: 1.4 }, { d: 6, r: 1.5, R: 3.3, slow: 0.52, st: 1.7 }, { d: 10, r: 1.8, R: 3.6, slow: 0.62, st: 2.0 }],
        FL: [{ d: 12, r: 2.2, R: 3.6, sp: 0.75 }, { d: 22, r: 2.6, R: 3.9, sp: 0.85 }, { d: 38, r: 3.1, R: 4.3, sp: 0.95 }],
        SN: [{ d: 85, r: 0.55, R: 6.2, stun: 0.35 }, { d: 160, r: 0.62, R: 6.9, stun: 0.45 }, { d: 300, r: 0.7, R: 7.6, stun: 0.6 }],
        SG: [{ d: 55, r: 0.5, R: 4.4, sp: 1.3, cr: 3.5, cs: 0.35, cd: 10 }, { d: 105, r: 0.55, R: 4.8, sp: 1.45, cr: 4.2, cs: 0.42, cd: 16 }, { d: 190, r: 0.6, R: 5.2, sp: 1.6, cr: 5, cs: 0.5, cd: 24 }]
    };
    const HYB = { GM: 'FL', FG: 'SN', FM: 'SG' };

    // Roads are long on the big map, so units move faster than before.
    const ET = {
        scout:  { hp: 38,  spd: 1.9, rew: 3,  keep: 4,  atk: 6 },
        raider: { hp: 26,  spd: 3.4, rew: 3,  keep: 4,  atk: 5 },
        heavy:  { hp: 150, spd: 1.2, rew: 7,  keep: 10, atk: 16 },
        boss:   { hp: 820, spd: 0.9, rew: 60, keep: 40, atk: 30 }
    };

    // Resource nodes: income multiplier added per assigned worker.
    const RES = {
        forest: { mult: 0.35, tunic: '#7a4b2b', load: '#8b5a2b' },
        mine:   { mult: 0.60, tunic: '#6b7280', load: '#facc15' },
        fish:   { mult: 0.45, tunic: '#3b82f6', load: '#7dd3fc' }
    };
    const BASE_INCOME = 2;
    const SLOT = [[-1.15, 0.2], [0.2, -1.15], [1.2, 0.2], [0.2, 1.2]];

    const CARDS = [
        { id: 'worker', kind: 'worker', cost: 30, cd: 0 },
        { id: 'gunner', kind: 'tower', type: 'G', cost: 50, cd: 0 },
        { id: 'mortar', kind: 'tower', type: 'M', cost: 90, cd: 0 },
        { id: 'frost',  kind: 'tower', type: 'F', cost: 70, cd: 0 },
        { id: 'air',    kind: 'support', sup: 'air',   cost: 120, cd: 45, r: 2.2 },
        { id: 'drop',   kind: 'support', sup: 'drop',  cost: 90,  cd: 40, r: 2.4 },
        { id: 'mines',  kind: 'support', sup: 'mines', cost: 80,  cd: 35 },
        { id: 'guard',  kind: 'support', sup: 'guard', cost: 100, cd: 50 }
    ];
    const CARD_BY_ID = {};
    CARDS.forEach((c) => { CARD_BY_ID[c.id] = c; });
    const costOf = (c) => (c.kind === 'worker' ? 30 + 6 * G.workers.length : c.cost);

    function mergeResult(a, b) {
        if (a.lvl !== b.lvl) return null;
        if (a.type === b.type) return a.lvl >= 3 ? null : { type: a.type, lvl: a.lvl + 1 };
        const bases = 'GMF';
        if (bases.indexOf(a.type) < 0 || bases.indexOf(b.type) < 0) return null;
        const k = [a.type, b.type].sort().join('');
        return HYB[k] ? { type: HYB[k], lvl: a.lvl } : null;
    }

    /* ----------------------------------------------------------------------
       4. AUDIO (procedural, limiter + separate kill switch)
       ---------------------------------------------------------------------- */
    let ac = null, master = null;
    let sfxOn = localStorage.getItem('fo_td_sfx') !== '0';
    let killOn = localStorage.getItem('fo_td_kill') !== '0';
    const lastSfx = {};
    const GAP = { shot: 60, kill: 90, boom: 80, hit: 100, pick: 30 };

    function audio() {
        if (!sfxOn) return null;
        if (!ac) {
            const AC = window.AudioContext || window.webkitAudioContext;
            if (!AC) return null;
            ac = new AC();
            master = ac.createGain();
            master.gain.value = 0.7;
            const comp = ac.createDynamicsCompressor();
            master.connect(comp);
            comp.connect(ac.destination);
        }
        if (ac.state === 'suspended') ac.resume();
        return ac;
    }

    function tone(f1, f2, dur, type, vol, delay) {
        const t0 = ac.currentTime + (delay || 0);
        const o = ac.createOscillator();
        const g = ac.createGain();
        o.type = type;
        o.frequency.setValueAtTime(f1, t0);
        o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t0 + dur);
        g.gain.setValueAtTime(vol, t0);
        g.gain.exponentialRampToValueAtTime(0.0008, t0 + dur);
        o.connect(g); g.connect(master);
        o.start(t0); o.stop(t0 + dur + 0.02);
    }

    function sfx(name, sub) {
        if (!audio()) return;
        const gap = GAP[name];
        if (gap) {
            const n = performance.now();
            if (n - (lastSfx[name] || 0) < gap) return;
            lastSfx[name] = n;
        }
        switch (name) {
            case 'pick': tone(520, 700, 0.06, 'triangle', 0.06); break;
            case 'drop': tone(190, 90, 0.09, 'sine', 0.12); tone(820, 560, 0.04, 'square', 0.025, 0.01); break;
            case 'merge': tone(520, 520, 0.08, 'triangle', 0.08); tone(780, 780, 0.12, 'triangle', 0.08, 0.08); break;
            case 'error': tone(150, 105, 0.12, 'sawtooth', 0.04); break;
            case 'wave': tone(200, 320, 0.4, 'triangle', 0.06); break;
            case 'keephit': tone(95, 50, 0.22, 'sawtooth', 0.09); break;
            case 'sell': tone(700, 420, 0.08, 'triangle', 0.05); break;
            case 'boom': tone(150, 40, 0.22, 'sine', 0.1); break;
            case 'whistle': tone(1300, 380, 0.85, 'sine', 0.04); break;
            case 'hire': tone(430, 430, 0.07, 'triangle', 0.07); tone(640, 640, 0.1, 'triangle', 0.07, 0.07); break;
            case 'shot':
                if (sub === 'G') tone(300, 150, 0.04, 'square', 0.014);
                else if (sub === 'M') tone(120, 60, 0.1, 'sine', 0.04);
                else if (sub === 'F') tone(1100, 800, 0.05, 'sine', 0.014);
                else if (sub === 'SN') tone(500, 90, 0.1, 'sawtooth', 0.03);
                else tone(240, 110, 0.07, 'square', 0.02);
                break;
            case 'kill': if (killOn) tone(420, 190, 0.05, 'triangle', 0.035); break;
            default: break;
        }
    }

    /* ----------------------------------------------------------------------
       5. PROCEDURAL MAP (2–3 random roads + resource nodes)
       ---------------------------------------------------------------------- */
    const DIRS = [[1, 0], [0, 1], [-1, 0], [0, -1]];
    const ENTRY = [1, 2, 3, 0];
    const PAD_MAX = 28;
    let map = null;

    function startOn(side) {
        const v = 2 + Math.floor(rng() * (N - 4));
        if (side === 0) return [v, 0];
        if (side === 1) return [N - 1, v];
        if (side === 2) return [v, N - 1];
        return [0, v];
    }

    function nearOther(x, y, occ) {
        for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) if (occ.has(key(x + dx, y + dy))) return true;
        return false;
    }

    function walk(start, occ, side) {
        const cells = [start];
        const own = new Set([key(start[0], start[1])]);
        let cx = start[0], cy = start[1], dir = ENTRY[side];
        for (let step = 0; step < 170; step++) {
            if (inPlaza(cx, cy)) return cells;
            const cand = [];
            let tot = 0;
            for (let d = 0; d < 4; d++) {
                if (d === ((dir + 2) & 3)) continue;
                const nx = cx + DIRS[d][0], ny = cy + DIRS[d][1];
                if (nx < 0 || ny < 0 || nx >= N || ny >= N) continue;
                const kk = key(nx, ny);
                if (own.has(kk) || occ.has(kk)) continue;
                if (!inPlaza(nx, ny) && nearOther(nx, ny, occ)) continue;
                let touch = false;
                for (let e = 0; e < 4; e++) {
                    const ax = nx + DIRS[e][0], ay = ny + DIRS[e][1];
                    if ((ax !== cx || ay !== cy) && own.has(key(ax, ay))) { touch = true; break; }
                }
                if (touch) continue;
                const before = Math.abs(cx - CEN) + Math.abs(cy - CEN);
                const after = Math.abs(nx - CEN) + Math.abs(ny - CEN);
                let w = after < before ? 2.2 : 0.7;
                if (d !== dir) w *= 1.35;
                cand.push([d, nx, ny, w]);
                tot += w;
            }
            if (!cand.length) return null;
            let pick = rng() * tot, ch = cand[cand.length - 1];
            for (let i = 0; i < cand.length; i++) { pick -= cand[i][3]; if (pick <= 0) { ch = cand[i]; break; } }
            dir = ch[0]; cx = ch[1]; cy = ch[2];
            own.add(key(cx, cy));
            cells.push([cx, cy]);
        }
        return null;
    }

    function genMap() {
        for (let attempt = 0; attempt < 500; attempt++) {
            const k = rng() < 0.45 ? 2 : 3;
            const sides = shuffle([0, 1, 2, 3]);
            const occ = new Map();
            const list = [];
            let ok = true;
            for (let i = 0; i < k; i++) {
                const st = startOn(sides[i]);
                if (nearOther(st[0], st[1], occ)) { ok = false; break; }
                const cells = walk(st, occ, sides[i]);
                if (!cells || cells.length < 24) { ok = false; break; }
                cells.forEach((c) => occ.set(key(c[0], c[1]), i));
                list.push(cells);
            }
            if (ok) return buildMap(list);
        }
        const a = [], b = [];
        for (let y = 0; y <= CEN - 1; y++) a.push([CEN, y]);
        for (let x = N - 1; x >= CEN + 1; x--) b.push([x, CEN]);
        return buildMap([a, b]);
    }

    function okey(x, y) { return (y + 64) * 256 + (x + 64); }

    function buildMap(lists) {
        const outRoadSet = new Set();
        const outCampSet = new Set();
        const outProps = [];
        const bakedProps = [];
        const camps = [];

        const paths = lists.map((cells) => {
            const s = cells[0];
            let ox = 0, oy = 0, lx = 0, ly = 0;
            if (s[1] === 0) { oy = -1; lx = 1; }
            else if (s[0] === N - 1) { ox = 1; ly = 1; }
            else if (s[1] === N - 1) { oy = 1; lx = 1; }
            else { ox = -1; ly = 1; }

            const bx = s[0] + 0.5, by = s[1] + 0.5;
            const cpos = (u, v) => ({ gx: bx + ox * u + lx * v, gy: by + oy * u + ly * v });

            for (let u = 1; u <= 7; u++) outRoadSet.add(okey(s[0] + ox * u, s[1] + oy * u));
            const ccx = s[0] + ox * 3, ccy = s[1] + oy * 3;
            for (let dx = -3; dx <= 3; dx++) for (let dy = -3; dy <= 3; dy++) {
                const tx = ccx + dx, ty = ccy + dy;
                if (tx >= 0 && tx < N && ty >= 0 && ty < N) continue;
                if (Math.hypot(dx, dy) <= 2.85) outCampSet.add(okey(tx, ty));
            }
            camps.push({ bx, by, ox, oy, lx, ly, cx: bx + ox * 3, cy: by + oy * 3 });

            // Frontier gate pillars & war banners flanking the road entrance
            [-1.12, 1.12].forEach((v) => {
                const gp = cpos(0.32, v);
                outProps.push({ gx: gp.gx, gy: gp.gy, kind: 'pillar', v: 0, z: gp.gx + gp.gy });
            });
            [-1.4, 1.4].forEach((v) => {
                const bp = cpos(0.95, v);
                outProps.push({ gx: bp.gx, gy: bp.gy, kind: 'banner', v: 0, z: bp.gx + bp.gy });
            });
            [-1.85, 1.85].forEach((v) => {
                const sp = cpos(1.65, v);
                outProps.push({ gx: sp.gx, gy: sp.gy, kind: 'spikes', v: 0, z: sp.gx + sp.gy });
            });

            // Siege war tents, flickering campfire & supply crates around the camp clearing
            const sideFlip = rng() < 0.5 ? 1 : -1;
            const t1 = cpos(2.75, -2.15 * sideFlip), t2 = cpos(3.05, 2.2 * sideFlip), t3 = cpos(4.45, -1.55 * sideFlip);
            outProps.push({ gx: t1.gx, gy: t1.gy, kind: 'tent', v: 0, z: t1.gx + t1.gy });
            outProps.push({ gx: t2.gx, gy: t2.gy, kind: 'tent', v: 1, z: t2.gx + t2.gy });
            outProps.push({ gx: t3.gx, gy: t3.gy, kind: 'tent', v: 2, z: t3.gx + t3.gy });

            const fp = cpos(2.3, 1.55 * sideFlip);
            outProps.push({ gx: fp.gx, gy: fp.gy, kind: 'fire', v: 0, seed: rng() * 10, z: fp.gx + fp.gy });
            const c1 = cpos(2.35, -1.45 * sideFlip), c2 = cpos(3.95, 1.65 * sideFlip);
            outProps.push({ gx: c1.gx, gy: c1.gy, kind: 'crates', v: 0, z: c1.gx + c1.gy });
            outProps.push({ gx: c2.gx, gy: c2.gy, kind: 'crates', v: 1, z: c2.gx + c2.gy });

            const pts = [[bx + ox * 2.6, by + oy * 2.6]];
            cells.forEach((c) => pts.push([c[0] + 0.5, c[1] + 0.5]));
            pts.push([CEN + 0.5, CEN + 0.5]);
            const cum = [0];
            for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
            return { cells, pts, cum, len: cum[cum.length - 1] };
        });

        // Populate Outlands wilderness props (dark pine woods, craggy mountain ridges, snags)
        const nearCampOrRoad = (gx, gy) => {
            for (let i = 0; i < camps.length; i++) {
                const cp = camps[i];
                if (Math.hypot(gx - cp.cx, gy - cp.cy) < 3.45) return true;
                const dx = gx - cp.bx, dy = gy - cp.by;
                const u = dx * cp.ox + dy * cp.oy, v = Math.abs(dx * cp.lx + dy * cp.ly);
                if (u >= -0.5 && u <= 8.2 && v < 1.55) return true;
            }
            return false;
        };

        for (let gx = -OUT; gx < N + OUT; gx++) {
            for (let gy = -OUT; gy < N + OUT; gy++) {
                if (gx >= 0 && gx < N && gy >= 0 && gy < N) continue;
                const sx = ix(gx + 0.5, gy + 0.5), sy = iy(gx + 0.5, gy + 0.5);
                if (sx < -GX0 - 32 || sx > WW + GX0 + 32 || sy < -GY0 - 24 || sy > WH + GY0 + 48) continue;
                const pgx = gx + 0.5, pgy = gy + 0.5;
                if (nearCampOrRoad(pgx, pgy)) continue;
                const dOut = Math.max(0, -gx, gx - (N - 1), -gy, gy - (N - 1));
                const bn = outNoise(gx * 0.19, gy * 0.19);
                if (bn < 0.22 && dOut >= 3) continue; // dark frontier bog / ravine water
                const fn = outNoise(gx * 0.14 + 41, gy * 0.14 + 29);
                const h = cellHash(gx * 3 + 17, gy * 5 + 31);
                let kind = null, v = Math.floor(cellHash(gx + 91, gy + 47) * 3);
                if (bn > 0.67) {
                    if (h < (dOut >= 2 ? 0.36 : 0.22)) kind = (h < 0.22 && dOut >= 2) ? 'crag' : 'outrock';
                } else {
                    const dens = fn > 0.38 ? 0.44 : 0.13;
                    if (h < dens) {
                        const r2 = cellHash(gx * 7 + 3, gy * 11 + 5);
                        kind = r2 < 0.84 ? 'outtree' : (r2 < 0.94 ? 'outrock' : 'snag');
                    }
                }
                if (!kind) continue;
                const prop = { gx: pgx, gy: pgy, kind, v, z: pgx + pgy };
                if (dOut <= 2) outProps.push(prop);
                else bakedProps.push(prop);
            }
        }
        bakedProps.sort((a, b) => a.z - b.z);
        const pathSet = new Set();
        const pathNear = new Set();
        paths.forEach((p) => p.cells.forEach((c) => {
            pathSet.add(key(c[0], c[1]));
            for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) pathNear.add(key(c[0] + dx, c[1] + dy));
        }));

        // Build pads: round-robin over the roads so every road is covered
        const perPath = paths.map((p) => {
            const list = [];
            for (let x = 0; x < N; x++) for (let y = 0; y < N; y++) {
                if (pathSet.has(key(x, y)) || inPlaza(x, y)) continue;
                let s = 0;
                p.cells.forEach((c) => { if (Math.hypot(c[0] - x, c[1] - y) <= 2.9) s++; });
                if (s >= 3) list.push({ gx: x, gy: y, s: s + rng() * 1.5 });
            }
            list.sort((a, b) => b.s - a.s);
            return list;
        });
        const pads = [];
        const idx = paths.map(() => 0);
        let progress = true;
        while (pads.length < PAD_MAX && progress) {
            progress = false;
            for (let pi = 0; pi < paths.length && pads.length < PAD_MAX; pi++) {
                while (idx[pi] < perPath[pi].length) {
                    const c = perPath[pi][idx[pi]++];
                    if (pads.every((p) => Math.max(Math.abs(p.gx - c.gx), Math.abs(p.gy - c.gy)) >= 2)) {
                        pads.push({ gx: c.gx, gy: c.gy, tower: null });
                        progress = true;
                        break;
                    }
                }
            }
        }

        const padKeys = new Set(pads.map((p) => key(p.gx, p.gy)));
        const padNear = new Set();
        const hide = new Set();
        pads.forEach((p) => {
            for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) padNear.add(key(p.gx + dx, p.gy + dy));
            hide.add(key(p.gx + 1, p.gy)); hide.add(key(p.gx, p.gy + 1)); hide.add(key(p.gx + 1, p.gy + 1));
        });

        // Resource nodes (2x2 blocks away from roads and pads)
        const blocked = (x, y) => x < 1 || y < 1 || x >= N - 1 || y >= N - 1 || pathNear.has(key(x, y)) || padNear.has(key(x, y)) || inPlaza(x, y);
        const nodes = [];
        const nodeCell = new Map();
        const nodeNear = new Set();
        ['forest', 'forest', 'forest', 'mine', 'mine', 'fish', 'fish'].forEach((type) => {
            const passes = [[5, 12, 5], [4, 15, 4], [3, 22, 3], [0, 40, 2]];
            for (let pi = 0; pi < passes.length; pi++) {
                const mn = passes[pi][0], mx = passes[pi][1], sep = passes[pi][2];
                let placed = false;
                for (let tries = 0; tries < 500; tries++) {
                    const x = 2 + Math.floor(rng() * (N - 5)), y = 2 + Math.floor(rng() * (N - 5));
                    if (blocked(x, y) || blocked(x + 1, y) || blocked(x, y + 1) || blocked(x + 1, y + 1)) continue;
                    if (nodeNear.has(key(x, y)) || nodeNear.has(key(x + 1, y)) || nodeNear.has(key(x, y + 1)) || nodeNear.has(key(x + 1, y + 1))) continue;
                    const gx = x + 1, gy = y + 1;
                    const d = Math.hypot(gx - CEN - 0.5, gy - CEN - 0.5);
                    if (d < mn || d > mx) continue;
                    if (nodes.some((o) => Math.hypot(o.gx - gx, o.gy - gy) < sep)) continue;
                    const nd = { type, gx, gy, workers: 0, cap: 4, cells: [[x, y], [x + 1, y], [x, y + 1], [x + 1, y + 1]] };
                    nd.cells.forEach((c) => {
                        nodeCell.set(key(c[0], c[1]), type);
                        for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) nodeNear.add(key(c[0] + dx, c[1] + dy));
                    });
                    nodes.push(nd);
                    placed = true;
                    break;
                }
                if (placed) break;
            }
        });

        const decos = [];
        for (let x = 0; x < N; x++) for (let y = 0; y < N; y++) {
            const k = key(x, y);
            if (pathSet.has(k) || padKeys.has(k) || hide.has(k) || nodeNear.has(k) || inPlaza(x, y)) continue;
            if (rng() < 0.17) decos.push({ gx: x, gy: y, kind: rng() < 0.68 ? 'tree' : 'rock', v: Math.floor(rng() * 3), z: x + y + 1 });
        }
        return { paths, pathSet, pads, decos, nodes, nodeCell, outRoadSet, outCampSet, outProps, bakedProps, camps };
    }

    function posAt(p, d, o) {
        d = Math.max(0, Math.min(p.len, d));
        let i = 1;
        while (i < p.cum.length - 1 && p.cum[i] < d) i++;
        const a = p.pts[i - 1], b = p.pts[i];
        const sl = (p.cum[i] - p.cum[i - 1]) || 1;
        const t = (d - p.cum[i - 1]) / sl;
        o.x = a[0] + (b[0] - a[0]) * t;
        o.y = a[1] + (b[1] - a[1]) * t;
        return o;
    }

    function nearestOnPaths(x, y) {
        let best = { dist: 1e9, pi: -1, d: 0, x: 0, y: 0 };
        map.paths.forEach((p, pi) => {
            for (let i = 1; i < p.pts.length; i++) {
                const a = p.pts[i - 1], b = p.pts[i];
                const abx = b[0] - a[0], aby = b[1] - a[1];
                const l2 = abx * abx + aby * aby || 1;
                let t = ((x - a[0]) * abx + (y - a[1]) * aby) / l2;
                t = Math.max(0, Math.min(1, t));
                const px = a[0] + abx * t, py = a[1] + aby * t;
                const dd = Math.hypot(x - px, y - py);
                if (dd < best.dist) best = { dist: dd, pi, d: p.cum[i - 1] + t * Math.sqrt(l2), x: px, y: py };
            }
        });
        return best;
    }

    /* ----------------------------------------------------------------------
       6. GROUND BAKE & MINIMAP BAKE
       ---------------------------------------------------------------------- */
    const MMS = 0.125;
    const mm = $('minimap');
    const mctx = mm.getContext('2d');
    mm.width = Math.ceil(WW * MMS); mm.height = Math.ceil(WH * MMS);
    const mmStatic = document.createElement('canvas');
    mmStatic.width = mm.width; mmStatic.height = mm.height;

    function tileKind(gx, gy) {
        if (inPlaza(gx, gy)) return 'plaza';
        if (map.pathSet.has(key(gx, gy))) return 'path';
        const nc = map.nodeCell.get(key(gx, gy));
        return nc || 'grass';
    }

    function outTileKind(gx, gy) {
        const ok = okey(gx, gy);
        if (map.outRoadSet.has(ok)) return 'outRoad';
        if (map.outCampSet.has(ok)) return 'outCamp';
        const dOut = Math.max(0, -gx, gx - (N - 1), -gy, gy - (N - 1));
        const bn = outNoise(gx * 0.19, gy * 0.19);
        if (bn < 0.22 && dOut >= 3) return 'outBog';
        if (bn > 0.67) return 'outRock';
        return dOut <= 3 ? 'outNear' : (dOut <= 8 ? 'outMid' : 'outFar');
    }

    function bakeGround() {
        C = gctx;
        gctx.imageSmoothingEnabled = false;
        gctx.setTransform(1, 0, 0, 1, 0, 0);
        C.fillStyle = '#0e141c';
        C.fillRect(0, 0, groundCv.width, groundCv.height);
        gctx.setTransform(1, 0, 0, 1, GX0, GY0);

        const PAL = {
            plaza:   [['#8e96a6', '#9aa2b2'], '#7d8594', '#b2bac8'],
            path:    [['#b08650', '#b98f56'], '#8a6a3c', '#d0a566'],
            fish:    [['#2f6fa8', '#3578b5'], '#254f7a', '#6fb3e8'],
            forest:  [['#3a6b2b', '#356428'], '#2a5220', '#4a8038'],
            mine:    [['#7a7168', '#857b70'], '#5a524a', '#a39a8f'],
            grass:   [['#487d38', '#4e853c'], '#3d6e2f', '#62994a'],
            outRoad: [['#785a3a', '#6e5235'], '#574028', '#8f6c47'],
            outCamp: [['#46372b', '#403227'], '#31261d', '#5c4838'],
            outBog:  [['#172d3d', '#1a3244'], '#11222f', '#25465e'],
            outRock: [['#29303b', '#252c36'], '#1c222b', '#384150'],
            outNear: [['#264027', '#233b24'], '#1b2f1c', '#315032'],
            outMid:  [['#1d3221', '#1a2d1e'], '#142418', '#26402a'],
            outFar:  [['#15251b', '#132118'], '#0e1912', '#1d3124']
        };

        // 1. Outlands ground tiles (surrounding darkened wilderness, roads & siege camp clearings)
        const sMin = -2 * OUT, sMax = 2 * (N + OUT - 1);
        for (let s = sMin; s <= sMax; s++) {
            const x0 = Math.max(-OUT, s - (N + OUT - 1)), x1 = Math.min(N + OUT - 1, s + OUT);
            for (let gx = x0; gx <= x1; gx++) {
                const gy = s - gx;
                if (gx >= 0 && gx < N && gy >= 0 && gy < N) continue;
                const cx = ix(gx + 0.5, gy + 0.5), cy = iy(gx + 0.5, gy + 0.5);
                if (cx < -GX0 - 18 || cx > WW + GX0 + 18 || cy < -GY0 - 10 || cy > WH + GY0 + 10) continue;
                const tk = outTileKind(gx, gy);
                const p = PAL[tk];
                diamond(cx, cy, p[0][(gx + gy) & 1]);
                for (let i = 0; i < 4; i++) {
                    const h1 = cellHash(gx * 13 + i * 7, gy * 17 + i * 5);
                    const h2 = cellHash(gx * 19 + i * 3, gy * 23 + i * 11);
                    const t = Math.floor(h1 * 16);
                    const hf = (t < 8 ? t + 1 : 16 - t) * 2;
                    C.fillStyle = h2 < 0.5 ? p[1] : p[2];
                    C.fillRect(cx - hf + Math.floor(h2 * hf * 2), cy - 8 + t, 1, 1);
                }
            }
        }

        // 2. Playable 27x27 battlefield plateau tiles
        for (let s = 0; s <= 2 * N - 2; s++) {
            for (let gx = 0; gx < N; gx++) {
                const gy = s - gx;
                if (gy < 0 || gy >= N) continue;
                const cx = ix(gx + 0.5, gy + 0.5), cy = iy(gx + 0.5, gy + 0.5);
                const p = PAL[tileKind(gx, gy)];
                diamond(cx, cy, p[0][(gx + gy) & 1]);
                for (let i = 0; i < 6; i++) {
                    const t = Math.floor(rng() * 16);
                    const hf = (t < 8 ? t + 1 : 16 - t) * 2;
                    C.fillStyle = rng() < 0.5 ? p[1] : p[2];
                    C.fillRect(cx - hf + Math.floor(rng() * hf * 2), cy - 8 + t, 1, 1);
                }
            }
        }

        // 3. Frontier perimeter curb (back edges) & stone-earth embankment (front edges, open at road gates)
        for (let i = 0; i < N; i++) {
            if (!map.pathSet.has(key(i, 0))) {
                const cx = ix(i + 0.5, 0.5), cy = iy(i + 0.5, 0.5);
                pxLine(cx, cy - 8, cx + 15, cy - 1, '#5b6659', 1);
            }
            if (!map.pathSet.has(key(0, i))) {
                const cx = ix(0.5, i + 0.5), cy = iy(0.5, i + 0.5);
                pxLine(cx - 15, cy - 1, cx, cy - 8, '#687365', 1);
            }
            if (!map.pathSet.has(key(i, N - 1))) {
                const cx = ix(i + 0.5, N - 0.5), cy = iy(i + 0.5, N - 0.5);
                for (let k = 0; k < 16; k++) {
                    const yy = cy + (k >> 1);
                    C.fillStyle = '#36612a'; C.fillRect(cx - 16 + k, yy, 1, 1);
                    C.fillStyle = (k & 1) ? '#634c33' : '#57422c'; C.fillRect(cx - 16 + k, yy + 1, 1, 5);
                    C.fillStyle = ((k >> 2) & 1) ? '#3c4350' : '#313742'; C.fillRect(cx - 16 + k, yy + 6, 1, 3);
                    C.fillStyle = 'rgba(0,0,0,0.34)'; C.fillRect(cx - 16 + k, yy + 9, 1, 2);
                }
            }
            if (!map.pathSet.has(key(N - 1, i))) {
                const cx = ix(N - 0.5, i + 0.5), cy = iy(N - 0.5, i + 0.5);
                for (let k = 0; k < 16; k++) {
                    const top = cy + 8 - ((k + 1) >> 1);
                    C.fillStyle = '#315826'; C.fillRect(cx + k, top, 1, 1);
                    C.fillStyle = (k & 1) ? '#4f3c28' : '#453423'; C.fillRect(cx + k, top + 1, 1, 5);
                    C.fillStyle = ((k >> 2) & 1) ? '#2f3540' : '#262b34'; C.fillRect(cx + k, top + 6, 1, 3);
                    C.fillStyle = 'rgba(0,0,0,0.36)'; C.fillRect(cx + k, top + 9, 1, 2);
                }
            }
        }

        // 4. Build pads on playable plateau
        map.pads.forEach((p) => {
            const cx = ix(p.gx + 0.5, p.gy + 0.5), cy = iy(p.gx + 0.5, p.gy + 0.5);
            isoBlock(cx, cy, 12, 3, '#a9b0bd', '#7b8392', '#626a79');
            C.fillStyle = '#c9a227';
            C.fillRect(cx - 2, cy - 4, 4, 1);
            C.fillRect(cx - 1, cy - 5, 2, 3);
        });

        // 5. Distant Outlands wilderness props (dOut >= 3, depth-sorted, zero runtime cost)
        map.bakedProps.forEach((d) => drawOutProp(d));

        // 6. Soft atmospheric fog-of-war vignette at far Outlands perimeter
        gctx.setTransform(1, 0, 0, 1, 0, 0);
        const grd = gctx.createRadialGradient(GX0 + KEEPX, GY0 + KEEPY, 390, GX0 + KEEPX, GY0 + KEEPY, 1080);
        grd.addColorStop(0, 'rgba(6, 9, 14, 0)');
        grd.addColorStop(0.45, 'rgba(6, 9, 14, 0.28)');
        grd.addColorStop(1, 'rgba(5, 8, 12, 0.72)');
        gctx.fillStyle = grd;
        gctx.fillRect(0, 0, groundCv.width, groundCv.height);
        C = ctx;
    }

    function bakeMinimap() {
        const m = mmStatic.getContext('2d');
        m.fillStyle = '#111917';
        m.fillRect(0, 0, mmStatic.width, mmStatic.height);
        const OCOL = { outRoad: '#6e5235', outCamp: '#4a382c', outBog: '#172d3d', outRock: '#29303b', outNear: '#213823', outMid: '#192b1d', outFar: '#142218' };
        for (let gx = -14; gx < N + 14; gx++) for (let gy = -14; gy < N + 14; gy++) {
            if (gx >= 0 && gx < N && gy >= 0 && gy < N) continue;
            const sx = Math.round(ix(gx + 0.5, gy + 0.5) * MMS) - 2, sy = Math.round(iy(gx + 0.5, gy + 0.5) * MMS) - 1;
            if (sx < -4 || sx > mmStatic.width || sy < -2 || sy > mmStatic.height) continue;
            m.fillStyle = OCOL[outTileKind(gx, gy)];
            m.fillRect(sx, sy, 4, 2);
        }
        const COL = { plaza: '#8e96a6', path: '#b08650', fish: '#2f6fa8', forest: '#2d5a24', mine: '#7a7168', grass: '#3b6a2d' };
        for (let gx = 0; gx < N; gx++) for (let gy = 0; gy < N; gy++) {
            m.fillStyle = COL[tileKind(gx, gy)];
            m.fillRect(Math.round(ix(gx + 0.5, gy + 0.5) * MMS) - 2, Math.round(iy(gx + 0.5, gy + 0.5) * MMS) - 1, 4, 2);
        }
        map.camps.forEach((cp) => {
            const sx = Math.round(ix(cp.cx, cp.cy) * MMS), sy = Math.round(iy(cp.cx, cp.cy) * MMS);
            m.fillStyle = '#991b1b';
            m.fillRect(sx - 2, sy - 2, 4, 4);
            m.fillStyle = '#fb923c';
            m.fillRect(sx - 1, sy - 1, 2, 2);
        });
        map.pads.forEach((p) => {
            m.fillStyle = '#cbd5e1';
            m.fillRect(Math.round(ix(p.gx + 0.5, p.gy + 0.5) * MMS) - 1, Math.round(iy(p.gx + 0.5, p.gy + 0.5) * MMS) - 1, 2, 2);
        });
        m.fillStyle = '#facc15';
        m.fillRect(Math.round(KEEPX * MMS) - 2, Math.round(KEEPY * MMS) - 2, 4, 4);
    }

    function drawMinimap() {
        mctx.drawImage(mmStatic, 0, 0);
        mctx.fillStyle = '#ef4444';
        G.enemies.forEach((e) => mctx.fillRect(Math.round(ix(e.x, e.y) * MMS) - 1, Math.round(iy(e.x, e.y) * MMS) - 1, 2, 2));
        mctx.fillStyle = '#ffffff';
        G.towers.forEach((t) => mctx.fillRect(Math.round(ix(t.pad.gx + 0.5, t.pad.gy + 0.5) * MMS) - 1, Math.round(iy(t.pad.gx + 0.5, t.pad.gy + 0.5) * MMS) - 1, 2, 2));
        mctx.strokeStyle = '#facc15';
        mctx.lineWidth = 1;
        mctx.strokeRect(Math.round(camX * MMS) + 0.5, Math.round(camY * MMS) + 0.5, Math.round(VW * MMS), Math.round(VH * MMS));
    }

    /* ----------------------------------------------------------------------
       7. SPRITES (pixel art drawn with rectangles)
       ---------------------------------------------------------------------- */
    function drawTree(cx, cy, v) {
        const s = v === 2 ? 1 : 0;
        R(cx - 1, cy - 6, 3, 6, '#6b4423');
        R(cx - 3 - s, cy - 14 - s, 6 + s * 2, 4, '#2f7a2c');
        R(cx - 5 - s, cy - 19 - s * 2, 10 + s * 2, 5, '#2f6b2a');
        R(cx - 3, cy - 23 - s * 2, 6, 4, '#3a8a33');
        R(cx - 1, cy - 26 - s * 2, 2, 3, '#4aa043');
        R(cx + 1, cy - 17 - s * 2, 3, 2, '#58b04a');
    }

    function drawRock(cx, cy, v) {
        isoBlock(cx, cy, 8, 5 + v, '#9aa0aa', '#767c88', '#5e6470');
        isoBlock(cx + 5, cy + 2, 4, 3, '#a8aeb8', '#838995', '#6b717d');
    }

    function drawOutTree(cx, cy, v) {
        const s = v === 2 ? 1 : 0, h = v === 1 ? 2 : 0;
        R(cx - 5, cy - 1, 10, 2, 'rgba(0,0,0,0.28)');
        R(cx - 1, cy - 5, 3, 5, '#3b281a');
        R(cx - 6 - s, cy - 11, 12 + s * 2, 4, '#15281f');
        R(cx - 6 - s, cy - 11, 6 + s, 3, '#1e382b');
        R(cx - 5 - s, cy - 16 - s, 10 + s * 2, 5, '#182f24');
        R(cx - 5 - s, cy - 16 - s, 5 + s, 4, '#234233');
        R(cx - 3 - s, cy - 21 - s - h, 6 + s * 2, 5 + h, '#1d382b');
        R(cx - 3 - s, cy - 21 - s - h, 3 + s, 4 + h, '#2a4e3c');
        R(cx - 2, cy - 25 - s * 2 - h, 4, 4, '#234334');
        R(cx - 1, cy - 28 - s * 2 - h, 2, 3, '#325c47');
    }

    function drawOutRock(cx, cy, v) {
        isoBlock(cx, cy, 7 + (v & 1) * 2, 4 + v, '#3f4756', '#2e3542', '#1e232d');
        isoBlock(cx + 5, cy + 2, 4, 3, '#495263', '#353d4b', '#232833');
    }

    function drawOutCrag(cx, cy, v) {
        isoBlock(cx, cy, 11 + v * 2, 8 + v * 3, '#3d4656', '#2b323f', '#1b202a');
        isoBlock(cx - 2 + v, cy - 6 - v * 2, 6 + v, 5 + v * 2, '#4b5568', '#353d4c', '#222834');
        isoBlock(cx + 7, cy + 2, 5, 4, '#353d4b', '#262c38', '#181d25');
    }

    function drawOutSnag(cx, cy, v) {
        if (v === 0) {
            isoBlock(cx, cy, 5, 9, '#4c5463', '#383f4c', '#252a35');
            isoBlock(cx + 4, cy + 2, 4, 3, '#3f4654', '#2e3440', '#1e222b');
        } else {
            R(cx - 3, cy - 1, 6, 2, 'rgba(0,0,0,0.26)');
            R(cx - 1, cy - 13, 3, 13, '#3b2c22');
            R(cx - 1, cy - 13, 1, 13, '#523e30');
            pxLine(cx, cy - 8, cx - 5, cy - 13, '#49372b', 1);
            pxLine(cx + 1, cy - 10, cx + 5, cy - 15, '#3b2c22', 1);
        }
    }

    function drawSiegeTent(cx, cy, v) {
        const hw = v === 2 ? 12 : 9, pk = v === 2 ? 7 : 5;
        R(cx - hw, cy - 1, hw * 2, 3, 'rgba(0,0,0,0.34)');
        isoBlock(cx, cy, hw, 4, '#6e1a1a', '#7f1d1d', '#4a1010');
        for (let k = 1; k <= pk; k++) {
            const w = Math.max(2, hw - Math.floor(k * (hw - 2) / pk));
            isoBlock(cx, cy - 3 - k, w, 1, k === pk ? '#9c8c76' : '#991b1b', '#861818', '#541111');
        }
        R(cx - 2, cy - 5, 3, 5, '#171412');
        R(cx + 1, cy - 5, 1, 5, '#a89984');
        R(cx, cy - 6 - pk, 1, 3, '#8a6a3c');
        R(cx + 1, cy - 6 - pk, 4, 2, '#ef4444');
    }

    function drawCampfire(cx, cy, seed) {
        pxEllipse(cx, cy - 1, 13, 6, 'rgba(251,146,60,0.2)', false);
        R(cx - 8, cy - 3, 16, 5, 'rgba(251,146,60,0.09)');
        R(cx - 6, cy - 1, 3, 2, '#52525b'); R(cx + 3, cy - 1, 3, 2, '#3f3f46');
        R(cx - 4, cy + 1, 3, 2, '#6b7280'); R(cx + 1, cy + 1, 3, 2, '#52525b');
        R(cx - 3, cy - 3, 6, 2, '#3f3f46');
        pxLine(cx - 4, cy + 1, cx + 4, cy - 2, '#5c3a21', 1);
        pxLine(cx - 4, cy - 2, cx + 4, cy + 1, '#472c18', 1);
        const f1 = ((G.time * 9 + seed) | 0) % 3;
        const f2 = ((G.time * 7 + seed * 1.7) | 0) % 3;
        R(cx - 3, cy - 4 - f1, 6, 3 + f1, '#dc2626');
        R(cx - 2, cy - 6 - f2, 4, 4 + f2, '#fb923c');
        R(cx - 1, cy - 7 - (f1 & 1), 2, 3, '#fde047');
        const sp = (G.time * 2.2 + seed) % 1;
        const sx = cx - 1 + Math.round(Math.sin(G.time * 5 + seed) * 2);
        R(sx, cy - 9 - Math.round(sp * 9), 1, 1, sp < 0.55 ? '#fde047' : '#fb923c');
    }

    function drawSiegeBanner(cx, cy) {
        R(cx - 3, cy - 1, 6, 2, 'rgba(0,0,0,0.3)');
        R(cx, cy - 17, 2, 17, '#4b3826');
        R(cx - 1, cy - 18, 4, 1, '#9ca3af');
        const w = ((G.time * 4 + cx * 0.1) | 0) & 1;
        R(cx + 2, cy - 16, 6, 4, '#991b1b');
        R(cx + 2, cy - 12 + w, 5, 3, '#7f1d1d');
        R(cx + 3, cy - 15, 2, 2, '#facc15');
    }

    function drawSpikes(cx, cy) {
        R(cx - 7, cy - 1, 14, 2, 'rgba(0,0,0,0.32)');
        pxLine(cx - 6, cy, cx - 2, cy - 9, '#5c4028', 2);
        pxLine(cx - 1, cy + 1, cx + 3, cy - 9, '#4a331f', 2);
        pxLine(cx + 3, cy, cx + 6, cy - 8, '#5c4028', 2);
        R(cx - 6, cy - 4, 12, 2, '#6e4e32');
        R(cx - 2, cy - 10, 1, 2, '#cbd5e1');
        R(cx + 3, cy - 10, 1, 2, '#cbd5e1');
    }

    function drawCampCrates(cx, cy, v) {
        isoBlock(cx - 2, cy, 5, 5, '#7c5c38', '#5e4428', '#47331d');
        R(cx - 5, cy - 3, 6, 1, '#374151');
        if (v === 0) isoBlock(cx + 5, cy + 2, 4, 4, '#6b4f30', '#523b23', '#3d2b19');
        else isoBlock(cx + 4, cy + 2, 3, 5, '#52525b', '#3f3f46', '#27272a');
    }

    function drawGatePillar(cx, cy) {
        isoBlock(cx, cy, 5, 8, '#7c8494', '#5c6372', '#444a57');
        isoBlock(cx, cy - 8, 6, 2, '#929aa9', '#6e7686', '#535a68');
    }

    function drawOutProp(d) {
        const cx = Math.round(ix(d.gx, d.gy)), cy = Math.round(iy(d.gx, d.gy));
        switch (d.kind) {
            case 'outtree': drawOutTree(cx, cy, d.v); break;
            case 'outrock': drawOutRock(cx, cy, d.v); break;
            case 'crag':    drawOutCrag(cx, cy, d.v); break;
            case 'snag':    drawOutSnag(cx, cy, d.v); break;
            case 'tent':    drawSiegeTent(cx, cy, d.v); break;
            case 'fire':    drawCampfire(cx, cy, d.seed || 0); break;
            case 'banner':  drawSiegeBanner(cx, cy); break;
            case 'spikes':  drawSpikes(cx, cy); break;
            case 'crates':  drawCampCrates(cx, cy, d.v); break;
            case 'pillar':  drawGatePillar(cx, cy); break;
            default: break;
        }
    }

    function drawNode(n) {
        const cx = Math.round(ix(n.gx, n.gy)), cy = Math.round(iy(n.gx, n.gy));
        if (n.type === 'forest') {
            [[-16, 4], [-8, -6], [8, -8], [18, 2], [0, 8], [-2, -1]].sort((a, b) => a[1] - b[1]).forEach((o, i) => drawTree(cx + o[0], cy + o[1], i % 3));
        } else if (n.type === 'mine') {
            drawRock(cx - 14, cy - 2, 1);
            drawRock(cx + 12, cy - 4, 2);
            isoBlock(cx - 2, cy + 2, 8, 10, '#6b6258', '#554d45', '#443d37');
            R(cx - 6, cy - 3, 4, 7, '#1c1917');
            R(cx - 7, cy - 4, 1, 8, '#8a6a3c'); R(cx - 2, cy - 4, 1, 8, '#8a6a3c'); R(cx - 7, cy - 5, 6, 1, '#8a6a3c');
            const sp = ((G.time * 2) | 0) & 1;
            R(cx + 10, cy - 11 + sp, 2, 2, '#facc15'); R(cx - 17, cy - 9, 2, 2, '#fde68a'); R(cx + 14, cy - 3, 2, 1, '#facc15');
        } else {
            const t = (G.time * 5) | 0;
            R(cx - 14 + (t % 3), cy - 4, 4, 1, '#cfeaff'); R(cx + 6 - (t % 3), cy + 2, 4, 1, '#cfeaff'); R(cx - 4 + ((t + 1) % 3), cy + 6, 3, 1, '#9fd0f5');
            isoBlock(cx + 22, cy + 8, 6, 2, '#a07a45', '#7d5d31', '#684c27');
            R(cx + 18, cy + 8, 1, 5, '#6b4e2b'); R(cx + 26, cy + 8, 1, 5, '#6b4e2b');
        }
        for (let i = 0; i < n.cap; i++) R(cx - 7 + i * 4, cy + 14, 3, 2, i < n.workers ? '#facc15' : '#475569');
    }

    function outlineNode(n, col) {
        const cx = Math.round(ix(n.gx, n.gy)), cy = Math.round(iy(n.gx, n.gy));
        pxLine(cx - 32, cy, cx, cy - 16, col, 1); pxLine(cx, cy - 16, cx + 32, cy, col, 1);
        pxLine(cx + 32, cy, cx, cy + 16, col, 1); pxLine(cx, cy + 16, cx - 32, cy, col, 1);
    }

    function drawWorker(w) {
        const x = Math.round(ix(w.x, w.y)), y = Math.round(iy(w.x, w.y));
        const col = RES[w.node.type];
        const ph = ((G.time * 7 + w.seed) | 0) & 1;
        const walking = w.state !== 'work';
        R(x - 3, y - 1, 6, 2, 'rgba(0,0,0,0.28)');
        R(x - 2, y - 3 + (walking ? ph : 0), 2, 3 - (walking ? ph : 0), '#3b2a1c');
        R(x + 1, y - 3 + (walking ? 1 - ph : 0), 2, 3 - (walking ? 1 - ph : 0), '#3b2a1c');
        R(x - 2, y - 7, 5, 4, col.tunic);
        R(x - 1, y - 10, 3, 3, '#e8bb92');
        R(x - 2, y - 11, 5, 1, '#d6b25e');
        if (w.state === 'work') {
            const sw = ((G.time * 6 + w.seed) | 0) & 1;
            if (w.node.type === 'forest') { R(x + 3, y - 10 + sw * 2, 1, 6, '#7a5a32'); R(x + 3, y - 11 + sw * 2, 3, 2, '#cbd5e1'); }
            else if (w.node.type === 'mine') { R(x + 3, y - 10 + sw * 2, 1, 6, '#7a5a32'); R(x + 2, y - 11 + sw * 2, 4, 1, '#9ca3af'); }
            else { pxLine(x + 2, y - 8, x + 8, y - 14 + sw, '#8a6a3c', 1); R(x + 8, y - 13 + sw, 1, 6, '#e5e7eb'); }
        } else if (w.state === 'back') {
            R(x - 4, y - 9, 3, 3, col.load);
        }
    }

    function barrelTip(x, y, ang, len) { return [x + Math.cos(ang) * len, y + Math.sin(ang) * len * 0.8]; }

    function drawTowerSprite(type, lvl, cx, cy, ang, flashT, tm, withPad) {
        const y0 = withPad ? cy - 3 : cy;
        const pipY = withPad ? cy + 5 : cy + 3;
        const bx = Math.cos(ang), by = Math.sin(ang) * 0.8;
        if (type === 'G') {
            isoBlock(cx, y0, 8, 5, '#8e9bb0', '#667289', '#4e596d');
            isoBlock(cx, y0 - 5, 6, 4, '#aab4c6', '#7b879d', '#5d687c');
            const hy = y0 - 11, L = 6 + lvl * 2;
            const ks = lvl >= 2 ? [-1, 1] : [0];
            ks.forEach((k) => {
                const ox = -by * 1.7 * k, oy = bx * 1.7 * k;
                pxLine(cx + ox, hy + oy, cx + ox + bx * L, hy + oy + by * L, '#1d232e', 2);
                if (flashT > 0) R(cx + ox + bx * (L + 1) - 1, hy + oy + by * (L + 1) - 1, 3, 3, '#fde68a');
            });
            if (lvl >= 3) R(cx - 4, y0 - 4, 8, 1, '#facc15');
        } else if (type === 'M') {
            isoBlock(cx, y0, 10, 5, '#8b9560', '#667043', '#4f5833');
            pxLine(cx - 2, y0 - 7, cx + 4, y0 - 16, '#2a2f1f', 4);
            pxLine(cx - 2, y0 - 8, cx + 3, y0 - 16, '#454d33', 1);
            R(cx + 2, y0 - 19, 4, 3, '#c8b560');
            if (flashT > 0) R(cx + 1, y0 - 24, 6, 5, '#fde68a');
            if (lvl >= 2) R(cx - 6, y0 - 5, 12, 1, '#facc15');
            if (lvl >= 3) pxLine(cx + 2, y0 - 7, cx + 8, y0 - 14, '#2a2f1f', 3);
        } else if (type === 'F') {
            isoBlock(cx, y0, 6, 4, '#8aa4c4', '#6683a6', '#4e6b8c');
            const rows = lvl === 1 ? [2, 4, 6, 4, 2] : (lvl === 2 ? [2, 4, 6, 8, 6, 4, 2] : [2, 4, 6, 8, 8, 6, 4, 2]);
            const bob = Math.round(Math.sin(tm * 3) * 1.5);
            const top = y0 - 5 - rows.length + bob;
            rows.forEach((w, i) => {
                R(cx - w / 2, top + i, w / 2, 1, '#38bdf8');
                R(cx, top + i, w / 2, 1, '#bae6fd');
            });
            if (flashT > 0) R(cx - 1, top + 1, 2, 2, '#ffffff');
        } else if (type === 'FL') {
            isoBlock(cx, y0, 10, 6, '#789361', '#58713f', '#445832');
            isoBlock(cx, y0 - 6, 6, 3, '#93ab7b', '#6f8859', '#566b44');
            const hy = y0 - 11, L = 7 + lvl * 2;
            [-1, 1].forEach((k) => {
                const ox = -by * 2 * k, oy = bx * 2 * k;
                pxLine(cx + ox, hy + oy, cx + ox + bx * L, hy + oy + by * L, '#232d1a', 2);
                if (flashT > 0) R(cx + ox + bx * (L + 1) - 1, hy + oy + by * (L + 1) - 1, 3, 3, '#fde68a');
            });
            R(cx - 2, y0 - 13, 4, 3, '#fbbf24');
        } else if (type === 'SN') {
            isoBlock(cx, y0, 6, 13, '#9b88b5', '#76649a', '#5a4a78');
            isoBlock(cx, y0 - 13, 4, 3, '#b7a6cf', '#8a78a6', '#6c5b88');
            const hy = y0 - 17, L = 12 + lvl * 2;
            pxLine(cx, hy, cx + bx * L, hy + by * L, '#231b33', 2);
            R(cx - 1, y0 - 21, 3, 2, '#60a5fa');
            if (flashT > 0) R(cx + bx * (L + 1) - 1, hy + by * (L + 1) - 1, 3, 3, '#e9d5ff');
        } else {
            isoBlock(cx, y0, 12, 6, '#6e5a82', '#51416a', '#3f3254');
            isoBlock(cx, y0 - 6, 8, 3, '#85709b', '#64527d', '#4d3f62');
            pxLine(cx - 3, y0 - 10, cx + 5, y0 - 21, '#1f1830', 5);
            R(cx - 1, y0 - 14, 4, 2, '#60a5fa');
            if (flashT > 0) R(cx + 3, y0 - 27, 6, 6, '#fde68a');
        }
        for (let i = 0; i < lvl; i++) R(cx - 5 + i * 4, pipY, 3, 2, '#facc15');
    }

    const EN_COL = {
        scout: { body: '#3f7d4a', helm: '#2d5a36', skin: '#e8bb92', leg: '#2b3a2c' },
        raider: { body: '#c0392b', cab: '#e6e6e6' },
        heavy: { body: '#5c6475', head: '#383e4c', shield: '#9aa4b8' },
        boss: { body: '#7f1d1d', dark: '#450a0a', head: '#991b1b' }
    };

    function drawEnemy(e) {
        const x = Math.round(ix(e.x, e.y)), y = Math.round(iy(e.x, e.y));
        const ph = ((G.time * (e.type === 'heavy' || e.type === 'boss' ? 5 : 8) + e.seed) | 0) & 1;
        const fl = e.hitFlash > 0;
        R(x - 5, y - 1, 10, 2, 'rgba(0,0,0,0.28)');
        let top;
        if (e.type === 'scout') {
            const c = EN_COL.scout;
            R(x - 3, y - 4 + ph, 2, 4 - ph, c.leg); R(x + 1, y - 4 + (1 - ph), 2, 4 - (1 - ph), c.leg);
            R(x - 3, y - 9, 6, 5, fl ? '#fff' : c.body);
            R(x - 5, y - 8, 2, 4, fl ? '#fff' : c.body); R(x + 3, y - 8, 2, 4, fl ? '#fff' : c.body);
            R(x - 2, y - 12, 4, 3, fl ? '#fff' : c.skin);
            R(x - 3, y - 13, 6, 2, fl ? '#fff' : c.helm);
            R(x + 3, y - 8, 5, 1, '#222');
            top = -14;
        } else if (e.type === 'raider') {
            const c = EN_COL.raider;
            R(x - 7, y - 7, 14, 4, fl ? '#fff' : c.body);
            R(x - 3, y - 10, 7, 3, fl ? '#fff' : c.cab);
            R(x - 6, y - 3, 3, 3, '#1f2937'); R(x + 3, y - 3, 3, 3, '#1f2937');
            R(x - 5 + ph, y - 2, 1, 1, '#9ca3af'); R(x + 3 + ph, y - 2, 1, 1, '#9ca3af');
            R(x + 4, y - 12, 1, 3, '#222');
            top = -13;
        } else if (e.type === 'heavy') {
            const c = EN_COL.heavy;
            R(x - 4, y - 5 + ph, 3, 5 - ph, '#2e3442'); R(x + 1, y - 5 + (1 - ph), 3, 5 - (1 - ph), '#2e3442');
            R(x - 5, y - 12, 10, 8, fl ? '#fff' : c.body);
            R(x - 3, y - 16, 6, 4, fl ? '#fff' : c.head);
            R(x - 2, y - 15, 4, 1, '#f87171');
            R(x + 4, y - 12, 3, 9, c.shield);
            top = -19;
        } else {
            const c = EN_COL.boss;
            R(x - 7, y - 8 + ph, 5, 8 - ph, '#3b0a0a'); R(x + 2, y - 8 + (1 - ph), 5, 8 - (1 - ph), '#3b0a0a');
            R(x - 9, y - 22, 18, 14, fl ? '#fff' : c.body);
            R(x - 9, y - 17, 18, 3, fl ? '#fff' : c.dark);
            R(x - 6, y - 29, 12, 8, fl ? '#fff' : c.head);
            R(x - 8, y - 33, 3, 5, '#fde68a'); R(x + 5, y - 33, 3, 5, '#fde68a');
            R(x - 4, y - 26, 2, 2, '#fde047'); R(x + 2, y - 26, 2, 2, '#fde047');
            top = -36;
        }
        if (e.slowT > 0 && e.slowF < 1) R(x - 6, y, 12, 1, '#7dd3fc');
        if (e.stunT > 0) { const o = ph * 3; R(x - 4 + o, y + top - 3, 2, 2, '#fde047'); R(x + 1 - o + 3, y + top - 4, 2, 2, '#fde047'); }
        if (e.hp < e.maxHp) {
            const bw = e.type === 'boss' ? 20 : 12;
            R(x - bw / 2, y + top - 4, bw, 2, '#111827');
            R(x - bw / 2, y + top - 4, Math.max(1, bw * e.hp / e.maxHp), 2, '#ef4444');
        }
    }

    function drawKeep() {
        const cx = Math.round(KEEPX), cy = Math.round(KEEPY);
        isoBlock(cx, cy + 8, 32, 6, '#a6adbb', '#7d8595', '#656d7c');
        isoBlock(cx, cy - 12, 8, 14, '#c3c9d6', '#99a1b2', '#7a8396');
        isoBlock(cx, cy + 2, 22, 16, '#b9c0cd', '#8f97a8', '#717a8d');
        for (let i = 0; i < 22; i += 4) {
            R(cx - 22 + i, cy - 14 + (i >> 1) - 3, 3, 3, '#d6dbe5');
            R(cx + 20 - i, cy - 14 + (i >> 1) - 3, 3, 3, '#d6dbe5');
        }
        isoBlock(cx - 22, cy - 6, 8, 12, '#cfd5e0', '#a1a9b9', '#7f889a');
        isoBlock(cx + 22, cy - 6, 8, 12, '#cfd5e0', '#a1a9b9', '#7f889a');
        isoBlock(cx, cy + 5, 8, 12, '#cfd5e0', '#a1a9b9', '#7f889a');
        R(cx - 2, cy - 2, 4, 6, '#3b2f22');
        isoBlock(cx, cy - 14, 10, 12, '#d6dbe5', '#a9b1c2', '#8790a3');
        R(cx, cy - 46, 1, 14, '#4b5563');
        const w = ((G.time * 4) | 0) & 1;
        R(cx + 1, cy - 46, 9, 5, '#ef4444'); R(cx + 1 + w, cy - 44, 8, 1, '#b91c1c');
    }

    function drawBlocker(b) {
        const p = map.paths[b.path];
        posAt(p, b.d, tmpPos);
        const x = Math.round(ix(tmpPos.x, tmpPos.y)), y = Math.round(iy(tmpPos.x, tmpPos.y));
        if (b.kind === 'bar') {
            R(x - 7, y - 1, 14, 2, 'rgba(0,0,0,0.3)');
            pxLine(x - 6, y - 1, x + 5, y - 10, '#7a5a32', 2);
            pxLine(x + 6, y - 1, x - 5, y - 10, '#6b4e2b', 2);
            R(x - 7, y - 6, 14, 2, '#8a6a3c');
            R(x - 7, y - 11, 1, 2, '#cbd5e1'); R(x + 6, y - 11, 1, 2, '#cbd5e1');
        } else {
            const ph = ((G.time * 6 + b.seed) | 0) & 1;
            R(x - 4, y - 1, 8, 2, 'rgba(0,0,0,0.3)');
            if (!b.ready) { R(x - 3, y - 4 + ph, 2, 4 - ph, '#27303b'); R(x + 1, y - 4 + (1 - ph), 2, 4, '#27303b'); }
            else { R(x - 3, y - 4, 2, 4, '#27303b'); R(x + 1, y - 4, 2, 4, '#27303b'); }
            R(x - 3, y - 9, 6, 5, '#475569');
            R(x - 2, y - 12, 4, 3, '#e0b48c'); R(x - 3, y - 13, 6, 2, '#3b82f6');
            R(x - 7, y - 10, 3, 7, '#cbd5e1'); R(x - 7, y - 10, 3, 1, '#60a5fa');
            R(x + 3, y - 8, 5, 1, '#222');
        }
        if (b.hp < b.max) { R(x - 6, y - 17, 12, 2, '#111827'); R(x - 6, y - 17, Math.max(1, 12 * b.hp / b.max), 2, '#4ade80'); }
    }

    function drawMine(m) {
        posAt(map.paths[m.path], m.d, tmpPos);
        const x = Math.round(ix(tmpPos.x, tmpPos.y)), y = Math.round(iy(tmpPos.x, tmpPos.y));
        R(x - 3, y - 2, 6, 3, '#374151'); R(x - 2, y - 3, 4, 1, '#4b5563');
        if (((G.time * 3) | 0) & 1) R(x - 1, y - 3, 2, 1, '#ef4444');
    }

    function drawCardIcon(cx2, card) {
        C = cx2;
        cx2.clearRect(0, 0, 32, 32);
        if (card.kind === 'tower') {
            drawTowerSprite(card.type, 1, 16, 28, -0.8, 0, 0, false);
        } else if (card.kind === 'worker') {
            R(11, 22, 4, 6, '#3b2a1c'); R(17, 22, 4, 6, '#3b2a1c');
            R(10, 12, 12, 10, '#7a4b2b'); R(10, 18, 12, 2, '#5e3a20');
            R(12, 5, 8, 7, '#e8bb92'); R(9, 3, 14, 3, '#d6b25e'); R(11, 1, 10, 3, '#e3c670');
            R(23, 8, 2, 18, '#7a5a32'); R(21, 6, 7, 4, '#cbd5e1'); R(5, 18, 5, 5, '#8b5a2b');
        } else if (card.sup === 'air') {
            R(14, 6, 4, 20, '#9aa6b8'); R(5, 14, 22, 4, '#7d8aa0'); R(11, 6, 10, 3, '#7d8aa0');
            R(15, 4, 2, 3, '#e2e8f0'); R(10, 22, 2, 4, '#ef4444'); R(20, 22, 2, 4, '#ef4444'); R(15, 12, 2, 3, '#60a5fa');
        } else if (card.sup === 'drop') {
            R(8, 4, 16, 3, '#f87171'); R(6, 7, 20, 4, '#fb7185'); R(10, 11, 12, 2, '#f87171');
            pxLine(8, 13, 14, 21, '#e5e7eb', 1); pxLine(24, 13, 18, 21, '#e5e7eb', 1);
            R(12, 21, 8, 7, '#a16207'); R(12, 23, 8, 1, '#facc15'); R(15, 21, 2, 7, '#facc15');
        } else if (card.sup === 'mines') {
            pxLine(5, 26, 19, 10, '#7a5a32', 3); pxLine(19, 26, 5, 10, '#6b4e2b', 3); R(4, 17, 16, 3, '#8a6a3c');
            R(20, 22, 8, 5, '#374151'); R(21, 21, 6, 1, '#4b5563'); R(23, 19, 2, 2, '#ef4444');
        } else {
            R(12, 5, 8, 4, '#3b82f6'); R(13, 9, 6, 4, '#e0b48c'); R(10, 13, 12, 9, '#475569');
            R(12, 22, 3, 6, '#27303b'); R(17, 22, 3, 6, '#27303b');
            R(5, 12, 6, 12, '#cbd5e1'); R(5, 12, 6, 2, '#60a5fa'); R(22, 16, 6, 1, '#222');
        }
        C = ctx;
    }

    /* ----------------------------------------------------------------------
       8. GAME STATE
       ---------------------------------------------------------------------- */
    const tmpPos = { x: 0, y: 0 };
    const G = {
        mode: 'menu', time: 0, speed: 1,
        coins: 160, wave: 0, kills: 0, keepHp: 100, countdown: 30, keepFlash: 0,
        towers: [], enemies: [], blockers: [], mines: [], zones: [], proj: [], fx: [], parts: [], timers: [], spawnQ: [], workers: [],
        cd: {}
    };
    let bestWave = parseInt(localStorage.getItem('fo_td_best') || '0', 10) || 0;

    function calcIncome() {
        let m = 0;
        for (let i = 0; i < G.workers.length; i++) if (G.workers[i].active) m += RES[G.workers[i].node.type].mult;
        return { mult: 1 + m, inc: BASE_INCOME * (1 + m) };
    }

    function resetState() {
        G.time = 0; G.coins = 160; G.wave = 0; G.kills = 0; G.keepHp = 100; G.countdown = 30; G.keepFlash = 0;
        G.towers = []; G.enemies = []; G.blockers = []; G.mines = []; G.zones = []; G.proj = [];
        G.fx = []; G.parts = []; G.timers = []; G.spawnQ = []; G.workers = [];
        CARDS.forEach((c) => { G.cd[c.id] = 0; });
        selCard = null; selTower = null; drag = null;
        activePtrs.clear();
    }

    function clampCam() {
        const padX = 96, padY = 64;
        const minX = -padX, maxX = WW - VW + padX;
        const minY = -padY, maxY = WH - VH + padY;
        camX = minX > maxX ? (WW - VW) / 2 : Math.max(minX, Math.min(maxX, camX));
        camY = minY > maxY ? (WH - VH) / 2 : Math.max(minY, Math.min(maxY, camY));
    }
    function centerCam(wx, wy) { camX = wx - VW / 2; camY = wy - VH / 2; clampCam(); }

    function newMap() {
        rngState = (Math.floor(Math.random() * 4294967295) ^ Date.now()) | 0;
        mapSeed = (rngState ^ 0x5bd1e995) | 0;
        map = genMap();
        bakeGround();
        bakeMinimap();
        resetState();
        centerCam(KEEPX, KEEPY - 10);
        updatePanel();
        updateHint();
    }

    /* ----------------------------------------------------------------------
       9. COMBAT HELPERS
       ---------------------------------------------------------------------- */
    function addBurst(x, y, n, cols) {
        for (let i = 0; i < n && G.parts.length < 240; i++) {
            const a = Math.random() * Math.PI * 2, s = 20 + Math.random() * 50;
            G.parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 25, t: 0, life: 0.35 + Math.random() * 0.3, c: cols[(Math.random() * cols.length) | 0], s: Math.random() < 0.3 ? 2 : 1 });
        }
    }
    function addRing(x, y, r1, col, dur) { G.fx.push({ k: 'ring', x, y, r: r1, t: 0, dur: dur || 0.3, c: col }); }
    function boomAt(gx, gy, r) {
        const x = ix(gx, gy), y = iy(gx, gy);
        addBurst(x, y - 4, 10, ['#fde68a', '#fb923c', '#ef4444', '#6b7280']);
        addRing(x, y, r * 22, '#fbbf24', 0.3);
        sfx('boom');
    }

    function damage(e, d) {
        if (!e.alive) return;
        e.hp -= d;
        e.hitFlash = 0.07;
        if (e.hp <= 0) killEnemy(e);
    }

    function killEnemy(e) {
        e.alive = false;
        G.kills++;
        G.coins += ET[e.type].rew;
        const x = ix(e.x, e.y), y = iy(e.x, e.y);
        addBurst(x, y - 6, e.type === 'boss' ? 22 : 7, ['#d1d5db', '#9ca3af', '#ef4444']);
        if (e.type === 'boss') { addRing(x, y, 40, '#fbbf24', 0.5); sfx('boom'); }
        sfx('kill');
    }

    function splash(x, y, r, dmg) {
        for (let i = 0; i < G.enemies.length; i++) {
            const e = G.enemies[i];
            if (!e.alive) continue;
            const dd = Math.hypot(e.x - x, e.y - y);
            if (dd <= r + 0.2) damage(e, dmg * (1 - 0.4 * Math.min(1, dd / r)));
        }
    }

    function stunEnemy(e, s) { e.stunT = Math.max(e.stunT, e.type === 'boss' ? s * 0.4 : s); }
    function effSpeed(e) { return ET[e.type].spd * (e.stunT > 0 ? 0.04 : e.slowF); }

    /* ----------------------------------------------------------------------
       10. WAVES & ENEMIES
       ---------------------------------------------------------------------- */
    function startWave(n) {
        G.wave = n;
        sfx('wave');
        const sc = 4 + Math.floor(n * 1.6), rd = n >= 3 ? Math.floor(n / 2) : 0, hv = n >= 5 ? Math.floor((n - 3) / 2) : 0;
        const bs = n % 5 === 0 ? 1 + Math.floor(n / 10) : 0;
        const arr = [];
        for (let i = 0; i < sc; i++) arr.push('scout');
        for (let i = 0; i < rd; i++) arr.push('raider');
        for (let i = 0; i < hv; i++) arr.push('heavy');
        shuffle(arr);
        for (let i = 0; i < bs; i++) arr.splice(Math.floor(arr.length * 0.6), 0, 'boss');
        const gap = Math.max(0.5, 1.2 - n * 0.03);
        const np = map.paths.length;
        let t = G.time + 0.5, rr = Math.floor(rng() * np);
        arr.forEach((type) => {
            t += gap * (0.7 + Math.random() * 0.6);
            rr = Math.random() < 0.25 ? Math.floor(Math.random() * np) : (rr + 1) % np;
            G.spawnQ.push({ t, type, path: rr });
        });
        G.spawnQ.sort((a, b) => a.t - b.t);
    }

    function spawnEnemy(type, pi) {
        const def = ET[type];
        const hs = Math.pow(1.115, Math.max(0, G.wave - 1)) * (type === 'boss' ? 1 + 0.15 * Math.floor(G.wave / 5) : 1);
        G.enemies.push({ type, path: pi, d: 0, hp: def.hp * hs, maxHp: def.hp * hs, slowT: 0, slowF: 1, stunT: 0, x: map.paths[pi].pts[0][0], y: map.paths[pi].pts[0][1], seed: Math.random() * 10, alive: true, hitFlash: 0 });
    }

    function sendNow() {
        if (G.mode !== 'play') return;
        G.coins += Math.ceil(Math.max(0, G.countdown) * 1.2);
        startWave(G.wave + 1);
        G.countdown = 30;
        sfx('pick');
    }

    /* ----------------------------------------------------------------------
       11. WORKERS & TOWERS
       ---------------------------------------------------------------------- */
    function updateWorkers(dt) {
        for (let i = 0; i < G.workers.length; i++) {
            const w = G.workers[i], n = w.node, off = SLOT[w.slot % 4];
            if (w.state === 'work') {
                w.t += dt;
                if (w.t >= 2.2) { w.state = 'back'; w.t = 0; }
                continue;
            }
            const tx = w.state === 'back' ? CEN + 0.5 : n.gx + off[0];
            const ty = w.state === 'back' ? CEN + 1.9 : n.gy + off[1];
            const dx = tx - w.x, dy = ty - w.y, dist = Math.hypot(dx, dy), step = 1.7 * dt;
            if (dist <= step) {
                w.x = tx; w.y = ty;
                if (w.state === 'go') { w.state = 'work'; w.t = 0; w.active = true; }
                else { w.state = 'go'; addBurst(ix(w.x, w.y), iy(w.x, w.y) - 10, 3, ['#facc15', '#fde68a']); }
            } else { w.x += dx / dist * step; w.y += dy / dist * step; }
        }
    }

    function makeTower(pad, type, lvl, invested) {
        const t = { pad, type, lvl, cd: 0.3, ang: -0.8, invested, flash: 0 };
        pad.tower = t;
        G.towers.push(t);
        return t;
    }

    function fireTower(t, s, target, px, py) {
        t.flash = 0.09;
        const ty = t.type;
        if (ty === 'F') {
            let hit = 0;
            G.enemies.forEach((e) => {
                if (!e.alive || Math.hypot(e.x - px, e.y - py) > s.R) return;
                hit++;
                damage(e, s.d);
                const f = 1 - s.slow;
                e.slowF = e.slowT > 0 ? Math.min(e.slowF, f) : f;
                e.slowT = s.st;
            });
            if (hit) { addRing(ix(px, py), iy(px, py), s.R * 22, '#7dd3fc', 0.35); sfx('shot', 'F'); }
            return;
        }
        const sx = ix(px, py), sy = iy(px, py) - 14, tx = ix(target.x, target.y), tyy = iy(target.x, target.y) - 6;
        t.ang = Math.atan2(tyy - sy, tx - sx);
        if (ty === 'SN') {
            damage(target, s.d);
            stunEnemy(target, s.stun);
            G.fx.push({ k: 'tracer', x1: sx, y1: sy, x2: tx, y2: tyy, t: 0, dur: 0.12 });
            sfx('shot', 'SN');
        } else if (ty === 'G' || ty === 'FL') {
            G.proj.push({ k: 'bullet', x: px, y: py, target, tx: target.x, ty: target.y, speed: 14, dmg: s.d, sp: s.sp || 0 });
            sfx('shot', ty);
        } else {
            const dist = Math.hypot(target.x - px, target.y - py);
            const T = Math.max(0.35, dist / 6.5);
            const p = map.paths[target.path];
            posAt(p, target.d + effSpeed(target) * T, tmpPos);
            G.proj.push({ k: 'shell', sx: px, sy: py, tx: tmpPos.x, ty: tmpPos.y, t: 0, T, dmg: s.d, sp: s.sp, cr: s.cr, cs: s.cs, cdps: s.cd, x: px, y: py, z: 0 });
            sfx('shot', ty);
        }
    }

    function updateTowers(dt) {
        for (let i = 0; i < G.towers.length; i++) {
            const t = G.towers[i];
            t.cd -= dt;
            if (t.flash > 0) t.flash -= dt;
            if (t.cd > 0) continue;
            const s = STAT[t.type][t.lvl - 1];
            const px = t.pad.gx + 0.5, py = t.pad.gy + 0.5, r2 = s.R * s.R;
            let best = null, bd = -1;
            for (let j = 0; j < G.enemies.length; j++) {
                const e = G.enemies[j];
                if (!e.alive || e.x < -0.9 || e.y < -0.9 || e.x > N + 0.9 || e.y > N + 0.9) continue;
                const dx = e.x - px, dy = e.y - py;
                if (dx * dx + dy * dy <= r2 && e.d > bd) { best = e; bd = e.d; }
            }
            if (!best) continue;
            fireTower(t, s, best, px, py);
            t.cd = 1 / s.r;
        }
    }

    function updateProj(dt) {
        for (let i = G.proj.length - 1; i >= 0; i--) {
            const p = G.proj[i];
            if (p.k === 'bullet') {
                if (p.target.alive) { p.tx = p.target.x; p.ty = p.target.y; }
                const dx = p.tx - p.x, dy = p.ty - p.y, dist = Math.hypot(dx, dy), step = p.speed * dt;
                if (dist <= step + 0.12) {
                    if (p.target.alive) damage(p.target, p.dmg);
                    if (p.sp) { splash(p.tx, p.ty, p.sp, p.dmg * 0.55); addBurst(ix(p.tx, p.ty), iy(p.tx, p.ty) - 6, 4, ['#fde68a', '#fb923c']); }
                    G.proj.splice(i, 1);
                } else { p.x += dx / dist * step; p.y += dy / dist * step; }
            } else {
                p.t += dt;
                const k = Math.min(1, p.t / p.T);
                p.x = p.sx + (p.tx - p.sx) * k;
                p.y = p.sy + (p.ty - p.sy) * k;
                p.z = Math.sin(k * Math.PI) * 26;
                if (p.t >= p.T) {
                    splash(p.tx, p.ty, p.sp, p.dmg);
                    boomAt(p.tx, p.ty, p.sp);
                    if (p.cr) G.zones.push({ kind: 'crater', x: p.tx, y: p.ty, r: p.sp * 0.9, t: p.cr, slow: p.cs, dps: p.cdps });
                    G.proj.splice(i, 1);
                }
            }
        }
    }

    /* ----------------------------------------------------------------------
       12. MAIN UPDATE
       ---------------------------------------------------------------------- */
    function update(dt) {
        G.time += dt;
        if (G.keepFlash > 0) G.keepFlash -= dt;
        G.coins += calcIncome().inc * dt;
        updateWorkers(dt);

        G.countdown -= dt;
        if (G.countdown <= 0) { startWave(G.wave + 1); G.countdown = 30; }
        while (G.spawnQ.length && G.spawnQ[0].t <= G.time) { const q = G.spawnQ.shift(); spawnEnemy(q.type, q.path); }

        for (const id in G.cd) if (G.cd[id] > 0) G.cd[id] = Math.max(0, G.cd[id] - dt);

        for (let i = G.timers.length - 1; i >= 0; i--) {
            G.timers[i].t -= dt;
            if (G.timers[i].t <= 0) { const f = G.timers[i].fn; G.timers.splice(i, 1); f(); }
        }

        for (let i = G.zones.length - 1; i >= 0; i--) {
            const z = G.zones[i];
            z.t -= dt;
            if (z.t <= 0) { G.zones.splice(i, 1); continue; }
            for (let j = 0; j < G.enemies.length; j++) {
                const e = G.enemies[j];
                if (!e.alive || Math.hypot(e.x - z.x, e.y - z.y) > z.r) continue;
                if (z.kind === 'stun') stunEnemy(e, 0.35);
                else { e.slowF = Math.min(e.slowT > 0 ? e.slowF : 1, 1 - z.slow); e.slowT = Math.max(e.slowT, 0.3); damage(e, z.dps * dt); }
            }
        }

        for (let i = G.blockers.length - 1; i >= 0; i--) {
            const b = G.blockers[i];
            if (!b.ready) {
                b.d -= 3.2 * dt;
                if (b.d <= b.td) { b.d = b.td; b.ready = true; }
            } else if (b.kind === 'guard') {
                b.life -= dt;
            }
            if (b.hp <= 0 || b.life <= 0) G.blockers.splice(i, 1);
        }

        for (let i = 0; i < G.enemies.length; i++) {
            const e = G.enemies[i];
            if (!e.alive) continue;
            const def = ET[e.type], p = map.paths[e.path];
            if (e.hitFlash > 0) e.hitFlash -= dt;
            e.slowT -= dt; e.stunT -= dt;
            if (e.slowT <= 0) e.slowF = 1;
            let blocked = null;
            for (let j = 0; j < G.blockers.length; j++) {
                const b = G.blockers[j];
                if (b.ready && b.path === e.path && b.hp > 0 && b.d >= e.d - 0.1 && b.d - e.d < 0.6) { blocked = b; break; }
            }
            if (blocked) {
                if (e.stunT <= 0) blocked.hp -= def.atk * dt;
                if (blocked.dps) damage(e, blocked.dps * dt);
                if (!e.alive) continue;
            } else {
                e.d += effSpeed(e) * dt;
            }
            if (e.d >= p.len) {
                e.alive = false;
                G.keepHp -= def.keep;
                G.keepFlash = 0.35;
                sfx('keephit');
                addBurst(KEEPX, KEEPY - 8, 8, ['#ef4444', '#fca5a5']);
                if (G.keepHp <= 0) { G.keepHp = 0; gameOver(); return; }
                continue;
            }
            posAt(p, e.d, tmpPos);
            e.x = tmpPos.x; e.y = tmpPos.y;
        }

        for (let i = G.mines.length - 1; i >= 0; i--) {
            const m = G.mines[i];
            let trig = false;
            for (let j = 0; j < G.enemies.length; j++) {
                const e = G.enemies[j];
                if (e.alive && e.path === m.path && Math.abs(e.d - m.d) < 0.4) { trig = true; break; }
            }
            if (trig) {
                posAt(map.paths[m.path], m.d, tmpPos);
                splash(tmpPos.x, tmpPos.y, 1.0, 75);
                boomAt(tmpPos.x, tmpPos.y, 1.0);
                G.mines.splice(i, 1);
            }
        }

        updateTowers(dt);
        updateProj(dt);

        for (let i = G.fx.length - 1; i >= 0; i--) { G.fx[i].t += dt; if (G.fx[i].t >= G.fx[i].dur) G.fx.splice(i, 1); }
        for (let i = G.parts.length - 1; i >= 0; i--) {
            const q = G.parts[i];
            q.t += dt; q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 120 * dt;
            if (q.t >= q.life) G.parts.splice(i, 1);
        }

        G.enemies = G.enemies.filter((e) => e.alive);
    }

    /* ----------------------------------------------------------------------
       13. CARDS: EVALUATION & ACTIVATION
       ---------------------------------------------------------------------- */
    function padAt(g, rad) {
        let best = null, bd = rad;
        for (let i = 0; i < map.pads.length; i++) {
            const p = map.pads[i];
            const dd = Math.hypot(p.gx + 0.5 - g.x, p.gy + 0.5 - g.y);
            if (dd < bd) { bd = dd; best = p; }
        }
        return best;
    }

    function nodeAt(g, rad) {
        let best = null, bd = rad;
        for (let i = 0; i < map.nodes.length; i++) {
            const n = map.nodes[i];
            const dd = Math.hypot(n.gx - g.x, n.gy - g.y);
            if (dd < bd) { bd = dd; best = n; }
        }
        return best;
    }

    function evalCard(card, x, y) {
        const out = { ok: false, msg: 'hint_nopad' };
        if (G.cd[card.id] > 0) { out.msg = 'hint_cd'; return out; }
        if (G.coins < costOf(card)) { out.msg = 'hint_poor'; return out; }
        const gg = toGrid(x, y);
        if (card.kind === 'worker') {
            const n = nodeAt(gg, 1.9);
            if (!n) { out.msg = 'hint_node'; return out; }
            out.node = n;
            if (n.workers >= n.cap) { out.msg = 'hint_full'; return out; }
            out.ok = true; out.kind = 'worker'; out.msg = 'hint_worker';
            return out;
        }
        if (card.kind === 'tower') {
            const pad = padAt(toGrid(x, y + 8), 1.15);
            if (!pad) return out;
            out.pad = pad;
            if (!pad.tower) { out.ok = true; out.kind = 'place'; out.msg = 'hint_place'; return out; }
            const res = mergeResult(pad.tower, { type: card.type, lvl: 1 });
            if (res) { out.ok = true; out.kind = 'merge'; out.res = res; out.msg = 'hint_merge'; return out; }
            out.msg = 'hint_nomerge';
            return out;
        }
        if (card.sup === 'air' || card.sup === 'drop') {
            if (gg.x < -0.5 || gg.y < -0.5 || gg.x > N + 0.5 || gg.y > N + 0.5) return out;
            out.ok = true; out.kind = 'area'; out.tg = gg; out.msg = 'hint_area';
            return out;
        }
        const np = nearestOnPaths(gg.x, gg.y);
        out.msg = 'hint_path';
        if (gg.x >= -0.2 && gg.y >= -0.2 && gg.x <= N + 0.2 && gg.y <= N + 0.2 && np.dist <= 1.7) {
            out.ok = true; out.kind = 'path'; out.np = np; out.msg = 'hint_area';
        }
        return out;
    }

    function useCard(card, ev) {
        G.coins -= costOf(card);
        if (card.kind === 'worker') {
            const n = ev.node;
            const slot = n.workers++;
            G.workers.push({ node: n, slot, state: 'go', x: CEN + 0.5, y: CEN + 1.9, t: 0, active: false, seed: Math.random() * 8 });
            addRing(ix(n.gx, n.gy), iy(n.gx, n.gy), 26, '#facc15', 0.35);
            sfx('hire');
            return;
        }
        if (card.kind === 'tower') {
            if (ev.kind === 'place') {
                makeTower(ev.pad, card.type, 1, card.cost);
                addRing(ix(ev.pad.gx + 0.5, ev.pad.gy + 0.5), iy(ev.pad.gx + 0.5, ev.pad.gy + 0.5), 16, '#e5e7eb', 0.25);
                sfx('drop');
            } else {
                applyMerge(ev.pad.tower, ev.res, card.cost);
            }
            return;
        }
        G.cd[card.id] = card.cd;
        if (card.sup === 'air') callAirstrike(ev.tg.x, ev.tg.y);
        else if (card.sup === 'drop') callDrop(ev.tg.x, ev.tg.y);
        else if (card.sup === 'mines') placeMines(ev.np);
        else callGuard(ev.np);
    }

    function applyMerge(tower, res, addInvest) {
        tower.type = res.type; tower.lvl = res.lvl; tower.invested += addInvest; tower.cd = 0.3; tower.flash = 0.2;
        const gx = tower.pad.gx + 0.5, gy = tower.pad.gy + 0.5;
        addRing(ix(gx, gy), iy(gx, gy) - 10, 20, '#facc15', 0.45);
        addBurst(ix(gx, gy), iy(gx, gy) - 16, 14, ['#facc15', '#fde68a', '#ffffff']);
        sfx('merge');
        if (selTower === tower) updatePanel();
    }

    function callAirstrike(gx, gy) {
        sfx('whistle');
        const sx = ix(gx, gy), sy = iy(gx, gy);
        G.fx.push({ k: 'plane', x: sx, y: sy, t: 0, dur: 2.7 });
        for (let i = 0; i < 7; i++) {
            const bt = 0.7 + 0.12 * i;
            const bgx = gx + (i - 3) * 0.62, bgy = gy - (i - 3) * 0.62;
            G.fx.push({ k: 'bomb', x: ix(bgx, bgy), y: iy(bgx, bgy), t: -(bt - 0.25), dur: 0.25 });
            G.timers.push({ t: bt, fn: () => { splash(bgx, bgy, 1.25, 120); boomAt(bgx, bgy, 1.25); } });
        }
    }

    function callDrop(gx, gy) {
        sfx('whistle');
        G.fx.push({ k: 'chute', x: ix(gx, gy), y: iy(gx, gy), t: 0, dur: 0.9 });
        G.timers.push({
            t: 0.9, fn: () => {
                G.zones.push({ kind: 'stun', x: gx, y: gy, r: 2.4, t: 4 });
                G.enemies.forEach((e) => { if (e.alive && Math.hypot(e.x - gx, e.y - gy) <= 2.4) stunEnemy(e, 4); });
                G.keepHp = Math.min(100, G.keepHp + 10);
                addRing(ix(gx, gy), iy(gx, gy), 54, '#fde047', 0.5);
                addBurst(ix(gx, gy), iy(gx, gy) - 6, 12, ['#fde047', '#ffffff']);
                sfx('boom');
            }
        });
    }

    function placeMines(np) {
        const p = map.paths[np.pi];
        const d = Math.max(3.4, Math.min(p.len - 2, np.d));
        G.blockers.push({ kind: 'bar', path: np.pi, d, td: d, ready: true, hp: 160, max: 160, dps: 0, life: Infinity, seed: 0 });
        [1.4, 2.6, 3.8].forEach((off) => G.mines.push({ path: np.pi, d: Math.max(2.0, d - off) }));
        sfx('drop');
    }

    function callGuard(np) {
        const p = map.paths[np.pi];
        const d = Math.max(3.2, Math.min(p.len - 2.5, np.d));
        for (let i = 0; i < 3; i++) {
            G.blockers.push({ kind: 'guard', path: np.pi, d: p.len - 0.8 + i * 0.35, td: d + (i - 1) * 0.28, ready: false, hp: 110, max: 110, dps: 7, life: 22, seed: i * 3.1 });
        }
        sfx('drop');
    }

    function mergeTowers(src, dst) {
        const res = mergeResult(src, dst);
        if (!res) return false;
        const inv = src.invested;
        src.pad.tower = null;
        G.towers = G.towers.filter((t) => t !== src);
        if (selTower === src) selTower = dst;
        applyMerge(dst, res, inv);
        return true;
    }

    function sellTower(t) {
        G.coins += Math.floor(t.invested * 0.6);
        t.pad.tower = null;
        G.towers = G.towers.filter((x) => x !== t);
        selTower = null;
        sfx('sell');
        updatePanel();
    }

    /* ----------------------------------------------------------------------
       14. RENDER
       ---------------------------------------------------------------------- */
    const rlist = [];

    function towerCenter(t) { return { x: Math.round(ix(t.pad.gx + 0.5, t.pad.gy + 0.5)), y: Math.round(iy(t.pad.gx + 0.5, t.pad.gy + 0.5)) }; }

    function outlinePad(p, col) {
        const cx = Math.round(ix(p.gx + 0.5, p.gy + 0.5)), cy = Math.round(iy(p.gx + 0.5, p.gy + 0.5));
        pxLine(cx - 14, cy, cx, cy - 7, col, 1); pxLine(cx, cy - 7, cx + 14, cy, col, 1);
        pxLine(cx + 14, cy, cx, cy + 7, col, 1); pxLine(cx, cy + 7, cx - 14, cy, col, 1);
    }

    function activeCardId() { return drag && drag.src === 'card' && drag.moved ? drag.id : selCard; }

    // Is a world-space screen point (with margin) inside the camera view?
    function vis(sx, sy, m) { return sx > camX - m && sx < camX + VW + m && sy > camY - m - 40 && sy < camY + VH + m + 10; }

    function render() {
        if (canvas.width !== VW || canvas.height !== VH) {
            canvas.width = VW;
            canvas.height = VH;
            ctx.imageSmoothingEnabled = false;
        }
        C = ctx;
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.fillStyle = '#080c12';
        ctx.fillRect(0, 0, VW, VH);
        let shx = 0, shy = 0;
        if (G.keepFlash > 0) { shx = (Math.random() * 3 - 1) | 0; shy = (Math.random() * 3 - 1) | 0; }
        ctx.setTransform(1, 0, 0, 1, Math.round(-camX) + shx, Math.round(-camY) + shy);
        ctx.drawImage(groundCv, -GX0, -GY0);

        const blink = ((G.time * 4) | 0) & 1;

        G.zones.forEach((z) => {
            if (!vis(ix(z.x, z.y), iy(z.x, z.y), 120)) return;
            const c = z.kind === 'stun' ? '#fde047' : '#60a5fa';
            rangeEllipse(z.x, z.y, z.r, c, true);
            if (z.kind === 'crater') rangeEllipse(z.x, z.y, z.r * 0.5, '#3b82f6', false);
        });
        G.mines.forEach((m) => { posAt(map.paths[m.path], m.d, tmpPos); if (vis(ix(tmpPos.x, tmpPos.y), iy(tmpPos.x, tmpPos.y), 20)) drawMine(m); });

        const ac = activeCardId();
        const dragTower = drag && drag.src === 'tower' && drag.moved ? drag.tower : null;
        if (ac && CARD_BY_ID[ac].kind === 'tower') {
            const cd = CARD_BY_ID[ac];
            map.pads.forEach((p) => {
                if (!vis(ix(p.gx + 0.5, p.gy + 0.5), iy(p.gx + 0.5, p.gy + 0.5), 30)) return;
                if (!p.tower) outlinePad(p, blink ? '#4ade80' : '#86efac');
                else if (mergeResult(p.tower, { type: cd.type, lvl: 1 })) outlinePad(p, blink ? '#facc15' : '#fde68a');
            });
        } else if (dragTower) {
            map.pads.forEach((p) => {
                if (p === dragTower.pad || !vis(ix(p.gx + 0.5, p.gy + 0.5), iy(p.gx + 0.5, p.gy + 0.5), 30)) return;
                if (!p.tower) outlinePad(p, '#4ade80');
                else if (mergeResult(dragTower, p.tower)) outlinePad(p, blink ? '#facc15' : '#fde68a');
            });
        } else if (ac && CARD_BY_ID[ac].kind === 'worker') {
            map.nodes.forEach((n) => outlineNode(n, n.workers >= n.cap ? '#f87171' : (blink ? '#facc15' : '#fde68a')));
        }

        rlist.length = 0;
        map.decos.forEach((d) => { if (vis(ix(d.gx + 0.5, d.gy + 0.5), iy(d.gx + 0.5, d.gy + 0.5), 30)) rlist.push({ z: d.z, k: 0, o: d }); });
        map.outProps.forEach((d) => { if (vis(ix(d.gx, d.gy), iy(d.gx, d.gy), 42)) rlist.push({ z: d.z, k: 7, o: d }); });
        map.nodes.forEach((n) => { if (vis(ix(n.gx, n.gy), iy(n.gx, n.gy), 60)) rlist.push({ z: n.gx + n.gy, k: 5, o: n }); });
        rlist.push({ z: CEN + CEN + 1, k: 1, o: null });
        G.towers.forEach((t) => { if (vis(ix(t.pad.gx + 0.5, t.pad.gy + 0.5), iy(t.pad.gx + 0.5, t.pad.gy + 0.5), 30)) rlist.push({ z: t.pad.gx + t.pad.gy + 1, k: 2, o: t }); });
        G.enemies.forEach((e) => { if (vis(ix(e.x, e.y), iy(e.x, e.y), 30)) rlist.push({ z: e.x + e.y, k: 3, o: e }); });
        G.workers.forEach((w) => { if (vis(ix(w.x, w.y), iy(w.x, w.y), 20)) rlist.push({ z: w.x + w.y, k: 6, o: w }); });
        G.blockers.forEach((b) => { posAt(map.paths[b.path], b.d, tmpPos); if (vis(ix(tmpPos.x, tmpPos.y), iy(tmpPos.x, tmpPos.y), 20)) rlist.push({ z: tmpPos.x + tmpPos.y, k: 4, o: b }); });
        rlist.sort((a, b) => a.z - b.z);
        rlist.forEach((r) => {
            if (r.k === 0) {
                const cx = Math.round(ix(r.o.gx + 0.5, r.o.gy + 0.5)), cy = Math.round(iy(r.o.gx + 0.5, r.o.gy + 0.5));
                if (r.o.kind === 'tree') drawTree(cx, cy, r.o.v); else drawRock(cx, cy, r.o.v);
            } else if (r.k === 1) drawKeep();
            else if (r.k === 2) {
                const t = r.o, c = towerCenter(t);
                const ghosted = dragTower === t;
                if (ghosted) ctx.globalAlpha = 0.3;
                drawTowerSprite(t.type, t.lvl, c.x, c.y, t.ang, t.flash, G.time, true);
                ctx.globalAlpha = 1;
            } else if (r.k === 3) drawEnemy(r.o);
            else if (r.k === 5) drawNode(r.o);
            else if (r.k === 6) drawWorker(r.o);
            else if (r.k === 7) drawOutProp(r.o);
            else drawBlocker(r.o);
        });

        G.proj.forEach((p) => {
            const x = Math.round(ix(p.x, p.y)), y = Math.round(iy(p.x, p.y));
            if (p.k === 'bullet') { R(x - 1, y - 14, 2, 2, '#fde68a'); R(x, y - 13, 1, 1, '#ffffff'); }
            else {
                R(x - 2, y - 4 - p.z, 4, 4, '#1f2937'); R(x - 1, y - 4 - p.z, 2, 2, '#9ca3af');
                R(x - 2, y - 1, 4, 1, 'rgba(0,0,0,0.3)');
            }
        });

        G.fx.forEach((f) => {
            if (f.k === 'ring') {
                const k = f.t / f.dur, r = f.r * (0.3 + 0.7 * k);
                pxEllipse(Math.round(f.x), Math.round(f.y), r, r * 0.5, f.c, false);
            } else if (f.k === 'tracer') {
                pxLine(f.x1, f.y1, f.x2, f.y2, '#f5f3ff', 1);
            } else if (f.k === 'plane') {
                const px = f.x + (f.t - 1.06) * 165, py = f.y - 56;
                R(px - 9, f.y - 1, 18, 3, 'rgba(0,0,0,0.25)');
                R(px - 3, py - 3, 14, 4, '#9aa6b8'); R(px - 9, py - 2, 4, 2, '#7d8aa0');
                R(px - 1, py - 8, 4, 12, '#7d8aa0'); R(px + 9, py - 3, 3, 2, '#e2e8f0');
            } else if (f.k === 'bomb') {
                if (f.t >= 0) { const k = f.t / f.dur; R(f.x - 1, f.y - 56 + k * 56, 3, 4, '#111827'); R(f.x - 1, f.y - 56 + k * 56, 2, 1, '#ef4444'); }
            } else if (f.k === 'chute') {
                const k = f.t / f.dur, yy = f.y - 70 + k * 70;
                R(f.x - 8, yy - 14, 16, 4, '#f87171'); R(f.x - 6, yy - 10, 12, 2, '#fb7185');
                pxLine(f.x - 7, yy - 8, f.x - 2, yy, '#e5e7eb', 1); pxLine(f.x + 7, yy - 8, f.x + 2, yy, '#e5e7eb', 1);
                R(f.x - 3, yy, 6, 5, '#a16207'); R(f.x - 1, yy, 2, 5, '#facc15');
            }
        });
        G.parts.forEach((q) => { C.globalAlpha = Math.max(0, 1 - q.t / q.life); R(q.x, q.y, q.s, q.s, q.c); });
        ctx.globalAlpha = 1;

        if (selTower) {
            const s = STAT[selTower.type][selTower.lvl - 1];
            rangeEllipse(selTower.pad.gx + 0.5, selTower.pad.gy + 0.5, s.R, 'rgba(255,255,255,0.7)', true);
            outlinePad(selTower.pad, '#facc15');
        }
        if (ptr.inside && ac) {
            const card = CARD_BY_ID[ac];
            const ev = evalCard(card, ptr.x, ptr.y);
            const col = ev.ok ? '#4ade80' : '#f87171';
            if (card.kind === 'worker') {
                if (ev.node) outlineNode(ev.node, col);
            } else if (card.kind === 'tower' && ev.pad) {
                const s = STAT[ev.res ? ev.res.type : card.type][(ev.res ? ev.res.lvl : 1) - 1];
                rangeEllipse(ev.pad.gx + 0.5, ev.pad.gy + 0.5, s.R, col, true);
            } else if (card.sup === 'air' || card.sup === 'drop') {
                const g = toGrid(ptr.x, ptr.y);
                rangeEllipse(g.x, g.y, card.r, col, true);
            } else if (ev.np) {
                rangeEllipse(ev.np.x, ev.np.y, 0.6, col, false);
            }
        }
        if (dragTower && ptr.inside) {
            ctx.globalAlpha = 0.8;
            drawTowerSprite(dragTower.type, dragTower.lvl, Math.round(ptr.x), Math.round(ptr.y + 6), dragTower.ang, 0, G.time, false);
            ctx.globalAlpha = 1;
        }
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        drawMinimap();
    }

    /* ----------------------------------------------------------------------
       15. HUD, CARDS UI, PANEL, OVERLAY
       ---------------------------------------------------------------------- */
    const el = {
        wave: $('hud-wave'), keep: $('hud-keep'), keepBar: $('hud-keep-bar'), coins: $('hud-coins'), income: $('hud-income'),
        next: $('hud-next'), kills: $('hud-kills'), workers: $('hud-workers'), hint: $('hint-line'), bar: $('card-bar'),
        panel: $('tower-panel'), tpName: $('tp-name'), tpLv: $('tp-lv'), tpSell: $('tp-sell'),
        ov: $('ov'), ovTitle: $('ov-title'), ovDesc: $('ov-desc'), ovStats: $('ov-stats'), ovBtn: $('ov-btn'), ovBtnLbl: $('ov-btn-lbl'),
        ghost: $('drag-ghost'), ghostCv: $('ghost-canvas'),
        pause: $('btn-pause'), speed: $('btn-speed'), sfx: $('btn-sfx'), kill: $('btn-kill')
    };
    const cardEls = {};
    const hc = {};

    function buildCards() {
        el.bar.innerHTML = '';
        CARDS.forEach((c, i) => {
            if (i === 1 || i === 4) { const sp = document.createElement('div'); sp.className = 'card-sep'; el.bar.appendChild(sp); }
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'card kind-' + c.kind;
            b.innerHTML = '<span class="card-cost mono">' + c.cost + '</span><canvas width="32" height="32"></canvas>' +
                '<span class="card-name" data-i18n="card_' + c.id + '"></span><span class="card-sub" data-i18n="sub_' + c.id + '"></span><div class="card-cd mono"></div>';
            el.bar.appendChild(b);
            drawCardIcon(b.querySelector('canvas').getContext('2d'), c);
            cardEls[c.id] = b;
            bindCard(b, c);
        });
    }

    function applyI18n() {
        document.documentElement.lang = lang;
        document.querySelectorAll('[data-i18n]').forEach((n) => { n.textContent = T(n.getAttribute('data-i18n')); });
        document.querySelectorAll('.t-lang-btn').forEach((b) => b.classList.toggle('active', b.dataset.lang === lang));
        el.sfx.textContent = T(sfxOn ? 'sfx_on' : 'sfx_off');
        el.kill.textContent = T(killOn ? 'kill_on' : 'kill_off');
        el.sfx.classList.toggle('is-off', !sfxOn);
        el.kill.classList.toggle('is-off', !killOn);
        el.pause.textContent = T(G.mode === 'paused' ? 'btn_resume' : 'btn_pause');
        updateOverlay();
        updatePanel();
        updateHint();
    }

    function hudTick() {
        const w = G.wave, k = Math.ceil(G.keepHp), c = Math.floor(G.coins), n = Math.max(0, Math.ceil(G.countdown)), ks = G.kills;
        const ic = calcIncome();
        const incTxt = '+' + ic.inc.toFixed(1) + '/s ×' + ic.mult.toFixed(1);
        const wk = G.workers.length;
        if (hc.w !== w) { hc.w = w; el.wave.textContent = w; }
        if (hc.k !== k) { hc.k = k; el.keep.textContent = k; el.keepBar.style.width = k + '%'; el.keepBar.classList.toggle('is-low', k <= 30); }
        if (hc.c !== c) { hc.c = c; el.coins.textContent = c; }
        if (hc.n !== n) { hc.n = n; el.next.textContent = n; }
        if (hc.ks !== ks) { hc.ks = ks; el.kills.textContent = ks; }
        if (hc.i !== incTxt) { hc.i = incTxt; el.income.textContent = incTxt; }
        if (hc.wk !== wk) { hc.wk = wk; el.workers.textContent = wk; }
        CARDS.forEach((cd) => {
            const e = cardEls[cd.id], cdv = G.cd[cd.id] || 0, cost = costOf(cd), poor = G.coins < cost;
            const s = cdv > 0 ? Math.ceil(cdv) : 0;
            const st = (poor ? 1 : 0) + (s ? 2 : 0) + ((selCard === cd.id) ? 4 : 0);
            if (e._st !== st || e._s !== s || e._c !== cost) {
                e._st = st; e._s = s; e._c = cost;
                e.classList.toggle('is-poor', poor);
                e.classList.toggle('is-cd', s > 0);
                e.classList.toggle('is-selected', selCard === cd.id);
                e.querySelector('.card-cd').textContent = s || '';
                e.querySelector('.card-cost').textContent = cost;
            }
        });
    }

    function updatePanel() {
        if (!selTower || G.mode === 'menu') { el.panel.hidden = true; return; }
        el.panel.hidden = false;
        el.tpName.textContent = T('tn_' + selTower.type);
        el.tpLv.textContent = T('lv') + ' ' + selTower.lvl + ' / 3';
        el.tpSell.textContent = T('btn_sell') + ' +' + Math.floor(selTower.invested * 0.6);
    }

    function setHint(key2, cls, arg) {
        el.hint.textContent = T(key2, arg);
        el.hint.className = 'hint-line mono' + (cls ? ' ' + cls : '');
    }
    function updateHint() {
        if (G.mode === 'menu') { setHint('hint_idle'); return; }
        const ac = activeCardId();
        if (ac && ptr.inside) {
            const ev = evalCard(CARD_BY_ID[ac], ptr.x, ptr.y);
            setHint(ev.msg, ev.ok ? 'is-good' : 'is-bad', ev.res ? T('tn_' + ev.res.type) + ' ' + T('lv') + ev.res.lvl : '');
            return;
        }
        if (drag && drag.src === 'tower' && drag.moved && ptr.inside) {
            const pad = padAt(toGrid(ptr.x, ptr.y + 8), 1.15);
            if (!pad || pad === drag.tower.pad) { setHint('hint_nopad', 'is-bad'); return; }
            if (!pad.tower) { setHint('hint_move', 'is-good'); return; }
            const res = mergeResult(drag.tower, pad.tower);
            if (res) setHint('hint_merge', 'is-good', T('tn_' + res.type) + ' ' + T('lv') + res.lvl); else setHint('hint_nomerge', 'is-bad');
            return;
        }
        setHint(selCard ? 'hint_pick' : 'hint_idle');
    }

    function updateOverlay() {
        if (G.mode === 'play') { el.ov.hidden = true; return; }
        el.ov.hidden = false;
        el.ovStats.hidden = true;
        if (G.mode === 'menu') {
            el.ovTitle.textContent = T('menu_title'); el.ovDesc.textContent = T('menu_desc'); el.ovBtnLbl.textContent = T('btn_start');
        } else if (G.mode === 'paused') {
            el.ovTitle.textContent = T('paused_title'); el.ovDesc.textContent = T('paused_desc'); el.ovBtnLbl.textContent = T('btn_resume');
        } else {
            el.ovTitle.textContent = T('over_title'); el.ovDesc.textContent = T('over_desc', G.wave); el.ovBtnLbl.textContent = T('btn_again');
            el.ovStats.hidden = false;
            $('ov-wave').textContent = G.wave; $('ov-kills').textContent = G.kills; $('ov-best').textContent = bestWave;
        }
    }

    /* ----------------------------------------------------------------------
       16. MODE CONTROL, CAMERA & LOOP
       ---------------------------------------------------------------------- */
    let raf = 0, last = 0;
    const held = Object.create(null);

    function cameraAuto(dt) {
        const sp = (340 / Math.max(0.6, zoomScale)) * dt;
        let dx = 0, dy = 0;
        if (held.ArrowLeft || held.KeyA) dx -= sp;
        if (held.ArrowRight || held.KeyD) dx += sp;
        if (held.ArrowUp || held.KeyW) dy -= sp;
        if (held.ArrowDown || held.KeyS) dy += sp;
        if (drag && drag.moved && (drag.src === 'card' || drag.src === 'tower') && ptr.inside) {
            const z = Math.max(16, Math.round(28 / Math.max(0.7, zoomScale))), es = (300 / Math.max(0.6, zoomScale)) * dt;
            if (ptr.vx < z) dx -= es;
            else if (ptr.vx > VW - z) dx += es;
            if (ptr.vy < z) dy -= es;
            else if (ptr.vy > VH - z && drag.src === 'tower') dy += es;
        }
        if (dx || dy) { camX += dx; camY += dy; clampCam(); }
    }

    function frame(now) {
        raf = 0;
        const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
        last = now;
        if (G.mode === 'play') {
            for (let k = 0; k < G.speed && G.mode === 'play'; k++) update(dt);
            cameraAuto(dt);
        }
        ptr.x = ptr.vx + camX; ptr.y = ptr.vy + camY;
        render();
        hudTick();
        if (G.mode === 'play') raf = requestAnimationFrame(frame);
    }
    function requestRender() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } }

    function setMode(m) {
        G.mode = m;
        el.pause.textContent = T(m === 'paused' ? 'btn_resume' : 'btn_pause');
        updateOverlay();
        updatePanel();
        requestRender();
    }

    function gameOver() {
        if (G.wave > bestWave) { bestWave = G.wave; localStorage.setItem('fo_td_best', String(bestWave)); }
        drag = null; selCard = null; hideGhost();
        setMode('over');
    }

    function togglePause() {
        if (G.mode === 'play') setMode('paused');
        else if (G.mode === 'paused') setMode('play');
    }

    function primaryAction() {
        audio();
        if (G.mode === 'menu') { setMode('play'); sfx('wave'); }
        else if (G.mode === 'paused') setMode('play');
        else { newMap(); setMode('play'); }
        updateHint();
    }

    /* ----------------------------------------------------------------------
       17. INPUT (pan, drag & drop, tap-to-select, minimap)
       ---------------------------------------------------------------------- */
    const ptr = { x: -99, y: -99, vx: -99, vy: -99, inside: false };
    let drag = null, selCard = null, selTower = null;

    function setPtr(cx, cy) {
        const r = canvas.getBoundingClientRect();
        ptr.vx = (cx - r.left) / r.width * VW;
        ptr.vy = (cy - r.top) / r.height * VH;
        ptr.x = ptr.vx + camX;
        ptr.y = ptr.vy + camY;
        ptr.inside = cx >= r.left && cx <= r.right && cy >= r.top && cy <= r.bottom;
    }

    function towerAt(x, y) {
        let best = null, bd = 15;
        G.towers.forEach((t) => {
            const c = towerCenter(t);
            const dd = Math.hypot(x - c.x, y - (c.y - 10));
            if (dd < bd) { bd = dd; best = t; }
        });
        return best;
    }

    function tryUseCard(id, x, y) {
        const card = CARD_BY_ID[id];
        const ev = evalCard(card, x, y);
        if (!ev.ok) { sfx('error'); setHint(ev.msg, 'is-bad'); return false; }
        useCard(card, ev);
        selCard = null;
        return true;
    }

    function dropTower(tw, x, y) {
        const pad = padAt(toGrid(x, y + 8), 1.15);
        if (!pad || pad === tw.pad) return;
        if (!pad.tower) {
            tw.pad.tower = null; pad.tower = tw; tw.pad = pad;
            sfx('drop');
        } else if (!mergeTowers(tw, pad.tower)) { sfx('error'); setHint('hint_nomerge', 'is-bad'); }
    }

    function showGhost(card) {
        const g = el.ghostCv.getContext('2d');
        g.imageSmoothingEnabled = false;
        drawCardIcon(g, card);
        el.ghost.hidden = false;
    }
    function hideGhost() { el.ghost.hidden = true; }
    function moveGhost(cx, cy) { el.ghost.style.left = cx + 'px'; el.ghost.style.top = cy + 'px'; }

    function bindCard(node, card) {
        node.addEventListener('pointerdown', (e) => {
            if (G.mode !== 'play' || drag) return;
            if (e.pointerType === 'mouse' && e.button !== 0) return;
            e.preventDefault();
            audio();
            drag = { src: 'card', id: card.id, sx: e.clientX, sy: e.clientY, moved: false, pid: e.pointerId };
            try { node.setPointerCapture(e.pointerId); } catch (_) { /* noop */ }
            sfx('pick');
        });
        node.addEventListener('pointermove', (e) => {
            if (!drag || drag.src !== 'card' || drag.pid !== e.pointerId) return;
            setPtr(e.clientX, e.clientY);
            if (!drag.moved && Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) > 7) { drag.moved = true; selCard = null; showGhost(card); }
            if (drag.moved) { moveGhost(e.clientX, e.clientY); updateHint(); }
            requestRender();
        });
        const finish = (e, cancel) => {
            if (!drag || drag.src !== 'card' || drag.pid !== e.pointerId) return;
            const d = drag;
            drag = null;
            hideGhost();
            setPtr(e.clientX, e.clientY);
            if (!cancel) {
                if (d.moved) { if (ptr.inside) tryUseCard(d.id, ptr.x, ptr.y); }
                else { selCard = (selCard === d.id) ? null : d.id; selTower = null; updatePanel(); }
            }
            updateHint();
            requestRender();
        };
        node.addEventListener('pointerup', (e) => finish(e, false));
        node.addEventListener('pointercancel', (e) => finish(e, true));
    }

    const activePtrs = new Map();

    function getMinZoom() {
        return Math.min(0.85, Math.max(0.38, Math.min(stageW / (WW + 24), stageH / (WH + 24))));
    }

    function applyZoomStyle() {
        canvas.style.imageRendering = zoomScale < 0.96 ? 'auto' : 'pixelated';
    }

    function setZoomAt(targetScale, clientX, clientY) {
        const next = Math.max(getMinZoom(), Math.min(ZOOM_MAX, targetScale));
        const r = canvas.getBoundingClientRect();
        const ax = clientX != null ? (clientX - r.left) : r.width * 0.5;
        const ay = clientY != null ? (clientY - r.top) : r.height * 0.5;
        const fx = r.width > 0 ? Math.max(0, Math.min(1, ax / r.width)) : 0.5;
        const fy = r.height > 0 ? Math.max(0, Math.min(1, ay / r.height)) : 0.5;
        const wx = camX + fx * VW;
        const wy = camY + fy * VH;
        zoomScale = next;
        zoomAuto = false;
        VW = Math.max(120, Math.round(stageW / zoomScale));
        VH = Math.max(90, Math.round(stageH / zoomScale));
        applyZoomStyle();
        camX = wx - fx * VW;
        camY = wy - fy * VH;
        clampCam();
        if (clientX != null && clientY != null) setPtr(clientX, clientY);
        requestRender();
    }

    function pinchMetrics() {
        const it = activePtrs.values();
        const a = it.next().value, b = it.next().value;
        return {
            mx: (a.x + b.x) * 0.5,
            my: (a.y + b.y) * 0.5,
            dist: Math.max(8, Math.hypot(b.x - a.x, b.y - a.y))
        };
    }

    canvas.addEventListener('wheel', (e) => {
        if (G.mode === 'menu') return;
        e.preventDefault();
        let dy = e.deltaY;
        if (e.deltaMode === 1) dy *= 32;
        else if (e.deltaMode === 2) dy *= 240;
        const speed = e.ctrlKey ? 0.008 : 0.0016;
        const factor = Math.exp(-Math.max(-180, Math.min(180, dy)) * speed);
        setZoomAt(zoomScale * factor, e.clientX, e.clientY);
    }, { passive: false });

    canvas.addEventListener('gesturestart', (e) => e.preventDefault());

    canvas.addEventListener('pointerdown', (e) => {
        if (G.mode === 'menu') return;
        if (drag && drag.src === 'card') return;
        if (e.pointerType === 'mouse' && e.button !== 0 && e.button !== 1) return;
        e.preventDefault();
        audio();
        activePtrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
        try { canvas.setPointerCapture(e.pointerId); } catch (_) { /* noop */ }

        if (activePtrs.size >= 2) {
            const pm = pinchMetrics();
            drag = { src: 'pinch', prevMx: pm.mx, prevMy: pm.my, prevDist: pm.dist, moved: true };
            canvas.classList.add('is-panning');
            ptr.inside = false;
            updateHint();
            requestRender();
            return;
        }

        if (drag) return;
        setPtr(e.clientX, e.clientY);
        const tw = G.mode === 'play' && !selCard && e.button !== 1 ? towerAt(ptr.x, ptr.y) : null;
        if (tw) drag = { src: 'tower', tower: tw, sx: e.clientX, sy: e.clientY, moved: false, pid: e.pointerId };
        else drag = { src: 'pan', sx: e.clientX, sy: e.clientY, cx0: camX, cy0: camY, moved: false, pid: e.pointerId };
        requestRender();
    });

    canvas.addEventListener('pointermove', (e) => {
        if (activePtrs.has(e.pointerId)) activePtrs.set(e.pointerId, { x: e.clientX, y: e.clientY });

        if (drag && drag.src === 'pinch' && activePtrs.size >= 2) {
            const pm = pinchMetrics();
            const r = canvas.getBoundingClientRect();
            if (r.width > 0 && r.height > 0) {
                camX -= (pm.mx - drag.prevMx) / r.width * VW;
                camY -= (pm.my - drag.prevMy) / r.height * VH;
            }
            setZoomAt(zoomScale * (pm.dist / drag.prevDist), pm.mx, pm.my);
            drag.prevMx = pm.mx;
            drag.prevMy = pm.my;
            drag.prevDist = pm.dist;
            return;
        }

        setPtr(e.clientX, e.clientY);
        if (drag && drag.pid === e.pointerId) {
            if (!drag.moved && Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) > 6) {
                drag.moved = true;
                if (drag.src === 'tower') sfx('pick'); else canvas.classList.add('is-panning');
            }
            if (drag.src === 'pan' && drag.moved) {
                const r = canvas.getBoundingClientRect();
                if (r.width > 0 && r.height > 0) {
                    camX = drag.cx0 - (e.clientX - drag.sx) * (VW / r.width);
                    camY = drag.cy0 - (e.clientY - drag.sy) * (VH / r.height);
                    clampCam();
                }
            }
        }
        updateHint();
        requestRender();
    });

    const canvasUp = (e, cancel) => {
        activePtrs.delete(e.pointerId);

        if (drag && drag.src === 'pinch') {
            if (activePtrs.size >= 2) {
                const pm = pinchMetrics();
                drag.prevMx = pm.mx;
                drag.prevMy = pm.my;
                drag.prevDist = pm.dist;
            } else if (activePtrs.size === 1) {
                const rem = activePtrs.entries().next().value;
                drag = { src: 'pan', sx: rem[1].x, sy: rem[1].y, cx0: camX, cy0: camY, moved: true, pid: rem[0] };
            } else {
                drag = null;
                canvas.classList.remove('is-panning');
            }
            updateHint();
            requestRender();
            return;
        }

        if (!drag || (drag.src !== 'tower' && drag.src !== 'pan') || drag.pid !== e.pointerId) return;
        const d = drag;
        drag = null;
        activePtrs.clear();
        canvas.classList.remove('is-panning');
        setPtr(e.clientX, e.clientY);
        if (!cancel) {
            if (d.src === 'tower') {
                if (d.moved) { if (ptr.inside) dropTower(d.tower, ptr.x, ptr.y); }
                else { selTower = d.tower; selCard = null; sfx('pick'); updatePanel(); }
            } else if (!d.moved && G.mode === 'play') {
                if (selCard) tryUseCard(selCard, ptr.x, ptr.y);
                else { selTower = null; updatePanel(); }
            }
        }
        updatePanel();
        updateHint();
        requestRender();
    };
    canvas.addEventListener('pointerup', (e) => canvasUp(e, false));
    canvas.addEventListener('pointercancel', (e) => canvasUp(e, true));
    canvas.addEventListener('pointerleave', () => { if (!drag) ptr.inside = false; });
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());

    // Minimap: tap / drag to jump the camera
    let mmDrag = false;
    function mmJump(e) {
        const r = mm.getBoundingClientRect();
        centerCam((e.clientX - r.left) / r.width * WW, (e.clientY - r.top) / r.height * WH);
        requestRender();
    }
    mm.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); mmDrag = true; try { mm.setPointerCapture(e.pointerId); } catch (_) { /* noop */ } mmJump(e); });
    mm.addEventListener('pointermove', (e) => { if (mmDrag) mmJump(e); });
    mm.addEventListener('pointerup', () => { mmDrag = false; });
    mm.addEventListener('pointercancel', () => { mmDrag = false; });

    $('tp-close').addEventListener('click', () => { selTower = null; updatePanel(); requestRender(); });
    el.tpSell.addEventListener('click', () => { if (selTower && G.mode === 'play') sellTower(selTower); requestRender(); });
    $('btn-send').addEventListener('click', sendNow);
    el.pause.addEventListener('click', togglePause);
    el.speed.addEventListener('click', () => { G.speed = G.speed === 1 ? 2 : 1; el.speed.textContent = 'x' + G.speed; });
    el.sfx.addEventListener('click', () => { sfxOn = !sfxOn; localStorage.setItem('fo_td_sfx', sfxOn ? '1' : '0'); applyI18n(); });
    el.kill.addEventListener('click', () => { killOn = !killOn; localStorage.setItem('fo_td_kill', killOn ? '1' : '0'); applyI18n(); });
    $('btn-newmap').addEventListener('click', () => { newMap(); setMode('menu'); });
    el.ovBtn.addEventListener('click', primaryAction);
    document.querySelectorAll('.t-lang-btn').forEach((b) => b.addEventListener('click', () => {
        lang = b.dataset.lang; localStorage.setItem('fo_lang', lang); applyI18n();
    }));
    $('zoom-in').addEventListener('click', () => { setZoomAt(zoomScale * 1.28); });
    $('zoom-out').addEventListener('click', () => { setZoomAt(zoomScale / 1.28); });

    window.addEventListener('keydown', (e) => {
        held[e.code] = true;
        if (e.code === 'Escape' || e.code === 'KeyP') { if (G.mode === 'play' || G.mode === 'paused') togglePause(); }
        if (e.code === 'Escape') { selCard = null; selTower = null; updatePanel(); updateHint(); requestRender(); }
    });
    window.addEventListener('keyup', (e) => { held[e.code] = false; });
    window.addEventListener('blur', () => {
        for (const k in held) held[k] = false;
        activePtrs.clear();
        if (drag && drag.src === 'pinch') { drag = null; canvas.classList.remove('is-panning'); }
    });
    document.addEventListener('visibilitychange', () => { if (document.hidden && G.mode === 'play') setMode('paused'); });

    /* ----------------------------------------------------------------------
       18. LAYOUT & INIT
       ---------------------------------------------------------------------- */
    function layout() {
        const st = $('t-stage');
        const mob = window.innerWidth <= 760;
        const pad = mob ? 8 : 16;
        const hintH = (el.hint ? el.hint.offsetHeight : 16) + (mob ? 4 : 8);
        stageW = Math.max(200, st.clientWidth - pad);
        stageH = Math.max(130, st.clientHeight - pad - hintH);
        if (zoomAuto) zoomScale = stageW >= 1700 ? 2.75 : (stageW < 520 ? 1.25 : 2);
        zoomScale = Math.max(getMinZoom(), Math.min(ZOOM_MAX, zoomScale));
        const cxw = camX + VW / 2, cyw = camY + VH / 2;
        VW = Math.max(120, Math.round(stageW / zoomScale));
        VH = Math.max(90, Math.round(stageH / zoomScale));
        canvas.width = VW; canvas.height = VH;
        ctx.imageSmoothingEnabled = false;
        canvas.style.width = stageW + 'px';
        canvas.style.height = stageH + 'px';
        applyZoomStyle();
        camX = cxw - VW / 2; camY = cyw - VH / 2;
        clampCam();
        requestRender();
    }
    if (typeof ResizeObserver === 'function') new ResizeObserver(layout).observe($('t-stage'));
    else window.addEventListener('resize', layout);

    buildCards();
    layout();
    newMap();
    applyI18n();
    render();
    hudTick();
})();
