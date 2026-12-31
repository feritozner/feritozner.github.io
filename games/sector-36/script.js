/* ==========================================================================
   SECTOR 36 — CLASSIC 2.5D FIRST-PERSON SHOOTER (WEB & MOBILE)
   - Grounded brick/stone/concrete bunker architecture & humanoid soldiers
   - Classic firearms: 9mm Pistol, 12G Pump Shotgun, Assault Rifle
   - 36x36 Multi-Room Arena · Low-CPU 320-ray DDA + Pre-cached Color LUT
   ========================================================================== */

(function () {
    'use strict';

    /* ----------------------------------------------------------------------
       1. BILINGUAL DICTIONARY (EN / TR) — ZERO CYBER JARGON
       ---------------------------------------------------------------------- */
    const I18N = {
        en: {
            lbl_sens: 'SENS',
            btn_back: 'Games',
            hud_wave: 'WAVE',
            hud_score: 'SCORE',
            hud_best: 'BEST',
            hud_health: 'HEALTH',
            stat_kills: 'KILLS',
            wpn_short_0: 'PISTOL',
            wpn_short_1: 'SHOTGUN',
            wpn_short_2: 'RIFLE',
            wpn_title_0: '9MM PISTOL',
            wpn_title_1: '12G SHOTGUN',
            wpn_title_2: 'ASSAULT RIFLE',
            modal_genre_tag: 'FIRST-PERSON SHOOTER · 36×36 ARENA',
            kb_move: 'Move',
            kb_sprint: 'Sprint',
            kb_shoot: 'Aim & Fire',
            kb_weapons: 'Weapons',
            kb_reload: 'Reload',
            kb_pause: 'Pause',
            tb_left: 'LEFT STICK',
            tb_move_sprint: 'Move & Sprint',
            tb_right: 'RIGHT DRAG',
            tb_aim: '360° Aim',
            tb_fire_reload: 'Shoot & Reload',
            tb_tap_wpn: 'Tap Weapon',
            touch_fire: 'FIRE',
            btn_start: 'Start Game',
            btn_resume: 'Resume',
            btn_retry: 'Play Again',
            btn_restart: 'Restart',
            menu_intro: 'Survive escalating enemy waves across a 36×36 multi-room arena. Unlock the shotgun and assault rifle, and collect health kits and ammo boxes.',
            menu_paused_title: 'GAME PAUSED',
            menu_paused_desc: 'Game is paused. Click or tap Resume to continue playing.',
            menu_over_title: 'GAME OVER',
            menu_over_desc: 'You were eliminated. Check your match stats below or start a new round.',
            enemies_suffix: 'ENEMIES',
            area_prefix: 'AREA ',
            toast_wave: 'WAVE',
            toast_cleared: 'WAVE CLEARED // +20 HEALTH',
            toast_reload: 'RELOADING...',
            toast_no_ammo: 'OUT OF AMMO',
            toast_unlock_sg: 'NEW WEAPON: [2] 12G SHOTGUN',
            toast_unlock_ar: 'NEW WEAPON: [3] ASSAULT RIFLE',
            toast_medkit: '+30 HEALTH',
            toast_ammo: '+AMMO BOX'
        },
        tr: {
            lbl_sens: 'HASSASİYET',
            btn_back: 'Oyunlar',
            hud_wave: 'DALGA',
            hud_score: 'SKOR',
            hud_best: 'REKOR',
            hud_health: 'CAN',
            stat_kills: 'VURULAN',
            wpn_short_0: 'TABANCA',
            wpn_short_1: 'POMPALI',
            wpn_short_2: 'TÜFEK',
            wpn_title_0: '9MM TABANCA',
            wpn_title_1: '12G POMPALI',
            wpn_title_2: 'OTOMATİK TÜFEK',
            modal_genre_tag: 'BİRİNCİ ŞAHIS NİŞANCI · 36×36 HARİTA',
            kb_move: 'Hareket',
            kb_sprint: 'Koşu',
            kb_shoot: 'Nişan & Ateş',
            kb_weapons: 'Silahlar',
            kb_reload: 'Şarjör',
            kb_pause: 'Duraklat',
            tb_left: 'SOL ANALOG',
            tb_move_sprint: 'Yürü & Koş',
            tb_right: 'SAĞ SÜRÜKLE',
            tb_aim: '360° Nişan',
            tb_fire_reload: 'Ateş & Şarjör',
            tb_tap_wpn: 'Silah Seç',
            touch_fire: 'ATEŞ',
            btn_start: 'Oyuna Başla',
            btn_resume: 'Devam Et',
            btn_retry: 'Tekrar Oyna',
            btn_restart: 'Yeniden Başlat',
            menu_intro: '36×36 çok odalı haritada artan düşman dalgalarına karşı hayatta kalın. Pompalı ve otomatik tüfeği açın, sağlık çantalarını ve mermi kutularını toplayın.',
            menu_paused_title: 'OYUN DURAKLATILDI',
            menu_paused_desc: 'Oyun duraklatıldı. Devam etmek için tıklayın veya dokunun.',
            menu_over_title: 'OYUN BİTTİ',
            menu_over_desc: 'Elendiniz. Maç istatistiklerinizi aşağıdan inceleyebilir veya yeni tura başlayabilirsiniz.',
            enemies_suffix: 'DÜŞMAN',
            area_prefix: 'BÖLGE ',
            toast_wave: 'DALGA',
            toast_cleared: 'DALGA TEMİZLENDİ // +20 CAN',
            toast_reload: 'ŞARJÖR DEĞİŞTİRİLİYOR...',
            toast_no_ammo: 'MERMİ BİTTİ',
            toast_unlock_sg: 'YENİ SİLAH: [2] 12G POMPALI',
            toast_unlock_ar: 'YENİ SİLAH: [3] OTOMATİK TÜFEK',
            toast_medkit: '+30 CAN',
            toast_ammo: '+MERMİ KUTUSU'
        }
    };

    let lang = localStorage.getItem('fo_lang') === 'tr' ? 'tr' : 'en';

    let isTouchMode =
        window.matchMedia('(hover: none) and (pointer: coarse)').matches ||
        /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent || '');

    function setTouchMode(enabled) {
        isTouchMode = enabled;
        document.documentElement.classList.toggle('is-touch-mode', enabled);
    }
    setTouchMode(isTouchMode);

    window.addEventListener('touchstart', () => {
        if (!isTouchMode) setTouchMode(true);
    }, { passive: true, once: true });

    function applyTranslations() {
        const dict = I18N[lang];
        document.documentElement.lang = lang;
        document.querySelectorAll('.g-lang-btn').forEach((b) => {
            b.classList.toggle('active', b.dataset.lang === lang);
        });
        document.querySelectorAll('[data-i18n]').forEach((el) => {
            const k = el.getAttribute('data-i18n');
            if (dict[k]) el.textContent = dict[k];
        });
    }

    window.setGameLang = function (nextLang) {
        if (!I18N[nextLang]) return;
        lang = nextLang;
        localStorage.setItem('fo_lang', lang);
        applyTranslations();
        refreshOverlayCopy();
        forceHudSync();
    };

    /* ----------------------------------------------------------------------
       2. CONSTANTS, PRE-ALLOCATED BUFFERS & REALISTIC MATERIAL LUT
       ---------------------------------------------------------------------- */
    const SCREEN_W = 640;
    const SCREEN_H = 360;
    const HALF_H = 180;
    const STRIP_W = 2;
    const RAY_COLS = SCREEN_W / STRIP_W; // 320 rays
    const MAP_SIZE = 36;
    const FOV_PLANE = 0.72;
    const MAX_RENDER_DIST = 26.0;

    const canvas = document.getElementById('game-canvas');
    const ctx = canvas.getContext('2d', { alpha: false });
    const radarCanvas = document.getElementById('radar-canvas');
    const rCtx = radarCanvas.getContext('2d', { alpha: false });

    const zBuffer = new Float32Array(RAY_COLS);

    // Grounded industrial concrete ceiling & stone/asphalt floor
    const ceilGrad = ctx.createLinearGradient(0, 0, 0, HALF_H);
    ceilGrad.addColorStop(0, '#2a2d32');
    ceilGrad.addColorStop(1, '#181a1d');

    const floorGrad = ctx.createLinearGradient(0, HALF_H, 0, SCREEN_H);
    floorGrad.addColorStop(0, '#1e1c1a');
    floorGrad.addColorStop(1, '#36322d');

    // Grounded architectural materials: Brick, Concrete, Olive Bunker, Sandstone/Wood
    const SHADE_STEPS = 32;
    const WALL_PALETTES = [
        [30, 30, 30],
        [168, 128, 102], // 1 Outer Brick / Terracotta Stone
        [154, 156, 158], // 2 Weathered Concrete
        [124, 136, 116], // 3 Olive Bunker Wall
        [176, 148, 112]  // 4 Warm Sandstone / Timber Pillars
    ];
    const WALL_LUT = WALL_PALETTES.map((rgb) => {
        const arr = new Array(SHADE_STEPS);
        for (let i = 0; i < SHADE_STEPS; i++) {
            const f = 0.14 + (i / (SHADE_STEPS - 1)) * 0.86;
            const r = (rgb[0] * f) | 0;
            const g = (rgb[1] * f) | 0;
            const b = (rgb[2] * f) | 0;
            arr[i] = '#' +
                (r < 16 ? '0' : '') + r.toString(16) +
                (g < 16 ? '0' : '') + g.toString(16) +
                (b < 16 ? '0' : '') + b.toString(16);
        }
        return arr;
    });

    /* ----------------------------------------------------------------------
       3. 36x36 MULTI-ROOM ARENA MAP
       ---------------------------------------------------------------------- */
    const mapGrid = new Uint8Array(MAP_SIZE * MAP_SIZE);
    const spawnNodes = [];

    function setTile(x, y, v) {
        if (x >= 0 && x < MAP_SIZE && y >= 0 && y < MAP_SIZE) {
            mapGrid[y * MAP_SIZE + x] = v;
        }
    }

    function getTile(x, y) {
        if (x < 0 || x >= MAP_SIZE || y < 0 || y >= MAP_SIZE) return 1;
        return mapGrid[y * MAP_SIZE + x];
    }

    function carveRect(x0, y0, x1, y1, val) {
        for (let y = y0; y <= y1; y++) {
            for (let x = x0; x <= x1; x++) {
                setTile(x, y, val);
            }
        }
    }

    function buildArena36() {
        mapGrid.fill(1);

        const bands = [
            [2, 10],
            [13, 22],
            [25, 33]
        ];

        for (let ry = 0; ry < 3; ry++) {
            for (let rx = 0; rx < 3; rx++) {
                const [x0, x1] = bands[rx];
                const [y0, y1] = bands[ry];
                carveRect(x0, y0, x1, y1, 0);

                const wallType = (rx === 1 && ry === 1) ? 4 : ((rx + ry) % 2 === 0 ? 2 : 3);
                for (let x = x0 - 1; x <= x1 + 1; x++) {
                    if (getTile(x, y0 - 1) !== 0) setTile(x, y0 - 1, wallType);
                    if (getTile(x, y1 + 1) !== 0) setTile(x, y1 + 1, wallType);
                }
                for (let y = y0 - 1; y <= y1 + 1; y++) {
                    if (getTile(x0 - 1, y) !== 0) setTile(x0 - 1, y, wallType);
                    if (getTile(x1 + 1, y) !== 0) setTile(x1 + 1, y, wallType);
                }
            }
        }

        // Connecting corridors
        carveRect(10, 5, 25, 7, 0);
        carveRect(10, 16, 25, 19, 0);
        carveRect(10, 28, 25, 30, 0);

        carveRect(5, 10, 7, 25, 0);
        carveRect(16, 10, 19, 25, 0);
        carveRect(28, 10, 30, 25, 0);

        // Side passages around center courtyard
        carveRect(11, 11, 13, 13, 0);
        carveRect(22, 11, 24, 13, 0);
        carveRect(11, 22, 13, 24, 0);
        carveRect(22, 22, 24, 24, 0);

        // Cover pillars & crates
        setTile(15, 15, 4);
        setTile(20, 15, 4);
        setTile(15, 20, 4);
        setTile(20, 20, 4);

        carveRect(4, 4, 4, 5, 2);
        carveRect(8, 7, 8, 8, 2);

        carveRect(27, 4, 27, 5, 2);
        carveRect(31, 7, 31, 8, 2);

        carveRect(4, 27, 5, 27, 2);
        carveRect(7, 31, 8, 31, 2);

        carveRect(29, 29, 30, 30, 4);

        setTile(17, 4, 3);
        setTile(18, 8, 3);
        setTile(17, 27, 3);
        setTile(18, 31, 3);
        setTile(4, 17, 3);
        setTile(8, 18, 3);
        setTile(27, 17, 3);
        setTile(31, 18, 3);

        for (let i = 0; i < MAP_SIZE; i++) {
            setTile(i, 0, 1);
            setTile(i, MAP_SIZE - 1, 1);
            setTile(0, i, 1);
            setTile(MAP_SIZE - 1, i, 1);
        }

        spawnNodes.length = 0;
        const candidateCoords = [
            [6.5, 6.5], [17.5, 6.5], [29.5, 6.5],
            [6.5, 17.5], [29.5, 17.5],
            [6.5, 29.5], [17.5, 29.5], [27.5, 27.5], [32.0, 32.0],
            [9.5, 9.5], [26.5, 9.5], [9.5, 26.5], [26.5, 26.5],
            [14.5, 6.5], [21.5, 6.5], [14.5, 29.5], [21.5, 29.5]
        ];
        for (let i = 0; i < candidateCoords.length; i++) {
            const cx = candidateCoords[i][0];
            const cy = candidateCoords[i][1];
            if (getTile(cx | 0, cy | 0) === 0) {
                spawnNodes.push({ x: cx, y: cy });
            }
        }
    }

    const radarStatic = document.createElement('canvas');
    radarStatic.width = 108;
    radarStatic.height = 108;

    function bakeRadarBlueprint() {
        const sCtx = radarStatic.getContext('2d', { alpha: false });
        sCtx.fillStyle = '#111316';
        sCtx.fillRect(0, 0, 108, 108);
        for (let y = 0; y < MAP_SIZE; y++) {
            for (let x = 0; x < MAP_SIZE; x++) {
                const t = getTile(x, y);
                if (t !== 0) {
                    sCtx.fillStyle = t === 4 ? '#4a4338' : (t === 3 ? '#323830' : '#2b2e33');
                    sCtx.fillRect(x * 3, y * 3, 3, 3);
                }
            }
        }
    }

    /* ----------------------------------------------------------------------
       4. PROCEDURAL WEB AUDIO SYNTHESIZER (100% CODE-GENERATED, ROYALTY-FREE)
       ---------------------------------------------------------------------- */
    let audioCtx = null;
    let isMuted = localStorage.getItem('fo_s36_mute') === '1';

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

    function playSfx(type) {
        const ac = ensureAudio();
        if (!ac) return;
        const now = ac.currentTime;
        const osc = ac.createOscillator();
        const gain = ac.createGain();
        osc.connect(gain);
        gain.connect(ac.destination);

        if (type === 'pistol') {
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(210, now);
            osc.frequency.exponentialRampToValueAtTime(48, now + 0.08);
            gain.gain.setValueAtTime(0.17, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.085);
            osc.start(now);
            osc.stop(now + 0.09);
        } else if (type === 'shotgun') {
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(135, now);
            osc.frequency.exponentialRampToValueAtTime(34, now + 0.16);
            gain.gain.setValueAtTime(0.22, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
            osc.start(now);
            osc.stop(now + 0.18);
        } else if (type === 'rifle') {
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(250, now);
            osc.frequency.exponentialRampToValueAtTime(62, now + 0.065);
            gain.gain.setValueAtTime(0.14, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
            osc.start(now);
            osc.stop(now + 0.075);
        } else if (type === 'hit') {
            osc.type = 'sine';
            osc.frequency.setValueAtTime(760, now);
            osc.frequency.setValueAtTime(980, now + 0.02);
            gain.gain.setValueAtTime(0.09, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
            osc.start(now);
            osc.stop(now + 0.055);
        } else if (type === 'kill') {
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(440, now);
            osc.frequency.exponentialRampToValueAtTime(125, now + 0.13);
            gain.gain.setValueAtTime(0.14, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
            osc.start(now);
            osc.stop(now + 0.145);
        } else if (type === 'hurt') {
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(110, now);
            osc.frequency.linearRampToValueAtTime(55, now + 0.12);
            gain.gain.setValueAtTime(0.16, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
            osc.start(now);
            osc.stop(now + 0.135);
        } else if (type === 'pickup' || type === 'reload') {
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(type === 'pickup' ? 480 : 300, now);
            osc.frequency.setValueAtTime(type === 'pickup' ? 680 : 410, now + 0.055);
            gain.gain.setValueAtTime(0.09, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
            osc.start(now);
            osc.stop(now + 0.125);
        }
    }

    function updateMuteButton() {
        const lbl = document.getElementById('mute-label');
        if (lbl) lbl.textContent = isMuted ? 'SFX: OFF' : 'SFX: ON';
    }

    window.toggleAudioMute = function () {
        isMuted = !isMuted;
        localStorage.setItem('fo_s36_mute', isMuted ? '1' : '0');
        updateMuteButton();
    };

    /* ----------------------------------------------------------------------
       5. EXPAND / FULLSCREEN CONTROLLER
       ---------------------------------------------------------------------- */
    const fsBtn = document.getElementById('fs-btn');
    const fsLabel = document.getElementById('fs-label');

    function syncExpandedUi() {
        const active = Boolean(document.fullscreenElement || document.webkitFullscreenElement || document.body.classList.contains('is-expanded'));
        if (fsLabel) fsLabel.textContent = active ? '><' : '[ ]';
        if (fsBtn) fsBtn.classList.toggle('is-active', active);
    }

    window.toggleFullscreen = function () {
        const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
        if (fsEl) {
            document.body.classList.remove('is-expanded');
            if (document.exitFullscreen) document.exitFullscreen().catch(() => {});
            else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
            syncExpandedUi();
            return;
        }

        if (document.body.classList.contains('is-expanded')) {
            document.body.classList.remove('is-expanded');
            syncExpandedUi();
            return;
        }

        document.body.classList.add('is-expanded');
        const root = document.documentElement;
        if (root.requestFullscreen) {
            root.requestFullscreen().catch(() => {});
        } else if (root.webkitRequestFullscreen) {
            try { root.webkitRequestFullscreen(); } catch (_) {}
        }
        syncExpandedUi();
    };

    document.addEventListener('fullscreenchange', () => {
        if (!document.fullscreenElement) {
            document.body.classList.remove('is-expanded');
        }
        syncExpandedUi();
    });

    /* ----------------------------------------------------------------------
       6. CLASSIC WEAPONS, PLAYER & ENEMY SOLDIERS STATE
       ---------------------------------------------------------------------- */
    const WEAPON_DEFS = [
        {
            id: 0,
            titleKey: 'wpn_title_0',
            magSize: 12,
            fireDelay: 0.19,
            reloadTime: 0.9,
            pellets: 1,
            spread: 0.012,
            damage: 34,
            range: 24,
            auto: false,
            infinite: true,
            sfx: 'pistol'
        },
        {
            id: 1,
            titleKey: 'wpn_title_1',
            magSize: 8,
            fireDelay: 0.58,
            reloadTime: 1.25,
            pellets: 6,
            spread: 0.085,
            damage: 21,
            range: 15,
            auto: false,
            infinite: false,
            sfx: 'shotgun'
        },
        {
            id: 2,
            titleKey: 'wpn_title_2',
            magSize: 30,
            fireDelay: 0.105,
            reloadTime: 1.15,
            pellets: 1,
            spread: 0.026,
            damage: 26,
            range: 25,
            auto: true,
            infinite: false,
            sfx: 'rifle'
        }
    ];

    const player = {
        x: 17.5,
        y: 17.5,
        dirX: 0,
        dirY: -1,
        planeX: FOV_PLANE,
        planeY: 0,
        hp: 100,
        stamina: 100,
        curWeapon: 0,
        unlocked: [true, false, false],
        mag: [12, 8, 30],
        reserve: [999, 24, 90],
        fireCooldown: 0,
        reloadTimer: 0,
        recoil: 0,
        muzzleTimer: 0,
        bobPhase: 0,
        bobAmp: 0
    };

    const enemies = [];
    const bullets = [];
    const pickups = [];
    const renderEntities = [];

    let gameState = 'menu';
    let wave = 1;
    let score = 0;
    let totalKills = 0;
    let bestScore = parseInt(localStorage.getItem('fo_s36_best') || '0', 10) || 0;
    let waveTransitionTimer = 0;
    let rafId = 0;
    let lastTime = 0;
    let frameCounter = 0;
    let mouseDown = false;
    let hadPointerLock = false;
    let mouseSens = 0.0023;
    let touchSens = 0.0068;

    let touchFwd = 0;
    let touchStrafe = 0;
    let touchSprint = false;
    let touchFiring = false;

    const keys = Object.create(null);

    /* ----------------------------------------------------------------------
       7. DESKTOP KEYBOARD/MOUSE & MOBILE MULTI-TOUCH CONTROLS
       ---------------------------------------------------------------------- */
    const sensSlider = document.getElementById('sens-slider');
    if (sensSlider) {
        const savedSens = parseFloat(localStorage.getItem('fo_s36_sens') || '4.5');
        if (!Number.isNaN(savedSens)) sensSlider.value = String(savedSens);
        const syncSens = () => {
            const v = parseFloat(sensSlider.value) || 4.5;
            mouseSens = v * 0.00052;
            touchSens = v * 0.00155;
            localStorage.setItem('fo_s36_sens', String(v));
        };
        syncSens();
        sensSlider.addEventListener('input', syncSens);
    }

    function rotatePlayer(angle) {
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        const oldDirX = player.dirX;
        player.dirX = player.dirX * cos - player.dirY * sin;
        player.dirY = oldDirX * sin + player.dirY * cos;
        const oldPlaneX = player.planeX;
        player.planeX = player.planeX * cos - player.planeY * sin;
        player.planeY = oldPlaneX * sin + player.planeY * cos;
    }

    window.addEventListener('keydown', (e) => {
        const code = e.code;
        keys[code] = true;

        if (code === 'KeyM') {
            window.toggleAudioMute();
            return;
        }
        if (code === 'KeyF') {
            window.toggleFullscreen();
            return;
        }

        if (gameState !== 'playing') return;

        if (code === 'KeyP' || (code === 'Escape' && !hadPointerLock)) {
            pauseSimulation();
            if (document.pointerLockElement) document.exitPointerLock();
            return;
        }
        if (code === 'Digit1') switchWeapon(0);
        else if (code === 'Digit2') switchWeapon(1);
        else if (code === 'Digit3') switchWeapon(2);
        else if (code === 'KeyR') startReload();
    });

    window.addEventListener('keyup', (e) => {
        keys[e.code] = false;
    });

    document.addEventListener('mousemove', (e) => {
        if (gameState !== 'playing' || document.pointerLockElement !== canvas) return;
        const dx = e.movementX || 0;
        if (dx !== 0) {
            rotatePlayer(dx * mouseSens);
        }
    });

    canvas.addEventListener('mousedown', (e) => {
        if (e.button !== 0 || isTouchMode) return;
        if (gameState === 'playing') {
            if (document.pointerLockElement !== canvas && canvas.requestPointerLock) {
                canvas.requestPointerLock();
            }
            mouseDown = true;
            tryFireWeapon();
        }
    });

    window.addEventListener('mouseup', (e) => {
        if (e.button === 0) mouseDown = false;
    });

    canvas.addEventListener('wheel', (e) => {
        if (gameState !== 'playing') return;
        const dir = e.deltaY > 0 ? 1 : -1;
        for (let step = 1; step <= 3; step++) {
            const next = (player.curWeapon + dir * step + 9) % 3;
            if (player.unlocked[next]) {
                switchWeapon(next);
                break;
            }
        }
    }, { passive: true });

    document.addEventListener('pointerlockchange', () => {
        if (document.pointerLockElement === canvas) {
            hadPointerLock = true;
        } else if (hadPointerLock && gameState === 'playing') {
            hadPointerLock = false;
            pauseSimulation();
        }
    });

    document.querySelectorAll('.wpn-slot').forEach((slotBtn) => {
        const idx = parseInt(slotBtn.getAttribute('data-slot') || '0', 10);
        const onPick = (e) => {
            e.preventDefault();
            e.stopPropagation();
            if (gameState === 'playing') switchWeapon(idx);
        };
        slotBtn.addEventListener('touchstart', onPick, { passive: false });
        slotBtn.addEventListener('click', onPick);
    });

    function initTouchControls() {
        const moveZone = document.getElementById('touch-move-zone');
        const joyBase = document.getElementById('joy-base');
        const joyKnob = document.getElementById('joy-knob');
        const lookZone = document.getElementById('touch-look-zone');
        const fireBtn = document.getElementById('touch-fire-btn');
        const reloadBtn = document.getElementById('touch-reload-btn');
        const pauseBtn = document.getElementById('touch-pause-btn');

        const MAX_R = 38;
        let moveId = null;
        let joyCenterX = 0;
        let joyCenterY = 0;

        let lookId = null;
        let lastLookX = 0;

        let fireId = null;
        let lastFireX = 0;

        function resetTouchInputs() {
            moveId = null;
            lookId = null;
            fireId = null;
            touchFwd = 0;
            touchStrafe = 0;
            touchSprint = false;
            touchFiring = false;
            if (joyKnob) joyKnob.style.transform = 'translate3d(0px, 0px, 0px)';
            if (fireBtn) fireBtn.classList.remove('is-pressing');
        }

        window.resetSector36Touch = resetTouchInputs;

        function updateJoystickFromTouch(t) {
            const dx = t.clientX - joyCenterX;
            const dy = t.clientY - joyCenterY;
            const dist = Math.hypot(dx, dy);
            const clamped = Math.min(MAX_R, dist);
            const angle = Math.atan2(dy, dx);
            const kx = Math.cos(angle) * clamped;
            const ky = Math.sin(angle) * clamped;

            if (joyKnob) {
                joyKnob.style.transform = `translate3d(${kx.toFixed(1)}px, ${ky.toFixed(1)}px, 0px)`;
            }

            const norm = dist < 5 ? 0 : clamped / MAX_R;
            touchStrafe = norm === 0 ? 0 : (kx / MAX_R);
            touchFwd = norm === 0 ? 0 : (-ky / MAX_R);
            touchSprint = dist > MAX_R * 0.85 && touchFwd > 0.35;
        }

        if (moveZone && joyBase) {
            moveZone.addEventListener('touchstart', (e) => {
                if (gameState !== 'playing' || moveId !== null) return;
                e.preventDefault();
                const t = e.changedTouches[0];
                moveId = t.identifier;
                const rect = joyBase.getBoundingClientRect();
                joyCenterX = rect.left + rect.width * 0.5;
                joyCenterY = rect.top + rect.height * 0.5;
                updateJoystickFromTouch(t);
            }, { passive: false });

            moveZone.addEventListener('touchmove', (e) => {
                if (moveId === null) return;
                for (let i = 0; i < e.changedTouches.length; i++) {
                    const t = e.changedTouches[i];
                    if (t.identifier === moveId) {
                        e.preventDefault();
                        updateJoystickFromTouch(t);
                        break;
                    }
                }
            }, { passive: false });

            const endMove = (e) => {
                if (moveId === null) return;
                for (let i = 0; i < e.changedTouches.length; i++) {
                    if (e.changedTouches[i].identifier === moveId) {
                        moveId = null;
                        touchFwd = 0;
                        touchStrafe = 0;
                        touchSprint = false;
                        if (joyKnob) joyKnob.style.transform = 'translate3d(0px, 0px, 0px)';
                        break;
                    }
                }
            };
            moveZone.addEventListener('touchend', endMove);
            moveZone.addEventListener('touchcancel', endMove);
        }

        if (lookZone) {
            lookZone.addEventListener('touchstart', (e) => {
                if (gameState !== 'playing' || lookId !== null) return;
                e.preventDefault();
                const t = e.changedTouches[0];
                lookId = t.identifier;
                lastLookX = t.clientX;
            }, { passive: false });

            lookZone.addEventListener('touchmove', (e) => {
                if (lookId === null || gameState !== 'playing') return;
                for (let i = 0; i < e.changedTouches.length; i++) {
                    const t = e.changedTouches[i];
                    if (t.identifier === lookId) {
                        e.preventDefault();
                        const dx = t.clientX - lastLookX;
                        lastLookX = t.clientX;
                        if (dx !== 0) rotatePlayer(dx * touchSens);
                        break;
                    }
                }
            }, { passive: false });

            const endLook = (e) => {
                if (lookId === null) return;
                for (let i = 0; i < e.changedTouches.length; i++) {
                    if (e.changedTouches[i].identifier === lookId) {
                        lookId = null;
                        break;
                    }
                }
            };
            lookZone.addEventListener('touchend', endLook);
            lookZone.addEventListener('touchcancel', endLook);
        }

        if (fireBtn) {
            fireBtn.addEventListener('touchstart', (e) => {
                if (gameState !== 'playing' || fireId !== null) return;
                e.preventDefault();
                e.stopPropagation();
                const t = e.changedTouches[0];
                fireId = t.identifier;
                lastFireX = t.clientX;
                touchFiring = true;
                fireBtn.classList.add('is-pressing');
                tryFireWeapon();
            }, { passive: false });

            fireBtn.addEventListener('touchmove', (e) => {
                if (fireId === null || gameState !== 'playing') return;
                for (let i = 0; i < e.changedTouches.length; i++) {
                    const t = e.changedTouches[i];
                    if (t.identifier === fireId) {
                        e.preventDefault();
                        const dx = t.clientX - lastFireX;
                        lastFireX = t.clientX;
                        if (dx !== 0) rotatePlayer(dx * touchSens);
                        break;
                    }
                }
            }, { passive: false });

            const endFire = (e) => {
                if (fireId === null) return;
                for (let i = 0; i < e.changedTouches.length; i++) {
                    if (e.changedTouches[i].identifier === fireId) {
                        fireId = null;
                        touchFiring = false;
                        fireBtn.classList.remove('is-pressing');
                        break;
                    }
                }
            };
            fireBtn.addEventListener('touchend', endFire);
            fireBtn.addEventListener('touchcancel', endFire);
        }

        if (reloadBtn) {
            reloadBtn.addEventListener('touchstart', (e) => {
                e.preventDefault();
                e.stopPropagation();
                if (gameState === 'playing') startReload();
            }, { passive: false });
        }

        if (pauseBtn) {
            const onPauseTap = (e) => {
                e.preventDefault();
                e.stopPropagation();
                if (gameState === 'playing') pauseSimulation();
            };
            pauseBtn.addEventListener('touchstart', onPauseTap, { passive: false });
            pauseBtn.addEventListener('click', onPauseTap);
        }
    }

    initTouchControls();

    document.addEventListener('visibilitychange', () => {
        if (document.hidden && gameState === 'playing') {
            pauseSimulation();
        }
    });

    window.addEventListener('blur', () => {
        for (const k in keys) keys[k] = false;
        mouseDown = false;
        if (typeof window.resetSector36Touch === 'function') window.resetSector36Touch();
        if (gameState === 'playing') {
            pauseSimulation();
        }
    });

    /* ----------------------------------------------------------------------
       8. HUD DIFFING & OVERLAY FEEDBACK
       ---------------------------------------------------------------------- */
    const dom = {
        hpNum: document.getElementById('hud-hp-num'),
        hpBar: document.getElementById('hud-hp-bar'),
        stamBar: document.getElementById('hud-stamina-bar'),
        mag: document.getElementById('hud-mag'),
        res: document.getElementById('hud-res'),
        wpnTitle: document.getElementById('hud-wpn-title'),
        wave: document.getElementById('hud-wave'),
        score: document.getElementById('hud-score'),
        best: document.getElementById('hud-best'),
        sectorPos: document.getElementById('hud-sector-pos'),
        hostiles: document.getElementById('hud-hostiles'),
        hitmarker: document.getElementById('hud-hitmarker'),
        flash: document.getElementById('fx-flash'),
        banner: document.getElementById('hud-banner'),
        slots: [
            document.getElementById('slot-0'),
            document.getElementById('slot-1'),
            document.getElementById('slot-2')
        ],
        overlay: document.getElementById('menu-overlay'),
        modalTitle: document.getElementById('modal-title'),
        modalDesc: document.getElementById('modal-desc'),
        modalStats: document.getElementById('modal-stats'),
        endWave: document.getElementById('end-wave'),
        endScore: document.getElementById('end-score'),
        endKills: document.getElementById('end-kills'),
        primaryBtn: document.getElementById('primary-action-btn'),
        primaryLbl: document.getElementById('primary-action-label'),
        restartBtn: document.getElementById('restart-btn')
    };

    const hudCache = {
        hp: -1,
        stam: -1,
        mag: -1,
        res: -2,
        wpn: -1,
        wave: -1,
        score: -1,
        best: -1,
        sec: '',
        hostiles: -1,
        u1: false,
        u2: false
    };

    function forceHudSync() {
        hudCache.hp = -1;
        hudCache.wpn = -1;
        hudCache.wave = -1;
        hudCache.score = -1;
        hudCache.best = -1;
        hudCache.hostiles = -1;
        hudCache.sec = '';
        syncHud();
    }

    function syncHud() {
        const dict = I18N[lang];
        const hpInt = Math.max(0, Math.ceil(player.hp));
        if (hpInt !== hudCache.hp) {
            hudCache.hp = hpInt;
            dom.hpNum.textContent = String(hpInt);
            dom.hpBar.style.width = hpInt + '%';
            dom.hpBar.classList.toggle('is-low', hpInt <= 30);
        }

        const stamInt = player.stamina | 0;
        if (stamInt !== hudCache.stam) {
            hudCache.stam = stamInt;
            dom.stamBar.style.width = stamInt + '%';
        }

        const w = player.curWeapon;
        const def = WEAPON_DEFS[w];
        if (w !== hudCache.wpn || player.unlocked[1] !== hudCache.u1 || player.unlocked[2] !== hudCache.u2) {
            hudCache.wpn = w;
            hudCache.u1 = player.unlocked[1];
            hudCache.u2 = player.unlocked[2];
            dom.wpnTitle.textContent = dict[def.titleKey];
            for (let i = 0; i < 3; i++) {
                dom.slots[i].classList.toggle('active', i === w);
                dom.slots[i].classList.toggle('locked', !player.unlocked[i]);
            }
            hudCache.mag = -1;
            hudCache.res = -2;
        }

        const curMag = player.mag[w];
        if (curMag !== hudCache.mag) {
            hudCache.mag = curMag;
            dom.mag.textContent = String(curMag);
        }

        const curRes = def.infinite ? -1 : player.reserve[w];
        if (curRes !== hudCache.res) {
            hudCache.res = curRes;
            dom.res.textContent = def.infinite ? '∞' : String(curRes);
        }

        if (wave !== hudCache.wave) {
            hudCache.wave = wave;
            dom.wave.textContent = wave < 10 ? '0' + wave : String(wave);
        }

        if (score !== hudCache.score) {
            hudCache.score = score;
            dom.score.textContent = String(score);
        }

        if (bestScore !== hudCache.best) {
            hudCache.best = bestScore;
            dom.best.textContent = String(bestScore);
        }

        const aliveCount = enemies.length;
        if (aliveCount !== hudCache.hostiles) {
            hudCache.hostiles = aliveCount;
            dom.hostiles.textContent = aliveCount + ' ' + dict.enemies_suffix;
        }

        const sx = player.x < 12 ? '1' : (player.x < 24 ? '2' : '3');
        const sy = player.y < 12 ? 'A' : (player.y < 24 ? 'B' : 'C');
        const secCode = dict.area_prefix + sy + sx;
        if (secCode !== hudCache.sec) {
            hudCache.sec = secCode;
            dom.sectorPos.textContent = secCode;
        }
    }

    let bannerTimeout = 0;
    function showBanner(msg, durationMs) {
        dom.banner.textContent = msg;
        dom.banner.classList.add('is-visible');
        clearTimeout(bannerTimeout);
        bannerTimeout = setTimeout(() => {
            dom.banner.classList.remove('is-visible');
        }, durationMs || 1600);
    }

    let flashTimeout = 0;
    function triggerFlash(cls) {
        dom.flash.className = 'fx-flash ' + cls;
        clearTimeout(flashTimeout);
        flashTimeout = setTimeout(() => {
            dom.flash.className = 'fx-flash';
        }, 150);
    }

    let hitTimeout = 0;
    function triggerHitmarker() {
        dom.hitmarker.classList.add('is-active');
        clearTimeout(hitTimeout);
        hitTimeout = setTimeout(() => {
            dom.hitmarker.classList.remove('is-active');
        }, 90);
    }

    /* ----------------------------------------------------------------------
       9. MATCH LIFECYCLE, WAVE SPAWNER & COMBAT MECHANICS
       ---------------------------------------------------------------------- */
    function resetMatchState() {
        player.x = 17.5;
        player.y = 17.5;
        player.dirX = 0;
        player.dirY = -1;
        player.planeX = FOV_PLANE;
        player.planeY = 0;
        player.hp = 100;
        player.stamina = 100;
        player.curWeapon = 0;
        player.unlocked = [true, false, false];
        player.mag = [12, 8, 30];
        player.reserve = [999, 24, 90];
        player.fireCooldown = 0;
        player.reloadTimer = 0;
        player.recoil = 0;
        player.muzzleTimer = 0;

        wave = 1;
        score = 0;
        totalKills = 0;
        waveTransitionTimer = 0;

        enemies.length = 0;
        bullets.length = 0;
        pickups.length = 0;

        spawnWave(1);
        forceHudSync();
    }

    function spawnPickupsForWave(wNum) {
        if (pickups.length > 6) return;
        const supplySpots = [
            { x: 17.5, y: 17.5 },
            { x: 6.5, y: 6.5 },
            { x: 29.5, y: 6.5 },
            { x: 6.5, y: 29.5 },
            { x: 27.5, y: 27.5 }
        ];
        for (let i = 0; i < supplySpots.length; i++) {
            const sp = supplySpots[i];
            let occupied = false;
            for (let j = 0; j < pickups.length; j++) {
                const dx = pickups[j].x - sp.x;
                const dy = pickups[j].y - sp.y;
                if (dx * dx + dy * dy < 2.0) {
                    occupied = true;
                    break;
                }
            }
            if (!occupied && (i === 0 || (i + wNum) % 2 === 0)) {
                pickups.push({
                    x: sp.x,
                    y: sp.y,
                    kind: i % 2 === 0 ? 'medkit' : 'ammo'
                });
            }
        }
    }

    function spawnWave(wNum) {
        const dict = I18N[lang];

        if (wNum === 2 && !player.unlocked[1]) {
            player.unlocked[1] = true;
            player.reserve[1] += 16;
            showBanner(dict.toast_unlock_sg, 2300);
        } else if (wNum === 3 && !player.unlocked[2]) {
            player.unlocked[2] = true;
            player.reserve[2] += 60;
            showBanner(dict.toast_unlock_ar, 2300);
        } else {
            showBanner(dict.toast_wave + ' ' + wNum, 1600);
        }

        spawnPickupsForWave(wNum);

        const count = Math.min(22, 5 + wNum * 3);
        for (let i = 0; i < count; i++) {
            let bestNode = spawnNodes[i % spawnNodes.length];
            for (let attempt = 0; attempt < 6; attempt++) {
                const cand = spawnNodes[(i * 3 + attempt * 5 + wNum) % spawnNodes.length];
                const dx = cand.x - player.x;
                const dy = cand.y - player.y;
                if (dx * dx + dy * dy > 64) {
                    bestNode = cand;
                    break;
                }
            }

            // 0 = Scout Soldier, 1 = Rifleman (Wave 2+), 2 = Heavy Gunner (Wave 4+)
            let kind = 0;
            if (wNum >= 4 && i % 5 === 0) kind = 2;
            else if (wNum >= 2 && i % 2 === 1) kind = 1;

            const hpScale = 1 + (wNum - 1) * 0.12;
            const maxHp = kind === 2 ? Math.round(145 * hpScale) : (kind === 1 ? Math.round(72 * hpScale) : Math.round(52 * hpScale));
            const speed = kind === 2 ? 1.85 : (kind === 1 ? 2.45 : 3.15);

            const jx = ((i % 3) - 1) * 0.45;
            const jy = (((i / 3) | 0) % 3 - 1) * 0.45;
            const sx = getTile((bestNode.x + jx) | 0, (bestNode.y + jy) | 0) === 0 ? bestNode.x + jx : bestNode.x;
            const sy = getTile(sx | 0, (bestNode.y + jy) | 0) === 0 ? bestNode.y + jy : bestNode.y;

            enemies.push({
                x: sx,
                y: sy,
                kind: kind,
                hp: maxHp,
                maxHp: maxHp,
                speed: speed,
                atkCooldown: 0.8 + (i % 4) * 0.35,
                hitFlash: 0,
                muzzleFlash: 0,
                isMoving: false,
                strafeDir: i % 2 === 0 ? 1 : -1,
                roamAngle: (i * 1.7) % 6.28
            });
        }
    }

    function switchWeapon(idx) {
        if (idx === player.curWeapon || !player.unlocked[idx]) return;
        player.curWeapon = idx;
        player.reloadTimer = 0;
        player.fireCooldown = 0.12;
        syncHud();
    }

    function startReload() {
        const w = player.curWeapon;
        const def = WEAPON_DEFS[w];
        if (player.reloadTimer > 0) return;
        if (player.mag[w] >= def.magSize) return;
        if (!def.infinite && player.reserve[w] <= 0) {
            showBanner(I18N[lang].toast_no_ammo, 1000);
            return;
        }
        player.reloadTimer = def.reloadTime;
        playSfx('reload');
        showBanner(I18N[lang].toast_reload, def.reloadTime * 950);
    }

    function finishReload() {
        const w = player.curWeapon;
        const def = WEAPON_DEFS[w];
        const needed = def.magSize - player.mag[w];
        if (needed <= 0) return;
        if (def.infinite) {
            player.mag[w] = def.magSize;
        } else {
            const take = Math.min(needed, player.reserve[w]);
            player.mag[w] += take;
            player.reserve[w] -= take;
        }
    }

    function hasLineOfSight(x0, y0, x1, y1) {
        const dx = x1 - x0;
        const dy = y1 - y0;
        const dist = Math.hypot(dx, dy);
        if (dist < 0.2) return true;
        const steps = Math.ceil(dist * 3);
        const sx = dx / steps;
        const sy = dy / steps;
        let cx = x0;
        let cy = y0;
        for (let i = 1; i < steps; i++) {
            cx += sx;
            cy += sy;
            if (getTile(cx | 0, cy | 0) !== 0) return false;
        }
        return true;
    }

    function castWallDistance(ox, oy, rdx, rdy) {
        let mapX = ox | 0;
        let mapY = oy | 0;
        const deltaDistX = rdx === 0 ? 1e9 : Math.abs(1 / rdx);
        const deltaDistY = rdy === 0 ? 1e9 : Math.abs(1 / rdy);
        let stepX, sideDistX, stepY, sideDistY;

        if (rdx < 0) {
            stepX = -1;
            sideDistX = (ox - mapX) * deltaDistX;
        } else {
            stepX = 1;
            sideDistX = (mapX + 1.0 - ox) * deltaDistX;
        }
        if (rdy < 0) {
            stepY = -1;
            sideDistY = (oy - mapY) * deltaDistY;
        } else {
            stepY = 1;
            sideDistY = (mapY + 1.0 - oy) * deltaDistY;
        }

        let side = 0;
        for (let guard = 0; guard < 64; guard++) {
            if (sideDistX < sideDistY) {
                sideDistX += deltaDistX;
                mapX += stepX;
                side = 0;
            } else {
                sideDistY += deltaDistY;
                mapY += stepY;
                side = 1;
            }
            if (getTile(mapX, mapY) !== 0) {
                return side === 0 ? (sideDistX - deltaDistX) : (sideDistY - deltaDistY);
            }
        }
        return MAX_RENDER_DIST;
    }

    function tryFireWeapon() {
        if (player.reloadTimer > 0 || player.fireCooldown > 0) return;
        const w = player.curWeapon;
        const def = WEAPON_DEFS[w];

        if (player.mag[w] <= 0) {
            startReload();
            return;
        }

        player.mag[w]--;
        player.fireCooldown = def.fireDelay;
        player.recoil = 1.0;
        player.muzzleTimer = 0.055;
        playSfx(def.sfx);

        let hitAny = false;
        let killedAny = false;
        const touchHitBonus = isTouchMode ? 0.09 : 0;

        for (let p = 0; p < def.pellets; p++) {
            const spreadOffset = (Math.random() - 0.5) * def.spread;
            const cos = Math.cos(spreadOffset);
            const sin = Math.sin(spreadOffset);
            const rdx = player.dirX * cos - player.dirY * sin;
            const rdy = player.dirX * sin + player.dirY * cos;

            const wallDist = Math.min(def.range, castWallDistance(player.x, player.y, rdx, rdy));

            let bestIdx = -1;
            let bestDist = wallDist;

            for (let i = 0; i < enemies.length; i++) {
                const en = enemies[i];
                if (en.hp <= 0) continue;
                const vx = en.x - player.x;
                const vy = en.y - player.y;
                const proj = vx * rdx + vy * rdy;
                if (proj <= 0.2 || proj >= bestDist) continue;
                const perpSq = (vx * vx + vy * vy) - proj * proj;
                const hitRadius = (en.kind === 2 ? 0.44 : 0.36) + touchHitBonus;
                if (perpSq <= hitRadius * hitRadius) {
                    bestDist = proj;
                    bestIdx = i;
                }
            }

            if (bestIdx !== -1) {
                const target = enemies[bestIdx];
                const falloff = w === 1 ? Math.max(0.45, 1 - bestDist / (def.range * 1.15)) : 1;
                target.hp -= Math.round(def.damage * falloff);
                target.hitFlash = 0.11;
                hitAny = true;
                if (target.hp <= 0) {
                    killedAny = true;
                }
            }
        }

        if (killedAny) {
            for (let i = enemies.length - 1; i >= 0; i--) {
                if (enemies[i].hp <= 0) {
                    const dead = enemies[i];
                    const pts = dead.kind === 2 ? 300 : (dead.kind === 1 ? 160 : 100);
                    score += pts;
                    totalKills++;
                    if (score > bestScore) {
                        bestScore = score;
                        localStorage.setItem('fo_s36_best', String(bestScore));
                    }
                    if (pickups.length < 10 && (dead.kind === 2 || Math.random() < 0.32)) {
                        pickups.push({
                            x: dead.x,
                            y: dead.y,
                            kind: player.hp < 65 && Math.random() < 0.55 ? 'medkit' : 'ammo'
                        });
                    }
                    enemies.splice(i, 1);
                }
            }
            playSfx('kill');
            triggerHitmarker();
        } else if (hitAny) {
            playSfx('hit');
            triggerHitmarker();
        }

        if (player.mag[w] === 0) {
            startReload();
        }
    }

    /* ----------------------------------------------------------------------
       10. SIMULATION UPDATE
       ---------------------------------------------------------------------- */
    function tryMoveEntity(ent, nx, ny, radius) {
        if (
            getTile((nx - radius) | 0, (ent.y - radius) | 0) === 0 &&
            getTile((nx + radius) | 0, (ent.y - radius) | 0) === 0 &&
            getTile((nx - radius) | 0, (ent.y + radius) | 0) === 0 &&
            getTile((nx + radius) | 0, (ent.y + radius) | 0) === 0
        ) {
            ent.x = nx;
        }
        if (
            getTile((ent.x - radius) | 0, (ny - radius) | 0) === 0 &&
            getTile((ent.x + radius) | 0, (ny - radius) | 0) === 0 &&
            getTile((ent.x - radius) | 0, (ny + radius) | 0) === 0 &&
            getTile((ent.x + radius) | 0, (ny + radius) | 0) === 0
        ) {
            ent.y = ny;
        }
    }

    function damagePlayer(amount) {
        player.hp -= amount;
        playSfx('hurt');
        triggerFlash('is-hit');
        if (player.hp <= 0) {
            player.hp = 0;
            syncHud();
            endMatch();
        }
    }

    function updateSimulation(dt) {
        if (player.fireCooldown > 0) player.fireCooldown = Math.max(0, player.fireCooldown - dt);
        if (player.muzzleTimer > 0) player.muzzleTimer = Math.max(0, player.muzzleTimer - dt);
        if (player.recoil > 0) player.recoil = Math.max(0, player.recoil - dt * 7.5);

        if (player.reloadTimer > 0) {
            player.reloadTimer -= dt;
            if (player.reloadTimer <= 0) {
                player.reloadTimer = 0;
                finishReload();
            }
        }

        if ((mouseDown && WEAPON_DEFS[player.curWeapon].auto) || touchFiring) {
            tryFireWeapon();
        }

        if (keys.ArrowLeft) rotatePlayer(-2.3 * dt);
        if (keys.ArrowRight) rotatePlayer(2.3 * dt);

        let fwd = touchFwd;
        let strafe = touchStrafe;
        if (keys.KeyW || keys.ArrowUp) fwd += 1;
        if (keys.KeyS || keys.ArrowDown) fwd -= 1;
        if (keys.KeyD) strafe += 1;
        if (keys.KeyA) strafe -= 1;

        const mag = Math.hypot(fwd, strafe);
        const moving = mag > 0.04;
        const sprinting = moving && ((keys.ShiftLeft || keys.ShiftRight) || touchSprint) && player.stamina > 2;

        if (sprinting) {
            player.stamina = Math.max(0, player.stamina - 28 * dt);
        } else {
            player.stamina = Math.min(100, player.stamina + 18 * dt);
        }

        if (moving) {
            const scale = mag > 1 ? 1 / mag : 1;
            const nf = fwd * scale;
            const ns = strafe * scale;
            const speed = (sprinting ? 6.1 : 4.2) * dt;
            const mx = (player.dirX * nf - player.dirY * ns) * speed;
            const my = (player.dirY * nf + player.dirX * ns) * speed;
            tryMoveEntity(player, player.x + mx, player.y + my, 0.28);
            player.bobPhase += dt * (sprinting ? 13 : 9.5) * Math.min(1, mag);
            player.bobAmp = Math.min(1, player.bobAmp + dt * 6);
        } else {
            player.bobAmp = Math.max(0, player.bobAmp - dt * 6);
        }

        // Pickups
        for (let i = pickups.length - 1; i >= 0; i--) {
            const pk = pickups[i];
            const dx = pk.x - player.x;
            const dy = pk.y - player.y;
            if (dx * dx + dy * dy < 0.68) {
                if (pk.kind === 'medkit') {
                    if (player.hp >= 100) continue;
                    player.hp = Math.min(100, player.hp + 30);
                    showBanner(I18N[lang].toast_medkit, 1100);
                } else {
                    player.reserve[1] = Math.min(64, player.reserve[1] + 10);
                    player.reserve[2] = Math.min(210, player.reserve[2] + 36);
                    showBanner(I18N[lang].toast_ammo, 1100);
                }
                playSfx('pickup');
                triggerFlash('is-pickup');
                pickups.splice(i, 1);
            }
        }

        // Enemy Soldiers AI
        for (let i = 0; i < enemies.length; i++) {
            const en = enemies[i];
            if (en.hitFlash > 0) en.hitFlash = Math.max(0, en.hitFlash - dt);
            if (en.muzzleFlash > 0) en.muzzleFlash = Math.max(0, en.muzzleFlash - dt);
            en.atkCooldown -= dt;

            const prevX = en.x;
            const prevY = en.y;

            const dx = player.x - en.x;
            const dy = player.y - en.y;
            const dist = Math.hypot(dx, dy) || 0.001;
            const ux = dx / dist;
            const uy = dy / dist;

            if ((i + frameCounter) % 4 === 0 || dist < 9) {
                en.hasLos = dist < 21 && hasLineOfSight(en.x, en.y, player.x, player.y);
            }

            if (en.hasLos) {
                const stopDist = en.kind === 1 ? 5.5 : 1.15;
                if (dist > stopDist) {
                    const step = en.speed * dt;
                    const sx = -uy * en.strafeDir * 0.32 * step;
                    const sy = ux * en.strafeDir * 0.32 * step;
                    tryMoveEntity(en, en.x + ux * step + sx, en.y + uy * step + sy, 0.3);
                    if (Math.abs(en.x - prevX) + Math.abs(en.y - prevY) < step * 0.2) {
                        en.strafeDir = -en.strafeDir;
                    }
                } else if (en.kind === 1) {
                    const step = en.speed * 0.65 * dt;
                    tryMoveEntity(en, en.x - uy * en.strafeDir * step, en.y + ux * en.strafeDir * step, 0.3);
                }

                if (en.atkCooldown <= 0) {
                    if (dist < 1.35) {
                        en.muzzleFlash = 0.08;
                        damagePlayer(en.kind === 2 ? 18 : 11);
                        en.atkCooldown = 0.95;
                        if (gameState !== 'playing') return;
                    } else if ((en.kind >= 1 || dist < 11) && bullets.length < 24) {
                        const bSpeed = en.kind === 2 ? 8.2 : 7.2;
                        en.muzzleFlash = 0.08;
                        bullets.push({
                            x: en.x + ux * 0.4,
                            y: en.y + uy * 0.4,
                            vx: ux * bSpeed,
                            vy: uy * bSpeed,
                            dmg: en.kind === 2 ? 15 : 9,
                            ttl: 3.0
                        });
                        en.atkCooldown = en.kind === 2 ? 1.35 : (en.kind === 1 ? 1.55 : 2.1);
                    }
                }
            } else {
                const step = en.speed * 0.72 * dt;
                const cx = Math.cos(en.roamAngle);
                const cy = Math.sin(en.roamAngle);
                const bx = ux * 0.55 + cx * 0.45;
                const by = uy * 0.55 + cy * 0.45;
                tryMoveEntity(en, en.x + bx * step, en.y + by * step, 0.3);
                if (Math.abs(en.x - prevX) + Math.abs(en.y - prevY) < step * 0.25) {
                    en.roamAngle += 1.35;
                }
            }

            en.isMoving = (Math.abs(en.x - prevX) + Math.abs(en.y - prevY)) > 0.002;
        }

        // Bullets
        for (let i = bullets.length - 1; i >= 0; i--) {
            const b = bullets[i];
            b.x += b.vx * dt;
            b.y += b.vy * dt;
            b.ttl -= dt;

            if (b.ttl <= 0 || getTile(b.x | 0, b.y | 0) !== 0) {
                bullets.splice(i, 1);
                continue;
            }
            const dx = b.x - player.x;
            const dy = b.y - player.y;
            if (dx * dx + dy * dy < 0.24) {
                bullets.splice(i, 1);
                damagePlayer(b.dmg);
                if (gameState !== 'playing') return;
            }
        }

        // Wave progression
        if (enemies.length === 0) {
            if (waveTransitionTimer === 0) {
                waveTransitionTimer = 2.0;
                player.hp = Math.min(100, player.hp + 20);
                score += wave * 150;
                if (score > bestScore) {
                    bestScore = score;
                    localStorage.setItem('fo_s36_best', String(bestScore));
                }
                playSfx('pickup');
                showBanner(I18N[lang].toast_cleared, 1800);
            } else {
                waveTransitionTimer -= dt;
                if (waveTransitionTimer <= 0) {
                    waveTransitionTimer = 0;
                    wave++;
                    spawnWave(wave);
                }
            }
        }
    }

    /* ----------------------------------------------------------------------
       11. GROUNDED 2.5D RAYCASTER, HUMANOID SOLDIERS & CLASSIC WEAPONS
       ---------------------------------------------------------------------- */
    function renderFrame() {
        ctx.fillStyle = ceilGrad;
        ctx.fillRect(0, 0, SCREEN_W, HALF_H);
        ctx.fillStyle = floorGrad;
        ctx.fillRect(0, HALF_H, SCREEN_W, HALF_H);

        const px = player.x;
        const py = player.y;
        const dirX = player.dirX;
        const dirY = player.dirY;
        const planeX = player.planeX;
        const planeY = player.planeY;

        for (let col = 0; col < RAY_COLS; col++) {
            const camX = (2 * col) / RAY_COLS - 1;
            const rdx = dirX + planeX * camX;
            const rdy = dirY + planeY * camX;

            let mapX = px | 0;
            let mapY = py | 0;

            const deltaDistX = rdx === 0 ? 1e9 : Math.abs(1 / rdx);
            const deltaDistY = rdy === 0 ? 1e9 : Math.abs(1 / rdy);

            let stepX, sideDistX, stepY, sideDistY;
            if (rdx < 0) {
                stepX = -1;
                sideDistX = (px - mapX) * deltaDistX;
            } else {
                stepX = 1;
                sideDistX = (mapX + 1.0 - px) * deltaDistX;
            }
            if (rdy < 0) {
                stepY = -1;
                sideDistY = (py - mapY) * deltaDistY;
            } else {
                stepY = 1;
                sideDistY = (mapY + 1.0 - py) * deltaDistY;
            }

            let hitTile = 0;
            let side = 0;
            for (let steps = 0; steps < 56; steps++) {
                if (sideDistX < sideDistY) {
                    sideDistX += deltaDistX;
                    mapX += stepX;
                    side = 0;
                } else {
                    sideDistY += deltaDistY;
                    mapY += stepY;
                    side = 1;
                }
                hitTile = getTile(mapX, mapY);
                if (hitTile !== 0) break;
            }

            const perpDist = Math.max(0.12, side === 0 ? (sideDistX - deltaDistX) : (sideDistY - deltaDistY));
            zBuffer[col] = perpDist;

            const lineH = (SCREEN_H / perpDist) | 0;
            let drawStart = HALF_H - (lineH >> 1);
            let drawH = lineH;
            if (drawStart < 0) {
                drawH += drawStart;
                drawStart = 0;
            }
            if (drawStart + drawH > SCREEN_H) {
                drawH = SCREEN_H - drawStart;
            }

            let wallX = side === 0 ? (py + perpDist * rdy) : (px + perpDist * rdx);
            wallX -= Math.floor(wallX);
            const isJoint = wallX < 0.04 || wallX > 0.96;

            let shade = 1.0 / (1.0 + perpDist * perpDist * 0.024);
            if (side === 1) shade *= 0.78;
            if (isJoint) shade *= 0.65;

            const sIdx = Math.max(0, Math.min(SHADE_STEPS - 1, (shade * (SHADE_STEPS - 1)) | 0));
            ctx.fillStyle = WALL_LUT[hitTile] ? WALL_LUT[hitTile][sIdx] : WALL_LUT[1][sIdx];
            ctx.fillRect(col * STRIP_W, drawStart, STRIP_W, drawH);
        }

        renderEntities.length = 0;
        for (let i = 0; i < pickups.length; i++) {
            const pk = pickups[i];
            const dx = pk.x - px;
            const dy = pk.y - py;
            const dSq = dx * dx + dy * dy;
            if (dSq < 420) renderEntities.push({ kind: 10, ref: pk, dSq: dSq });
        }
        for (let i = 0; i < bullets.length; i++) {
            const b = bullets[i];
            const dx = b.x - px;
            const dy = b.y - py;
            const dSq = dx * dx + dy * dy;
            if (dSq < 480) renderEntities.push({ kind: 11, ref: b, dSq: dSq });
        }
        for (let i = 0; i < enemies.length; i++) {
            const en = enemies[i];
            const dx = en.x - px;
            const dy = en.y - py;
            const dSq = dx * dx + dy * dy;
            if (dSq < 540) renderEntities.push({ kind: en.kind, ref: en, dSq: dSq });
        }

        renderEntities.sort((a, b) => b.dSq - a.dSq);

        const invDet = 1.0 / (planeX * dirY - dirX * planeY);

        for (let i = 0; i < renderEntities.length; i++) {
            const item = renderEntities[i];
            const obj = item.ref;
            const sx = obj.x - px;
            const sy = obj.y - py;

            const transX = invDet * (dirY * sx - dirX * sy);
            const transY = invDet * (-planeY * sx + planeX * sy);
            if (transY <= 0.18) continue;

            const screenX = ((SCREEN_W * 0.5) * (1 + transX / transY)) | 0;
            const baseScale = SCREEN_H / transY;

            const halfSpan = Math.max(4, (baseScale * 0.36) | 0);
            const minCol = Math.max(0, ((screenX - halfSpan) / STRIP_W) | 0);
            const maxCol = Math.min(RAY_COLS - 1, ((screenX + halfSpan) / STRIP_W) | 0);
            if (minCol > maxCol) continue;

            let visStart = -1;
            let visEnd = -1;
            for (let c = minCol; c <= maxCol; c++) {
                if (transY < zBuffer[c]) {
                    if (visStart === -1) visStart = c;
                    visEnd = c;
                }
            }
            if (visStart === -1) continue;

            ctx.save();
            ctx.beginPath();
            ctx.rect(visStart * STRIP_W, 0, (visEnd - visStart + 1) * STRIP_W, SCREEN_H);
            ctx.clip();

            const floorY = HALF_H + baseScale * 0.48;

            if (item.kind === 10) {
                // Grounded First-Aid Kit & Military Ammo Box sitting on floor
                const boxW = Math.max(8, baseScale * 0.28);
                const boxH = Math.max(6, baseScale * 0.2);
                const bx = screenX - boxW * 0.5;
                const by = floorY - boxH;

                if (obj.kind === 'medkit') {
                    if (boxW >= 14) {
                        const hw = boxW * 0.34;
                        const hh = Math.max(1.5, boxH * 0.14);
                        ctx.fillStyle = '#374151';
                        ctx.fillRect(screenX - hw * 0.5, by - hh, hw, hh);
                    }
                    ctx.fillStyle = '#e5e7eb';
                    ctx.strokeStyle = '#15803d';
                    ctx.lineWidth = 1.2;
                    ctx.fillRect(bx, by, boxW, boxH);
                    ctx.strokeRect(bx, by, boxW, boxH);
                    // Geneva-safe emerald green medical cross
                    ctx.fillStyle = '#16a34a';
                    const cw = Math.max(2, boxW * 0.38);
                    const ct = Math.max(1.5, boxH * 0.18);
                    ctx.fillRect(screenX - cw * 0.5, by + boxH * 0.5 - ct * 0.5, cw, ct);
                    ctx.fillRect(screenX - ct * 0.5, by + boxH * 0.5 - cw * 0.5, ct, cw);
                } else {
                    ctx.fillStyle = '#3f4f38';
                    ctx.strokeStyle = '#252f21';
                    ctx.lineWidth = 1.2;
                    ctx.fillRect(bx, by, boxW, boxH);
                    ctx.strokeRect(bx, by, boxW, boxH);
                    ctx.fillStyle = '#d4a359';
                    ctx.fillRect(bx + boxW * 0.15, by + boxH * 0.42, boxW * 0.7, Math.max(2, boxH * 0.18));
                }
            } else if (item.kind === 11) {
                // Classic brass bullet tracer
                const r = Math.max(2, baseScale * 0.055);
                ctx.fillStyle = '#fbbf24';
                ctx.beginPath();
                ctx.arc(screenX, HALF_H + baseScale * 0.04, r, 0, Math.PI * 2);
                ctx.fill();
            } else {
                // Grounded Humanoid Soldier Standing on the Floor
                const soldierH = baseScale * (item.kind === 2 ? 0.88 : 0.8);
                const bodyW = soldierH * (item.kind === 2 ? 0.44 : 0.35);
                const topY = floorY - soldierH;
                const flash = obj.hitFlash > 0;

                // Uniform palette by soldier class (0: Tan Scout, 1: Olive Rifleman, 2: Heavy Armored)
                const vestCol = flash ? '#ffffff' : (item.kind === 2 ? '#3f4652' : (item.kind === 1 ? '#4f6346' : '#8b6f4e'));
                const pantsCol = flash ? '#e5e7eb' : (item.kind === 2 ? '#23272f' : (item.kind === 1 ? '#2f3a2a' : '#4a3d2f'));
                const helmetCol = flash ? '#ffffff' : (item.kind === 2 ? '#262a30' : (item.kind === 1 ? '#394733' : '#5c4b37'));
                const skinCol = flash ? '#ffffff' : '#d2ab88';

                const stride = obj.isMoving ? Math.sin(frameCounter * 0.24 + obj.x * 4) * (soldierH * 0.045) : 0;

                // Legs (standing on floorY)
                const legW = Math.max(2, bodyW * 0.36);
                const legH = soldierH * 0.38;
                const hipY = floorY - legH;
                ctx.fillStyle = pantsCol;
                ctx.fillRect(screenX - bodyW * 0.42, hipY + stride, legW, legH - stride);
                ctx.fillRect(screenX + bodyW * 0.06, hipY - stride, legW, legH + stride);

                // Torso & Tactical Vest
                const torsoH = soldierH * 0.38;
                const torsoY = hipY - torsoH;
                ctx.fillStyle = vestCol;
                ctx.fillRect(screenX - bodyW * 0.5, torsoY, bodyW, torsoH);

                // Arms / Shoulders
                const armW = Math.max(2, bodyW * 0.22);
                ctx.fillRect(screenX - bodyW * 0.5 - armW, torsoY + torsoH * 0.06, armW, torsoH * 0.72);
                ctx.fillRect(screenX + bodyW * 0.5, torsoY + torsoH * 0.06, armW, torsoH * 0.72);

                // Head & Helmet
                const headSz = soldierH * 0.21;
                const headX = screenX - headSz * 0.5;
                const headY = topY + soldierH * 0.03;
                ctx.fillStyle = skinCol;
                ctx.fillRect(headX, headY + headSz * 0.35, headSz, headSz * 0.65);
                ctx.fillStyle = helmetCol;
                ctx.fillRect(headX - 1, headY, headSz + 2, headSz * 0.48);

                // Rifle held across chest
                ctx.fillStyle = '#181a1d';
                ctx.fillRect(screenX - bodyW * 0.55, torsoY + torsoH * 0.42, bodyW * 1.15, Math.max(2, soldierH * 0.065));

                // Enemy muzzle flash when shooting
                if (obj.muzzleFlash > 0) {
                    ctx.fillStyle = '#fde047';
                    ctx.beginPath();
                    ctx.arc(screenX + bodyW * 0.35, torsoY + torsoH * 0.45, Math.max(3, bodyW * 0.28), 0, Math.PI * 2);
                    ctx.fill();
                }

                // Health bar above damaged enemy
                if (obj.hp < obj.maxHp && transY < 16) {
                    const bw = Math.max(16, bodyW * 1.25);
                    const bx = screenX - bw * 0.5;
                    const by = topY - 6;
                    ctx.fillStyle = 'rgba(0,0,0,0.75)';
                    ctx.fillRect(bx, by, bw, 3);
                    ctx.fillStyle = '#ef4444';
                    ctx.fillRect(bx, by, bw * Math.max(0, obj.hp / obj.maxHp), 3);
                }
            }
            ctx.restore();
        }

        renderWeaponViewmodel();

        if (frameCounter % 3 === 0) {
            renderMiniRadar();
        }
    }

    function renderWeaponViewmodel() {
        const w = player.curWeapon;
        const bobX = Math.cos(player.bobPhase * 0.5) * 6 * player.bobAmp;
        const bobY = Math.abs(Math.sin(player.bobPhase)) * 5 * player.bobAmp;
        const reloadDip = player.reloadTimer > 0 ? Math.sin((player.reloadTimer / WEAPON_DEFS[w].reloadTime) * Math.PI) * 44 : 0;
        const kickY = player.recoil * 14;

        const baseX = 418 + bobX;
        const baseY = SCREEN_H + bobY + reloadDip + kickY;

        // Warm realistic muzzle flash
        if (player.muzzleTimer > 0) {
            ctx.fillStyle = 'rgba(251, 191, 36, 0.85)';
            ctx.beginPath();
            ctx.arc(baseX - 18, baseY - 104, w === 1 ? 24 : 15, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#fef9c3';
            ctx.beginPath();
            ctx.arc(baseX - 18, baseY - 104, w === 1 ? 11 : 7, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.save();
        ctx.lineWidth = 1.4;

        if (w === 0) {
            // Classic 9mm Pistol (Gunmetal Slide + Polymer Frame)
            ctx.fillStyle = '#2b3036';
            ctx.strokeStyle = '#525b66';
            ctx.beginPath();
            ctx.moveTo(baseX - 24, baseY - 96);
            ctx.lineTo(baseX + 12, baseY - 96);
            ctx.lineTo(baseX + 46, baseY);
            ctx.lineTo(baseX - 6, baseY);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = '#9ca3af';
            ctx.fillRect(baseX - 15, baseY - 101, 5, 5);
        } else if (w === 1) {
            // Classic 12G Pump Shotgun (Blued Steel Barrel + Walnut Wood Pump)
            ctx.fillStyle = '#23272c';
            ctx.strokeStyle = '#4b5563';
            ctx.beginPath();
            ctx.moveTo(baseX - 36, baseY - 108);
            ctx.lineTo(baseX + 14, baseY - 108);
            ctx.lineTo(baseX + 64, baseY);
            ctx.lineTo(baseX - 12, baseY);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            // Walnut wood forend
            ctx.fillStyle = '#6e472b';
            ctx.strokeStyle = '#4a2e1b';
            ctx.fillRect(baseX - 26, baseY - 78, 38, 16);
            ctx.strokeRect(baseX - 26, baseY - 78, 38, 16);
        } else {
            // Classic Matte Steel Assault Rifle
            ctx.fillStyle = '#1f2328';
            ctx.strokeStyle = '#4b5563';
            ctx.beginPath();
            ctx.moveTo(baseX - 30, baseY - 115);
            ctx.lineTo(baseX + 14, baseY - 115);
            ctx.lineTo(baseX + 58, baseY);
            ctx.lineTo(baseX - 10, baseY);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            // Iron sight & receiver rail
            ctx.fillStyle = '#374151';
            ctx.fillRect(baseX - 16, baseY - 96, 16, 22);
            ctx.fillStyle = '#9ca3af';
            ctx.fillRect(baseX - 11, baseY - 120, 4, 5);
        }
        ctx.restore();
    }

    function renderMiniRadar() {
        rCtx.drawImage(radarStatic, 0, 0);

        for (let i = 0; i < pickups.length; i++) {
            const pk = pickups[i];
            rCtx.fillStyle = pk.kind === 'medkit' ? '#4ade80' : '#d4a359';
            rCtx.fillRect(pk.x * 3 - 1, pk.y * 3 - 1, 2.5, 2.5);
        }

        rCtx.fillStyle = '#ef4444';
        for (let i = 0; i < enemies.length; i++) {
            const en = enemies[i];
            rCtx.fillRect(en.x * 3 - 1.2, en.y * 3 - 1.2, 2.6, 2.6);
        }

        const rx = player.x * 3;
        const ry = player.y * 3;
        rCtx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
        rCtx.lineWidth = 1.2;
        rCtx.beginPath();
        rCtx.moveTo(rx, ry);
        rCtx.lineTo(rx + player.dirX * 11, ry + player.dirY * 11);
        rCtx.stroke();

        rCtx.fillStyle = '#ffffff';
        rCtx.beginPath();
        rCtx.arc(rx, ry, 2.3, 0, Math.PI * 2);
        rCtx.fill();
    }

    /* ----------------------------------------------------------------------
       12. MAIN LOOP CONTROLLER (0% CPU WHEN PAUSED)
       ---------------------------------------------------------------------- */
    function tick(now) {
        if (gameState !== 'playing') {
            rafId = 0;
            return;
        }
        const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) * 0.001));
        lastTime = now;
        frameCounter++;

        updateSimulation(dt);
        if (gameState === 'playing') {
            renderFrame();
            syncHud();
            rafId = requestAnimationFrame(tick);
        } else {
            rafId = 0;
        }
    }

    function startLoop() {
        if (rafId) cancelAnimationFrame(rafId);
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
    }

    function stopLoop() {
        if (rafId) {
            cancelAnimationFrame(rafId);
            rafId = 0;
        }
    }

    function refreshOverlayCopy() {
        const dict = I18N[lang];
        if (gameState === 'menu') {
            dom.modalTitle.textContent = 'SECTOR 36';
            dom.modalDesc.textContent = dict.menu_intro;
            dom.primaryLbl.textContent = dict.btn_start;
            dom.modalStats.hidden = true;
            dom.restartBtn.hidden = true;
        } else if (gameState === 'paused') {
            dom.modalTitle.textContent = dict.menu_paused_title;
            dom.modalDesc.textContent = dict.menu_paused_desc;
            dom.primaryLbl.textContent = dict.btn_resume;
            dom.modalStats.hidden = false;
            dom.restartBtn.hidden = false;
            dom.endWave.textContent = String(wave);
            dom.endScore.textContent = String(score);
            dom.endKills.textContent = String(totalKills);
        } else if (gameState === 'gameover') {
            dom.modalTitle.textContent = dict.menu_over_title;
            dom.modalDesc.textContent = dict.menu_over_desc;
            dom.primaryLbl.textContent = dict.btn_retry;
            dom.modalStats.hidden = false;
            dom.restartBtn.hidden = true;
            dom.endWave.textContent = String(wave);
            dom.endScore.textContent = String(score);
            dom.endKills.textContent = String(totalKills);
        }
    }

    function engageGameplay() {
        if (gameState === 'menu' || gameState === 'gameover') {
            resetMatchState();
        }
        gameState = 'playing';
        dom.overlay.hidden = true;
        ensureAudio();
        if (!isTouchMode && canvas.requestPointerLock) {
            try { canvas.requestPointerLock(); } catch (_) {}
        }
        startLoop();
    }

    function pauseSimulation() {
        if (gameState !== 'playing') return;
        gameState = 'paused';
        mouseDown = false;
        if (typeof window.resetSector36Touch === 'function') window.resetSector36Touch();
        stopLoop();
        refreshOverlayCopy();
        dom.overlay.hidden = false;
    }

    function endMatch() {
        gameState = 'gameover';
        mouseDown = false;
        hadPointerLock = false;
        if (typeof window.resetSector36Touch === 'function') window.resetSector36Touch();
        stopLoop();
        if (document.pointerLockElement) {
            document.exitPointerLock();
        }
        refreshOverlayCopy();
        dom.overlay.hidden = false;
    }

    window.restartMatch = function () {
        resetMatchState();
        gameState = 'playing';
        dom.overlay.hidden = true;
        if (!isTouchMode && canvas.requestPointerLock) {
            try { canvas.requestPointerLock(); } catch (_) {}
        }
        startLoop();
    };

    dom.primaryBtn.addEventListener('click', engageGameplay);

    /* ----------------------------------------------------------------------
       13. INITIALIZE STATIC SCENE PREVIEW
       ---------------------------------------------------------------------- */
    buildArena36();
    bakeRadarBlueprint();
    updateMuteButton();
    applyTranslations();
    resetMatchState();
    renderFrame();
    renderMiniRadar();
    refreshOverlayCopy();
})();
