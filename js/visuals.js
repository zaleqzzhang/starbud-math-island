(function () {
  'use strict';

  const INK = '#26344D';
  const INK_2 = '#536078';
  const CREAM = '#FFF9EE';

  function esc(value) {
    return String(value ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#039;');
  }

  function uiIcon(name, size = 22) {
    const paths = {
      map: '<path d="M3 6.5 8.5 4l7 2.5L21 4v13.5L15.5 20l-7-2.5L3 20V6.5Z"/><path d="M8.5 4v13.5M15.5 6.5V20"/>',
      spark: '<path d="m12 2 1.9 5.7L20 9.5l-5.2 3.2L14 19l-2-5.2L6 16l2.2-5.8L4 7l5.9-.4L12 2Z"/>',
      monster: '<path d="M5 19v-7a7 7 0 0 1 14 0v7l-2.3-2-2.4 2-2.3-2-2.3 2-2.4-2L5 19Z"/><path d="M9 11.5h.01M15 11.5h.01"/><path d="M9.5 15.2c1.6 1.2 3.4 1.2 5 0"/>',
      house: '<path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10M9.5 20v-6h5v6"/>',
      sound: '<path d="M4 9.5v5h4l5 4v-13l-5 4H4Z"/><path d="M16.5 9a4.5 4.5 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>',
      muted: '<path d="M4 9.5v5h4l5 4v-13l-5 4H4Z"/><path d="m17 9 4 4M21 9l-4 4"/>',
      parent: '<circle cx="9" cy="8" r="3"/><path d="M3.5 20v-2.5A4.5 4.5 0 0 1 8 13h2a4.5 4.5 0 0 1 4.5 4.5V20"/><circle cx="17.5" cy="9" r="2.5"/><path d="M16 14.2c2.7-.3 4.5 1.3 4.5 3.8v2"/>',
      star: '<path d="m12 2.8 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.4l6.2-.9L12 2.8Z"/>',
      coin: '<circle cx="12" cy="12" r="9"/><path d="m12 6.5 1.6 3.3 3.6.5-2.6 2.5.6 3.6-3.2-1.7-3.2 1.7.6-3.6-2.6-2.5 3.6-.5L12 6.5Z"/>',
      close: '<path d="M6 6l12 12M18 6 6 18"/>',
      back: '<path d="m14.5 5-7 7 7 7"/>',
      next: '<path d="m9.5 5 7 7-7 7"/>',
      check: '<path d="m4.5 12.5 4.6 4.6L19.5 6.8"/>',
      refresh: '<path d="M20 7v5h-5"/><path d="M18.5 16.5A8 8 0 1 1 20 12"/><path d="M20 7a9 9 0 0 0-14.7-3"/>',
      heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>',
      bulb: '<path d="M9 18h6M10 21h4"/><path d="M8.5 15.5a7 7 0 1 1 7 0c-.8.6-1.2 1.2-1.3 2.5H9.8c-.1-1.3-.5-1.9-1.3-2.5Z"/>',
      pencil: '<path d="m4 20 4.2-1 10.9-10.9-3.2-3.2L5 15.8 4 20Z"/><path d="m13.9 6.9 3.2 3.2M4 20l4.2-1"/>',
      print: '<path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 14h12v7H6z"/>',
      download: '<path d="M12 3v12M7 10l5 5 5-5M4 20h16"/>',
      trash: '<path d="M4 7h16M9 7V4h6v3M7 7l1 13h8l1-13M10 11v5M14 11v5"/>',
      clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
      target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
      arrow: '<path d="M4 12h15M13 6l6 6-6 6"/>',
      play: '<path d="m8 5 11 7-11 7V5Z"/>',
      lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
      ear: '<path d="M7 9a5 5 0 0 1 10 0c0 4-4 4-4 8a3 3 0 0 1-6 0"/><path d="M10 9a2 2 0 0 1 4 0"/>',
      home: '<path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10M9.5 20v-6h5v6"/>',
      chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
      book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H11v17H6.5A2.5 2.5 0 0 0 4 22V5.5ZM20 5.5A2.5 2.5 0 0 0 17.5 3H13v17h4.5a2.5 2.5 0 0 1 2.5 2V5.5Z"/>'
    };
    return `<svg class="ui-icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.spark}</svg>`;
  }

  function brandMark(size = 44) {
    return `
      <svg width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="M32 5.5c2.8 8.7 8.7 14.6 17.4 17.4-8.7 2.8-14.6 8.7-17.4 17.4-2.8-8.7-8.7-14.6-17.4-17.4C23.3 20.1 29.2 14.2 32 5.5Z" fill="#FFD45C" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M35 33.5c1.8 5.5 5.5 9.2 11 11-5.5 1.8-9.2 5.5-11 11-1.8-5.5-5.5-9.2-11-11 5.5-1.8 9.2-5.5 11-11Z" fill="#FF8068" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
        <circle cx="20" cy="44" r="4.5" fill="#5BC7AF" stroke="${INK}" stroke-width="3"/>
      </svg>`;
  }

  function starIcon(filled = true, size = 18) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true" class="star-shape ${filled ? 'is-filled' : 'is-empty'}"><path d="m12 2.7 2.9 5.8 6.4.9-4.6 4.5 1.1 6.4-5.8-3-5.8 3 1.1-6.4-4.6-4.5 6.4-.9L12 2.7Z" fill="${filled ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/></svg>`;
  }

  const BUDDY_META = {
    coral: { name: '芽芽狐', species: 'fox', body: '#FF8B6B', bodyDark: '#EE6D51', light: '#FFB39E', belly: '#FFF2D8', accent: '#39A884' },
    mint: { name: '团团兔', species: 'bunny', body: '#78D7BE', bodyDark: '#50BBA0', light: '#B3EDDF', belly: '#FFF8E8', accent: '#F38A73' },
    blue: { name: '蓝蓝熊', species: 'bear', body: '#7EB9F2', bodyDark: '#5D9CDB', light: '#B8DAFC', belly: '#FFF5DF', accent: '#F3A34F' }
  };

  function buddySVG(options = {}) {
    const { mood = 'smile', buddy = 'coral', accessory = 'none', className = '' } = options;
    const meta = BUDDY_META[buddy] || BUDDY_META.coral;
    const { body, bodyDark, light, belly, accent, species, name } = meta;
    const isCheer = mood === 'cheer';
    const isThink = mood === 'think';
    const isWow = mood === 'wow';
    const isCalm = mood === 'calm';
    const eyeLeft = isCheer
      ? `<path d="M86 106q11-13 22 0" fill="none" stroke="${INK}" stroke-width="5.5" stroke-linecap="round"/>`
      : `<ellipse cx="97" cy="${isThink ? 101 : 105}" rx="${isWow ? 8 : 7}" ry="${isWow ? 11 : 9.5}" fill="${INK}"/><circle cx="99.5" cy="${isThink ? 98 : 102}" r="2.7" fill="#fff"/>`;
    const eyeRight = isCheer
      ? `<path d="M132 106q11-13 22 0" fill="none" stroke="${INK}" stroke-width="5.5" stroke-linecap="round"/>`
      : `<ellipse cx="143" cy="${isThink ? 101 : 105}" rx="${isWow ? 8 : 7}" ry="${isWow ? 11 : 9.5}" fill="${INK}"/><circle cx="145.5" cy="${isThink ? 98 : 102}" r="2.7" fill="#fff"/>`;
    let mouth = `<path d="M111 124q9 8 18 0" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>`;
    if (isCheer) mouth = `<path d="M107 121q13 23 26 0Z" fill="#8F3F3A" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/><path d="M114 131q6 5 12 0" fill="#FF8E8E"/>`;
    if (isThink) mouth = `<ellipse cx="120" cy="126" rx="5.5" ry="6.5" fill="#8F3F3A" stroke="${INK}" stroke-width="4"/>`;
    if (isWow) mouth = `<ellipse cx="120" cy="127" rx="7" ry="9" fill="#8F3F3A" stroke="${INK}" stroke-width="4"/>`;
    if (isCalm) mouth = `<path d="M113 126h14" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>`;

    let ears = '';
    if (species === 'fox') {
      ears = `
        <path d="M68 79 65 26q1-8 8-4l37 31Z" fill="${body}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
        <path d="m72 39 1 30 24-13Z" fill="${light}" opacity=".9"/>
        <path d="M172 79 175 26q-1-8-8-4l-37 31Z" fill="${body}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
        <path d="m168 39-1 30-24-13Z" fill="${light}" opacity=".9"/>`;
    } else if (species === 'bunny') {
      ears = `
        <ellipse cx="88" cy="40" rx="23" ry="42" transform="rotate(-10 88 40)" fill="${body}" stroke="${INK}" stroke-width="6"/>
        <ellipse cx="88" cy="43" rx="10" ry="27" transform="rotate(-10 88 43)" fill="${light}"/>
        <ellipse cx="152" cy="40" rx="23" ry="42" transform="rotate(10 152 40)" fill="${body}" stroke="${INK}" stroke-width="6"/>
        <ellipse cx="152" cy="43" rx="10" ry="27" transform="rotate(10 152 43)" fill="${light}"/>`;
    } else {
      ears = `
        <circle cx="70" cy="66" r="28" fill="${body}" stroke="${INK}" stroke-width="6"/>
        <circle cx="70" cy="67" r="14" fill="${light}"/>
        <circle cx="170" cy="66" r="28" fill="${body}" stroke="${INK}" stroke-width="6"/>
        <circle cx="170" cy="67" r="14" fill="${light}"/>`;
    }

    const tail = species === 'fox'
      ? `<path d="M166 170c42-3 54 20 40 39-14 18-49 14-59-12Z" fill="${body}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M191 182c13 2 20 12 15 27-8 6-20 2-24-8Z" fill="${belly}"/>`
      : species === 'bunny'
        ? `<circle cx="191" cy="190" r="20" fill="${belly}" stroke="${INK}" stroke-width="6"/>`
        : '';
    const cape = accessory === 'cape'
      ? `<path d="M74 151C42 170 34 210 55 228c32-8 70-12 111-2 7-22 2-51-17-74Z" fill="#E95F70" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M54 221c35-8 70-10 105-4" fill="none" stroke="#FFD45C" stroke-width="6" stroke-linecap="round"/>`
      : '';
    const arms = isCheer
      ? `<path d="M69 159C42 152 35 134 44 120" fill="none" stroke="${INK}" stroke-width="24" stroke-linecap="round"/><path d="M69 159C42 152 35 134 44 120" fill="none" stroke="${body}" stroke-width="13" stroke-linecap="round"/><path d="M171 159c27-7 34-25 25-39" fill="none" stroke="${INK}" stroke-width="24" stroke-linecap="round"/><path d="M171 159c27-7 34-25 25-39" fill="none" stroke="${body}" stroke-width="13" stroke-linecap="round"/>`
      : isThink
        ? `<path d="M68 166c-21 6-29 26-18 41" fill="none" stroke="${INK}" stroke-width="24" stroke-linecap="round"/><path d="M68 166c-21 6-29 26-18 41" fill="none" stroke="${body}" stroke-width="13" stroke-linecap="round"/><path d="M171 166c20 1 28 17 21 31" fill="none" stroke="${INK}" stroke-width="24" stroke-linecap="round"/><path d="M171 166c20 1 28 17 21 31" fill="none" stroke="${body}" stroke-width="13" stroke-linecap="round"/>`
        : `<path d="M68 166c-20 3-27 19-20 32" fill="none" stroke="${INK}" stroke-width="24" stroke-linecap="round"/><path d="M68 166c-20 3-27 19-20 32" fill="none" stroke="${body}" stroke-width="13" stroke-linecap="round"/><path d="M172 166c20 3 27 19 20 32" fill="none" stroke="${INK}" stroke-width="24" stroke-linecap="round"/><path d="M172 166c20 3 27 19 20 32" fill="none" stroke="${body}" stroke-width="13" stroke-linecap="round"/>`;
    const scarf = accessory === 'scarf'
      ? `<path d="M72 148q48 28 96 0l7 18q-55 33-110 0Z" fill="${accent}" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/><path d="M154 163c8 19 6 35-2 47l-17-6c9-12 8-24 4-37Z" fill="${accent}" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/><path d="m79 162 83 7" fill="none" stroke="#FFF2D8" stroke-width="4" stroke-dasharray="2 10" stroke-linecap="round"/>`
      : '';
    const hat = accessory === 'hat'
      ? `<path d="M78 61c2-22 20-35 42-35s40 13 42 35Z" fill="#F2B857" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M83 48q37 13 74 0" fill="none" stroke="#B66B3B" stroke-width="10"/><path d="M52 67q68 22 136 0c6 8-3 18-20 21-29 6-67 6-96 0-17-3-26-13-20-21Z" fill="#FFD478" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="m123 13 4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1 4-9Z" fill="#FF8068" stroke="${INK}" stroke-width="3"/>`
      : '';
    const glasses = accessory === 'glasses'
      ? `<g fill="none" stroke="${INK}" stroke-width="5.5"><circle cx="97" cy="107" r="23" fill="#FFF" fill-opacity=".18"/><circle cx="143" cy="107" r="23" fill="#FFF" fill-opacity=".18"/><path d="M120 105h0M74 102l-14-4M166 102l14-4"/></g>`
      : '';

    return `
      <svg class="buddy-svg ${esc(className)}" viewBox="0 0 240 240" role="img" aria-label="${esc(name)}，${esc(moodLabel(mood))}">
        <ellipse cx="121" cy="221" rx="69" ry="11" fill="${INK}" opacity=".12"/>
        ${cape}
        ${tail}
        ${ears}
        <path d="M82 160c-12 14-15 39 1 52 15 12 59 12 75 0 16-13 13-38 1-52Z" fill="${body}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
        <ellipse cx="120" cy="186" rx="39" ry="36" fill="${belly}"/>
        <path d="M84 218c1 10 12 12 22 12h8c-5-8-5-14-4-20ZM156 218c-1 10-12 12-22 12h-8c5-8 5-14 4-20Z" fill="${bodyDark}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        ${arms}
        <ellipse cx="120" cy="104" rx="68" ry="61" fill="${body}" stroke="${INK}" stroke-width="6"/>
        <ellipse cx="120" cy="119" rx="42" ry="35" fill="${belly}"/>
        <ellipse cx="82" cy="124" rx="11" ry="7" fill="#FF8D98" opacity=".52"/>
        <ellipse cx="158" cy="124" rx="11" ry="7" fill="#FF8D98" opacity=".52"/>
        ${eyeLeft}${eyeRight}${mouth}
        <path d="M120 116q-5 5 0 8" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
        ${scarf}${hat}${glasses}
      </svg>`;
  }

  function moodLabel(mood) {
    return {
      smile: '开心地看着你',
      cheer: '兴奋地举起双手',
      think: '歪着头思考',
      wow: '惊喜地睁大眼睛',
      calm: '安静地陪着你'
    }[mood] || '开心地看着你';
  }

  function renderClock(hour, minute, label) {
    const safeHour = ((hour % 12) + 12) % 12;
    const minuteAngle = minute * 6;
    const hourAngle = (safeHour + minute / 60) * 30;
    let ticks = '';
    for (let i = 0; i < 60; i += 1) {
      const angle = (i * 6 - 90) * Math.PI / 180;
      const major = i % 5 === 0;
      const outer = 83;
      const inner = major ? 74 : 78;
      ticks += `<line x1="${100 + Math.cos(angle) * inner}" y1="${100 + Math.sin(angle) * inner}" x2="${100 + Math.cos(angle) * outer}" y2="${100 + Math.sin(angle) * outer}" stroke="${INK}" stroke-width="${major ? 4 : 2}" stroke-linecap="round"/>`;
    }
    let nums = '';
    for (let n = 1; n <= 12; n += 1) {
      const angle = (n * 30 - 90) * Math.PI / 180;
      const x = 100 + Math.cos(angle) * 61;
      const y = 100 + Math.sin(angle) * 61 + 6;
      nums += `<text x="${x}" y="${y}" text-anchor="middle" font-family="Arial Rounded MT Bold, Yuanti SC, sans-serif" font-size="18" font-weight="800" fill="${INK}">${n}</text>`;
    }
    return `
      <svg class="clock-svg" viewBox="0 0 200 200" role="img" aria-label="${esc(label || '钟面')}">
        <circle cx="104" cy="105" r="91" fill="${INK}" opacity=".13"/>
        <circle cx="100" cy="100" r="88" fill="#FFFDF7" stroke="${INK}" stroke-width="8"/>
        <circle cx="100" cy="100" r="79" fill="#FFF" stroke="#FFD45C" stroke-width="5"/>
        ${ticks}${nums}
        <line x1="100" y1="100" x2="${100 + Math.cos((hourAngle - 90) * Math.PI / 180) * 39}" y2="${100 + Math.sin((hourAngle - 90) * Math.PI / 180) * 39}" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>
        <line x1="100" y1="100" x2="${100 + Math.cos((minuteAngle - 90) * Math.PI / 180) * 59}" y2="${100 + Math.sin((minuteAngle - 90) * Math.PI / 180) * 59}" stroke="#FF6E5B" stroke-width="6" stroke-linecap="round"/>
        <circle cx="100" cy="100" r="8" fill="#FFD45C" stroke="${INK}" stroke-width="4"/>
      </svg>`;
  }

  function renderAngle(type, label) {
    const angleDeg = { acute: 43, right: 90, obtuse: 128 }[type] || 90;
    const rad = angleDeg * Math.PI / 180;
    const x1 = 28;
    const y1 = 82;
    const x2 = x1 + Math.cos(rad) * 94;
    const y2 = y1 - Math.sin(rad) * 94;
    const arcR = 28;
    const arcX = x1 + Math.cos(rad) * arcR;
    const arcY = y1 - Math.sin(rad) * arcR;
    const marker = type === 'right'
      ? `<path d="M50 82V60h22" fill="none" stroke="#FF6E5B" stroke-width="4.5" stroke-linejoin="round"/>`
      : `<path d="M${x1 + arcR} ${y1}A${arcR} ${arcR} 0 0 0 ${arcX} ${arcY}" fill="none" stroke="#FF6E5B" stroke-width="4.5" stroke-linecap="round"/>`;
    return `
      <svg class="angle-svg" viewBox="0 0 150 100" role="img" aria-label="${esc(label || '一个角')}">
        <path d="M${x1} ${y1}L${x1 + 104} ${y1}M${x1} ${y1}L${x2} ${y2}" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
        ${marker}
        <circle cx="${x1}" cy="${y1}" r="6" fill="#FFD45C" stroke="${INK}" stroke-width="3"/>
      </svg>`;
  }

  function renderPolygon(sides, color = '#FFD45C') {
    const radius = 50;
    const points = [];
    for (let i = 0; i < sides; i += 1) {
      const angle = (-90 + i * 360 / sides) * Math.PI / 180;
      points.push(`${75 + Math.cos(angle) * radius},${73 + Math.sin(angle) * radius}`);
    }
    return `<svg class="shape-svg" viewBox="0 0 150 150" role="img" aria-label="一个${sides}边形"><polygon points="${points.join(' ')}" fill="${color}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/></svg>`;
  }

  function renderLineChoice(kind) {
    if (kind === 'segment') {
      return `<svg class="line-choice-svg" viewBox="0 0 160 70" role="img" aria-label="一条两端都有端点的直直的线"><path d="M28 35h104" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><circle cx="28" cy="35" r="7" fill="#FFD45C" stroke="${INK}" stroke-width="4"/><circle cx="132" cy="35" r="7" fill="#FFD45C" stroke="${INK}" stroke-width="4"/></svg>`;
    }
    if (kind === 'curve') {
      return `<svg class="line-choice-svg" viewBox="0 0 160 70" role="img" aria-label="一条弯弯的线"><path d="M24 44c23-37 48 26 72-8s34-2 42 5" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><circle cx="24" cy="44" r="7" fill="#FFD45C" stroke="${INK}" stroke-width="4"/><circle cx="138" cy="41" r="7" fill="#FFD45C" stroke="${INK}" stroke-width="4"/></svg>`;
    }
    return `<svg class="line-choice-svg" viewBox="0 0 160 70" role="img" aria-label="一条只有一个端点的线"><path d="M28 35h104" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><circle cx="28" cy="35" r="7" fill="#FFD45C" stroke="${INK}" stroke-width="4"/></svg>`;
  }

  function renderArray(rows, cols, icon = '⭐') {
    let cells = '';
    for (let i = 0; i < rows * cols; i += 1) cells += `<span>${icon}</span>`;
    return `<div class="icon-grid" style="--cols:${cols}" role="img" aria-label="${rows}行，每行${cols}个${esc(icon)}">${cells}</div>`;
  }

  function renderGroups(groupCount, perGroup, icon = '🍓') {
    let groups = '';
    for (let g = 0; g < groupCount; g += 1) {
      let items = '';
      for (let i = 0; i < perGroup; i += 1) items += `<span>${icon}</span>`;
      groups += `<div class="group-basket">${items}</div>`;
    }
    return `<div class="group-row" role="img" aria-label="${groupCount}组，每组${perGroup}个${esc(icon)}">${groups}</div>`;
  }

  function renderBarChart({ labels, values, unit = '人', color = '#FF8B73', title = '' }) {
    const width = 460;
    const height = 240;
    const left = 48;
    const right = 20;
    const top = 34;
    const bottom = 58;
    const chartH = height - top - bottom;
    const chartW = width - left - right;
    const maxVal = Math.max(...values, 1);
    const step = maxVal <= 10 ? 2 : Math.ceil(maxVal / 5 / 2) * 2;
    const axisMax = Math.ceil(maxVal / step) * step;
    const barW = Math.min(58, chartW / labels.length * 0.56);
    let grid = '';
    for (let v = 0; v <= axisMax; v += step) {
      const y = top + chartH - (v / axisMax) * chartH;
      grid += `<line x1="${left}" y1="${y}" x2="${width - right}" y2="${y}" stroke="#D9DDE6" stroke-width="1.5" stroke-dasharray="4 6"/><text x="${left - 10}" y="${y + 5}" text-anchor="end" font-size="13" font-weight="700" fill="#667085">${v}</text>`;
    }
    let bars = '';
    labels.forEach((label, i) => {
      const x = left + (chartW / labels.length) * (i + 0.5) - barW / 2;
      const h = (values[i] / axisMax) * chartH;
      const y = top + chartH - h;
      bars += `
        <rect x="${x}" y="${y}" width="${barW}" height="${h}" rx="10" fill="${color}" stroke="${INK}" stroke-width="3"/>
        <rect x="${x + 6}" y="${y + 6}" width="${barW - 12}" height="6" rx="3" fill="#fff" opacity=".32"/>
        <text x="${x + barW / 2}" y="${y - 10}" text-anchor="middle" font-size="16" font-weight="900" fill="${INK}">${values[i]}</text>
        <text x="${x + barW / 2}" y="${height - 26}" text-anchor="middle" font-size="15" font-weight="800" fill="${INK}">${esc(label)}</text>`;
    });
    return `<svg class="bar-chart-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(title || '数据条形统计图')}，${labels.map((l, i) => `${l}${values[i]}${unit}`).join('，')}">
      ${title ? `<text x="${left}" y="20" font-size="15" font-weight="900" fill="${INK}">${esc(title)}</text>` : ''}
      ${grid}
      <line x1="${left}" y1="${top + chartH}" x2="${width - right}" y2="${top + chartH}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
      ${bars}
    </svg>`;
  }

  function renderFlatCubes(rows, color = '#FFD45C', label = '由正方形拼成的平面图形') {
    const cell = 36;
    const cols = Math.max(...rows.map(r => r.length));
    const width = cols * cell + 16;
    const height = rows.length * cell + 16;
    let cells = '';
    rows.forEach((row, r) => {
      [...row].forEach((value, c) => {
        if (value === '1') {
          cells += `<rect x="${8 + c * cell}" y="${8 + r * cell}" width="${cell}" height="${cell}" rx="3" fill="${color}" stroke="${INK}" stroke-width="4"/>`;
        }
      });
    });
    return `<svg class="flat-cube-svg" viewBox="0 0 ${width} ${height}" style="width:${width}px;max-width:100%" role="img" aria-label="${esc(label)}">${cells}</svg>`;
  }

  function renderCubeStack(heights, palette = ['#FFD45C', '#FF8B73', '#72D2BB'], label = '搭在一起的几个正方体') {
    const cubeW = 44;
    const cubeH = 25;
    const sideH = 29;
    let cubes = '';
    const colors = palette;
    heights.forEach((h, col) => {
      for (let level = 0; level < h; level += 1) {
        const cx = 78 + col * 46;
        const cy = 145 - level * 28;
        const color = colors[(col + level) % colors.length];
        const top = `${cx},${cy - 22} ${cx + 22},${cy - 11} ${cx},${cy} ${cx - 22},${cy - 11}`;
        const leftFace = `${cx - 22},${cy - 11} ${cx},${cy} ${cx},${cy + sideH} ${cx - 22},${cy + sideH - 11}`;
        const rightFace = `${cx},${cy} ${cx + 22},${cy - 11} ${cx + 22},${cy + sideH - 11} ${cx},${cy + sideH}`;
        cubes += `
          <polygon points="${leftFace}" fill="${shade(color, -8)}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
          <polygon points="${rightFace}" fill="${shade(color, -20)}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
          <polygon points="${top}" fill="${shade(color, 15)}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;
      }
    });
    const totalW = 150 + (heights.length - 1) * 46;
    return `<svg class="cube-stack-svg" viewBox="0 0 ${totalW} 205" role="img" aria-label="${esc(label)}"><ellipse cx="${totalW / 2 + 8}" cy="181" rx="${58 + heights.length * 12}" ry="13" fill="${INK}" opacity=".11"/>${cubes}</svg>`;
  }

  function shade(hex, percent) {
    const value = parseInt(hex.replace('#', ''), 16);
    const amount = Math.round(2.55 * percent);
    const r = Math.min(255, Math.max(0, (value >> 16) + amount));
    const g = Math.min(255, Math.max(0, ((value >> 8) & 0xff) + amount));
    const b = Math.min(255, Math.max(0, (value & 0xff) + amount));
    return `#${(0x1000000 + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
  }

  function renderSymmetryShape(kind) {
    const common = `stroke="${INK}" stroke-width="6" stroke-linejoin="round"`;
    const shapes = {
      heart: `<path d="M90 138C48 106 26 84 28 58c2-27 36-34 52-12l10 13 10-13c16-22 50-15 52 12 2 26-20 48-62 80Z" fill="#FF8B73" ${common}/>`,
      triangle: `<path d="M90 24 158 136H22Z" fill="#FFD45C" ${common}/>`,
      rectangle: `<rect x="24" y="44" width="132" height="82" rx="5" fill="#72D2BB" ${common}/>`,
      circle: `<circle cx="90" cy="86" r="58" fill="#7EB9F2" ${common}/><path d="M90 34v104" stroke="#FFF" stroke-width="4" stroke-dasharray="6 8" opacity=".65"/>`,
      parallelogram: `<path d="M48 44h112l-28 82H20Z" fill="#B39AF3" ${common}/>`,
      star: `<path d="m90 20 18 40 44 5-33 30 9 44-38-22-38 22 9-44-33-30 44-5Z" fill="#FFD45C" ${common}/>`,
      arrow: `<path d="M24 68h84V36l60 50-60 50V104H24Z" fill="#FF9D7E" ${common}/>`
    };
    return `<svg class="sym-shape-svg" viewBox="0 0 180 170" role="img" aria-label="一个图形">${shapes[kind] || shapes.star}</svg>`;
  }

  function renderMassItem(icon, label) {
    return `<div class="mass-item" role="img" aria-label="${esc(label)}"><span class="mass-emoji">${icon}</span><span>${esc(label)}</span></div>`;
  }

  function renderPlaceValueBlocks(thousands = 0, hundreds = 0, tens = 0, ones = 0) {
    let blocks = '';
    const add = (count, cls, text) => {
      for (let i = 0; i < count; i += 1) blocks += `<span class="pv-block ${cls}">${text}</span>`;
    };
    add(thousands, 'pv-thousand', '千');
    add(hundreds, 'pv-hundred', '百');
    add(tens, 'pv-ten', '十');
    add(ones, 'pv-one', '一');
    return `<div class="pv-blocks" role="img" aria-label="${thousands}个千、${hundreds}个百、${tens}个十、${ones}个一">${blocks}</div>`;
  }

  function renderClassifyCards(items) {
    const shapeSvg = {
      circle: `<circle cx="32" cy="32" r="22" fill="var(--shape-color)" stroke="${INK}" stroke-width="4"/>`,
      square: `<rect x="10" y="10" width="44" height="44" rx="7" fill="var(--shape-color)" stroke="${INK}" stroke-width="4"/>`,
      triangle: `<path d="M32 8 57 54H7Z" fill="var(--shape-color)" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`
    };
    return `<div class="classify-grid" role="img" aria-label="需要分类的彩色图形">${items.map(item => `
      <span class="classify-card" style="--shape-color:${item.color}">
        <svg viewBox="0 0 64 64" aria-hidden="true">${shapeSvg[item.shape]}</svg>
      </span>`).join('')}</div>`;
  }

  const CAMPUS_POSITIONS = {
    library: { label: '图书馆', icon: '📚', x: 1, y: 0, color: '#FFD45C' },
    canteen: { label: '食堂', icon: '🍚', x: 0, y: 1, color: '#FF9BAA' },
    teaching: { label: '教学楼', icon: '🏫', x: 1, y: 1, color: '#72D2BB' },
    science: { label: '科技馆', icon: '🔭', x: 2, y: 1, color: '#8CC6F7' },
    playground: { label: '操场', icon: '🏃', x: 1, y: 2, color: '#FFB36B' },
    gate: { label: '大门', icon: '🚪', x: 1, y: 3, color: '#C4B5F5' }
  };

  function renderCampusMap(options = {}) {
    const cellW = 112;
    const cellH = 74;
    const originX = 54;
    const originY = 40;
    let grid = '';
    for (let row = 0; row < 4; row += 1) {
      for (let col = 0; col < 3; col += 1) {
        grid += `<rect x="${originX + col * cellW}" y="${originY + row * cellH}" width="${cellW}" height="${cellH}" rx="12" fill="#FFFDF8" stroke="#D9DDE6" stroke-width="2"/>`;
      }
    }
    let buildings = '';
    Object.entries(CAMPUS_POSITIONS).forEach(([id, item]) => {
      const cx = originX + item.x * cellW + cellW / 2;
      const cy = originY + item.y * cellH + cellH / 2;
      const active = options.highlight === id;
      buildings += `
        <rect x="${cx - 46}" y="${cy - 28}" width="92" height="56" rx="14" fill="${item.color}" stroke="${INK}" stroke-width="${active ? 6 : 4}"/>
        <text x="${cx}" y="${cy - 3}" text-anchor="middle" font-size="20">${item.icon}</text>
        <text x="${cx}" y="${cy + 18}" text-anchor="middle" font-family="Yuanti SC, PingFang SC, sans-serif" font-size="14" font-weight="800" fill="${INK}">${item.label}</text>`;
    });
    return `
      <svg class="campus-map-svg" viewBox="0 0 444 366" role="img" aria-label="校园平面图，上北下南，左西右东">
        <text x="222" y="22" text-anchor="middle" font-family="Yuanti SC, PingFang SC, sans-serif" font-size="17" font-weight="900" fill="${INK}">校园平面图</text>
        <g transform="translate(388 24)">
          <path d="M0 28V4M0 4l-8 12M0 4l8 12" fill="none" stroke="#E95F49" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="0" y="-4" text-anchor="middle" font-family="Yuanti SC, PingFang SC, sans-serif" font-size="15" font-weight="900" fill="#B94131">北</text>
        </g>
        <text x="18" y="25" font-family="Yuanti SC, PingFang SC, sans-serif" font-size="12" font-weight="800" fill="${INK_2}">上北下南 · 左西右东</text>
        ${grid}${buildings}
      </svg>`;
  }

  function renderRatioDots(baseCount, totalCount, icon = '⭐') {
    const row = count => Array.from({ length: count }, (_, index) => `<span class="ratio-dot ${index > 0 && index % baseCount === 0 ? 'has-gap' : ''}">${icon}</span>`).join('');
    return `
      <div class="ratio-visual" role="img" aria-label="第一行有 ${baseCount} 个${esc(icon)}，第二行有 ${totalCount} 个${esc(icon)}">
        <div class="ratio-row"><span class="ratio-row-label">第一行</span><div class="ratio-dots">${row(baseCount)}</div></div>
        <div class="ratio-row"><span class="ratio-row-label">第二行</span><div class="ratio-dots">${row(totalCount)}</div></div>
      </div>`;
  }

  function renderAbacus(thousands, hundreds, tens, ones) {
    const digits = [thousands, hundreds, tens, ones];
    const labels = ['千', '百', '十', '个'];
    const xs = [102, 178, 254, 330];
    const colors = ['#FFD45C', '#FF9B88', '#72D2BB', '#8CC6F7'];
    let rods = '';
    digits.forEach((digit, index) => {
      const x = xs[index];
      const activeUpper = digit >= 5 ? 1 : 0;
      const activeLower = digit % 5;
      rods += `<line x1="${x}" y1="43" x2="${x}" y2="184" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
      rods += `<ellipse cx="${x}" cy="${activeUpper ? 81 : 62}" rx="19" ry="8" fill="${activeUpper ? colors[index] : '#ECE7DC'}" stroke="${INK}" stroke-width="3.5"/>`;
      for (let bead = 0; bead < 4; bead += 1) {
        const active = bead < activeLower;
        const cy = active ? 111 + bead * 16 : 174 - (bead - activeLower) * 16;
        rods += `<ellipse cx="${x}" cy="${cy}" rx="19" ry="8" fill="${active ? colors[index] : '#ECE7DC'}" stroke="${INK}" stroke-width="3.5"/>`;
      }
      rods += `<text x="${x}" y="220" text-anchor="middle" font-family="Yuanti SC, PingFang SC, sans-serif" font-size="15" font-weight="900" fill="${INK}">${labels[index]}</text>`;
    });
    return `
      <svg class="abacus-svg" viewBox="0 0 432 244" role="img" aria-label="一个四位算盘图，千位${thousands}，百位${hundreds}，十位${tens}，个位${ones}">
        <rect x="28" y="24" width="376" height="184" rx="20" fill="#FFF4CF" stroke="${INK}" stroke-width="6"/>
        <line x1="40" y1="98" x2="392" y2="98" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
        ${rods}
        <text x="42" y="146" font-family="Yuanti SC, PingFang SC, sans-serif" font-size="10" font-weight="800" fill="${INK_2}">上珠 1 颗</text>
        <text x="42" y="163" font-family="Yuanti SC, PingFang SC, sans-serif" font-size="10" font-weight="800" fill="${INK_2}">表示 5</text>
        <text x="42" y="180" font-family="Yuanti SC, PingFang SC, sans-serif" font-size="10" font-weight="800" fill="${INK_2}">下珠 1 颗</text>
        <text x="42" y="197" font-family="Yuanti SC, PingFang SC, sans-serif" font-size="10" font-weight="800" fill="${INK_2}">表示 1</text>
      </svg>`;
  }

  const SUDOKU_PUZZLE = [
    [1, 2, 0, 4],
    [3, 0, 1, 0],
    [0, 1, 4, 0],
    [4, 0, 2, 1]
  ];

  const SUDOKU_SOLUTION = [
    [1, 2, 3, 4],
    [3, 4, 1, 2],
    [2, 1, 4, 3],
    [4, 3, 2, 1]
  ];

  function renderSudoku4x4(puzzle, targetRow, targetCol) {
    let cells = '';
    for (let row = 0; row < 4; row += 1) {
      for (let col = 0; col < 4; col += 1) {
        const value = puzzle[row][col];
        const target = row === targetRow && col === targetCol;
        const classes = [
          'sudoku-cell',
          row === 1 || row === 3 ? 'box-bottom' : '',
          col === 1 || col === 3 ? 'box-right' : '',
          target ? 'is-target' : '',
          value === 0 ? 'is-blank' : ''
        ].filter(Boolean).join(' ');
        cells += `<span class="${classes}">${target ? '?' : value || ''}</span>`;
      }
    }
    return `<div class="sudoku-grid" role="img" aria-label="四宫数独，每行、每列和每个二乘二方格里都要有1到4，且不重复">${cells}</div>`;
  }

  function renderComicPanels(panels) {
    return `<div class="comic-strip" role="img" aria-label="${esc(panels.map(panel => panel.text).join('；'))}">${panels.map((panel, index) => `
      <div class="comic-panel">
        <span class="comic-no">${index + 1}</span>
        ${panel.count > 1
          ? `<span class="comic-icon-row" aria-hidden="true">${Array.from({ length: panel.count }, () => `<span class="comic-icon">${panel.icon}</span>`).join('')}</span>`
          : `<span class="comic-icon">${panel.icon}</span>`}
        <p>${esc(panel.text)}</p>
      </div>`).join('')}</div>`;
  }

  function renderBodyRuler(kind) {
    const map = {
      zha: {
        label: '一拃',
        desc: '张开手，大拇指尖到中指尖的距离',
        svg: `<path d="M75 58 47 42" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><rect x="70" y="42" width="43" height="36" rx="15" fill="#FFE1D5" stroke="${INK}" stroke-width="5"/><path d="M80 44V20M90 43V9M100 44V20M108 49l8-20" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M47 42 90 9" stroke="#E95F49" stroke-width="3.5" stroke-dasharray="5 5" stroke-linecap="round"/><path d="m47 42 10-1M90 9l-1 10" stroke="#E95F49" stroke-width="3.5" stroke-linecap="round"/>`
      },
      bu: {
        label: '一步',
        desc: '走路时，两只脚之间的长度',
        svg: `<ellipse cx="58" cy="48" rx="17" ry="29" transform="rotate(-7 58 48)" fill="#FFE1D5" stroke="${INK}" stroke-width="5"/><ellipse cx="122" cy="48" rx="17" ry="29" transform="rotate(7 122 48)" fill="#FFE1D5" stroke="${INK}" stroke-width="5"/><path d="M58 88h64" stroke="#E95F49" stroke-width="4" stroke-linecap="round"/><path d="m58 88 10-7M58 88l10 7M122 88l-10-7M122 88l-10 7" stroke="#E95F49" stroke-width="4" stroke-linecap="round"/>`
      },
      tuo: {
        label: '一庹',
        desc: '两臂平伸，两手之间的长度',
        svg: `<circle cx="90" cy="22" r="12" fill="#FFE1D5" stroke="${INK}" stroke-width="5"/><path d="M90 35v33M90 44H28M90 44h62M90 68 72 94M90 68l18 26" stroke="${INK}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M28 84h124" stroke="#E95F49" stroke-width="4" stroke-linecap="round"/><path d="m28 84 10-7M28 84l10 7M152 84l-10-7M152 84l-10 7" stroke="#E95F49" stroke-width="4" stroke-linecap="round"/>`
      },
      foot: {
        label: '脚长',
        desc: '脚尖到脚后跟的长度',
        svg: `<path d="M62 35c13-10 34-8 40 9 5 15-2 31-16 37-16 7-31-2-33-18-2-11 1-21 9-28Z" fill="#FFE1D5" stroke="${INK}" stroke-width="5"/><path d="M45 79h88" stroke="#E95F49" stroke-width="4" stroke-linecap="round"/><path d="m45 79 10-7M45 79l10 7M133 79l-10-7M133 79l-10 7" stroke="#E95F49" stroke-width="4" stroke-linecap="round"/>`
      },
      shoulder: {
        label: '肩宽',
        desc: '两肩之间的宽度',
        svg: `<circle cx="90" cy="23" r="12" fill="#FFE1D5" stroke="${INK}" stroke-width="5"/><path d="M54 52c8-13 20-18 36-18s28 5 36 18v36H54Z" fill="#FFF1D6" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M54 63h72" stroke="#E95F49" stroke-width="4" stroke-linecap="round"/><path d="m54 63 10-7M54 63l10 7M126 63l-10-7M126 63l-10 7" stroke="#E95F49" stroke-width="4" stroke-linecap="round"/>`
      }
    };
    const item = map[kind] || map.zha;
    return `<div class="body-ruler-visual" role="img" aria-label="${item.label}：${item.desc}"><svg class="body-ruler-diagram" viewBox="0 0 180 104" aria-hidden="true">${item.svg}</svg><strong>${item.label}</strong><small>${item.desc}</small></div>`;
  }

  function renderVerticalMath(a, b, op, options = {}) {
    const answer = options.answer ?? '?';
    const digits = Math.max(String(a).length, String(b).length, String(answer).length, 2);
    const carries = options.carries || {};
    const borrows = options.borrows || {};
    const cells = (value, extraClass = '') => {
      const chars = String(value).padStart(digits, ' ').split('');
      return chars
        .map(ch => `<span class="vm-cell ${extraClass}">${ch === ' ' ? '' : esc(ch)}</span>`)
        .join('');
    };
    const marks = Array.from({ length: digits }, (_, index) => {
      const position = digits - 1 - index;
      const mark = carries[position] ?? borrows[position] ?? '';
      return `<span class="vm-cell vm-mark">${esc(mark)}</span>`;
    }).join('');
    const label = answer === '?' ? `${a} ${op} ${b}` : `${a} ${op} ${b} 等于 ${answer}`;
    return `
      <div class="vertical-math" style="--digits:${digits}" role="img" aria-label="${esc(label)}">
        <div class="vertical-row vertical-marks" aria-hidden="true"><span class="vm-cell vm-op"></span>${marks}</div>
        <div class="vertical-row vertical-number"><span class="vm-cell vm-op"></span>${cells(a)}</div>
        <div class="vertical-row vertical-number"><span class="vm-cell vm-op">${esc(op)}</span>${cells(b)}</div>
        <div class="vertical-line"></div>
        <div class="vertical-row vertical-answer"><span class="vm-cell vm-op"></span>${cells(answer)}</div>
      </div>`;
  }

  function renderSimpleTable(headers, rows, title = '') {
    return `<div class="simple-table-wrap">${title ? `<strong>${esc(title)}</strong>` : ''}<table class="simple-data-table"><thead><tr>${headers.map(header => `<th>${esc(header)}</th>`).join('')}</tr></thead><tbody>${rows.map(row => `<tr>${row.map(cell => `<td>${esc(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }

  function chapterEmblem(id) {
    const scenes = {
      addsub: `
        <path d="M22 91c21-11 37-12 58-2 20-12 43-10 66 1 12 6 13 20 1 25H22c-10-5-10-18 0-24Z" fill="#FFE1A6"/>
        <path d="M40 99V58M36 67c-13-4-14-20-2-25 11-4 21 6 20 18M44 76c13-3 18-16 10-26-8-8-22-2-21 11" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
        <circle cx="36" cy="39" r="15" fill="#FF8B73" stroke="${INK}" stroke-width="4"/><path d="M36 30c8 4 9 11 1 17M28 38c5-4 11-4 16-1" fill="none" stroke="#FFF" stroke-width="3" stroke-linecap="round"/>
        <circle cx="108" cy="58" r="14" fill="#FFD45C" stroke="${INK}" stroke-width="4"/><path d="M108 70V97" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
        <path d="M132 92c12-25 21-31 34-33" fill="none" stroke="#FF8B73" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 9"/>
        <circle cx="143" cy="78" r="6" fill="#72D2BB" stroke="${INK}" stroke-width="3"/>`,
      multiply: `
        <circle cx="58" cy="60" r="27" fill="#fff" fill-opacity=".6" stroke="${INK}" stroke-width="4"/>
        <circle cx="118" cy="42" r="17" fill="#FFD45C" fill-opacity=".85" stroke="${INK}" stroke-width="4"/>
        <circle cx="141" cy="77" r="23" fill="#fff" fill-opacity=".55" stroke="${INK}" stroke-width="4"/>
        <path d="M35 103c19-17 37-17 55 0 14 13 31 14 49 0" fill="none" stroke="#2E9E9B" stroke-width="8" stroke-linecap="round"/>
        <path d="M57 79c-2 8 4 14 12 14s14-6 12-14Z" fill="#FF8B73" stroke="${INK}" stroke-width="4"/><circle cx="61" cy="78" r="3" fill="${INK}"/>
        <path d="M122 87c-2 7 3 12 10 12s12-5 10-12Z" fill="#FFD45C" stroke="${INK}" stroke-width="4"/><circle cx="126" cy="86" r="2.5" fill="${INK}"/>`,
      length: `
        <path d="M17 103 64 39l28 31 19-17 49 50Z" fill="#B8DDB7" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="m56 50 8-11 10 11" fill="#fff"/>
        <rect x="39" y="76" width="108" height="29" rx="8" transform="rotate(-6 39 76)" fill="#FFD45C" stroke="${INK}" stroke-width="5"/>
        <path d="M56 77v11M74 75v15M92 73v11M110 71v15M128 69v11" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
        <circle cx="143" cy="40" r="13" fill="#FF8B73" stroke="${INK}" stroke-width="4"/>`,
      angles: `
        <path d="M16 104 69 35l37 40 25-22 36 51Z" fill="#D8D1FF" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M69 35 91 104M58 69c11 0 20 7 24 18" fill="none" stroke="#FF6E5B" stroke-width="6" stroke-linecap="round"/>
        <circle cx="69" cy="35" r="8" fill="#FFD45C" stroke="${INK}" stroke-width="4"/>
        <path d="m133 40 9 9 9-9 9 9" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M137 68h28v28h-28z" fill="#fff" stroke="${INK}" stroke-width="4"/>`,
      observation: `
        <ellipse cx="95" cy="105" rx="64" ry="9" fill="${INK}" opacity=".1"/>
        <path d="M61 82 93 66l33 17-32 18Z" fill="#FFD45C" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
        <path d="m61 82 33 19v21L61 102Z" fill="#FF8B73" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
        <path d="m94 101 32-18v21l-32 18Z" fill="#E96D55" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
        <path d="m76 57 28-14 28 14-28 15Z" fill="#72D2BB" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
        <path d="m76 57 28 15v22L76 79Z" fill="#58B9A4" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
        <path d="m104 72 28-15v22l-28 15Z" fill="#44A28E" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M21 48c12-13 31-13 43 0-12 13-31 13-43 0Z" fill="#fff" stroke="${INK}" stroke-width="4"/><circle cx="42" cy="48" r="8" fill="#7EB9F2" stroke="${INK}" stroke-width="3"/>`,
      time: `
        <path d="M58 102V50l34-28 34 28v52Z" fill="#FFF0C9" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="m46 55 46-38 46 38" fill="#FF8B73" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <circle cx="92" cy="68" r="24" fill="#fff" stroke="${INK}" stroke-width="5"/>
        <path d="M92 68V53M92 68l12 8" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
        <circle cx="92" cy="68" r="4" fill="#FF8B73"/>
        <path d="M30 105h125" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
        <path d="M46 104v-13M139 104V91" stroke="${INK}" stroke-width="5"/>`,
      logic: `
        <path d="M91 104V69" stroke="${INK}" stroke-width="11" stroke-linecap="round"/>
        <path d="M91 78C57 79 40 55 43 33c27-2 51 13 48 45ZM91 71c30 1 46-17 46-40-28-1-48 13-46 40Z" fill="#72D2BB" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <circle cx="87" cy="41" r="22" fill="#FFD45C" stroke="${INK}" stroke-width="5"/>
        <path d="M87 29c10 9 10 19 0 25M77 40c7-6 15-6 21 0" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
        <path d="M32 104h122" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
        <circle cx="133" cy="91" r="9" fill="#FF8B73" stroke="${INK}" stroke-width="3"/><circle cx="148" cy="73" r="6" fill="#FFD45C" stroke="${INK}" stroke-width="3"/>`,
      data: `
        <path d="M25 104h125" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
        <rect x="41" y="68" width="23" height="36" rx="6" fill="#FFD45C" stroke="${INK}" stroke-width="4"/>
        <rect x="76" y="46" width="23" height="58" rx="6" fill="#FF8B73" stroke="${INK}" stroke-width="4"/>
        <rect x="111" y="28" width="23" height="76" rx="6" fill="#72D2BB" stroke="${INK}" stroke-width="4"/>
        <circle cx="52" cy="58" r="16" fill="#FFF" stroke="${INK}" stroke-width="4"/><circle cx="52" cy="58" r="6" fill="#FFD45C"/>
        <circle cx="87" cy="34" r="17" fill="#FFF" stroke="${INK}" stroke-width="4"/><circle cx="87" cy="34" r="7" fill="#FF8B73"/>
        <circle cx="122" cy="16" r="16" fill="#FFF" stroke="${INK}" stroke-width="4"/><circle cx="122" cy="16" r="6" fill="#72D2BB"/>`,
      division: `
        <path d="M41 45h97l17 26H27Z" fill="#FF9BAA" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M48 45c0 8 7 14 16 14s15-6 15-14M79 45c0 8 7 14 16 14s15-6 15-14M110 45c0 8 7 14 16 14s15-6 15-14" fill="#FFF3E1" stroke="${INK}" stroke-width="4"/>
        <path d="M40 71v32M136 71v32M40 82h96" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
        <path d="M62 91h18l-3 15H65ZM89 91h18l-3 15H92Z" fill="#FFD45C" stroke="${INK}" stroke-width="4"/>
        <path d="M44 25c8-12 23-12 31 0 8-12 23-12 31 0" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`,
      movement: `
        <path d="M92 54v54" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
        <path d="M92 54C58 46 49 24 68 15c19-8 31 14 24 39ZM92 54c34-8 43-30 24-39-19-8-31 14-24 39ZM92 54C74 26 80 4 98 6c17 1 14 23-6 48ZM92 54c18-28 12-50-6-48-17 1-14 23 6 48Z" fill="#FFD45C" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
        <circle cx="92" cy="54" r="10" fill="#FF8B73" stroke="${INK}" stroke-width="4"/>
        <path d="M34 102c10-13 22-13 32 0M112 102c10-13 22-13 32 0" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`,
      mixedops: `
        <circle cx="56" cy="52" r="23" fill="#FFD45C" stroke="${INK}" stroke-width="5"/><circle cx="56" cy="52" r="8" fill="#fff" stroke="${INK}" stroke-width="4"/>
        <path d="M39 31l7 5M71 69l7 5M75 34l-6 7M41 72l7-7" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
        <circle cx="103" cy="65" r="28" fill="#FF8B73" stroke="${INK}" stroke-width="5"/><circle cx="103" cy="65" r="10" fill="#fff" stroke="${INK}" stroke-width="4"/>
        <path d="M82 42l7 7M123 86l7 7M125 45l-7 7M82 87l7-7" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
        <path d="M24 104h128" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><circle cx="44" cy="104" r="8" fill="#72D2BB" stroke="${INK}" stroke-width="4"/><circle cx="104" cy="104" r="8" fill="#72D2BB" stroke="${INK}" stroke-width="4"/>
        <rect x="121" y="87" width="22" height="22" rx="4" fill="#7EB9F2" stroke="${INK}" stroke-width="4"/>`,
      remainder: `
        <path d="M28 87h128l-18 25H46Z" fill="#FF8B73" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M85 86V33M85 40l43 28H85" fill="#FFD45C" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M20 112c15-8 28-8 43 0s29 8 44 0 29-8 44 0" fill="none" stroke="#39A8A4" stroke-width="8" stroke-linecap="round"/>
        <rect x="39" y="76" width="20" height="17" rx="3" fill="#FFD45C" stroke="${INK}" stroke-width="4"/>
        <rect x="62" y="76" width="20" height="17" rx="3" fill="#72D2BB" stroke="${INK}" stroke-width="4"/>
        <circle cx="120" cy="20" r="11" fill="#FFD45C" stroke="${INK}" stroke-width="4"/>`,
      placevalue: `
        <path d="M22 105c36-15 118-15 146 0" fill="none" stroke="#6A5BC2" stroke-width="8" stroke-linecap="round" opacity=".25"/>
        <circle cx="89" cy="63" r="36" fill="#7EB9F2" stroke="${INK}" stroke-width="5"/>
        <path d="M54 63c22 12 48 12 70 0" fill="none" stroke="#FFD45C" stroke-width="9"/>
        <path d="m139 23 5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1 5-11Z" fill="#FFD45C" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
        <circle cx="41" cy="32" r="6" fill="#FF8B73" stroke="${INK}" stroke-width="3"/><circle cx="139" cy="82" r="7" fill="#72D2BB" stroke="${INK}" stroke-width="3"/>
        <path d="m36 65 4 8 9 1-7 6 2 9-8-4-8 4 2-9-7-6 9-1 4-8Z" fill="#FF8B73" stroke="${INK}" stroke-width="3"/>`,
      mass: `
        <path d="M38 83h110l-9 27H47Z" fill="#72D2BB" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <rect x="63" y="66" width="60" height="18" rx="7" fill="#FFF" stroke="${INK}" stroke-width="5"/>
        <circle cx="93" cy="75" r="5" fill="#FF8B73"/>
        <path d="M49 56h89" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
        <path d="M58 56c0 18 14 22 19 0M109 56c0 18 14 22 19 0" fill="none" stroke="${INK}" stroke-width="4"/>
        <circle cx="67" cy="48" r="15" fill="#FF8B73" stroke="${INK}" stroke-width="4"/><path d="M67 35c2-7 7-9 12-8" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
        <rect x="108" y="34" width="25" height="23" rx="5" fill="#FFD45C" stroke="${INK}" stroke-width="4"/><path d="M120 34v-7" stroke="${INK}" stroke-width="4"/>`
    };
    scenes.classify = `
      <path d="M25 105h130" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      <rect x="31" y="58" width="34" height="38" rx="9" fill="#FFD45C" stroke="${INK}" stroke-width="5"/>
      <rect x="73" y="45" width="34" height="51" rx="9" fill="#FF9BAA" stroke="${INK}" stroke-width="5"/>
      <rect x="115" y="68" width="34" height="28" rx="9" fill="#72D2BB" stroke="${INK}" stroke-width="5"/>
      <circle cx="48" cy="42" r="13" fill="#FF8B73" stroke="${INK}" stroke-width="4"/><circle cx="90" cy="28" r="13" fill="#FFD45C" stroke="${INK}" stroke-width="4"/><path d="m132 33 15 24h-30Z" fill="#8CC6F7" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M46 73h5M87 63h5M130 80h5" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
    scenes.mult16 = scenes.multiply;
    scenes.div16 = scenes.division;
    scenes.guide = `
      <path d="M22 98c34-15 102-15 136 0" fill="none" stroke="#B9DED0" stroke-width="10" stroke-linecap="round"/>
      <circle cx="90" cy="58" r="39" fill="#FFF" stroke="${INK}" stroke-width="5"/>
      <circle cx="90" cy="58" r="27" fill="#EAF5FF" stroke="${INK}" stroke-width="3"/>
      <path d="m90 29 8 24-8 6-8-6Z" fill="#FF8B73" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="m90 87-8-22 8-6 8 6Z" fill="#FFD45C" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="m121 58-23 8-6-8 6-8Z" fill="#72D2BB" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="m59 58 23-8 6 8-6 8Z" fill="#8CC6F7" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
      <circle cx="90" cy="58" r="7" fill="${INK}"/><path d="m137 25 5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1 5-11Z" fill="#FFD45C" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;
    scenes.bodyruler = `
      <path d="M28 103h124" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      <rect x="27" y="66" width="126" height="25" rx="8" fill="#FFD45C" stroke="${INK}" stroke-width="5"/>
      <path d="M43 66v11M61 66v16M79 66v11M97 66v16M115 66v11M133 66v16" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      <path d="M65 51c-9-16 5-33 23-28 8-12 31-4 28 13 16 4 15 27-2 31H78c-8 0-13-7-13-16Z" fill="#FFE1D5" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M89 24v20M102 26v18M115 30v14" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
    scenes.mult79 = `
      <path d="M22 102c39-14 97-14 136 0" fill="none" stroke="#D8D1FF" stroke-width="10" stroke-linecap="round"/>
      <path d="m50 27 5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1 5-11Z" fill="#FFD45C" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <path d="m104 19 7 15 17 2-12 12 3 17-15-8-15 8 3-17-12-12 17-2 7-15Z" fill="#FF9BAA" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <path d="m144 59 4 9 10 1-8 7 2 10-8-5-9 5 2-10-7-7 10-1 4-9Z" fill="#72D2BB" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M33 75c25 9 58 10 93 1" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-dasharray="3 10"/>`;
    scenes.reviewA = `
      <path d="M20 103h140" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      <path d="M41 92V58M86 92V35M131 92V49" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
      <circle cx="41" cy="48" r="14" fill="#FFD45C" stroke="${INK}" stroke-width="4"/><circle cx="86" cy="25" r="14" fill="#FF8B73" stroke="${INK}" stroke-width="4"/><circle cx="131" cy="39" r="14" fill="#72D2BB" stroke="${INK}" stroke-width="4"/>
      <path d="M55 48h17M100 25h17" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-dasharray="3 6"/>`;
    scenes.ratio = `
      <path d="M23 104h134" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      <circle cx="47" cy="54" r="15" fill="#FF8B73" stroke="${INK}" stroke-width="4"/>
      <circle cx="85" cy="54" r="15" fill="#FF8B73" stroke="${INK}" stroke-width="4"/>
      <path d="M112 47c16-17 37-10 39 8 2 17-15 28-34 20" fill="#72D2BB" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="118" cy="91" r="12" fill="#FFD45C" stroke="${INK}" stroke-width="4"/><circle cx="143" cy="91" r="12" fill="#FFD45C" stroke="${INK}" stroke-width="4"/>
      <path d="M48 82c12-5 24-5 36 0M48 92c12-5 24-5 36 0" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`;
    scenes.placevalue = scenes.placevalue;
    scenes.addsubBig = `
      <rect x="34" y="25" width="112" height="74" rx="15" fill="#FFF" stroke="${INK}" stroke-width="5"/>
      <path d="M58 43h26M71 30v26M105 43h24M105 56h24" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      <path d="M50 75h82" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      <text x="91" y="95" text-anchor="middle" font-family="Arial Rounded MT Bold, sans-serif" font-size="16" font-weight="900" fill="#E95F49">= ?</text>
      <circle cx="147" cy="35" r="12" fill="#FFD45C" stroke="${INK}" stroke-width="4"/><path d="M142 35h10M147 30v10" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
    scenes.comic = `
      <rect x="20" y="27" width="43" height="68" rx="9" fill="#FFF1D6" stroke="${INK}" stroke-width="4.5"/>
      <rect x="69" y="27" width="43" height="68" rx="9" fill="#FFE7EF" stroke="${INK}" stroke-width="4.5"/>
      <rect x="118" y="27" width="43" height="68" rx="9" fill="#E8F8F3" stroke="${INK}" stroke-width="4.5"/>
      <circle cx="41" cy="54" r="11" fill="#FF8B73" stroke="${INK}" stroke-width="3.5"/><circle cx="90" cy="54" r="11" fill="#FFD45C" stroke="${INK}" stroke-width="3.5"/><path d="m139 43 11 20h-22Z" fill="#72D2BB" stroke="${INK}" stroke-width="3.5"/>
      <path d="M31 77h21M80 77h21M129 77h21" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
    scenes.reviewB = `
      <path d="M26 100c33-15 95-15 128 0" fill="none" stroke="#C9EBDD" stroke-width="11" stroke-linecap="round"/>
      <path d="m90 18 11 24 26 3-19 18 5 26-23-13-23 13 5-26-19-18 26-3 11-24Z" fill="#FFD45C" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
      <circle cx="90" cy="58" r="11" fill="#fff" stroke="${INK}" stroke-width="4"/>
      <path d="M43 38c8-13 20-13 28 0M109 38c8-13 20-13 28 0" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
    scenes.time = scenes.time;
    scenes.remainder = scenes.remainder;
    return `<svg class="emblem-svg" viewBox="0 0 180 120" role="img" aria-hidden="true">${scenes[id] || scenes.addsub}</svg>`;
  }

  function islandBackdrop() {
    return `
      <svg class="island-backdrop" viewBox="0 0 720 320" fill="none" aria-hidden="true">
        <path d="M74 226c83-47 161-55 255-11 93-48 210-37 315 19 57 30 46 62-21 76H111c-86-11-100-51-37-84Z" fill="#8ED8BA"/>
        <path d="M109 257c81-24 155-25 224-1 81-29 163-27 245 3-58 26-126 35-231 35-109 0-187-11-238-37Z" fill="#66C6A3"/>
        <path d="M149 264c62 48 114 61 199 59 80-2 138-18 195-58" fill="none" stroke="#FFF2D0" stroke-width="21" stroke-linecap="round" stroke-dasharray="3 30"/>
        <path d="M182 192V111" stroke="#26344D" stroke-width="8" stroke-linecap="round"/>
        <circle cx="182" cy="93" r="41" fill="#FFD45C" stroke="#26344D" stroke-width="6"/>
        <path d="M169 80c12-17 34-17 45 0" stroke="#FF8B73" stroke-width="7" stroke-linecap="round"/>
        <circle cx="529" cy="88" r="35" fill="#FFF" stroke="#26344D" stroke-width="5" opacity=".93"/>
        <circle cx="554" cy="79" r="27" fill="#FFF" stroke="#26344D" stroke-width="5"/>
        <path d="m80 66 6 13 14 2-10 10 2 14-12-7-13 7 3-14-10-10 14-2 6-13Z" fill="#FFD45C" stroke="#26344D" stroke-width="4" stroke-linejoin="round"/>
        <path d="m618 140 5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1 5-11Z" fill="#FF8B73" stroke="#26344D" stroke-width="4" stroke-linejoin="round"/>
        <path d="M310 107c15-18 36-18 51 0M390 72c11-13 27-13 38 0" stroke="#26344D" stroke-width="5" stroke-linecap="round"/>
      </svg>`;
  }

  const SCENE_ART_ALT = {
    classify: '彩虹分类屋：狐狸老师在彩虹屋前把圆形、正方形和三角形分进三个篮子',
    mult16: '泡泡海湾：沙滩上的三个托盘各有四个贝壳，狐狸老师和兔子在数一数',
    div16: '云朵集市：三个云朵篮子里各有四个红苹果，狐狸和兔子在平均分苹果',
    guide: '方向罗盘岛：校园、图书馆、操场和方向罗盘组成的小岛地图',
    length: '量量峡谷：狐狸老师和兔子用直尺测量彩带，峡谷里有瀑布和木桥',
    bodyruler: '身体尺子谷：狐狸张开双臂量一庹，兔子和脚印展示身体尺',
    mult79: '口诀星河：星河小船上狐狸和兔子划过两座拱桥',
    reviewA: '联结星球：四座知识小岛由发光的桥连到中央星星，狐狸和兔子乘热气球',
    time: '时钟小镇：钟楼上的钟面指向八时三十分，狐狸和兔子走在上学路上',
    remainder: '余数码头：码头上的三个空木箱、小船、灯塔和狐狸兔子',
    ratio: '倍数花园：上排两朵红郁金香，下排六朵红郁金香分成三组',
    placevalue: '千数星河：星空观测台前的望远镜、行星和狐狸兔子',
    addsubBig: '运算工厂：传送带、齿轮和成捆的小方块在运算工厂里排队',
    comic: '数学连环画馆：三格画框讲述两只蓝鸟加一只黄鸟的故事',
    reviewB: '总复习航站：火箭、星星塔和五座知识小岛组成的总复习航站'
  };

  function sceneArtwork(id, options = {}) {
    const safeId = SCENE_ART_ALT[id] ? id : 'reviewB';
    const label = options.alt || SCENE_ART_ALT[safeId];
    const visuals = window.MathIslandVisuals;
    const fallback = visuals && typeof visuals.chapterScene === 'function'
      ? visuals.chapterScene(safeId)
      : chapterEmblem(safeId);
    const loading = options.eager ? 'eager' : 'lazy';
    const priority = options.eager ? ' fetchpriority="high"' : '';
    return `
      <div class="scene-artwork ${options.className || ''}">
        <div class="scene-artwork-fallback" aria-hidden="true">${fallback}</div>
        <img class="scene-artwork-img" src="assets/images/scenes/${safeId}.webp?v=art-20261218" width="1200" height="675" alt="${esc(label)}" loading="${loading}" decoding="async"${priority} onerror="this.remove()">
      </div>`;
  }

  window.MathIslandVisuals = {
    esc,
    uiIcon,
    brandMark,
    starIcon,
    buddySVG,
    BUDDY_META,
    renderClock,
    renderAngle,
    renderPolygon,
    renderLineChoice,
    renderArray,
    renderGroups,
    renderBarChart,
    renderFlatCubes,
    renderCubeStack,
    renderSymmetryShape,
    renderMassItem,
    renderPlaceValueBlocks,
    renderClassifyCards,
    renderCampusMap,
    renderRatioDots,
    renderAbacus,
    renderSudoku4x4,
    renderComicPanels,
    renderBodyRuler,
    renderVerticalMath,
    renderSimpleTable,
    CAMPUS_POSITIONS,
    SUDOKU_PUZZLE,
    SUDOKU_SOLUTION,
    chapterEmblem,
    sceneArtwork,
    islandBackdrop
  };
})();
