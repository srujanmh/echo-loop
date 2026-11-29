const { W, H, T } = EL;
const FONT = '"Segoe UI", system-ui, sans-serif';
const txt = (s, x, y, size, color = '#e4f6fa', o = {}) => s.add.text(x, y, o.text, Object.assign({ fontFamily: FONT, fontSize: size + 'px', color, fontStyle: 'bold', align: 'center' }, o.style || {})).setOrigin(o.ox ?? 0.5, o.oy ?? 0.5);

class BootScene extends Phaser.Scene {
  constructor() { super('Boot'); }
  create() {
    const mk = (key, w, h, fn) => { const g = this.make.graphics({ x: 0, y: 0, add: false }); fn(g); g.generateTexture(key, w, h); g.destroy(); };
    mk('wall', T, T, (g) => { g.fillStyle(0x0d1638); g.fillRect(0, 0, T, T); g.lineStyle(2, 0x2a4aa8); g.strokeRect(1, 1, T - 2, T - 2); g.fillStyle(0x1b2d6e, 0.6); g.fillRect(4, 4, T - 8, 4); });
    mk('player', 20, 28, (g) => { g.fillStyle(0xffffff); g.fillRoundedRect(0, 0, 20, 28, 4); g.fillStyle(0xff2bd6); g.fillRect(11, 7, 6, 5); });
    mk('echo', 20, 28, (g) => { g.fillStyle(0x00f0ff, 0.85); g.fillRoundedRect(0, 0, 20, 28, 4); g.fillStyle(0x05060f); g.fillRect(11, 7, 6, 5); });
    mk('spike', T, T, (g) => { g.fillStyle(0xff3b5c); for (let i = 0; i < 4; i++) g.fillTriangle(i * 8, T, i * 8 + 4, T - 20, i * 8 + 8, T); });
    mk('shard', 16, 16, (g) => { g.fillStyle(0xffd23f); g.fillTriangle(8, 0, 16, 8, 8, 16); g.fillTriangle(8, 0, 0, 8, 8, 16); });
    mk('exit', T, 56, (g) => { g.lineStyle(3, 0x7dff4f); g.strokeEllipse(16, 28, 26, 52); g.fillStyle(0x7dff4f, 0.25); g.fillEllipse(16, 28, 26, 52); });
    mk('crate', 28, 28, (g) => { g.fillStyle(0x3a2a08); g.fillRect(0, 0, 28, 28); g.lineStyle(2, 0xffd23f); g.strokeRect(1, 1, 26, 26); g.lineBetween(1, 1, 27, 27); g.lineBetween(27, 1, 1, 27); });
    mk('dot', 6, 6, (g) => { g.fillStyle(0xffffff); g.fillRect(0, 0, 6, 6); });
    this.scene.start('Menu');
  }
}

