(() => {
  "use strict";

  const root = (window.KRAZON_OPT = window.KRAZON_OPT || Object.create(null));

  /**
   * Fixed-capacity Object Pool to avoid per-frame GC allocations.
   */
  class ObjectPool {
    constructor(factory, resetFn, initialSize = 32, maxSize = 256) {
      this._factory = factory;
      this._reset = resetFn;
      this._maxSize = maxSize;
      this._pool = [];
      this._stats = { created: 0, reused: 0, released: 0, dropped: 0 };
      for (let i = 0; i < initialSize; i++) {
        this._pool.push(this._factory());
        this._stats.created++;
      }
    }

    acquire() {
      if (this._pool.length > 0) {
        this._stats.reused++;
        return this._pool.pop();
      }
      this._stats.created++;
      return this._factory();
    }

    release(obj) {
      if (!obj) return;
      if (this._pool.length >= this._maxSize) {
        this._stats.dropped++;
        return;
      }
      if (this._reset) this._reset(obj);
      this._pool.push(obj);
      this._stats.released++;
    }

    size() {
      return this._pool.length;
    }

    stats() {
      return Object.assign({ pooled: this._pool.length }, this._stats);
    }
  }

  /**
   * DOM Write Coalescer & Dirty-Checker:
   * Prevents redundant textContent / style / classList mutations that trigger
   * browser style recalculations and layout thrashing during 60-120Hz loops.
   */
  class DOMWriteBatcher {
    constructor() {
      this._textCache = new WeakMap();
      this._styleCache = new WeakMap();
      this._classCache = new WeakMap();
      this._skipped = 0;
      this._writes = 0;
    }

    setText(el, val) {
      if (!el) return false;
      const str = String(val);
      if (this._textCache.get(el) === str) {
        this._skipped++;
        return false;
      }
      this._textCache.set(el, str);
      el.textContent = str;
      this._writes++;
      return true;
    }

    setStyle(el, prop, val) {
      if (!el) return false;
      let map = this._styleCache.get(el);
      if (!map) {
        map = Object.create(null);
        this._styleCache.set(el, map);
      }
      const str = String(val);
      if (map[prop] === str) {
        this._skipped++;
        return false;
      }
      map[prop] = str;
      el.style[prop] = str;
      this._writes++;
      return true;
    }

    toggleClass(el, cls, force) {
      if (!el) return false;
      let map = this._classCache.get(el);
      if (!map) {
        map = Object.create(null);
        this._classCache.set(el, map);
      }
      const next = !!force;
      if (map[cls] === next) {
        this._skipped++;
        return false;
      }
      map[cls] = next;
      el.classList.toggle(cls, next);
      this._writes++;
      return true;
    }

    stats() {
      return {
        writes: this._writes,
        skipped: this._skipped,
        hitRate:
          this._writes + this._skipped > 0
            ? Math.round((this._skipped / (this._writes + this._skipped)) * 1000) / 10
            : 0,
      };
    }
  }

  /**
   * RingBuffer for zero-allocation rolling telemetry (FPS, frame deltas).
   */
  class FloatRingBuffer {
    constructor(capacity = 120) {
      this._buf = new Float64Array(capacity);
      this._cap = capacity;
      this._idx = 0;
      this._len = 0;
      this._sum = 0;
    }

    push(val) {
      if (this._len === this._cap) {
        this._sum -= this._buf[this._idx];
      } else {
        this._len++;
      }
      this._buf[this._idx] = val;
      this._sum += val;
      this._idx = (this._idx + 1) % this._cap;
    }

    avg() {
      return this._len > 0 ? this._sum / this._len : 0;
    }

    clear() {
      this._idx = 0;
      this._len = 0;
      this._sum = 0;
    }
  }

  const domBatcher = new DOMWriteBatcher();
  const pools = Object.create(null);

  root.MemoryPool = {
    ObjectPool,
    FloatRingBuffer,
    dom: domBatcher,
    registerPool(name, factory, resetFn, initialSize, maxSize) {
      pools[name] = new ObjectPool(factory, resetFn, initialSize, maxSize);
      return pools[name];
    },
    getPool(name) {
      return pools[name] || null;
    },
    stats() {
      const poolStats = Object.create(null);
      for (const k in pools) poolStats[k] = pools[k].stats();
      return {
        dom: domBatcher.stats(),
        pools: poolStats,
      };
    },
  };
})();
