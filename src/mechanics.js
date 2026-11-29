// Mechanics registry – the extension point for rule modifiers (e.g. the 3:00 PM special mechanism).
// A mechanic is { id, name, onLevelStart(scene), onUpdate(scene, dt), onRewind(scene), modifyInput(scene, input), onDeath(scene), reset(scene) }.
// Every hook is optional. Register one in its own file and add a <script> tag; no other file changes.
EL.Mechanics = {
  list: [],
  register(m) { this.list.push(m); return m; },
  call(hook, ...args) { for (const m of this.list) { if (m[hook]) { try { m[hook](...args); } catch (e) { console.error('mechanic', m.id, hook, e); } } } },
  filterInput(scene, input) { let r = input; for (const m of this.list) if (m.modifyInput) r = m.modifyInput(scene, r) || r; return r; }
};