class MenuScene extends Phaser.Scene {
  constructor() { super('Menu'); }
  create() {
    this.cameras.main.setBackgroundColor(EL.NEON.bg);
    const g = this.add.graphics(); g.lineStyle(1, 0x12204a, 1); for (let x = 0; x < W; x += 48) g.lineBetween(x, 0, x, H); for (let y = 0; y < H; y += 48) g.lineBetween(0, y, W, y);
    this.ghosts = []; for (let i = 0; i < 5; i++) { const e = this.add.image(-40 - i * 60, 470, 'echo').setAlpha(0.5 - i * 0.08); this.ghosts.push(e); }
    txt(this, W / 2, 130, 84, '#e4f6fa', { text: 'ECHO LOOP' });
    txt(this, W / 2, 200, 22, '#ff2bd6', { text: 'BE YOUR OWN ACCOMPLICE', style: { letterSpacing: 8 } });
    const save = EL.Save.get();
    this.items = [{ t: 'PLAY', f: () => this.scene.start('Select') }, { t: 'HOW TO PLAY', f: () => this.scene.start('How') }, { t: () => 'SOUND: ' + (EL.Audio.muted ? 'OFF' : 'ON'), f: () => { EL.Audio.toggleMute(); } }];
    this.sel = 0; this.labels = this.items.map((it, i) => txt(this, W / 2, 290 + i * 52, 30, '#9fb3cc', { text: '' }));
    txt(this, W / 2, H - 56, 18, '#9fb3cc', { text: 'TEAM-VOID  ·  Srujan M Hadagali  ·  Out of Bounds Round 2' });
    txt(this, W / 2, H - 30, 14, '#5d7396', { text: 'UP / DOWN + ENTER, OR CLICK' });
    const k = this.input.keyboard; this.cur = k.createCursorKeys(); this.enter = k.addKey('ENTER'); this.space = k.addKey('SPACE');
    this.labels.forEach((l, i) => { l.setInteractive({ useHandCursor: true }); l.on('pointerover', () => { this.sel = i; }); l.on('pointerdown', () => { EL.Audio.unlock(); EL.Audio.sfx.ui(); this.items[i].f(); }); });
    this.refresh(); EL.Audio.music(true);
  }
  refresh() { this.items.forEach((it, i) => { const t = typeof it.t === 'function' ? it.t() : it.t; this.labels[i].setText((i === this.sel ? '▶ ' : '') + t).setColor(i === this.sel ? '#00f0ff' : '#9fb3cc'); }); }
  update(t) {
    const J = Phaser.Input.Keyboard.JustDown;
    if (J(this.cur.down)) { this.sel = (this.sel + 1) % this.items.length; EL.Audio.sfx.ui(); }
    if (J(this.cur.up)) { this.sel = (this.sel + this.items.length - 1) % this.items.length; EL.Audio.sfx.ui(); }
    if (J(this.enter) || J(this.space)) { EL.Audio.unlock(); EL.Audio.sfx.ui(); this.items[this.sel].f(); }
    this.ghosts.forEach((e, i) => { e.x = ((t / 6 - i * 70) % (W + 200)) - 60; e.y = 470 - Math.abs(Math.sin(t / 300 + i)) * 24; });
    this.refresh();
  }
}

class HowScene extends Phaser.Scene {
  constructor() { super('How'); }
  create() {
    this.cameras.main.setBackgroundColor(EL.NEON.bg);
    txt(this, W / 2, 70, 44, '#00f0ff', { text: 'HOW TO PLAY' });
    const lines = [
      'Every loop lasts 10 seconds. When it ends, time rewinds.',
      'Your last run replays as an ECHO (cyan). It presses plates for you.',
      'Press Q to rewind early. Up to 3 echoes stack.',
      'Plates open doors of the same colour while someone stands on them.',
      'Spikes send you back. Reach the green portal to win.',
      '',
      'MOVE  A D / ← →      JUMP  SPACE / W / ↑',
      'REWIND  Q      RESTART LEVEL  R      PAUSE  ESC / P      MUTE  M',
      'TOUCH: on-screen buttons appear on phones and tablets'
    ];
    lines.forEach((l, i) => txt(this, W / 2, 140 + i * 38, 20, '#e4f6fa', { text: l }));
    txt(this, W / 2, H - 50, 18, '#ff2bd6', { text: 'PRESS ENTER OR CLICK TO GO BACK' });
    const back = () => this.scene.start('Menu');
    this.input.keyboard.once('keydown-ENTER', back); this.input.keyboard.once('keydown-ESC', back); this.input.once('pointerdown', back);
  }
}

