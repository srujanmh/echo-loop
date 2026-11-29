// SaveManager: localStorage with in-memory fallback.
EL.Save = (() => {
  const KEY = 'echoloop.v1'; let mem = { unlocked: 1, best: {} };
  const load = () => { try { return Object.assign({ unlocked: 1, best: {} }, JSON.parse(localStorage.getItem(KEY))); } catch (e) { return mem; } };
  const save = (d) => { mem = d; try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} };
  return {
    get: load,
    completed(level, time, loops) {
      const d = load(); d.unlocked = Math.max(d.unlocked, level + 2);
      const b = d.best[level]; if (!b || loops < b.loops || (loops === b.loops && time < b.time)) d.best[level] = { time: +time.toFixed(1), loops };
      save(d); return d;
    },
    reset() { save({ unlocked: 1, best: {} }); }
  };
})();
