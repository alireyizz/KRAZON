(() => {
  "use strict";

  const root = (window.KRAZON_OPT = window.KRAZON_OPT || Object.create(null));

  /**
   * Bounded LRU Cache for offscreen surfaces, textures, and precomputed gradients.
   */
  class LRUCache {
    constructor(maxEntries = 48) {
      this._max = maxEntries;
      this._map = new Map();
      this._hits = 0;
      this._misses = 0;
    }

    get(key) {
      if (!this._map.has(key)) {
        this._misses++;
        return undefined;
      }
      const val = this._map.get(key);
      this._map.delete(key);
      this._map.set(key, val);
      this._hits++;
      return val;
    }

    set(key, val) {
      if (this._map.has(key)) {
        this._map.delete(key);
      } else if (this._map.size >= this._max) {
        const oldestKey = this._map.keys().next().value;
        this._map.delete(oldestKey);
      }
      this._map.set(key, val);
    }

    clear() {
      this._map.clear();
    }

    stats() {
      const total = this._hits + this._misses;
      return {
        entries: this._map.size,
        maxEntries: this._max,
        hits: this._hits,
        misses: this._misses,
        hitRate: total > 0 ? Math.round((this._hits / total) * 1000) / 10 : 0,
      };
    }
  }

  const surfaceCache = new LRUCache(48);
  let shadowCap = 1; // 1 = full shadowBlur, 0.5 = half, 0 = disabled
  let stateSaves = 0;
  let skippedAssigns = 0;

  /**
   * Attaches a non-destructive state-tracking wrapper onto a CanvasRenderingContext2D.
   * Eliminates redundant CSS font/alignment assignments and scales shadowBlur
   * according to the active performance tier.
   */
  function attachContextOptimizer(ctx) {
    if (!ctx || ctx.__krazonOptAttached) return false;
    ctx.__krazonOptAttached = true;

    const proto = Object.getPrototypeOf(ctx);
    const origSave = ctx.save.bind(ctx);
    const origRestore = ctx.restore.bind(ctx);

    const fontDesc = Object.getOwnPropertyDescriptor(proto, "font");
    const alignDesc = Object.getOwnPropertyDescriptor(proto, "textAlign");
    const baseDesc = Object.getOwnPropertyDescriptor(proto, "textBaseline");
    const capDesc = Object.getOwnPropertyDescriptor(proto, "lineCap");
    const joinDesc = Object.getOwnPropertyDescriptor(proto, "lineJoin");
    const shadowDesc = Object.getOwnPropertyDescriptor(proto, "shadowBlur");

    const stack = [];
    let cur = {
      font: fontDesc && fontDesc.get ? fontDesc.get.call(ctx) : "",
      textAlign: alignDesc && alignDesc.get ? alignDesc.get.call(ctx) : "start",
      textBaseline: baseDesc && baseDesc.get ? baseDesc.get.call(ctx) : "alphabetic",
      lineCap: capDesc && capDesc.get ? capDesc.get.call(ctx) : "butt",
      lineJoin: joinDesc && joinDesc.get ? joinDesc.get.call(ctx) : "miter",
      shadowBlur: shadowDesc && shadowDesc.get ? shadowDesc.get.call(ctx) : 0,
    };

    ctx.save = function () {
      stateSaves++;
      stack.push({
        font: cur.font,
        textAlign: cur.textAlign,
        textBaseline: cur.textBaseline,
        lineCap: cur.lineCap,
        lineJoin: cur.lineJoin,
        shadowBlur: cur.shadowBlur,
      });
      return origSave();
    };

    ctx.restore = function () {
      if (stack.length > 0) {
        cur = stack.pop();
      }
      return origRestore();
    };

    function wrapProp(propName, desc) {
      if (!desc || !desc.set || !desc.get) return;
      Object.defineProperty(ctx, propName, {
        configurable: true,
        enumerable: true,
        get() {
          return desc.get.call(ctx);
        },
        set(v) {
          if (cur[propName] === v) {
            skippedAssigns++;
            return;
          }
          cur[propName] = v;
          desc.set.call(ctx, v);
        },
      });
    }

    wrapProp("font", fontDesc);
    wrapProp("textAlign", alignDesc);
    wrapProp("textBaseline", baseDesc);
    wrapProp("lineCap", capDesc);
    wrapProp("lineJoin", joinDesc);

    if (shadowDesc && shadowDesc.set && shadowDesc.get) {
      Object.defineProperty(ctx, "shadowBlur", {
        configurable: true,
        enumerable: true,
        get() {
          return shadowDesc.get.call(ctx);
        },
        set(v) {
          const scaled = shadowCap <= 0 ? 0 : v * shadowCap;
          if (cur.shadowBlur === scaled) {
            skippedAssigns++;
            return;
          }
          cur.shadowBlur = scaled;
          shadowDesc.set.call(ctx, scaled);
        },
      });
    }

    return true;
  }

  root.RenderCache = {
    LRUCache,
    surfaces: surfaceCache,
    attachContextOptimizer,
    setShadowScale(scale) {
      shadowCap = Math.max(0, Math.min(1, Number(scale) || 0));
    },
    getShadowScale() {
      return shadowCap;
    },
    clearAll() {
      surfaceCache.clear();
    },
    stats() {
      return {
        surfaces: surfaceCache.stats(),
        shadowScale: shadowCap,
        stateSaves,
        skippedAssigns,
      };
    },
  };
})();