class SelectScene extends Phaser.Scene {
  constructor() { super('Select'); }
  create() {
    this.cameras.main.setBackgroundColor(EL.NEON.bg);
    txt(this, W / 2, 70, 44, '#e4f6fa', { text: 'SELECT LEVEL' });
    const save = EL.Save.get();
    EL.LEVELS.forEach((lv, i) => {
      const x = 180 + (i % 3) * 300, y = 190 + Math.floor(i / 3) * 170, open = i < save.unlocked, b = save.best[i];
      const box = this.add.rectangle(x, y, 250, 130, open ? 0x101c46 : 0x0a0f26).setStrokeStyle(2, open ? 0x00f0ff : 0x1f2a4a);
      txt(this, x, y - 34, 20, open ? '#e4f6fa' : '#445', { text: (i + 1) + '. ' + lv.name });
      txt(this, x, y + 6, 16, '#9fb3cc', { text: open ? (b ? `BEST ${b.time}s  ·  ${b.loops} LOOPS` : 'NOT CLEARED') : 'LOCKED' });
      if (open) { box.setInteractive({ useHandCursor: true }); box.on('pointerdown', () => { EL.Audio.unlock(); EL.Audio.sfx.ui(); this.scene.start('Game', { level: i }); }); box.on('pointerover', () => box.setFillStyle(0x182a66)); box.on('pointerout', () => box.setFillStyle(0x101c46)); }
    });
    txt(this, W / 2, H - 50, 18, '#9fb3cc', { text: 'CLICK A LEVEL  ·  ESC: BACK' });
    this.input.keyboard.once('keydown-ESC', () => this.scene.start('Menu'));
    for (let i = 0; i < EL.LEVELS.length; i++) if (i < save.unlocked) this.input.keyboard.once('keydown-' + (i + 1 > 9 ? 'NINE' : ['ONE', 'TWO', 'THREE', 'FOUR', 'FIVE', 'SIX', 'SEVEN', 'EIGHT', 'NINE'][i]), () => this.scene.start('Game', { level: i }));
  }
}

