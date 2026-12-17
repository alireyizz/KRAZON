(() => {
  "use strict";
  const ctx = typeof Lt !== "undefined" ? Lt : null;
  if (!ctx) return;

  // Model-specific finishing pass. The original bike renderer remains responsible
  // for geometry, animation and paint; this layer adds small readable details.
  const originalBikeRender = window.Ke;
  if (typeof originalBikeRender === "function") {
    window.Ke = function (...args) {
      originalBikeRender(...args);
      const state = args[0], pose = args[1], paint = args[2];
      if (!state || !state.b || !pose || !pose.ra || !pose.fa) return;
      const bike = state.b, geo = bike.geo || {};
      const id = state.id || state.bikeId || bike.id || "lbx";
      const dx = pose.fa.x - pose.ra.x, dy = pose.fa.y - pose.ra.y;
      const length = Math.hypot(dx, dy);
      if (!Number.isFinite(length) || length < .2) return;
      const ux = dx / length, uy = dy / length, nx = -uy, ny = ux;
      const rr = geo.rimR || bike.rR * .72 || .12;
      const rf = geo.rimF || bike.rF * .72 || rr;
      const accent = (paint && (paint.accent || paint.plastic || paint.plastic2)) || "#E11D2A";
      const dark = "#15181E", metal = "#AEB7C2";
      const point = (along, lift, side = 1) => ({
        x: pose.ra.x + ux * length * along + nx * rr * lift * side,
        y: pose.ra.y + uy * length * along + ny * rr * lift * side
      });
      const poly = (pts, fill, stroke = null, width = .004) => {
        ctx.beginPath();
        pts.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y));
        ctx.closePath();
        ctx.fillStyle = fill; ctx.fill();
        if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
      };
      const line = (pts, color, width = .004) => {
        ctx.beginPath();
        pts.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y));
        ctx.strokeStyle = color; ctx.lineWidth = width;
        ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
      };
      const circle = (p, r, fill, stroke = null) => {
        ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fillStyle = fill; ctx.fill();
        if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = .003; ctx.stroke(); }
      };
      ctx.save();
      ctx.globalAlpha = .94;

      // Each machine gets its own silhouette language and component placement.
      if (id === "r1m") {
        poly([point(.43,2.15),point(.56,2.7),point(.79,2.45),point(.88,1.72),point(.69,1.38),point(.48,1.55)], "#20252D", "#080A0E", .009);
        poly([point(.49,2.18),point(.58,2.48),point(.77,2.3),point(.82,1.88),point(.67,1.72)], accent, "rgba(255,255,255,.22)", .004);
        poly([point(.66,1.72),point(.84,1.86),point(.89,1.45),point(.72,1.3)], "#11151B", "rgba(255,255,255,.2)");
        line([point(.51,2.12),point(.7,2.18),point(.8,1.96)], "rgba(255,255,255,.38)", .007);
        line([point(.58,1.7),point(.72,1.52),point(.84,1.5)], metal, .006);
        // Twin exhaust / lower fairing highlights
        line([point(.42,.92),point(.6,.82),point(.76,.88)], "#626B76", .012);
        line([point(.42,.88),point(.6,.78),point(.75,.84)], "#171A20", .006);
      } else if (id === "ktm450") {
        poly([point(.36,2.12),point(.49,2.72),point(.69,2.55),point(.78,1.95),point(.62,1.42),point(.43,1.58)], accent, "#17191E", .008);
        poly([point(.48,2.28),point(.59,2.52),point(.7,2.26),point(.65,1.85),point(.52,1.77)], "#F0F1F2", "rgba(0,0,0,.32)", .004);
        poly([point(.32,1.45),point(.45,1.7),point(.56,1.35),point(.43,1.12)], "#252A31", metal, .003);
        line([point(.43,1.98),point(.58,1.83),point(.72,1.93)], "#F4F5F7", .009);
        line([point(.48,1.28),point(.62,1.17),point(.72,1.2)], "#B9C0C9", .006);
      } else if (id === "varg" || id === "ub" || id === "eride" || id === "etm" || id === "zoma" || id === "rogue" || id === "tut" || id === "tal" || id === "lbx") {
        const compact = id === "tut" || id === "etm" || id === "zoma" || id === "rogue";
        const front = compact ? .72 : .79, back = compact ? .34 : .39;
        const top = id === "rogue" ? 2.45 : id === "varg" || id === "ub" ? 2.75 : 2.55;
        // Battery / side cover silhouette, with model-specific proportions.
        poly([point(back,1.28),point(back+.07,top*.72),point(front-.06,top),point(front,1.65),point(front-.1,1.12),point(back+.08,1.02)], id === "rogue" ? "#D6B62D" : accent, "#101318", .008);
        poly([point(back+.1,1.48),point(back+.16,top*.72),point(front-.12,top*.82),point(front-.13,1.48),point(back+.12,1.28)], "#20252C", "rgba(255,255,255,.19)", .004);
        // Cooling ribs and lower frame/battery seam.
        for (let k=0;k<3;k++) line([point(back+.16+k*.045,1.38),point(front-.17+k*.012,1.4)], "rgba(235,240,247,.32)", .004);
        line([point(back+.05,1.02),point(.55, .86),point(front+.01,1.05)], "#B7BEC8", .009);
        if (id === "varg" || id === "ub") {
          poly([point(.37,2.55),point(.47,2.9),point(.63,2.72),point(.7,2.35),point(.53,2.2)], accent, "#16191F", .006);
          line([point(.43,2.54),point(.55,2.62),point(.65,2.48)], "rgba(255,255,255,.46)", .008);
        }
        if (id === "rogue") {
          // Exposed tube-frame identity: a bright upper rail and battery cradle.
          line([point(.32,2.05),point(.48,2.42),point(.73,2.28),point(.82,1.55)], "#D3B63C", .018);
          line([point(.37,1.16),point(.55,.92),point(.78,1.16)], "#D3B63C", .014);
        }
        if (id === "tut" || id === "etm" || id === "zoma") {
          line([point(.38,2.45),point(.5,2.62),point(.68,2.38)], "rgba(255,255,255,.5)", .007);
        }
      }
      // Distinct factory graphics and component accents for every registered model.
      if (id === "lbx") {
        poly([point(.43,1.9),point(.51,2.18),point(.69,2.04),point(.72,1.72)], "#E7E9EC", "rgba(10,12,16,.5)", .003);
        line([point(.47,1.82),point(.64,1.7),point(.75,1.78)], "#F4F5F6", .009);
        line([point(.4,1.1),point(.52,.98),point(.66,1.02)], "#E11D2A", .01);
      } else if (id === "tal") {
        poly([point(.45,2.05),point(.54,2.34),point(.71,2.18),point(.74,1.76)], "#171B22", "rgba(255,255,255,.22)", .004);
        line([point(.49,2.08),point(.63,2.16),point(.72,1.98)], "#E9EDF2", .012);
        line([point(.42,1.2),point(.56,1.08),point(.7,1.14)], "#B7C0CB", .005);
      } else if (id === "ub") {
        poly([point(.4,2.2),point(.48,2.58),point(.69,2.4),point(.75,1.9)], "#F1F1ED", "#17191D", .005);
        line([point(.44,2.34),point(.61,2.22),point(.71,2.28)], "#242831", .012);
        line([point(.48,1.04),point(.62,.92),point(.77,1.02)], "#D7DCE3", .008);
      } else if (id === "varg") {
        poly([point(.4,2.52),point(.49,2.86),point(.64,2.68),point(.71,2.35)], "#F0F1F2", "#15181E", .005);
        line([point(.45,2.55),point(.57,2.47),point(.67,2.53)], "#171A20", .014);
        line([point(.46,1.1),point(.6,.94),point(.76,1.06)], "#E4E8EE", .008);
      } else if (id === "eride") {
        poly([point(.43,2.12),point(.53,2.42),point(.72,2.25),point(.76,1.8)], "#202630", "rgba(255,255,255,.22)", .004);
        line([point(.47,2.18),point(.62,2.08),point(.73,2.13)], accent, .014);
        line([point(.46,1.16),point(.59,1.02),point(.75,1.1)], "#C7CED8", .006);
      } else if (id === "etm") {
        poly([point(.42,2.18),point(.5,2.45),point(.68,2.32),point(.73,1.88)], "#F2F1ED", "#15181E", .004);
        line([point(.46,2.28),point(.58,2.2),point(.69,2.26)], "#191D24", .013);
        line([point(.42,1.15),point(.54,1.02),point(.69,1.08)], "#F4F4F1", .006);
      } else if (id === "zoma") {
        poly([point(.4,2.12),point(.5,2.4),point(.7,2.2),point(.74,1.82)], "#E6E7E5", "#15181E", .005);
        line([point(.44,2.2),point(.57,2.12),point(.7,2.18)], "#242A32", .012);
        line([point(.42,1.12),point(.57,1.01),point(.72,1.08)], "#F4F5F6", .007);
      } else if (id === "rogue") {
        poly([point(.42,2.06),point(.51,2.34),point(.68,2.18),point(.73,1.78)], "#E5C73C", "#191B20", .005);
        line([point(.44,2.16),point(.59,2.06),point(.7,2.12)], "#242830", .012);
        line([point(.4,1.02),point(.55,.88),point(.72,1.02)], "#D5B93D", .012);
      } else if (id === "tut") {
        poly([point(.44,2.02),point(.52,2.26),point(.68,2.12),point(.72,1.76)], "#F0F1F2", "#16191F", .004);
        line([point(.46,2.08),point(.59,2.0),point(.69,2.06)], "#191D24", .011);
        circle(point(.57,1.45), .018, "#D4D9E0", "#252A31");
      }
      // Model-independent machined details: pivot bolts and cable guide.
      for (const p of [point(.43,1.05),point(.7,1.08)]) circle(p, Math.max(.006,rr*.045), "#252A31", "#AEB6C0");
      line([point(.47,.96),point(.58,.91),point(.68,.98)], "rgba(255,255,255,.22)", .003);
      ctx.restore();
    };
  }

  // Tailored textile finish: seams, zipper, reinforced shoulder panels and cuff.
  const originalTorso = window.fo;
  if (typeof originalTorso === "function") {
    window.fo = function (pose, outfit, ...rest) {
      originalTorso(pose, outfit, ...rest);
      if (!pose || !pose.hip || !pose.sh) return;
      const a = pose.torsoA || 0, sn = Math.sin(a), cs = Math.cos(a);
      const hip = pose.hip, sh = pose.sh, col = (outfit && (outfit.jersey || outfit.topc)) || "#333840";
      const p = (u,v) => ({x:hip.x+cs*u+sn*v,y:hip.y-sn*u+cs*v});
      ctx.save();
      ctx.lineCap="round";ctx.lineJoin="round";
      // Jacket side seams and center zip follow the rider's torso angle.
      ctx.strokeStyle="rgba(5,7,10,.48)";ctx.lineWidth=.006;
      ctx.beginPath();ctx.moveTo(p(-.055,.015).x,p(-.055,.015).y);ctx.quadraticCurveTo(p(-.075,.095).x,p(-.075,.095).y,p(-.055,.17).x,p(-.055,.17).y);ctx.stroke();
      ctx.beginPath();ctx.moveTo(p(.055,.015).x,p(.055,.015).y);ctx.quadraticCurveTo(p(.075,.095).x,p(.075,.095).y,p(.055,.17).x,p(.055,.17).y);ctx.stroke();
      ctx.strokeStyle="rgba(255,255,255,.22)";ctx.lineWidth=.004;
      ctx.beginPath();ctx.moveTo(p(0,.025).x,p(0,.025).y);ctx.lineTo(p(0,.16).x,p(0,.16).y);ctx.stroke();
      // Shoulder piping and a small reflective chest mark.
      ctx.strokeStyle="rgba(255,255,255,.3)";ctx.lineWidth=.007;
      ctx.beginPath();ctx.moveTo(sh.x-.055*cs,sh.y+.045);ctx.lineTo(sh.x,sh.y+.055);ctx.lineTo(sh.x+.055*cs,sh.y+.045);ctx.stroke();
      ctx.fillStyle=col;ctx.fillRect(sh.x-.012,sh.y+.012,.024,.008);
      ctx.fillStyle="rgba(255,255,255,.68)";ctx.fillRect(sh.x-.008,sh.y+.014,.016,.003);
      ctx.restore();
    };
  }
})();