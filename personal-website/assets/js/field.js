// Draws a top-down view of a crop field with a small robot driving between
// the rows. Row angle, spacing, crop type, field edge and the robot's starting
// point are random, so every visit gets a different field. On the home page
// the robot drives slowly along its route (it stays still for visitors who
// have reduced motion turned on). Colors come from the CSS variables, so the
// drawing follows light and dark mode.
(function () {
  function rng(seed) {
    return function () {
      seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
      var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function cssVar(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  }

  function shade(hex, amount) {
    var n = parseInt(hex.replace("#", ""), 16);
    var r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    function c(v) { return Math.max(0, Math.min(255, Math.round(v + amount))); }
    return "rgb(" + c(r) + "," + c(g) + "," + c(b) + ")";
  }

  function readColors() {
    return {
      soil: cssVar("--soil"),
      soilDark: cssVar("--soil-dark"),
      headland: cssVar("--headland"),
      crop: cssVar("--crop"),
      cropLight: cssVar("--crop-light"),
      robot: cssVar("--robot"),
      accent: cssVar("--epoxy"),
      sensor: cssVar("--sensor")
    };
  }

  var reduceMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------------------------------------------------------------
  // Small header mark: a few crop rows and a robot. Static.
  // ---------------------------------------------------------------
  function drawMark(canvas) {
    var size = canvas.clientWidth;
    if (!size) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = canvas.height = Math.round(size * dpr);
    var ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var c = readColors();

    ctx.fillStyle = c.soil;
    ctx.fillRect(0, 0, size, size);
    ctx.translate(size / 2, size / 2);
    ctx.rotate(-0.5);
    var sp = size / 3.6;
    ctx.strokeStyle = c.crop;
    ctx.lineWidth = sp * 0.42;
    ctx.lineCap = "round";
    ctx.setLineDash([sp * 0.05, sp * 0.5]);
    for (var k = -2; k <= 2; k++) {
      ctx.beginPath();
      ctx.moveTo(-size, k * sp);
      ctx.lineTo(size, k * sp);
      ctx.stroke();
    }
    ctx.setLineDash([]);
    ctx.fillStyle = c.robot;
    ctx.fillRect(-sp * 0.4, sp * 0.5 - sp * 0.22, sp * 0.8, sp * 0.44);
  }

  // ---------------------------------------------------------------
  // Hero field
  // ---------------------------------------------------------------
  function Field(canvas) {
    this.canvas = canvas;
    if (canvas.dataset.seed === "random") {
      canvas.dataset.seed = String(Math.floor(Math.random() * 1e9));
    }
    this.seed = parseInt(canvas.dataset.seed || "1", 10);
    this.progress = null;   // distance along the route, set on first build
  }

  Field.prototype.build = function () {
    var canvas = this.canvas;
    var size = canvas.clientWidth;
    if (!size) return false;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = canvas.height = Math.round(size * dpr);
    this.size = size;
    this.dpr = dpr;

    var rand = rng(this.seed);
    var c = this.colors = readColors();
    var R = size / 2;
    var D = size * 1.5;   // drawing extent, larger than the canvas so rotation never shows edges

    // Field layout, all in a rotated frame centered on the canvas.
    var angle = (rand() - 0.5) * 1.6 + (rand() < 0.5 ? 0 : Math.PI);
    var sp = size * (0.085 + rand() * 0.035);              // row spacing
    var offset = rand() * sp;
    var xField = R * (0.2 + rand() * 0.35);                 // where the rows end
    var cropType = rand() < 0.55 ? "leafy" : "shoots";
    var growth = 0.75 + rand() * 0.45;
    var gapChance = 0.03 + rand() * 0.1;

    this.angle = angle;
    this.sp = sp;

    // Static layer: soil, headland, furrows and plants, drawn once.
    var bg = document.createElement("canvas");
    bg.width = bg.height = canvas.width;
    var g = bg.getContext("2d");
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.fillStyle = c.soil;
    g.fillRect(0, 0, size, size);
    g.translate(R, R);
    g.rotate(angle);

    // Headland: the bare strip at the end of the rows where the robot turns.
    g.fillStyle = c.headland;
    g.fillRect(xField + sp * 0.15, -D, D, 2 * D);

    // Soil texture
    for (var i = 0; i < 700; i++) {
      g.fillStyle = rand() < 0.5 ? "rgba(0,0,0,0.07)" : "rgba(255,255,255,0.05)";
      var s = 0.6 + rand() * 1.6;
      g.fillRect((rand() - 0.5) * D, (rand() - 0.5) * D, s, s);
    }

    var rows = [];
    for (var y = -D / 2 + offset; y < D / 2; y += sp) rows.push(y);

    // Furrows between rows
    g.strokeStyle = c.soilDark;
    g.lineWidth = Math.max(1, sp * 0.06);
    rows.forEach(function (ry) {
      g.beginPath();
      g.moveTo(-D, ry + sp / 2);
      g.lineTo(xField, ry + sp / 2);
      g.stroke();
    });

    // Plants
    var pr = sp * 0.24 * growth;
    var step = sp * (0.42 + rand() * 0.15);
    rows.forEach(function (ry) {
      for (var x = -D / 2 + rand() * step; x < xField; x += step) {
        if (rand() < gapChance) continue;
        var px = x + (rand() - 0.5) * step * 0.15;
        var py = ry + (rand() - 0.5) * sp * 0.06;
        var r = pr * (0.75 + rand() * 0.45);
        if (cropType === "leafy") drawLeafy(g, px, py, r, c, rand);
        else drawShoots(g, px, py, r, c, rand);
      }
    });
    this.bg = bg;

    // Robot route: along every lane between rows that is visible,
    // turning in the headland on one side and off-canvas on the other.
    var lanes = rows.map(function (ry) { return ry + sp / 2; })
      .filter(function (ly) { return Math.abs(ly) < R * 0.95; });
    var turnX = xField + sp * 0.5;
    var pts = [];
    lanes.forEach(function (ly, idx) {
      // Off-canvas turns happen just past the visible edge, so the robot
      // is out of view only briefly.
      var far = -(Math.sqrt(Math.max(R * R - ly * ly, 0)) + sp * 1.5);
      var leftToRight = idx % 2 === 0;
      var x0 = leftToRight ? far : turnX;
      var x1 = leftToRight ? turnX : far;
      pts.push([x0, ly], [x1, ly]);
      var next = lanes[idx + 1];
      if (next === undefined) return;
      if (leftToRight) {
        // U-turn in the headland
        var cy = (ly + next) / 2, rr = (next - ly) / 2;
        for (var a = 1; a <= 16; a++) {
          var t = -Math.PI / 2 + (a / 16) * Math.PI;
          pts.push([turnX + Math.cos(t) * rr, cy + Math.sin(t) * rr]);
        }
      }
    });
    // Cumulative length along the route
    var cum = [0];
    for (var p = 1; p < pts.length; p++) {
      var dx = pts[p][0] - pts[p - 1][0], dy = pts[p][1] - pts[p - 1][1];
      cum.push(cum[p - 1] + Math.sqrt(dx * dx + dy * dy));
    }
    this.route = pts;
    this.cum = cum;
    this.total = cum[cum.length - 1];
    if (this.progress === null) {
      // Start somewhere in the middle of the job, on a visible stretch.
      this.progress = this.total * (0.2 + rand() * 0.6);
    }
    return true;
  };

  function drawLeafy(g, x, y, r, c, rand) {
    var n = 5 + Math.floor(rand() * 3);
    var base = shade(c.crop, (rand() - 0.5) * 22);
    g.fillStyle = base;
    for (var i = 0; i < n; i++) {
      var a = (i / n) * Math.PI * 2 + rand();
      g.beginPath();
      g.arc(x + Math.cos(a) * r * 0.45, y + Math.sin(a) * r * 0.45, r * 0.55, 0, Math.PI * 2);
      g.fill();
    }
    g.fillStyle = c.cropLight;
    g.beginPath();
    g.arc(x, y, r * 0.35, 0, Math.PI * 2);
    g.fill();
  }

  function drawShoots(g, x, y, r, c, rand) {
    var n = 3 + Math.floor(rand() * 3);
    var start = rand() * Math.PI * 2;
    for (var i = 0; i < n; i++) {
      var a = start + (i / n) * Math.PI * 2 + (rand() - 0.5) * 0.5;
      g.save();
      g.translate(x, y);
      g.rotate(a);
      g.fillStyle = i % 2 ? c.cropLight : shade(c.crop, (rand() - 0.5) * 22);
      g.beginPath();
      g.ellipse(r * 0.5, 0, r * 0.55, r * 0.2, 0, 0, Math.PI * 2);
      g.fill();
      g.restore();
    }
  }

  // Position and heading at a distance d along the route
  Field.prototype.at = function (d) {
    var cum = this.cum, pts = this.route;
    var i = 1;
    while (i < cum.length - 1 && cum[i] < d) i++;
    var seg = cum[i] - cum[i - 1] || 1;
    var t = (d - cum[i - 1]) / seg;
    var a = pts[i - 1], b = pts[i];
    return {
      x: a[0] + (b[0] - a[0]) * t,
      y: a[1] + (b[1] - a[1]) * t,
      heading: Math.atan2(b[1] - a[1], b[0] - a[0]),
      index: i
    };
  };

  Field.prototype.render = function () {
    var ctx = this.canvas.getContext("2d");
    var size = this.size, dpr = this.dpr, c = this.colors, sp = this.sp;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.drawImage(this.bg, 0, 0);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.translate(size / 2, size / 2);
    ctx.rotate(this.angle);

    var pos = this.at(this.progress);

    // Wheel tracks behind the robot
    ctx.strokeStyle = "rgba(255,255,255,0.28)";
    ctx.lineWidth = Math.max(1, sp * 0.05);
    ctx.setLineDash([sp * 0.12, sp * 0.1]);
    [-1, 1].forEach(function (side) {
      ctx.beginPath();
      for (var i = 0; i < pos.index; i++) {
        var p = this.route[i];
        var q = this.route[Math.min(i + 1, this.route.length - 1)];
        var h = Math.atan2(q[1] - p[1], q[0] - p[0]);
        var ox = -Math.sin(h) * sp * 0.2 * side, oy = Math.cos(h) * sp * 0.2 * side;
        if (i === 0) ctx.moveTo(p[0] + ox, p[1] + oy); else ctx.lineTo(p[0] + ox, p[1] + oy);
      }
      var hx = -Math.sin(pos.heading) * sp * 0.2 * side, hy = Math.cos(pos.heading) * sp * 0.2 * side;
      ctx.lineTo(pos.x + hx, pos.y + hy);
      ctx.stroke();
    }, this);
    ctx.setLineDash([]);

    // Robot
    ctx.save();
    ctx.translate(pos.x, pos.y);
    ctx.rotate(pos.heading);
    var L = sp * 0.7, W = sp * 0.5;

    // Sensor field of view
    ctx.fillStyle = c.sensor;
    ctx.globalAlpha = 0.3;
    ctx.beginPath();
    ctx.moveTo(L * 0.45, 0);
    ctx.arc(L * 0.45, 0, sp * 1.7, -0.45, 0.45);
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = 1;

    // Wheels
    ctx.fillStyle = "rgba(20,20,20,0.85)";
    var ww = L * 0.32, wh = W * 0.2;
    [[-L * 0.3, -W / 2 - wh * 0.4], [L * 0.3, -W / 2 - wh * 0.4],
     [-L * 0.3, W / 2 + wh * 0.4], [L * 0.3, W / 2 + wh * 0.4]].forEach(function (w) {
      ctx.fillRect(w[0] - ww / 2, w[1] - wh / 2, ww, wh);
    });

    // Body
    ctx.fillStyle = c.robot;
    ctx.strokeStyle = "rgba(0,0,0,0.45)";
    ctx.lineWidth = 1;
    roundRect(ctx, -L / 2, -W / 2, L, W, W * 0.18);
    ctx.fill();
    ctx.stroke();

    // Sensor on the front
    ctx.fillStyle = c.accent;
    ctx.beginPath();
    ctx.arc(L * 0.3, 0, W * 0.16, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  Field.prototype.start = function () {
    if (!this.build()) return;
    this.render();
    if (reduceMotion || this.running) return;
    this.running = true;
    var self = this, last = null;
    function frame(now) {
      if (last !== null) {
        var dt = Math.min((now - last) / 1000, 0.1);
        var speed = self.size * 0.035;      // canvas widths per second
        self.progress += speed * dt;
        if (self.progress > self.total) self.progress = self.total * 0.05;
        self.render();
      }
      last = now;
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  };

  // ---------------------------------------------------------------
  var fields = [];
  function rebuildAll() {
    document.querySelectorAll("canvas.field--mark").forEach(drawMark);
    fields.forEach(function (f) { if (f.build()) f.render(); });
  }

  document.querySelectorAll("canvas.field--hero").forEach(function (cv) {
    var f = new Field(cv);
    fields.push(f);
    f.start();
  });
  document.querySelectorAll("canvas.field--mark").forEach(drawMark);

  var timer;
  window.addEventListener("resize", function () {
    clearTimeout(timer);
    timer = setTimeout(rebuildAll, 150);
  });
  if (window.matchMedia) {
    var mq = window.matchMedia("(prefers-color-scheme: dark)");
    if (mq.addEventListener) mq.addEventListener("change", rebuildAll);
  }
})();