class GameScene extends Phaser.Scene {
  constructor() { super('Game'); }
  init(d) { this.lv = d && d.level != null ? d.level : 0; }
  create() {
    const D = EL.LEVELS[this.lv]; this.D = D; this.cameras.main.setBackgroundColor(EL.NEON.bg);
    // backdrop grid
    const bg = this.add.graphics(); bg.lineStyle(1, 0x0c1633, 1); for (let x = 0; x < W; x += T) bg.lineBetween(x, 0, x, H); for (let y = 0; y < H; y += T) bg.lineBetween(0, y, W, y);
    this.specks = []; for (let i = 0; i < 28; i++) { const sp = this.add.image(Phaser.Math.Between(0, W), Phaser.Math.Between(40, H), 'dot').setAlpha(Phaser.Math.FloatBetween(0.05, 0.22)).setScale(Phaser.Math.FloatBetween(0.5, 1.4)).setTint(Math.random() < 0.5 ? 0x00f0ff : 0xff2bd6); sp.vy = Phaser.Math.FloatBetween(4, 14); this.specks.push(sp); }
    // walls
    this.walls = this.physics.add.staticGroup();
    const addWall = (x, y, w, h) => { for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) this.walls.create((x + i) * T + 16, (y + j) * T + 16, 'wall'); };
    addWall(0, 0, 30, 1); addWall(0, 16, 30, 1); addWall(0, 1, 1, 15); addWall(29, 1, 1, 15);
    D.walls.forEach((w) => addWall(w.x, w.y, w.w, w.h));
    // spikes
    this.spikeZones = [];
    D.spikes.forEach((s) => { for (let i = 0; i < s.w; i++) { const img = this.add.image((s.x + i) * T + 16, s.y * T + 16, 'spike'); const z = this.add.zone((s.x + i) * T + 16, s.y * T + 26, 26, 14); this.physics.add.existing(z, true); z.sid = s.id; z.img = img; z.off = false; this.spikeZones.push(z); } });
    // plates + doors
    this.plates = D.plates.map((p) => { const c = EL.COLORS[p.id]; const base = this.add.rectangle(p.x * T + 16, (p.y + 1) * T - 3, 30, 6, c, 0.9); const glow = this.add.rectangle(p.x * T + 16, (p.y + 1) * T - 3, 38, 12, c, 0.15); return Object.assign({ base, glow, on: false, cx: p.x * T + 16, top: (p.y + 1) * T }, p); });
    this.doors = D.doors.map((d) => { const c = EL.COLORS[d.id]; const r = this.add.rectangle(d.x * T + 16, (d.y + d.h / 2) * T, 26, d.h * T, c, 0.55).setStrokeStyle(2, c); this.physics.add.existing(r, true); return Object.assign({ r, open: false, rect: new Phaser.Geom.Rectangle(d.x * T + 3, d.y * T, 26, d.h * T) }, d); });
    // shards, exit
    this.shards = D.shards.map((s) => ({ spr: this.add.image(s.x * T + 16, s.y * T + 16, 'shard'), got: false }));
    this.collected = 0;
    this.exitSpr = this.add.image(D.exit.x * T + 16, (D.exit.y + 1) * T - 28, 'exit'); this.tweens.add({ targets: this.exitSpr, alpha: 0.55, yoyo: true, repeat: -1, duration: 700 });
    this.exitRect = new Phaser.Geom.Rectangle(D.exit.x * T + 2, (D.exit.y + 1) * T - 56, 28, 56);
    // player
    this.spawn = { x: D.spawn.x * T + 16, y: (D.spawn.y + 1) * T - 14 };
    this.player = this.physics.add.sprite(this.spawn.x, this.spawn.y, 'player'); this.player.setCollideWorldBounds(true).setMaxVelocity(400, 900);
    this.physics.add.collider(this.player, this.walls); this.doors.forEach((d) => (d.coll = this.physics.add.collider(this.player, d.r)));
    // Domino pieces: latches hold crates until their plate is triggered; crates fall and press plates
    this.latchGroup = this.physics.add.staticGroup(); this.latches = [];
    (D.latches || []).forEach((l) => { for (let i = 0; i < l.w; i++) { const sp = this.latchGroup.create((l.x + i) * T + 16, l.y * T + 16, 'wall').setTint(EL.COLORS[l.id]); sp.lid = l.id; this.latches.push(sp); } });
    this.crates = (D.crates || []).map((c) => { const spr = this.physics.add.image(c.x * T + 16, (c.y + 1) * T - 14, 'crate').setDrag(600, 0).setBounce(0).setCollideWorldBounds(true).setDepth(4); spr.start = { x: spr.x, y: spr.y }; return spr; });
    this.crateGroup = this.physics.add.group(this.crates);
    this.physics.add.collider(this.crateGroup, this.walls); this.physics.add.collider(this.crateGroup, this.latchGroup); this.physics.add.collider(this.crateGroup, this.crateGroup);
    this.doors.forEach((d) => this.physics.add.collider(this.crateGroup, d.r));
    this.physics.add.collider(this.player, this.latchGroup); this.physics.add.collider(this.player, this.crateGroup);
    this.triggered = {}; this.chainCount = 0; this.chainTimer = 0; this.chainText = null;
    this.physics.world.gravity.y = EL.GRAVITY;
    // state
    this.echoes = []; this.samples = []; this.elapsed = 0; this.totalTime = 0; this.loops = 0; this.deaths = 0; this.done = false; this.paused = false; this.coyote = 0; this.buffer = 0; this.wasGrounded = false; this.hintAlpha = 1;
    // input
    const k = this.input.keyboard; this.keys = k.addKeys({ left: 'LEFT', right: 'RIGHT', up: 'UP', a: 'A', d: 'D', w: 'W', space: 'SPACE', q: 'Q', r: 'R', p: 'P', esc: 'ESC', m: 'M', enter: 'ENTER' });
    this.touch = { left: false, right: false, jump: false, jumpEdge: false, rewind: false };
    if (this.sys.game.device.input.touch) this.makeTouch();
    // HUD
    this.add.rectangle(W / 2, 17, W, 34, 0x05060f, 0.85).setDepth(10);
    this.hudName = this.add.text(14, 8, `${this.lv + 1}. ${D.name}`, { fontFamily: FONT, fontSize: '18px', color: '#e4f6fa', fontStyle: 'bold' }).setDepth(11);
    this.hudInfo = this.add.text(W - 14, 8, '', { fontFamily: FONT, fontSize: '16px', color: '#9fb3cc' }).setOrigin(1, 0).setDepth(11);
    this.barBack = this.add.rectangle(W / 2, 17, 300, 12, 0x1b2d6e).setDepth(11); this.bar = this.add.rectangle(W / 2 - 150, 17, 300, 12, 0x00f0ff).setOrigin(0, 0.5).setDepth(12);
    this.hint = this.add.text(W / 2, 62, D.hint, { fontFamily: FONT, fontSize: '16px', color: '#ffd23f', fontStyle: 'bold', backgroundColor: '#05060fcc', padding: { x: 10, y: 4 } }).setOrigin(0.5).setDepth(11);
    this.flash = this.add.rectangle(W / 2, H / 2, W, H, 0xffffff, 0).setDepth(20);
    const ban = this.add.text(W / 2, 200, `${this.lv + 1}. ${D.name}`, { fontFamily: FONT, fontSize: '58px', color: '#e4f6fa', fontStyle: 'bold' }).setOrigin(0.5).setDepth(30).setAlpha(0);
    this.tweens.add({ targets: ban, alpha: 1, y: 190, duration: 350, yoyo: true, hold: 700, onComplete: () => ban.destroy() });
    this.glowExit = this.add.image(this.exitSpr.x, this.exitSpr.y, 'exit').setBlendMode(Phaser.BlendModes.ADD).setAlpha(0.3).setScale(1.5); this.tweens.add({ targets: this.glowExit, alpha: 0.08, yoyo: true, repeat: -1, duration: 900 });
    this.trail = []; 
    this.dust = this.add.particles(0, 0, 'dot', { speed: { min: 20, max: 90 }, lifetime: 350, scale: { start: 0.8, end: 0 }, alpha: { start: 0.7, end: 0 }, emitting: false }).setDepth(5);
    EL.Mechanics.call('onLevelStart', this); EL.Audio.music(true);
    this.updateDoors(true);
  }
  makeTouch() {
    this.input.addPointer(3); const mk = (x, y, w, h, label, on, off) => { const r = this.add.rectangle(x, y, w, h, 0xffffff, 0.12).setStrokeStyle(2, 0x00f0ff, 0.6).setDepth(30).setInteractive(); this.add.text(x, y, label, { fontFamily: FONT, fontSize: '26px', color: '#e4f6fa' }).setOrigin(0.5).setDepth(31); r.on('pointerdown', on); r.on('pointerup', off); r.on('pointerout', off); };
    mk(70, H - 60, 110, 90, '◀', () => (this.touch.left = true), () => (this.touch.left = false)); mk(190, H - 60, 110, 90, '▶', () => (this.touch.right = true), () => (this.touch.right = false));
    mk(W - 80, H - 60, 120, 90, 'JUMP', () => { this.touch.jump = true; this.touch.jumpEdge = true; }, () => (this.touch.jump = false)); mk(W - 220, H - 60, 120, 90, '⟲', () => (this.touch.rewind = true), () => {});
  }
  samplePos(arr, t) { if (!arr.length) return null; if (t <= arr[0].t) return arr[0]; const last = arr[arr.length - 1]; if (t >= last.t) return last; let lo = 0, hi = arr.length - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (arr[m].t <= t) lo = m; else hi = m; } const a = arr[lo], b = arr[hi], f = (t - a.t) / Math.max(0.0001, b.t - a.t); return { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f, fl: a.fl }; }
  actors() { return [this.player, ...this.echoes.map((e) => e.spr), ...this.crates]; }
  updateDoors(silent) {
    const objs = this.actors(); const pressed = {};
    this.plates.forEach((p) => { const on = objs.some((o) => Math.abs(o.x - p.cx) < 18 && Math.abs(o.y + 14 - p.top) <= 6); const byCrate = on && this.crates.some((o) => Math.abs(o.x - p.cx) < 18 && Math.abs(o.y + 14 - p.top) <= 6); if (on !== p.on && !silent) { EL.Audio.sfx[on ? 'plate' : 'plateOff'](); if (on) this.domino(p, byCrate); } p.on = on; if (on) pressed[p.id] = true; p.base.setFillStyle(EL.COLORS[p.id], on ? 1 : 0.5).setScale(1, on ? 0.5 : 1); p.glow.setAlpha(on ? 0.5 : 0.12); });
    this.doors.forEach((d) => {
      const want = !!pressed[d.id]; let blocked = false;
      if (!want && d.open) { const pr = new Phaser.Geom.Rectangle(this.player.x - 10, this.player.y - 14, 20, 28); blocked = Phaser.Geom.Intersects.RectangleToRectangle(pr, d.rect) || this.echoes.some((e) => Phaser.Geom.Intersects.RectangleToRectangle(new Phaser.Geom.Rectangle(e.spr.x - 10, e.spr.y - 14, 20, 28), d.rect)); }
      if (blocked) return;
      if (want !== d.open) { d.open = want; d.r.body.enable = !want; d.r.setFillStyle(EL.COLORS[d.id], want ? 0.07 : 0.55); if (!silent) EL.Audio.sfx.door(); }
    });
  }
  domino(p, byCrate) {
    // chain reaction: one trigger fans out into connected consequences (spikes, latches, crates, doors)
    if (this.triggered[p.id]) return; this.triggered[p.id] = true; let n = byCrate ? 1 : 0, delay = 0;
    const burst = (x, y, col) => { this.time.delayedCall(delay, () => { const e = this.add.particles(x, y, 'dot', { speed: { min: 40, max: 160 }, lifetime: 450, scale: { start: 1, end: 0 }, tint: col, emitting: false }).setDepth(25); e.explode(14); this.time.delayedCall(600, () => e.destroy()); }); };
    this.spikeZones.filter((z) => z.sid === p.id && !z.off).forEach((z, i) => { z.off = true; if (i === 0) n++; this.time.delayedCall(delay + i * 70, () => { z.img.setVisible(false); EL.Audio.sfx.door(); }); burst(z.x, z.y - 6, EL.COLORS[p.id]); });
    const ls = this.latches.filter((l) => l.lid === p.id); if (ls.length) { n++; delay += 120; ls.forEach((l) => { burst(l.x, l.y, EL.COLORS[p.id]); this.time.delayedCall(delay, () => { l.body.enable = false; l.setVisible(false); EL.Audio.sfx.door(); }); }); }
    if (this.doors.some((d) => d.id === p.id)) n++;
    const core = byCrate || ls.length > 0 || this.spikeZones.some((z) => z.sid === p.id);
    if (!core && this.chainCount === 0) return; // ordinary plate+door: not a chain reaction
    this.chainCount += n; this.chainTimer = 3.5;
    if (this.chainCount >= 2) { if (this.chainText) this.chainText.destroy(); this.chainText = this.add.text(W / 2, 98, `CHAIN REACTION  ×${this.chainCount}`, { fontFamily: FONT, fontSize: '30px', color: '#ffd23f', fontStyle: 'bold', stroke: '#05060f', strokeThickness: 5 }).setOrigin(0.5).setDepth(35); this.tweens.add({ targets: this.chainText, scale: { from: 1.5, to: 1 }, duration: 200 }); }
  }
  rewind(save) {
    if (this.done) return;
    if (save && this.samples.length > 15) { const spr = this.add.image(this.spawn.x, this.spawn.y, 'echo').setAlpha(0.75).setDepth(4); this.echoes.push({ samples: this.samples, spr }); if (this.echoes.length > EL.MAX_ECHOES) { const o = this.echoes.shift(); o.spr.destroy(); } }
    this.totalTime += this.elapsed; this.loops++; this.samples = []; this.elapsed = 0; this.player.setPosition(this.spawn.x, this.spawn.y).setVelocity(0, 0);
    this.flash.setFillStyle(0x00f0ff, 0.35); this.tweens.add({ targets: this.flash, alpha: 0, duration: 350 }); EL.Audio.sfx.rewind();
    this.echoes.forEach((e) => e.spr.setPosition(this.spawn.x, this.spawn.y));
    this.triggered = {}; this.chainCount = 0; if (this.chainText) { this.chainText.destroy(); this.chainText = null; }
    this.latches.forEach((l) => { l.body.enable = true; l.setVisible(true); }); this.spikeZones.forEach((z) => { z.off = false; if (z.img) z.img.setVisible(true); });
    this.crates.forEach((c) => { c.setPosition(c.start.x, c.start.y).setVelocity(0, 0); });
    EL.Mechanics.call('onRewind', this); this.updateDoors(true);
  }
  die() {
    if (this.done || this.dying) return; this.dying = true; this.deaths++; EL.Audio.sfx.die(); this.cameras.main.shake(180, 0.012);
    this.dust.emitParticleAt(this.player.x, this.player.y, 14); EL.Mechanics.call('onDeath', this);
    this.time.delayedCall(260, () => { this.dying = false; this.rewind(false); });
  }
  getInput() {
    const k = this.keys, J = Phaser.Input.Keyboard.JustDown;
    let inp = { left: k.left.isDown || k.a.isDown || this.touch.left, right: k.right.isDown || k.d.isDown || this.touch.right, jumpHeld: k.space.isDown || k.up.isDown || k.w.isDown || this.touch.jump, jumpPressed: J(k.space) || J(k.up) || J(k.w) || this.touch.jumpEdge };
    this.touch.jumpEdge = false; return EL.Mechanics.filterInput(this, inp);
  }
  update(time, delta) {
    const dt = Math.min(delta, 50) / 1000;
    const J = Phaser.Input.Keyboard.JustDown, k = this.keys;
    if (J(k.m)) EL.Audio.toggleMute();
    if (this.done) { if (J(k.enter)) this.next(); if (J(k.r)) this.scene.restart({ level: this.lv }); if (J(k.esc)) this.scene.start('Select'); return; }
    if (J(k.esc) || J(k.p)) { this.togglePause(); }
    if (this.paused) return;
    if (J(k.r)) { this.scene.restart({ level: this.lv }); return; }
    if (this.dying) { this.player.setVelocityX(0); return; }
    const inp = this.getInput(); const p = this.player, body = p.body, grounded = body.blocked.down || body.touching.down;
    const accel = grounded ? 1 : 0.7; p.setVelocityX(inp.left ? -EL.MOVE : inp.right ? EL.MOVE : 0); if (inp.left) p.setFlipX(true); else if (inp.right) p.setFlipX(false);
    if (grounded) { this.coyote = 0.1; if (!this.wasGrounded) { EL.Audio.sfx.land(); this.dust.emitParticleAt(p.x, p.y + 14, 4); } } else this.coyote -= dt; this.wasGrounded = grounded;
    this.buffer = inp.jumpPressed ? 0.1 : this.buffer - dt;
    if (this.buffer > 0 && this.coyote > 0) { p.setVelocityY(-EL.JUMP); this.buffer = 0; this.coyote = 0; EL.Audio.sfx.jump(); this.dust.emitParticleAt(p.x, p.y + 14, 5); }
    if (!inp.jumpHeld && p.body.velocity.y < -180) p.setVelocityY(-180);
    // time
    this.elapsed += dt; this.samples.push({ t: this.elapsed, x: p.x, y: p.y, fl: p.flipX });
    this.echoes.forEach((e) => { const s = this.samplePos(e.samples, this.elapsed); if (s) { e.spr.setPosition(s.x, s.y).setFlipX(s.fl); } });
    this.specks.forEach((sp) => { sp.y -= sp.vy * dt; if (sp.y < 40) { sp.y = H; sp.x = Phaser.Math.Between(0, W); } });
    this.echoes.forEach((e) => { if (Math.random() < 0.5) { const g = this.add.image(e.spr.x, e.spr.y, 'echo').setAlpha(0.25).setDepth(3).setFlipX(e.spr.flipX); this.tweens.add({ targets: g, alpha: 0, duration: 380, onComplete: () => g.destroy() }); } });
    this.updateDoors(false);
    if (this.chainTimer > 0) { this.chainTimer -= dt; if (this.chainTimer <= 0 && this.chainText) { this.tweens.add({ targets: this.chainText, alpha: 0, duration: 400 }); } }
    EL.Mechanics.call('onUpdate', this, dt);
    // hazards, pickups, exit
    const pr = new Phaser.Geom.Rectangle(p.x - 9, p.y - 13, 18, 26);
    if (this.spikeZones.some((z) => !z.off && Phaser.Geom.Intersects.RectangleToRectangle(pr, new Phaser.Geom.Rectangle(z.x - z.width / 2, z.y - z.height / 2, z.width, z.height)))) return this.die();
    this.shards.forEach((s) => { if (!s.got && Phaser.Math.Distance.Between(p.x, p.y, s.spr.x, s.spr.y) < 22) { s.got = true; s.spr.setVisible(false); this.collected++; EL.Audio.sfx.shard(); this.dust.emitParticleAt(s.spr.x, s.spr.y, 8); } });
    if (Phaser.Geom.Intersects.RectangleToRectangle(pr, this.exitRect)) return this.win();
    if (J(k.q) || this.touch.rewind) { this.touch.rewind = false; this.rewind(true); return; }
    if (this.elapsed >= EL.LOOP) this.rewind(true);
    // HUD
    const left = Math.max(0, EL.LOOP - this.elapsed); this.bar.setScale(left / EL.LOOP, 1).setFillStyle(left < 2.5 ? 0xff3b5c : 0x00f0ff);
    this.hudInfo.setText(`ECHOES ${this.echoes.length}/${EL.MAX_ECHOES}   SHARDS ${this.collected}/${this.shards.length}   LOOP ${this.loops + 1}`);
    this.hintAlpha = Math.max(0, this.hintAlpha - dt / 25); this.hint.setAlpha(this.hintAlpha > 0.5 ? 1 : this.hintAlpha * 2);
  }
  togglePause() {
    this.paused = !this.paused; if (this.paused) { this.physics.pause(); this.pauseUI = [this.add.rectangle(W / 2, H / 2, W, H, 0x000000, 0.7).setDepth(40), this.add.text(W / 2, H / 2 - 20, 'PAUSED', { fontFamily: FONT, fontSize: '56px', color: '#00f0ff', fontStyle: 'bold' }).setOrigin(0.5).setDepth(41), this.add.text(W / 2, H / 2 + 40, 'ESC / P RESUME   ·   R RESTART', { fontFamily: FONT, fontSize: '20px', color: '#e4f6fa' }).setOrigin(0.5).setDepth(41)]; }
    else { this.physics.resume(); this.pauseUI.forEach((o) => o.destroy()); }
  }
  win() {
    this.done = true; this.player.setVelocity(0, 0); this.physics.pause(); this.totalTime += this.elapsed; EL.Audio.sfx.win(); EL.Mechanics.call('onWin', this);
    const loops = this.loops + 1, par = 4 + this.D.plates.length * 3, score = Math.max(100, 1000 + this.collected * 200 - Math.floor(this.totalTime) * 5 - this.deaths * 80 - Math.max(0, loops - (this.D.plates.length + 1)) * 40);
    const rank = score >= 1300 ? 'S' : score >= 1100 ? 'A' : score >= 800 ? 'B' : 'C'; EL.Save.completed(this.lv, this.totalTime, loops);
    this.add.rectangle(W / 2, H / 2, W, H, 0x000000, 0.75).setDepth(40);
    const lines = [['LEVEL CLEAR', 54, '#7dff4f'], [`RANK ${rank}   ·   SCORE ${score}`, 28, '#ffd23f'], [`TIME ${this.totalTime.toFixed(1)}s   LOOPS ${loops}   DEATHS ${this.deaths}   SHARDS ${this.collected}/${this.shards.length}`, 18, '#e4f6fa'], [this.lv + 1 < EL.LEVELS.length ? 'ENTER: NEXT LEVEL     R: REPLAY     ESC: LEVELS' : 'ALL LEVELS CLEARED!   ENTER: LEVEL SELECT     R: REPLAY', 18, '#00f0ff']];
    lines.forEach((l, i) => this.add.text(W / 2, 190 + i * 62, l[0], { fontFamily: FONT, fontSize: l[1] + 'px', color: l[2], fontStyle: 'bold' }).setOrigin(0.5).setDepth(41));
    this.input.once('pointerdown', () => this.next());
  }
  next() { if (this.lv + 1 < EL.LEVELS.length) this.scene.restart({ level: this.lv + 1 }); else this.scene.start('Select'); }
}
