(() => {
  "use strict";
  const bikes = Object.create(null);
  const order = [];
  window.KRAZON_BIKES = {
    register(id, def) {
      if (!bikes[id]) order.push(id);
      bikes[id] = def;
    },
    get(id) {
      return bikes[id] || null;
    },
    ids() {
      return order.slice();
    },
    build() {
      const out = {};
      for (const id of order) out[id] = bikes[id];
      return out;
    },
  };
})();
