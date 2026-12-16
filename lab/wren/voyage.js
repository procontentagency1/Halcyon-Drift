'use strict';
// Installed only by voyage.html. Reuse one isolated elevation across Build and play.
(async () => {
  if (new URLSearchParams(location.search).get('paint') === '0') return;
  const frame = document.createElement('iframe');
  frame.hidden = true;
  frame.src = 'lab/wren/cabin.html?facade=96&isolate=exposed&ship=1';
  await new Promise(done => {
    frame.onload = done;
    document.body.append(frame);
  });
  const art = frame.contentWindow.shipElevation;
  if (!art) return;
  const tile = frame.contentDocument.querySelector('canvas');
  const { origin, floor, unit } = art.geometry;
  art.cutaway = c => {
    c.save();
    c.translate(320, 397);
    c.scale(5.1, 5.1);
    wrenRoom.draw(c, 96, 84, true, art.time);
    c.restore();
  };
  window.wrenPilot = {
    key: () => [
      wrenRoom.band(),
      S.wx,
      Math.abs(S.boatX - HARBOR_X) < 220,
      wrenRoom.mount,
      wrenRoom.quilt,
      wrenRoom.lamp
    ],
    get lit() {
      return wrenRoom.lamp;
    },
    stack(c, hood, night) {
      c.save();

      c.fillStyle = '#533831';
      c.fillRect(-6, 0, 12, 72);
      for (let i = 0; i < 19; i++) {
        const y = 3 + i * 3.6;
        c.fillStyle = night ? '#865648' : i % 3 ? '#c27a49' : '#dd9559';
        c.fillRect(-5.4, y, 10.8, 3.1);
        c.fillStyle = '#754533';
        c.fillRect(i % 2 ? -2 : 2, y, 0.6, 3.1);
      }
      c.strokeStyle = '#40343a';
      c.lineWidth = 1;
      c.fillStyle = night ? '#535563' : '#797974';
      const cap = new Path2D(hood ? 'M-9 3L0 -6L9 3Z' : 'M-8 3Q-8 -5 0 -5Q8 -5 8 3Z');
      c.fill(cap);
      c.stroke(cap);
      c.fillStyle = '#f7d997';
      c.fillRect(-6, 0, 6, 1);
      c.restore();
    },
    layout(slots) {
      const assembly = coastalAssembly(slots);
      for (const room of assembly.rooms) {
        room.leftJoin = assembly.rooms.some(s => s.f === room.f && s.x === room.x - 96);
        room.rightJoin = assembly.rooms.some(s => s.f === room.f && s.x === room.x + 96);
      }
      return assembly;
    },
    inside(c) {
      // Keep the actual threshold and props at 1:1. Leave the attic above the beam.
      c.save();
      c.beginPath();
      c.rect(-46, -65, 90, 65);
      c.clip();
      wrenRoom.draw(c, 92, 84);
      c.restore();
    },
    exterior(c, room, model, night, trim) {
      const band = wrenRoom.band() === 1 ? 1 : night ? 2 : 0;
      const color = model.accents?.[4] || model.color;
      Object.assign(art, { time: band, exposed: room.exposed, hip: !!model.roof, lamp: wrenRoom.lamp });
      // The voyage grades the boat again after composing the lit near layer.
      const finish = color ? { materials: { timber: { teal: trim } }, objects: { door: { oak: trim } } } : {};
      if (band === 2) finish.light = { exterior: '#10285738' };
      art.apply(finish, true);
      c.save();
      c.beginPath();
      const left = room.leftJoin ? -48 : -65;
      c.rect(left, -120, (room.rightJoin ? 48 : 65) - left, 128);
      c.clip();
      c.drawImage(tile, -origin / unit, -floor / unit, tile.width / unit, tile.height / unit);
      c.restore();
    }
  };
})();
