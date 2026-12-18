(function () {
  'use strict';

  const V = window.MathIslandVisuals;
  const INK = '#26344D';
  const FONT = 'Yuanti SC, PingFang SC, Microsoft YaHei, sans-serif';
  const NUM = 'Arial Rounded MT Bold, Yuanti SC, sans-serif';

  const LABELS = {
    classify: '彩虹分类屋：按形状和颜色整理彩色图形',
    mult16: '泡泡海湾：三盘同样多的贝壳',
    div16: '云朵集市：把苹果平均分到云朵盘里',
    guide: '方向罗盘岛：校园小导游与方向地图',
    length: '量量峡谷：用直尺和线段测量长度',
    bodyruler: '身体尺子谷：用手、手臂和脚步估测长度',
    mult79: '口诀星河：乘法与除法一起穿过星空',
    reviewA: '联结星球：把上册知识连成一张网',
    time: '时钟小镇：认识时、分、秒和时间故事',
    remainder: '余数码头：每五颗装一箱，剩下的也有名字',
    ratio: '倍数花园：一行是一份，另一行有这样的几份',
    placevalue: '千数星河：用算盘认识千、百、十、个位',
    addsubBig: '运算工厂：万以内的竖式加法和连续进位',
    comic: '数学连环画馆：把生活故事画成三格数学连环画',
    reviewB: '总复习航站：五个下册知识单元连成一条航线'
  };

  function wrap(id, skyA, skyB, body) {
    return `<svg class="emblem-svg scene-illustration" viewBox="0 0 360 200" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${LABELS[id]}"><defs><linearGradient id="scene-bg-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${skyA}"/><stop offset="1" stop-color="${skyB}"/></linearGradient></defs><rect width="360" height="200" fill="url(#scene-bg-${id})"/>${body}</svg>`;
  }

  function cloud(x, y, scale = 1, opacity = 0.9) {
    return `<g transform="translate(${x} ${y}) scale(${scale})" opacity="${opacity}"><ellipse cx="0" cy="8" rx="28" ry="13" fill="#fff"/><circle cx="-13" cy="1" r="14" fill="#fff"/><circle cx="6" cy="-5" r="18" fill="#fff"/><circle cx="22" cy="4" r="12" fill="#fff"/></g>`;
  }

  function sparkle(x, y, scale = 1, color = '#FFD45C') {
    return `<path transform="translate(${x} ${y}) scale(${scale})" d="m0-11 3.2 7.8L11 0l-7.8 3.2L0 11l-3.2-7.8L-11 0l7.8-3.2Z" fill="${color}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>`;
  }

  function star(x, y, r = 4, color = '#FFD45C') {
    const inner = r * 0.32;
    const points = [
      [0, -r], [inner, -inner], [r, 0], [inner, inner],
      [0, r], [-inner, inner], [-r, 0], [-inner, -inner]
    ].map(([px, py]) => `${px.toFixed(2)} ${py.toFixed(2)}`).join(' ');
    return `<path transform="translate(${x} ${y})" d="M${points}Z" fill="${color}"/>`;
  }

  function apple(x, y, scale = 1) {
    return `<g transform="translate(${x} ${y}) scale(${scale})"><path d="M0-8c-5-6-15-2-14 7 1 9 9 14 14 17 5-3 13-8 14-17 1-9-9-13-14-7Z" fill="#FF6F61" stroke="${INK}" stroke-width="3"/><path d="M0-8c0-5 2-8 6-10" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><path d="M2-14c6-5 12-3 13 2-6 3-10 2-13-2Z" fill="#62C7A8" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/></g>`;
  }

  function flower(x, y, color, scale = 1) {
    return `<g transform="translate(${x} ${y}) scale(${scale})"><path d="M0 22V4" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><path d="M0 14c-11-8-17-2-15 4 9 3 13 1 15-4ZM0 10c10-8 16-3 15 4-8 3-12 1-15-4Z" fill="#72D2BB" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="0" cy="-3" r="7" fill="#FFD45C" stroke="${INK}" stroke-width="2.5"/><circle cx="-10" cy="-8" r="7" fill="${color}" stroke="${INK}" stroke-width="2.5"/><circle cx="10" cy="-8" r="7" fill="${color}" stroke="${INK}" stroke-width="2.5"/><circle cx="0" cy="-15" r="7" fill="${color}" stroke="${INK}" stroke-width="2.5"/><circle cx="-8" cy="5" r="7" fill="${color}" stroke="${INK}" stroke-width="2.5"/><circle cx="8" cy="5" r="7" fill="${color}" stroke="${INK}" stroke-width="2.5"/></g>`;
  }

  function miniFox(x, y, scale = 1, mood = 'happy') {
    const eyes = mood === 'wow'
      ? `<circle cx="-11" cy="-2" r="4" fill="${INK}"/><circle cx="11" cy="-2" r="4" fill="${INK}"/>`
      : `<path d="M-16-1q5-6 10 0M6-1q5-6 10 0" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`;
    return `<g transform="translate(${x} ${y}) scale(${scale})"><path d="M-26-18-24-49q1-5 5-2l21 19ZM26-18 24-49q-1-5-5-2L-2-32Z" fill="#FF8B6B" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/><ellipse cx="0" cy="9" rx="34" ry="30" fill="#FF8B6B" stroke="${INK}" stroke-width="4.5"/><ellipse cx="0" cy="17" rx="21" ry="17" fill="#FFF2D8"/>${eyes}<path d="M-5 9q5 5 10 0" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/><path d="M-16 20c0 17 5 28 16 28s16-11 16-28Z" fill="#FF8B6B" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/></g>`;
  }

  function miniBunny(x, y, scale = 1) {
    return `<g transform="translate(${x} ${y}) scale(${scale})"><ellipse cx="-14" cy="-35" rx="10" ry="25" transform="rotate(-10 -14 -35)" fill="#78D7BE" stroke="${INK}" stroke-width="4.5"/><ellipse cx="14" cy="-35" rx="10" ry="25" transform="rotate(10 14 -35)" fill="#78D7BE" stroke="${INK}" stroke-width="4.5"/><ellipse cx="0" cy="6" rx="32" ry="28" fill="#78D7BE" stroke="${INK}" stroke-width="4.5"/><ellipse cx="0" cy="15" rx="20" ry="15" fill="#FFF8E8"/><path d="M-15 2q5-6 10 0M5 2q5-6 10 0" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/><path d="M-4 11q4 4 8 0" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/><path d="M-16 22c0 14 5 24 16 24s16-10 16-24Z" fill="#78D7BE" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/></g>`;
  }

  const SCENES = {};

  SCENES.classify = wrap('classify', '#FFF7E8', '#FFE7C8', `
    <circle cx="302" cy="39" r="25" fill="#FFD45C" stroke="${INK}" stroke-width="4"/>${cloud(64,36,.9)}${cloud(244,55,.7,.75)}
    <path d="M0 168c48-34 91-31 137-6 55-34 119-35 223 4v34H0Z" fill="#A9E4CC"/><path d="M0 180c74-19 142-15 202 0 54-13 104-13 158-2v22H0Z" fill="#7FD4B6"/>
    <path d="M92 114A88 88 0 0 1 268 114" fill="none" stroke="#FF7D65" stroke-width="8"/><path d="M104 114A76 76 0 0 1 256 114" fill="none" stroke="#FFD45C" stroke-width="8"/><path d="M116 114A64 64 0 0 1 244 114" fill="none" stroke="#72D2BB" stroke-width="8"/><path d="M128 114A52 52 0 0 1 232 114" fill="none" stroke="#7EB9F2" stroke-width="8"/>
    <path d="M116 70 180 38l64 32Z" fill="#FF8B73" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M126 70h108v66H126Z" fill="#FFFDF8" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><rect x="163" y="92" width="34" height="44" rx="7" fill="#72D2BB" stroke="${INK}" stroke-width="4"/><circle cx="190" cy="115" r="3" fill="${INK}"/><rect x="136" y="84" width="20" height="20" rx="5" fill="#FFD45C" stroke="${INK}" stroke-width="3.5"/><rect x="204" y="84" width="20" height="20" rx="5" fill="#FF9BAA" stroke="${INK}" stroke-width="3.5"/>
    <g><path d="M30 143h72l-10 35H40Z" fill="#F1B85C" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><circle cx="53" cy="132" r="10" fill="#FF8B73" stroke="${INK}" stroke-width="3.5"/><circle cx="78" cy="130" r="10" fill="#8CC6F7" stroke="${INK}" stroke-width="3.5"/><circle cx="66" cy="112" r="10" fill="#FFD45C" stroke="${INK}" stroke-width="3.5"/></g>
    <g><path d="M128 143h72l-10 35h-52Z" fill="#F1B85C" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><rect x="147" y="119" width="20" height="20" rx="4" fill="#72D2BB" stroke="${INK}" stroke-width="3.5"/><rect x="172" y="121" width="20" height="20" rx="4" fill="#FF8B73" stroke="${INK}" stroke-width="3.5"/><rect x="157" y="101" width="20" height="20" rx="4" fill="#8CC6F7" stroke="${INK}" stroke-width="3.5"/></g>
    <g><path d="M226 143h72l-10 35h-52Z" fill="#F1B85C" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="m244 132 12-21 12 21Z" fill="#FF9BAA" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/><path d="m265 124 12-21 12 21Z" fill="#FFD45C" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/><path d="m249 110 12-21 12 21Z" fill="#72D2BB" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/></g>
    ${miniFox(329,107,.45)}${sparkle(42,49,.72)}${sparkle(294,72,.55,'#FF9BAA')}`);

  SCENES.mult16 = wrap('mult16', '#E8FCFA', '#B6ECF3', `
    <circle cx="304" cy="37" r="24" fill="#FFD45C" stroke="${INK}" stroke-width="4" opacity=".9"/>${cloud(57,37,.7,.85)}${cloud(275,62,.62,.78)}
    <path d="M0 151c52-16 93-11 133 2 52-19 108-18 160 1 30-8 48-9 67-4v50H0Z" fill="#59C6D2"/><path d="M0 166c36 9 70 9 103 0s64-9 98 0 68 9 101 0 42-7 58-2v36H0Z" fill="#45B3C4"/>
    <g opacity=".55" fill="none" stroke="#fff" stroke-width="3"><circle cx="35" cy="55" r="20"/><circle cx="254" cy="82" r="17"/><circle cx="104" cy="79" r="13"/></g>
    ${[0,1,2].map(i=>{const x=37+i*102,fill=['#FF9BAA','#72D2BB','#FFD45C'][i];return `<g><path d="M${x} 128h82l-9 34H${x+9}Z" fill="${fill}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><ellipse cx="${x+41}" cy="128" rx="42" ry="10" fill="#FFF3D7" stroke="${INK}" stroke-width="4"/>${[x+22,x+41,x+60].map((cx,j)=>`<g transform="translate(${cx} ${j===0?120:103}) scale(${j===0?1:.82})"><path d="M0 8C-12 4-12-8-4-11c2-8 10-8 12-2 5-6 13-2 12 5 6 4 4 14-4 16-6 3-11 3-16 0Z" fill="${['#FFD45C','#FF8B73','#8CC6F7'][j]}" stroke="${INK}" stroke-width="3"/><path d="M0-9v15M-7-6l4 9M7-5l-4 8" stroke="${INK}" stroke-width="2" stroke-linecap="round"/></g>`).join('')}</g>`;}).join('')}
    <g transform="translate(32 78)"><path d="M0 0c20-16 43-13 55 0-11 16-36 19-55 0Z" fill="#FFB16C" stroke="${INK}" stroke-width="4"/><path d="m54 0 15-11v22Z" fill="#FF8B73" stroke="${INK}" stroke-width="4"/><circle cx="15" cy="-2" r="3" fill="${INK}"/></g>
    <g transform="translate(330 63) scale(-1 1)"><path d="M0 0c20-16 43-13 55 0-11 16-36 19-55 0Z" fill="#72D2BB" stroke="${INK}" stroke-width="4"/><path d="m54 0 15-11v22Z" fill="#FFD45C" stroke="${INK}" stroke-width="4"/><circle cx="15" cy="-2" r="3" fill="${INK}"/></g>
    ${sparkle(326,112,.55)}${sparkle(46,166,.45,'#FF9BAA')}`);

  SCENES.div16 = wrap('div16', '#EDF9FF', '#CBE9FF', `
    <circle cx="306" cy="38" r="23" fill="#FFD45C" stroke="${INK}" stroke-width="4"/>${cloud(55,35,.85)}${cloud(268,56,.72,.8)}
    <path d="M0 162c52-18 93-16 139-3 52-20 119-17 221 4v37H0Z" fill="#B7DFF2"/><path d="M0 177c60-11 105-10 153 0 55-12 119-10 207 0v23H0Z" fill="#96CCE9"/>
    <path d="M68 58h224l18 27H50Z" fill="#FF9BAA" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M76 58c0 8 7 14 16 14s15-6 15-14M115 58c0 8 7 14 16 14s15-6 15-14M154 58c0 8 7 14 16 14s15-6 15-14M193 58c0 8 7 14 16 14s15-6 15-14M232 58c0 8 7 14 16 14s15-6 15-14M271 58c0 8 7 14 16 14s15-6 15-14" fill="#FFF5E4" stroke="${INK}" stroke-width="3.5"/><path d="M57 85v76M303 85v76M57 100h246" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
    ${[34,134,234].map((x,i)=>`<g><path d="M${x} 151c0-23 17-42 43-42s43 19 43 42v19h-86Z" fill="#fff" stroke="${INK}" stroke-width="4.5"/><rect x="${x+16}" y="121" width="54" height="49" rx="12" fill="#FFF4D1" stroke="${INK}" stroke-width="3.5"/>${[[x+29,134],[x+53,134],[x+29,149],[x+53,149]].map(([ax,ay])=>apple(ax,ay,.58)).join('')}</g>`).join('')}
    ${miniBunny(330,167,.55)}${sparkle(38,80,.6)}${sparkle(324,89,.48,'#FF9BAA')}`);

  SCENES.guide = wrap('guide', '#FFF2F6', '#E8F7F0', `
    ${cloud(58,30,.62,.75)}${cloud(304,34,.55,.72)}<path d="M0 160c55-24 101-23 143-5 58-24 130-20 217 4v41H0Z" fill="#B9E6D2"/>
    <rect x="43" y="49" width="276" height="124" rx="18" fill="#FFFDF8" fill-opacity=".55" stroke="#fff" stroke-width="3" stroke-dasharray="6 8"/>
    ${[[153,51,'📚'],[60,104,'🍚'],[153,104,'🏫'],[246,104,'🔭'],[153,155,'🏃']].map(([x,y,ic])=>`<rect x="${x}" y="${y}" width="60" height="${y===155?34:41}" rx="12" fill="#fff" stroke="${INK}" stroke-width="4"/><text x="${x+30}" y="${y+29}" text-anchor="middle" font-size="24">${ic}</text>`).join('')}
    <g fill="#FFD45C" stroke="${INK}" stroke-width="4"><rect x="58" y="53" width="62" height="40" rx="12"/><rect x="245" y="54" width="62" height="40" rx="12"/></g><g font-size="24" text-anchor="middle"><text x="89" y="81">🧭</text><text x="276" y="82">🚪</text></g>
    <path d="M276 93c-35 13-49 37-78 49" fill="none" stroke="#E95F49" stroke-width="4" stroke-linecap="round" stroke-dasharray="4 9"/><path d="m191 137 10 5-5 9" fill="none" stroke="#E95F49" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <g transform="translate(55 63) rotate(-12)"><circle r="27" fill="#FFFDF8" stroke="${INK}" stroke-width="4.5"/><path d="M0-22 8 0 0 8-8 0Z" fill="#FF8B73" stroke="${INK}" stroke-width="3"/><path d="M0 22 8 0 0-8-8 0Z" fill="#FFD45C" stroke="${INK}" stroke-width="3"/><path d="M22 0 0 8-8 0 0-8Z" fill="#72D2BB" stroke="${INK}" stroke-width="3"/><path d="M-22 0 0-8 8 0 0 8Z" fill="#8CC6F7" stroke="${INK}" stroke-width="3"/><circle r="5" fill="${INK}"/><text y="-31" text-anchor="middle" font-family="${FONT}" font-size="11" font-weight="900" fill="#B94131">北</text></g>
    ${miniFox(330,178,.58,'wow')}${sparkle(310,60,.55)}${sparkle(42,156,.5,'#FF9BAA')}`);

  SCENES.length = wrap('length', '#FFF9E9', '#F5E6BE', `
    <circle cx="303" cy="37" r="23" fill="#FFD45C" stroke="${INK}" stroke-width="4"/>${cloud(68,35,.7)}${cloud(258,55,.55,.75)}
    <path d="M0 146 69 80l43 37 43-27 54 54Z" fill="#D9D0F2" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="m69 80 17 21 12-9" fill="#fff" opacity=".7"/><path d="M0 165c67-16 124-13 183 0 58-15 113-15 177-1v36H0Z" fill="#9DD9B5"/>
    <path d="M62 160c-13-20-13-43 0-60h236c13 17 13 40 0 60Z" fill="#FFD45C" stroke="${INK}" stroke-width="5"/>${[82,102,122,142,162,182,202,222,242,262].map((x,i)=>`<path d="M${x} 105v${i%2===0?18:11}" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`).join('')}
    <g transform="translate(49 66) rotate(-24)"><rect x="-37" y="-10" width="74" height="20" rx="6" fill="#FF8B73" stroke="${INK}" stroke-width="4"/><path d="m37-10 17 10-17 10Z" fill="#FFF2D8" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="m37-3 12 3-12 3Z" fill="${INK}"/></g>
    <g><path d="M235 58h57" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><circle cx="235" cy="58" r="5" fill="#FF8B73" stroke="${INK}" stroke-width="3"/><circle cx="292" cy="58" r="5" fill="#FF8B73" stroke="${INK}" stroke-width="3"/><path d="M239 71h49" stroke="#E95F49" stroke-width="3.5" stroke-dasharray="4 5"/></g>
    ${miniBunny(319,171,.57)}${sparkle(40,116,.55)}${sparkle(327,95,.48,'#FF9BAA')}`);

  SCENES.bodyruler = wrap('bodyruler', '#F0FBEF', '#D9F2E2', `
    ${cloud(57,33,.65)}${cloud(302,38,.55,.8)}<path d="M0 168c62-20 122-17 180-2 58-17 121-17 180 1v33H0Z" fill="#9CD9B6"/>
    <circle cx="181" cy="51" r="24" fill="#FFE1D5" stroke="${INK}" stroke-width="5"/><path d="M158 45c5-18 24-25 39-18 8 3 12 10 13 20-18-6-35-6-52-2Z" fill="#4B3B58" stroke="${INK}" stroke-width="4"/><path d="M181 76v56M181 89H84M181 89h97M181 131l-30 44M181 131l30 44" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M84 89h194" stroke="#E95F49" stroke-width="4"/><path d="m84 89 11-7M84 89l11 7M278 89l-11-7M278 89l-11 7" stroke="#E95F49" stroke-width="4"/><circle cx="76" cy="89" r="8" fill="#FFE1D5" stroke="${INK}" stroke-width="4"/><circle cx="286" cy="89" r="8" fill="#FFE1D5" stroke="${INK}" stroke-width="4"/><text x="244" y="72" text-anchor="middle" font-family="${FONT}" font-size="13" font-weight="900" fill="${INK}">一庹</text>
    <g transform="translate(41 139)"><rect x="0" y="18" width="105" height="12" rx="6" fill="#D99B53" stroke="${INK}" stroke-width="4"/><path d="M16 18v22M89 18v22" stroke="${INK}" stroke-width="5"/><rect x="23" y="2" width="59" height="17" rx="5" fill="#FFFDF8" stroke="${INK}" stroke-width="4"/><path d="M38 20V8M49 20V5M60 20V9M71 20V5" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><text x="52" y="-12" text-anchor="middle" font-family="${FONT}" font-size="13" font-weight="900" fill="${INK}">一拃</text></g>
    <g transform="translate(244 166)"><ellipse rx="10" ry="17" transform="rotate(-10)" fill="#FFE1D5" stroke="${INK}" stroke-width="4"/><ellipse cx="39" rx="10" ry="17" transform="rotate(10 39 0)" fill="#FFE1D5" stroke="${INK}" stroke-width="4"/><path d="M2 21h35" stroke="#E95F49" stroke-width="3.5"/><text x="20" y="35" text-anchor="middle" font-family="${FONT}" font-size="12" font-weight="900" fill="${INK}">一步</text></g>
    ${sparkle(327,94,.55)}${sparkle(45,62,.48,'#FF9BAA')}`);

  SCENES.mult79 = wrap('mult79', '#2E235F', '#6A58C9', `
    <g fill="#fff" opacity=".75"><circle cx="37" cy="35" r="2"/><circle cx="78" cy="58" r="1.8"/><circle cx="136" cy="27" r="2.2"/><circle cx="230" cy="28" r="1.8"/><circle cx="318" cy="42" r="2.4"/></g>${sparkle(56,42,.75)}${sparkle(309,38,.65,'#FF9BAA')}<path d="M15 168c70-27 127-24 180-5 57-20 111-18 150-2v39H15Z" fill="#493A9E"/>
    ${[[76,91,39,7,'#FFF4D1'],[180,86,44,8,'#E9F8FF'],[284,93,40,9,'#FFE8F1']].map(([cx,cy,r,n,fill])=>`<g><circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${INK}" stroke-width="5"/>${Array.from({length:n},(_,i)=>star(cx+Math.cos((i/n)*Math.PI*2-Math.PI/2)*(r*.62),cy+Math.sin((i/n)*Math.PI*2-Math.PI/2)*(r*.62),5,i%2?'#FFD45C':'#FF9BAA')).join('')}<text x="${cx}" y="${cy+r+12}" text-anchor="middle" font-family="${NUM}" font-size="15" font-weight="900" fill="#FFD45C">${n}</text></g>`).join('')}
    <g transform="translate(180 166)"><path d="M-25 6c0-13 10-23 25-23s25 10 25 23Z" fill="#FF8B73" stroke="${INK}" stroke-width="4.5"/><circle cx="-11" cy="0" r="4" fill="#8CC6F7" stroke="${INK}" stroke-width="2.5"/><circle cx="11" cy="0" r="4" fill="#8CC6F7" stroke="${INK}" stroke-width="2.5"/><circle cx="0" cy="-5" r="12" fill="#fff" stroke="${INK}" stroke-width="4"/><text x="0" y="1" text-anchor="middle" font-family="${NUM}" font-size="17" font-weight="900">×</text></g>
    <g transform="translate(301 154)"><circle r="17" fill="#72D2BB" stroke="${INK}" stroke-width="4"/><text x="0" y="6" text-anchor="middle" font-family="${NUM}" font-size="20" font-weight="900">÷</text></g>${miniFox(56,166,.52,'wow')}`);

  SCENES.reviewA = wrap('reviewA', '#F1FFF9', '#DDF5FF', `
    ${cloud(54,34,.7)}${cloud(302,40,.6,.8)}<path d="M0 170c59-24 121-23 180-4 62-21 119-20 180-2v36H0Z" fill="#A8E1CE"/><circle cx="180" cy="103" r="57" fill="#FFF8D9" stroke="${INK}" stroke-width="5"/><circle cx="180" cy="103" r="43" fill="#FFD45C" fill-opacity=".5" stroke="${INK}" stroke-width="3" stroke-dasharray="6 7"/>${sparkle(180,103,1.25)}
    <g fill="none" stroke="#E95F49" stroke-width="3.5" stroke-dasharray="4 7"><path d="M151 71c-19-12-36-20-53-27"/><path d="M209 71c20-11 39-18 56-25"/><path d="M147 126c-19 8-35 15-49 25"/><path d="M213 126c18 9 33 17 45 27"/></g>
    <g><circle cx="83" cy="39" r="31" fill="#fff" stroke="${INK}" stroke-width="4"/><circle cx="73" cy="35" r="8" fill="#FF8B73" stroke="${INK}" stroke-width="3"/><rect x="85" y="28" width="15" height="15" rx="3" fill="#8CC6F7" stroke="${INK}" stroke-width="3"/><path d="m68 58 8-13 8 13Z" fill="#FFD45C" stroke="${INK}" stroke-width="3"/></g>
    <g><circle cx="284" cy="40" r="31" fill="#fff" stroke="${INK}" stroke-width="4"/><path d="M284 19 290 40 284 46 278 40Z" fill="#FF8B73" stroke="${INK}" stroke-width="2.8"/><path d="M284 61 290 40 284 34 278 40Z" fill="#FFD45C" stroke="${INK}" stroke-width="2.8"/><circle cx="284" cy="40" r="5" fill="${INK}"/></g>
    <g><circle cx="82" cy="160" r="30" fill="#fff" stroke="${INK}" stroke-width="4"/><path d="M62 163h40" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M68 151v24M78 151v17M88 151v24M98 151v17" stroke="${INK}" stroke-width="3"/></g>
    <g><circle cx="284" cy="160" r="31" fill="#fff" stroke="${INK}" stroke-width="4"/><rect x="260" y="148" width="48" height="23" rx="8" fill="#EAF7FF" stroke="${INK}" stroke-width="3.5"/><circle cx="273" cy="145" r="7" fill="#FF9BAA" stroke="${INK}" stroke-width="2.8"/><circle cx="298" cy="145" r="7" fill="#FFD45C" stroke="${INK}" stroke-width="2.8"/></g>
    ${miniFox(327,176,.48)}${sparkle(42,105,.5,'#FF9BAA')}`);

  SCENES.time = wrap('time', '#FFE9B8', '#BFE3FF', `
    <circle cx="303" cy="37" r="24" fill="#FFD45C" stroke="${INK}" stroke-width="4"/>${cloud(62,36,.76)}${cloud(273,57,.58,.78)}
    <path d="M0 165c50-18 87-20 128-6 25-22 49-26 73-9 33-24 66-24 96 0 25-15 45-16 63-9v59H0Z" fill="#A9C9E8"/>
    <g fill="#7599C4" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"><path d="M18 151h56v25H18ZM90 136h42v40H90ZM236 139h43v37h-43Z"/><path d="m18 151 28-25 28 25ZM90 136l21-19 21 19ZM236 139l22-20 21 20Z"/></g>
    <rect x="145" y="46" width="70" height="126" rx="10" fill="#FFF7E5" stroke="${INK}" stroke-width="5"/><path d="m128 49 52-37 52 37Z" fill="#FF8B73" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M168 172v-29c0-14 24-14 24 0v29Z" fill="#72D2BB" stroke="${INK}" stroke-width="4"/><circle cx="186" cy="157" r="3" fill="${INK}"/>
    <circle cx="180" cy="79" r="47" fill="#FFFDF8" stroke="${INK}" stroke-width="6"/><circle cx="180" cy="79" r="39" fill="#fff" stroke="#FFD45C" stroke-width="4"/>
    ${Array.from({length:12},(_,i)=>{const a=(i*30-90)*Math.PI/180;return `<line x1="${180+Math.cos(a)*33}" y1="${79+Math.sin(a)*33}" x2="${180+Math.cos(a)*37}" y2="${79+Math.sin(a)*37}" stroke="${INK}" stroke-width="${i%3===0?3:1.5}" stroke-linecap="round"/>`;}).join('')}
    <g font-family="${NUM}" font-size="12" font-weight="900" text-anchor="middle" fill="${INK}"><text x="180" y="51">12</text><text x="211" y="84">3</text><text x="180" y="114">6</text><text x="148" y="84">9</text></g>
    <line x1="180" y1="79" x2="158" y2="86" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><line x1="180" y1="79" x2="180" y2="108" stroke="#FF6E5B" stroke-width="4.5" stroke-linecap="round"/><circle cx="180" cy="79" r="6" fill="#FFD45C" stroke="${INK}" stroke-width="3.5"/>
    <g transform="translate(67 145)"><circle r="25" fill="#FFFDF8" stroke="${INK}" stroke-width="4.5"/><circle r="19" fill="none" stroke="#FF9BAA" stroke-width="3" stroke-dasharray="2 5"/><path d="M0 0V-13" stroke="#FF6E5B" stroke-width="4" stroke-linecap="round"/><circle r="4" fill="${INK}"/><rect x="-7" y="-34" width="14" height="9" rx="3" fill="#72D2BB" stroke="${INK}" stroke-width="3.5"/></g>
    <g transform="translate(293 146)"><path d="M-20-27h40M-20 27h40M-16-23c0 18 15 20 16 25 1-5 16-7 16-25ZM-16 23c0-18 15-20 16-25 1 5 16 7 16 25Z" fill="#FFF4D1" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M-10 13h20" stroke="#FFD45C" stroke-width="8" stroke-linecap="round"/></g>
    ${miniBunny(327,184,.45)}${sparkle(37,85,.6)}${sparkle(327,99,.46,'#FF9BAA')}`);

  SCENES.remainder = wrap('remainder', '#E7FAF8', '#BCEAF0', `
    <circle cx="301" cy="36" r="23" fill="#FFD45C" stroke="${INK}" stroke-width="4"/>${cloud(58,34,.68)}${cloud(254,53,.58,.75)}
    <path d="M0 147c52-17 93-15 137 0 52-17 112-16 223 1v52H0Z" fill="#49B6B5"/><path d="M0 162c40 10 76 10 115 0s77-10 117 0 72 10 128 0v38H0Z" fill="#329EAA"/>
    <path d="M25 60h30l-6 47H31Z" fill="#FFF7E5" stroke="${INK}" stroke-width="4"/><path d="M24 60h32l-8-20H32Z" fill="#FF8B73" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><rect x="32" y="72" width="16" height="13" rx="3" fill="#8CC6F7" stroke="${INK}" stroke-width="3"/>
    <g transform="translate(224 112)"><path d="M-11 43h115l-13 29h-89Z" fill="#FF8B73" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M49 42V-26M49-22l43 35H49" fill="#FFD45C" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M-2 51h97" stroke="#FFF2D8" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 12"/><circle cx="20" cy="37" r="11" fill="#8CC6F7" stroke="${INK}" stroke-width="3.5"/><circle cx="78" cy="37" r="11" fill="#FF9BAA" stroke="${INK}" stroke-width="3.5"/><rect x="23" y="17" width="26" height="22" rx="5" fill="#72D2BB" stroke="${INK}" stroke-width="4"/></g>
    ${[24,90,156].map(x=>`<g><path d="M${x} 137h58l-7 30h-44Z" fill="#D99846" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>${[x+12,x+25,x+38,x+19,x+32].map((cx,i)=>`<circle cx="${cx}" cy="${i<3?134:123}" r="6.5" fill="#FFB347" stroke="${INK}" stroke-width="2.8"/>`).join('')}</g>`).join('')}
    <circle cx="220" cy="156" r="7" fill="#FFB347" stroke="${INK}" stroke-width="3"/><circle cx="236" cy="151" r="7" fill="#FFB347" stroke="${INK}" stroke-width="3"/>
    <path d="M18 184c28-10 52-9 77 0s50 9 76 0 52-9 80 0 57 9 91 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".55"/>${miniFox(320,171,.5)}${sparkle(292,83,.5,'#FF9BAA')}`);

  SCENES.ratio = wrap('ratio', '#FFF0F7', '#E4F8EF', `
    ${cloud(58,32,.66)}${cloud(298,38,.55,.8)}<path d="M0 170c65-22 123-20 180-2 59-19 119-18 180 1v31H0Z" fill="#A5DDBB"/><path d="M0 183c70-10 126-10 180 0 57-11 112-11 180 0v17H0Z" fill="#7FCBA2"/>
    <g fill="#fff" fill-opacity=".72" stroke="#E95F49" stroke-width="3" stroke-dasharray="4 6"><rect x="55" y="35" width="78" height="59" rx="25"/><rect x="22" y="96" width="82" height="65" rx="27"/><rect x="126" y="96" width="82" height="65" rx="27"/><rect x="230" y="96" width="82" height="65" rx="27"/></g>
    ${flower(80,63,'#FF8B73',.84)}${flower(110,63,'#FF8B73',.84)}${flower(45,126,'#FF9BAA',.86)}${flower(81,126,'#FF9BAA',.86)}${flower(149,126,'#FFD45C',.86)}${flower(185,126,'#FFD45C',.86)}${flower(253,126,'#8CC6F7',.86)}${flower(289,126,'#8CC6F7',.86)}
    ${miniBunny(333,150,.64)}<g transform="translate(302 59)"><path d="M0 0c-15-18-28-1-16 11 10 9 18 12 28 10-2-13-7-22-17-29Z" fill="#FFD45C" stroke="${INK}" stroke-width="3"/><path d="M12 21c7 3 13 3 18 0" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/></g>
    ${sparkle(30,74,.5)}${sparkle(326,86,.48,'#FF9BAA')}`);

  SCENES.placevalue = wrap('placevalue', '#2C235E', '#6858C7', `
    <g fill="#fff" opacity=".8"><circle cx="31" cy="35" r="2"/><circle cx="75" cy="62" r="1.6"/><circle cx="137" cy="28" r="2.2"/><circle cx="236" cy="31" r="1.7"/><circle cx="319" cy="45" r="2.3"/></g>${sparkle(48,48,.8)}${sparkle(317,48,.64,'#FF9BAA')}
    <g transform="translate(47 140)"><circle r="31" fill="#7EB9F2" stroke="${INK}" stroke-width="4.5"/><ellipse rx="43" ry="11" transform="rotate(-17)" fill="none" stroke="#FFD45C" stroke-width="7"/><circle cx="-10" cy="-8" r="7" fill="#FF9BAA" opacity=".7"/></g>
    <g transform="translate(302 125)"><circle r="22" fill="#FF9BAA" stroke="${INK}" stroke-width="4"/><path d="M-14-6c9-8 20-8 28 0M-14 6c9 8 20 8 28 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>
    <rect x="58" y="55" width="244" height="104" rx="22" fill="#FFF3CB" stroke="${INK}" stroke-width="5"/><line x1="74" y1="105" x2="286" y2="105" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
    ${[93,157,221,285].map((x,i)=>`<line x1="${x}" y1="72" x2="${x}" y2="146" stroke="${INK}" stroke-width="4"/><text x="${x}" y="153" text-anchor="middle" font-family="${FONT}" font-size="9" font-weight="900" fill="${INK}">${['千','百','十','个'][i]}</text>`).join('')}
    ${[93,157,221].map(x=>`<ellipse cx="${x}" cy="93" rx="16" ry="7" fill="#E9E4D8" stroke="${INK}" stroke-width="3"/>`).join('')}
    <ellipse cx="93" cy="113" rx="16" ry="7" fill="#FFD45C" stroke="${INK}" stroke-width="3"/><ellipse cx="93" cy="128" rx="16" ry="7" fill="#FFD45C" stroke="${INK}" stroke-width="3"/><ellipse cx="93" cy="143" rx="16" ry="7" fill="#FFD45C" stroke="${INK}" stroke-width="3"/><ellipse cx="157" cy="96" rx="16" ry="7" fill="#FF9BAA" stroke="${INK}" stroke-width="3"/>
    <ellipse cx="157" cy="143" rx="16" ry="7" fill="#E9E4D8" stroke="${INK}" stroke-width="3"/><ellipse cx="221" cy="143" rx="16" ry="7" fill="#E9E4D8" stroke="${INK}" stroke-width="3"/><ellipse cx="285" cy="143" rx="16" ry="7" fill="#8CC6F7" stroke="${INK}" stroke-width="3"/><ellipse cx="285" cy="128" rx="16" ry="7" fill="#8CC6F7" stroke="${INK}" stroke-width="3"/>
    ${miniFox(329,184,.44,'wow')}`);

  SCENES.addsubBig = wrap('addsubBig', '#EDF0FF', '#CFE7FF', `
    ${cloud(52,34,.65)}${cloud(305,39,.58,.8)}<path d="M0 168c60-22 118-21 180-3 62-20 121-19 180-1v36H0Z" fill="#A8C8EA"/>
    <rect x="25" y="101" width="88" height="69" rx="13" fill="#7EB9F2" stroke="${INK}" stroke-width="5"/><path d="M34 101 49 71l19 18 18-25 20 37" fill="#FF9BAA" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/><circle cx="48" cy="136" r="14" fill="#FFD45C" stroke="${INK}" stroke-width="4"/><circle cx="48" cy="136" r="5" fill="#fff" stroke="${INK}" stroke-width="3"/><rect x="77" y="130" width="22" height="22" rx="4" fill="#72D2BB" stroke="${INK}" stroke-width="4"/>
    <g transform="translate(284 103)"><circle r="28" fill="#FFD45C" stroke="${INK}" stroke-width="4.5"/><circle r="10" fill="#FFFDF8" stroke="${INK}" stroke-width="4"/><path d="M-20-20-14-14M20-20l-6 6M20 20l-6-6M-20 20l6-6" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><circle cx="27" cy="28" r="17" fill="#FF9BAA" stroke="${INK}" stroke-width="4"/><circle cx="27" cy="28" r="5" fill="#fff" stroke="${INK}" stroke-width="3"/></g>
    <rect x="127" y="31" width="106" height="137" rx="19" fill="#FFFDF8" stroke="${INK}" stroke-width="5"/><text x="217" y="69" text-anchor="end" font-family="${NUM}" font-size="29" font-weight="900" fill="${INK}">356</text><text x="217" y="102" text-anchor="end" font-family="${NUM}" font-size="29" font-weight="900" fill="${INK}">+ 278</text><line x1="141" y1="114" x2="220" y2="114" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><text x="217" y="150" text-anchor="end" font-family="${NUM}" font-size="31" font-weight="900" fill="#E95F49">634</text><circle cx="165" cy="45" r="4" fill="#FF8B73"/><circle cx="193" cy="45" r="4" fill="#FF8B73"/>
    <g transform="translate(63 164)"><rect x="-22" y="-20" width="44" height="37" rx="11" fill="#72D2BB" stroke="${INK}" stroke-width="4"/><circle cx="-8" cy="-3" r="4" fill="${INK}"/><circle cx="8" cy="-3" r="4" fill="${INK}"/><path d="M-7 8h14" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/><path d="M-17-20v-7M17-20v-7M-12 17v10M12 17v10" stroke="${INK}" stroke-width="4" stroke-linecap="round"/></g>
    <path d="M239 166h104" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><circle cx="258" cy="166" r="8" fill="#FFD45C" stroke="${INK}" stroke-width="4"/><circle cx="317" cy="166" r="8" fill="#FFD45C" stroke="${INK}" stroke-width="4"/>${sparkle(35,65,.52)}${sparkle(329,74,.48,'#FF9BAA')}`);

  SCENES.comic = wrap('comic', '#FFF3EB', '#FFE4EE', `
    ${cloud(57,31,.58,.7)}${cloud(304,34,.5,.68)}<path d="M0 174c62-17 121-17 180-1 61-16 120-16 180 1v26H0Z" fill="#F4C9DA"/>
    <g stroke="${INK}" stroke-width="5" stroke-linecap="round"><path d="M104 61 69 181M256 61l35 120M180 69v112"/></g>
    <g fill="#FFF9EE" stroke="${INK}" stroke-width="5"><rect x="32" y="48" width="94" height="112" rx="13"/><rect x="133" y="48" width="94" height="112" rx="13"/><rect x="234" y="48" width="94" height="112" rx="13"/></g><path d="M37 49h284" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
    <g><path d="M47 139h64l-8 15H56Z" fill="#D99846" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>${[56,73,90,64,82,100].map((x,i)=>apple(x,i<3?127:118,.5)).join('')}</g>
    <g><text x="158" y="105" text-anchor="middle" font-family="${NUM}" font-size="38" font-weight="900" fill="#E95F49">+</text>${[176,195,214].map(x=>apple(x,124,.64)).join('')}<path d="M161 137h61" stroke="${INK}" stroke-width="3" stroke-linecap="round" opacity=".45"/></g>
    <g><path d="M274 132c0-20 13-34 32-34s32 14 32 34v27h-64Z" fill="#FFD45C" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/><circle cx="296" cy="109" r="4" fill="${INK}"/><circle cx="316" cy="109" r="4" fill="${INK}"/><path d="M299 121q7 6 14 0" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/><text x="306" y="92" text-anchor="middle" font-family="${NUM}" font-size="35" font-weight="900" fill="#E95F49">?</text></g>
    <g transform="translate(38 176)"><circle r="19" fill="#FFD45C" stroke="${INK}" stroke-width="4"/><circle cx="-7" cy="-4" r="4" fill="#FF8B73"/><circle cx="6" cy="-5" r="4" fill="#72D2BB"/><circle cx="0" cy="6" r="4" fill="#8CC6F7"/></g>${sparkle(34,53,.45)}${sparkle(327,72,.44,'#FF9BAA')}`);

  SCENES.reviewB = wrap('reviewB', '#E6F8FF', '#DFF7ED', `
    ${cloud(52,35,.72)}${cloud(298,42,.62,.8)}<circle cx="312" cy="35" r="22" fill="#FFD45C" stroke="${INK}" stroke-width="4"/><path d="M0 165c56-22 112-21 180-2 61-21 119-20 180-1v38H0Z" fill="#A6DEC8"/><path d="M20 136c62-20 119-19 160-6 53-20 103-19 160-2" fill="none" stroke="#E95F49" stroke-width="4" stroke-linecap="round" stroke-dasharray="4 9"/>
    <g transform="translate(180 67)"><path d="M-46-8c0-33 20-55 46-55s46 22 46 55c0 24-19 41-46 41S-46 16-46-8Z" fill="#FF9BAA" stroke="${INK}" stroke-width="5"/><path d="M-18-8h36l8 25h-52Z" fill="#FFD45C" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/><circle cx="-13" cy="-9" r="3.5" fill="${INK}"/><circle cx="13" cy="-9" r="3.5" fill="${INK}"/><path d="M-7 0q7 5 14 0" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/></g>
    ${[[43,'clock'],[111,'boat'],[180,'flowers'],[249,'abacus'],[317,'gear']].map(([x,kind])=>`<circle cx="${x}" cy="153" r="26" fill="#FFFDF8" stroke="${INK}" stroke-width="4"/>${kind==='clock'?`<circle cx="${x}" cy="153" r="17" fill="#fff" stroke="#FFD45C" stroke-width="3"/><path d="M${x} 153v-11M${x} 153l8 6" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><circle cx="${x}" cy="153" r="3" fill="#FF8B73"/>`:kind==='boat'?`<path d="M${x-16} 157h32l-4 10h-24Z" fill="#FF8B73" stroke="${INK}" stroke-width="3.2"/><path d="M${x} 155V139l14 11h-14" fill="#FFD45C" stroke="${INK}" stroke-width="3.2"/>`:kind==='flowers'?`${flower(x-12,152,'#FF9BAA',.46)}${flower(x,152,'#FF9BAA',.46)}${flower(x+14,152,'#FFD45C',.46)}`:kind==='abacus'?`<rect x="${x-17}" y="140" width="34" height="25" rx="7" fill="#FFF3CB" stroke="${INK}" stroke-width="3"/><path d="M${x} 141v23M${x-11} 150h22" stroke="${INK}" stroke-width="2.8"/><ellipse cx="${x-7}" cy="145" rx="4" ry="2.5" fill="#FFD45C" stroke="${INK}" stroke-width="1.8"/><ellipse cx="${x+8}" cy="148" rx="4" ry="2.5" fill="#FF9BAA" stroke="${INK}" stroke-width="1.8"/>`:`<circle cx="${x}" cy="153" r="15" fill="#FFD45C" stroke="${INK}" stroke-width="3.5"/><circle cx="${x}" cy="153" r="5" fill="#fff" stroke="${INK}" stroke-width="3"/>`}`).join('')}
    ${sparkle(327,91,.5,'#FF9BAA')}${sparkle(28,93,.48)}`);

  function chapterScene(id) {
    return SCENES[id] || SCENES.reviewB;
  }

  V.chapterScene = chapterScene;
  V.chapterEmblem = chapterScene;
})();
