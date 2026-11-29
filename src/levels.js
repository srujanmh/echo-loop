// Level data. Tile coordinates, 30 x 17 grid; row 16 is the floor, ground-standing row is 15.
// Builder ops: wall(x,y,w,h) spike(x,y,w) plate(x,y,id) door(x,y,h,id) shard(x,y)
(function () {
  function L(name, hint, build) {
    const d = { name, hint, walls: [], spikes: [], plates: [], doors: [], shards: [], latches: [], crates: [], spawn: { x: 2, y: 15 }, exit: { x: 27, y: 15 } };
    const api = {
      wall: (x, y, w, h) => d.walls.push({ x, y, w, h }), spike: (x, y, w, id) => d.spikes.push({ x, y, w, id }), latch: (x, y, w, id) => d.latches.push({ x, y, w, id }), crate: (x, y) => d.crates.push({ x, y }),
      plate: (x, y, id) => d.plates.push({ x, y, id }), door: (x, y, h, id) => d.doors.push({ x, y, h, id }),
      shard: (x, y) => d.shards.push({ x, y }), spawn: (x, y) => (d.spawn = { x, y }), exit: (x, y) => (d.exit = { x, y })
    };
    build(api); return d;
  }
  EL.LEVELS = [
    L('BOOT', 'ARROWS / WASD MOVE  ·  SPACE JUMP  ·  REACH THE PORTAL', (g) => {
      g.wall(9, 14, 4, 1); g.wall(15, 12, 4, 1); g.wall(21, 14, 3, 1);
      g.shard(10, 13); g.shard(16, 11); g.shard(22, 13);
    }),
    L('FIRST ECHO', 'STAND ON THE PLATE, PRESS Q: YOUR PAST SELF HOLDS IT WHILE YOU RUN', (g) => {
      g.plate(8, 15, 'a'); g.door(16, 1, 15, 'a'); g.shard(12, 12); g.wall(11, 13, 3, 1); g.shard(24, 14);
    }),
    L('TWO KEYS', 'TWO PLATES, TWO DOORS: STACK TWO ECHOES', (g) => {
      g.plate(6, 15, 'a'); g.plate(12, 15, 'b'); g.door(18, 1, 15, 'a'); g.door(22, 1, 15, 'b'); g.shard(9, 12); g.wall(8, 13, 3, 1); g.shard(25, 14);
    }),
    L('HIGH GROUND', 'THE PLATE IS UP THERE. MIND THE SPIKES', (g) => {
      g.spike(3, 15, 14); g.wall(5, 14, 3, 1); g.wall(9, 12, 3, 1); g.wall(13, 10, 3, 1);
      g.plate(14, 9, 'a'); g.door(20, 1, 15, 'a'); g.shard(10, 11); g.shard(23, 14);
    }),
    L('RELAY', 'THE SECOND PLATE IS BEHIND THE FIRST DOOR', (g) => {
      g.plate(5, 15, 'a'); g.door(10, 1, 15, 'a'); g.plate(15, 15, 'b'); g.door(20, 1, 15, 'b');
      g.spike(23, 15, 3); g.shard(13, 14); g.shard(24, 12);
    })
    ,L('DOUBLE DECK', 'ECHO ONE OPENS THE DOOR. ECHO TWO CLIMBS TO THE SECOND PLATE', (g) => {
      g.plate(6, 15, 'a'); g.door(12, 1, 15, 'a');
      g.spike(14, 15, 12); g.wall(15, 14, 3, 1); g.wall(19, 12, 3, 1); g.wall(23, 10, 3, 1);
      g.plate(24, 9, 'b'); g.door(27, 1, 15, 'b'); g.exit(28, 15); g.shard(20, 11); g.shard(16, 13);
    })
    ,L('TRIPLE LOCK', 'THREE PLATES, THREE DOORS. BUILD A CHOIR OF ECHOES', (g) => {
      g.plate(4, 15, 'a'); g.plate(8, 15, 'b'); g.plate(12, 15, 'c');
      g.door(16, 1, 15, 'a'); g.door(20, 1, 15, 'b'); g.door(24, 1, 15, 'c');
      g.spike(18, 15, 1); g.spike(23, 15, 1); g.shard(10, 12); g.wall(9, 13, 3, 1); g.shard(26, 14);
    })
    ,L('CLIMB AND HOLD', 'ECHO ONE SITS ON HIGH GROUND. ECHO TWO HOLDS THE LAST DOOR', (g) => {
      g.spike(3, 15, 14); g.wall(5, 14, 3, 1); g.wall(9, 12, 3, 1); g.wall(13, 10, 3, 1);
      g.plate(14, 9, 'a'); g.door(20, 1, 15, 'a'); g.plate(23, 15, 'b'); g.door(26, 1, 15, 'b'); g.exit(28, 15);
      g.shard(10, 11); g.shard(24, 13);
    })
    ,L('FIRST DOMINO', 'ONE STEP SETS OFF A CHAIN REACTION. STEP ON THE PLATE AND KEEP MOVING', (g) => {
      g.plate(5, 15, 'a'); g.spike(8, 15, 4, 'a');
      g.wall(12, 8, 2, 1); g.latch(14, 8, 1, 'a'); g.wall(15, 8, 2, 1); g.crate(14, 7);
      g.wall(13, 12, 3, 1); g.plate(14, 11, 'b'); g.door(17, 1, 15, 'b'); g.shard(10, 13); g.shard(23, 14);
    })
    ,L('CASCADE', 'CLIMB TO THE FIRST PLATE. THE DOMINOES DO THE REST', (g) => {
      g.spike(3, 15, 14); g.wall(5, 14, 3, 1); g.wall(9, 12, 3, 1); g.wall(13, 10, 3, 1); g.plate(14, 9, 'a');
      g.wall(19, 6, 2, 1); g.latch(21, 6, 1, 'a'); g.wall(22, 6, 1, 1); g.crate(21, 5);
      g.wall(20, 11, 3, 1); g.plate(21, 10, 'b');
      g.wall(24, 8, 1, 1); g.latch(25, 8, 1, 'b'); g.wall(26, 8, 1, 1); g.crate(25, 7);
      g.wall(24, 11, 3, 1); g.plate(25, 10, 'c'); g.door(27, 1, 15, 'c'); g.exit(28, 15); g.shard(10, 11); g.shard(18, 13);
    })
  ];
})();
