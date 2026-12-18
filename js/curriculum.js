(function () {
  'use strict';

  const V = window.MathIslandVisuals;

  const CHAPTERS = [
    {
      id: 'classify',
      semester: 'A',
      no: 1,
      title: '彩虹分类屋',
      subject: '分类与整理',
      short: '分类与整理',
      color: '#DD7D3F',
      soft: '#FFF4E6',
      accent: '#69C6A5',
      tagline: '分一分、理一理，杂乱的小卡片马上排好队。',
      skills: ['按标准分类', '自选标准', '逐层分类', '简单统计表'],
      parentIntro: '本单元从按给定标准分类，到自选标准分类和逐层分类，并认识简单统计表。重点是标准清楚、不重复、不遗漏。',
      parentTip: '用纽扣、积木或扑克牌先按颜色分，再按形状分；分完数一数，填一张简单统计表，再追问“还可以怎么分”。',
      misconception: '孩子容易一边按颜色一边按形状，或漏数、重数。先说出分类标准，再逐个放进对应的组；也要接受“标准不同，结果可能不同”。'
    },
    {
      id: 'mult16',
      semester: 'A',
      no: 2,
      title: '泡泡海湾',
      subject: '1～6的表内乘法',
      short: '1～6的表内乘法',
      color: '#29A7A2',
      soft: '#E7FAF7',
      accent: '#FFD45C',
      tagline: '数清几个几，泡泡就会变成乘法口诀。',
      skills: ['乘法的意义', '2～6口诀', '乘加乘减', '选择加法或乘法'],
      parentIntro: '新教材把1～6的表内乘法集中编排：先理解乘法是“几个相同加数相加”，再学习2～6的乘法口诀、乘加乘减，并会选择加法或乘法。',
      parentTip: '用圆片摆出“几个几”，先让孩子说意义，再记口诀。遇到“几个同样多”用乘法，“合起来但每份不同”用加法。',
      misconception: '常见错误是把“3个4相加”写成3+4，或看到“一共”就用加法。请孩子先判断是不是几个相同加数相加。'
    },
    {
      id: 'div16',
      semester: 'A',
      no: 3,
      title: '云朵集市',
      subject: '1～6的表内除法',
      short: '1～6的表内除法',
      color: '#3B98CB',
      soft: '#EBF8FF',
      accent: '#FF9EB5',
      tagline: '平均分一分，云朵集市就热闹起来。',
      skills: ['平均分', '除法的意义', '用2～6口诀求商', '乘除联系'],
      parentIntro: '新教材在二年级上册安排1～6的表内除法：先认识平均分和除法，再用2～6的乘法口诀求商，沟通乘法和除法的联系。',
      parentTip: '用12颗豆子平均分到3个杯子，先动手再写算式；求商时问“想哪一句乘法口诀？”',
      misconception: '孩子可能把平均分分成每份不一样多，或分不清“每几个一份”和“平均分成几份”。用实物分一分，再对照算式说含义。'
    },
    {
      id: 'guide',
      semester: 'A',
      no: 4,
      title: '方向罗盘岛',
      subject: '校园小导游',
      short: '校园小导游',
      color: '#D76B8E',
      soft: '#FFF0F5',
      accent: '#70B7E8',
      tagline: '带上方向感，给校园画一张会说话的路线图。',
      skills: ['东、南、西、北', '地图方向', '校园路线', '小讲堂'],
      parentIntro: '综合实践“校园小导游”认识东、南、西、北，会看地图上的方向，用方向和格数描述校园路线，并完成小讲堂表达。',
      parentTip: '早晨面向太阳说方向；在纸上画“上北下南、左西右东”，再带孩子按图走一次校园路线。',
      misconception: '孩子容易把现实朝向和地图方向混在一起，或漏说方向和格数。先说清地图方向，再一步一步指路线。'
    },
    {
      id: 'length',
      semester: 'A',
      no: 5,
      title: '量量峡谷',
      subject: '厘米和米',
      short: '厘米和米',
      color: '#D99834',
      soft: '#FFF7E3',
      accent: '#62B990',
      tagline: '先统一尺子，再量一量山谷有多宽。',
      skills: ['统一长度单位', '认识厘米', '认识米', '认识线段'],
      parentIntro: '新教材“厘米和米”从统一长度单位的必要性出发，认识厘米和米、建立长度观念，并认识线段。',
      parentTip: '先用手比划1厘米和1米，再用直尺量。量物体时一端对准0刻度；线段要看出“直直的、有两个端点”。',
      misconception: '厘米和米容易混用，或从直尺的1刻度开始量；弯线不是线段。请在真实直尺上指出起点和终点。'
    },
    {
      id: 'bodyruler',
      semester: 'A',
      no: 6,
      title: '身体尺子谷',
      subject: '身体上的尺子',
      short: '身体上的尺子',
      color: '#59A66B',
      soft: '#ECFAEE',
      accent: '#FF9A76',
      tagline: '手、脚和手臂，都是随身携带的小尺子。',
      skills: ['身体上的长度', '一拃', '一步', '一庹'],
      parentIntro: '综合实践“身体上的尺子”认识一拃、一步、一庹等身体长度，用非标准单位测量和估测，体会统一长度单位的必要性。',
      parentTip: '先量一拃、一步、一庹，再用它们估测课桌、教室；最后用直尺验证，比较不同人的“身体尺”为什么结果不同。',
      misconception: '孩子容易把一拃、一步当成固定长度，或忘记身体尺因人而异；需要精确比较时要统一到厘米和米。'
    },
    {
      id: 'mult79',
      semester: 'A',
      no: 7,
      title: '口诀星河',
      subject: '7～9的表内乘、除法',
      short: '7～9的表内乘、除法',
      color: '#7663CC',
      soft: '#F1EEFF',
      accent: '#FFD45C',
      tagline: '乘法和除法牵起手，一起穿过口诀星河。',
      skills: ['7～9乘法口诀', '用口诀求商', '乘除互逆', '综合解决问题'],
      parentIntro: '新教材把7～9的乘法口诀和用7～9的乘法口诀求商放在同一单元，强调乘法和除法之间的联系与综合应用。',
      parentTip: '先把7、8、9的口诀读成“几个几”，再用同一句口诀同时解决乘法和除法；例如看到“七八五十六”，能想到7×8=56、8×7=56、56÷7=8、56÷8=7。',
      misconception: '口诀记忆孤立，不能反向求商，例如49÷7想不到“七七四十九”。用同一句口诀同时练习乘法和除法。'
    },
    {
      id: 'reviewA',
      semester: 'A',
      no: 8,
      title: '联结星球',
      subject: '复习与关联',
      short: '上册复习与关联',
      color: '#E07A52',
      soft: '#FFF2EA',
      accent: '#56C8B0',
      tagline: '把上册的知识连成一张网，每个知识点都不掉队。',
      skills: ['数与运算', '数量关系', '图形的位置与测量', '数据分类'],
      parentIntro: '新教材二上“复习与关联”从数与运算、数量关系、图形的位置与测量、数据分类、应用提升几个方面梳理全册，重在知识之间的联系。',
      parentTip: '让孩子当“小老师”给知识分类：哪些是表内乘除，哪些是位置与测量，哪些是分类；再用一道生活题串起多个知识点。',
      misconception: '复习时只会做同类题，换情境就不知道用哪个知识。先让孩子说“这道题考什么”，再选择方法。'
    },
    {
      id: 'time',
      semester: 'B',
      no: 1,
      title: '时钟小镇',
      subject: '时间在哪里',
      short: '时间在哪里',
      color: '#398CD8',
      soft: '#EAF5FF',
      accent: '#FFD15C',
      tagline: '跟着秒针跑一圈，把一天的故事排成时间小书。',
      skills: ['认识时、分、秒', '1分=60秒', '经过时间', '时间小书'],
      parentIntro: '新教材二下开篇综合实践“时间在哪里”包含认识时间、我与时间的故事、我的时间小书、小讲堂，在已有整时、几时几分基础上认识秒和时、分、秒的关系。',
      parentTip: '用钟表或秒表体验1秒、1分；记住1时=60分、1分=60秒。把一天中的事件和时间连起来，做一本自己的“时间小书”。',
      misconception: '孩子容易把分针指向6读成6分，或混淆时、分、秒。先看分针走了几个大格，再联系生活经验选择单位。'
    },
    {
      id: 'remainder',
      semester: 'B',
      no: 2,
      title: '余数码头',
      subject: '有余数的除法',
      short: '有余数的除法',
      color: '#279996',
      soft: '#E7FAF8',
      accent: '#FF9E66',
      tagline: '装满一船再出发，剩下的也有自己的名字。',
      skills: ['余数的意义', '余数比除数小', '竖式与试商', '进一法/去尾法/周期问题'],
      parentIntro: '本单元学习有余数除法的意义、余数和除数的关系、除法竖式、试商，以及用有余数除法解决进一法、去尾法和周期问题。',
      parentTip: '用17颗豆子每5颗一盘，看看商和余数；重点问“剩下的还能再分一盘吗？”竖式里注意商写在个位上面。',
      misconception: '余数可能写得比除数大或等于除数；解决问题时进一法和去尾法容易选错。先回到“够不够再分一份”的实际情境。'
    },
    {
      id: 'ratio',
      semester: 'B',
      no: 3,
      title: '倍数花园',
      subject: '数量间的乘除关系',
      short: '数量间的乘除关系',
      color: '#E2789B',
      soft: '#FFF0F6',
      accent: '#FFD45C',
      tagline: '一份一份比一比，倍数关系就开出了花。',
      skills: ['倍的认识', '求一个数是另一个数的几倍', '求一个数的几倍是多少', '已知几倍求原数'],
      parentIntro: '本单元从“几个几”过渡到“倍”，学习求一个数是另一个数的几倍、求一个数的几倍是多少、已知一个数的几倍是多少求这个数，以及连续两问、提问题和补条件。',
      parentTip: '先圈出1份，再看另一个量有这样的几份；用“1份、几份、几倍”说清楚，不要急着背“看到倍就乘”。',
      misconception: '孩子看到“倍”就一律用乘法；求一个数是另一个数的几倍、已知几倍求原数，应该用除法。先判断求的是哪一类。'
    },
    {
      id: 'placevalue',
      semester: 'B',
      no: 4,
      title: '千数星河',
      subject: '万以内数的认识',
      short: '万以内数的认识',
      color: '#6454B8',
      soft: '#F0EEFF',
      accent: '#FFCF5A',
      tagline: '穿过千数星河，把每个数字送回它的数位。',
      skills: ['1000以内数', '数位顺序表', '算盘', '读写与比较', '近似数'],
      parentIntro: '本单元从1000以内数扩展到万以内数，认识计数单位“万”、数位顺序表和算盘，会读写、比较、求近似数，并进行万以内的简单加减。',
      parentTip: '用计数器或算盘拨数，重点体验“999添1是一千”“9999添1是一万”；读写数时用四位顺序表占位，防止漏0。',
      misconception: '中间或末尾的0容易漏写、漏读；算盘上珠表示5、下珠表示1，也容易看错。先指出数位，再读每个珠子。'
    },
    {
      id: 'addsubBig',
      semester: 'B',
      no: 5,
      title: '运算工厂',
      subject: '万以内的加法和减法',
      short: '万以内的加法和减法',
      color: '#6178D2',
      soft: '#EEF1FF',
      accent: '#FFB454',
      tagline: '排好数位、看准进退位，工厂就能顺利开工。',
      skills: ['一次进位/连续进位', '一次退位/连续退位', '中间有0的退位', '验算与估算', '数独游戏'],
      parentIntro: '本单元学习万以内加法（一次进位、连续进位）、减法（一次退位、连续退位、被减数中间有0）、加减法各部分间关系、验算、估算解决问题和数独游戏。',
      parentTip: '先写竖式，相同数位对齐，从个位算起；进位和退位用小标记提醒自己。验算时用“和-一个加数=另一个加数”或“差+减数=被减数”。',
      misconception: '连续进位容易忘加1，连续退位或中间有0时容易出错；估算时可能只看一个数或忘记“大约”。每次算完用逆运算检查。'
    },
    {
      id: 'comic',
      semester: 'B',
      no: 6,
      title: '数学连环画馆',
      subject: '数学连环画',
      short: '数学连环画',
      color: '#D46C9B',
      soft: '#FFF0F7',
      accent: '#FFD15C',
      tagline: '把生活里的数学画成三格小故事，讲给大家听。',
      skills: ['连环画分享会', '我是小画家', '小小故事会', '数学表达'],
      parentIntro: '综合实践“数学连环画”通过连环画分享会、我是小画家、小小故事会，让孩子在画、讲、编中提取数学信息、提出数学问题并表达思考。',
      parentTip: '先让孩子讲一个生活小故事，再找出其中的数量、方向或时间信息，画成三格；最后让孩子当小老师讲给家人听。',
      misconception: '孩子可能只画图不讲数学信息，或编出的问题缺少条件。每格至少说清“已知什么、发生了什么、要解决什么”。'
    },
    {
      id: 'reviewB',
      semester: 'B',
      no: 7,
      title: '总复习航站',
      subject: '复习与关联',
      short: '下册复习与关联',
      color: '#5A9B7E',
      soft: '#ECF8F2',
      accent: '#FFD45C',
      tagline: '把下册五个单元连成一条航线，带着知识去远航。',
      skills: ['时间与测量', '有余数除法', '数量间乘除关系', '万以内数与加减法', '综合实践'],
      parentIntro: '新教材二下“复习与关联”整合时间在哪里、有余数的除法、数量间的乘除关系、万以内数的认识和万以内的加减法，以及数学连环画，重在综合应用和知识关联。',
      parentTip: '复习时用“知识地图”把五单元连起来：时间安排、分物问题、倍数关系、大数计算分别适合什么情境？再选一道综合题让孩子讲思路。',
      misconception: '单一知识点会做，混合情境就选错方法。先圈出关键信息，再判断用时间、余数、倍数还是大数加减。'
    }
  ];

  const CHAPTER_MAP = Object.fromEntries(CHAPTERS.map(ch => [ch.id, ch]));
  const LEVEL_NAMES = { 1: '基础', 2: '进阶', 3: '挑战' };
  let questionCounter = 0;

  function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function pick(list) {
    return list[Math.floor(Math.random() * list.length)];
  }

  function shuffle(list) {
    const copy = [...list];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function uniqueNumbers(correct, candidates, count = 3) {
    const result = [];
    for (const value of shuffle(candidates)) {
      if (value !== correct && !result.includes(value)) result.push(value);
      if (result.length >= count) break;
    }
    let offset = 1;
    while (result.length < count) {
      for (const value of [correct + offset, correct - offset, correct + offset * 2]) {
        if (value >= 0 && value !== correct && !result.includes(value)) result.push(value);
        if (result.length >= count) break;
      }
      offset += 1;
    }
    return result.slice(0, count);
  }

  function cnDigit(n) {
    return ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九'][n] || String(n);
  }

  function cnNumber(n) {
    if (n < 10) return cnDigit(n);
    if (n === 10) return '一十';
    if (n < 20) return `十${n % 10 ? cnDigit(n % 10) : ''}`;
    return `${cnDigit(Math.floor(n / 10))}十${n % 10 ? cnDigit(n % 10) : ''}`;
  }

  function koju(a, b) {
    const product = a * b;
    return `${cnDigit(a)}${cnDigit(b)}${product < 10 ? `得${cnDigit(product)}` : cnNumber(product)}`;
  }

  function makeBase(chapterId, template, level, skill, prompt, extra) {
    const chapter = CHAPTER_MAP[chapterId];
    questionCounter += 1;
    return {
      id: `${chapterId}-${template}-${Date.now().toString(36)}-${questionCounter}`,
      chapterId,
      chapterTitle: chapter.title,
      subject: chapter.subject,
      template,
      level,
      levelName: LEVEL_NAMES[level],
      skill,
      prompt,
      visual: '',
      hint: '',
      explanation: '',
      parentCue: chapter.parentTip,
      commonMistake: chapter.misconception,
      ...extra
    };
  }

  function inputQ(chapterId, template, level, skill, prompt, answer, details = {}) {
    return makeBase(chapterId, template, level, skill, prompt, {
      type: 'input',
      answer: String(answer),
      answerText: `${answer}${details.unit || ''}`,
      unit: details.unit || '',
      ...details
    });
  }

  function choiceQ(chapterId, template, level, skill, prompt, rawChoices, details = {}) {
    const normalized = shuffle(rawChoices.map((item, index) => ({
      id: `opt-${index}`,
      label: typeof item === 'string' ? item : item.label,
      html: typeof item === 'string' ? '' : (item.html || ''),
      correct: typeof item === 'string' ? false : Boolean(item.correct),
      rawIndex: index
    })));
    const reindexed = normalized.map((item, index) => ({ ...item, id: `c-${index}` }));
    const correct = reindexed.find(item => item.correct);
    return makeBase(chapterId, template, level, skill, prompt, {
      type: 'choice',
      choices: reindexed.map(({ correct: _correct, rawIndex: _raw, ...rest }) => rest),
      answer: correct.id,
      answerText: correct.label || '图示选项',
      ...details
    });
  }

  function singleChoice(chapterId, template, level, skill, prompt, correctLabel, distractorLabels, details = {}) {
    return choiceQ(chapterId, template, level, skill, prompt, [
      { label: String(correctLabel), correct: true },
      ...distractorLabels.map(label => ({ label: String(label), correct: false }))
    ], details);
  }

  function multiChoice(chapterId, template, level, skill, prompt, rawChoices, details = {}) {
    const choices = shuffle(rawChoices).map((item, index) => ({
      id: `c-${index}`,
      label: typeof item === 'string' ? item : item.label,
      html: typeof item === 'string' ? '' : (item.html || ''),
      correct: typeof item === 'string' ? false : Boolean(item.correct)
    }));
    const answers = choices.filter(item => item.correct).map(item => item.id);
    return makeBase(chapterId, template, level, skill, prompt, {
      type: 'multi',
      choices: choices.map(({ correct: _correct, ...rest }) => rest),
      answer: answers,
      answerText: choices.filter(item => item.correct).map(item => item.label).join('、'),
      ...details
    });
  }

  function orderQ(chapterId, template, level, skill, prompt, orderedLabels, details = {}) {
    const withOrder = orderedLabels.map((label, index) => ({ label: String(label), order: index }));
    const shuffled = shuffle(withOrder).map((item, index) => ({ ...item, id: `o-${index}` }));
    const answers = [...shuffled].sort((a, b) => a.order - b.order).map(item => item.id);
    return makeBase(chapterId, template, level, skill, prompt, {
      type: 'order',
      choices: shuffled.map(({ order: _order, ...rest }) => rest),
      answer: answers,
      answerText: orderedLabels.join(' → '),
      ...details
    });
  }

  function compareChoice(chapterId, template, level, skill, prompt, left, right, details = {}) {
    const correct = left > right ? '>' : left < right ? '<' : '=';
    return singleChoice(chapterId, template, level, skill, prompt, correct, ['>', '<', '='].filter(sign => sign !== correct), details);
  }

  function visualChoice(chapterId, template, level, skill, prompt, options, details = {}) {
    return choiceQ(chapterId, template, level, skill, prompt, options.map(option => ({
      label: option.label,
      html: option.html,
      correct: Boolean(option.correct)
    })), details);
  }

  // ---------------------------------------------------------------------------
  // 1. 分类与整理
  // ---------------------------------------------------------------------------
  const COLOR_POOL = [
    { name: '红色', value: '#FF8B73' },
    { name: '蓝色', value: '#8CC6F7' },
    { name: '黄色', value: '#FFD45C' }
  ];
  const SHAPE_POOL = [
    { key: 'circle', name: '圆形' },
    { key: 'square', name: '正方形' },
    { key: 'triangle', name: '三角形' }
  ];

  function classifySet(counts) {
    const items = [];
    COLOR_POOL.forEach((color, colorIndex) => {
      SHAPE_POOL.forEach((shape, shapeIndex) => {
        const count = counts[colorIndex]?.[shapeIndex] || 0;
        for (let i = 0; i < count; i += 1) items.push({ shape: shape.key, color: color.value, colorIndex, shapeIndex });
      });
    });
    return shuffle(items);
  }

  const classifyGenerators = [
    {
      level: 1,
      make() {
        const counts = [[2, 1, 1], [1, 2, 0], [1, 0, 1]];
        const items = classifySet(counts);
        const colorIndex = randomInt(0, 2);
        const answer = items.filter(item => item.colorIndex === colorIndex).length;
        return inputQ('classify', 'count-by-color', 1, '按给定标准分类', `把下面的图形按颜色分类，${COLOR_POOL[colorIndex].name}图形有几个？`, answer, {
          unit: '个',
          visual: V.renderClassifyCards(items),
          hint: '只找同一种颜色的图形，数过的可以在心里做个小标记。',
          explanation: `按颜色逐一分：${COLOR_POOL.map((color, index) => `${color.name}${items.filter(item => item.colorIndex === index).length}个`).join('、')}。所以${COLOR_POOL[colorIndex].name}图形有 ${answer} 个。`
        });
      }
    },
    {
      level: 1,
      make() {
        const counts = [[2, 1, 1], [1, 2, 0], [1, 0, 1]];
        const items = classifySet(counts);
        const shapeIndex = randomInt(0, 2);
        const answer = items.filter(item => item.shapeIndex === shapeIndex).length;
        return inputQ('classify', 'count-by-shape', 1, '按给定标准分类', `把下面的图形按形状分类，${SHAPE_POOL[shapeIndex].name}有几个？`, answer, {
          unit: '个',
          visual: V.renderClassifyCards(items),
          hint: '先看形状，不管颜色，只数同一种形状。',
          explanation: `按形状逐一分：${SHAPE_POOL.map((shape, index) => `${shape.name}${items.filter(item => item.shapeIndex === index).length}个`).join('、')}。所以${SHAPE_POOL[shapeIndex].name}有 ${answer} 个。`
        });
      }
    },
    {
      level: 1,
      make() {
        return singleChoice('classify', 'choose-standard', 1, '自选分类标准', '要把一组图形分类，下面哪种说法最合适？', '可以按颜色分，也可以按形状分', ['只能按颜色分', '只能按形状分', '想怎么放就怎么放，不需要标准'], {
          hint: '分类前要先确定一个标准；同一组物品可以有不同的分类标准。',
          explanation: '分类要先确定标准。同一组图形既可以按颜色分，也可以按形状分，还可以按其他标准分；标准不同，分类结果可能不同。'
        });
      }
    },
    {
      level: 2,
      make() {
        return singleChoice('classify', 'standard-result', 2, '分类标准与结果', '同一组图形，按颜色分和按形状分，分出的组数一定相同吗？', '不一定相同', ['一定相同', '一定不同', '不能分类'], {
          hint: '如果颜色的种类和形状的种类不一样多，分出的组数会怎样？',
          explanation: '分类标准不同，分出的组数不一定相同。例如只有红、蓝两种颜色但有圆形、正方形、三角形三种形状，按颜色分2组，按形状分3组。'
        });
      }
    },
    {
      level: 2,
      make() {
        const counts = [[2, 2, 0], [1, 1, 1], [0, 2, 1]];
        const items = classifySet(counts);
        const red = items.filter(item => item.colorIndex === 0);
        const shapes = new Set(red.map(item => item.shapeIndex));
        const answer = shapes.size;
        return inputQ('classify', 'layered-classification', 2, '逐层分类', '先按颜色分类，再把红色图形按形状分类。红色图形一共分成几类？', answer, {
          unit: '类',
          visual: V.renderClassifyCards(items),
          hint: '先找出所有红色图形，再看它们有几种不同的形状。',
          explanation: `先找出红色图形：${red.map(item => SHAPE_POOL[item.shapeIndex].name).join('、')}。按形状可以分成 ${answer} 类。`
        });
      }
    },
    {
      level: 2,
      make() {
        const items = [
          { label: '红色圆形', shape: 'circle', color: '#FF8B73', correct: true },
          { label: '蓝色圆形', shape: 'circle', color: '#8CC6F7', correct: true },
          { label: '红色正方形', shape: 'square', color: '#FF8B73', correct: false },
          { label: '黄色三角形', shape: 'triangle', color: '#FFD45C', correct: false }
        ];
        return multiChoice('classify', 'same-shape-group', 2, '按形状分类', '按形状分类，下面哪些图形应该放在同一组？', items.map(item => ({
          label: item.label,
          html: V.renderClassifyCards([{ shape: item.shape, color: item.color }]),
          correct: item.correct
        })), {
          hint: '题目要求按“形状”分，颜色不同不影响它们是不是同一组。',
          explanation: '按形状分类时只看形状，不看颜色。红色圆形和蓝色圆形都是圆形，应该放在同一组；正方形和三角形分别属于另外的组。'
        });
      }
    },
    {
      level: 3,
      make() {
        const counts = [[2, 1, 0], [1, 2, 1], [1, 0, 2]];
        const items = classifySet(counts);
        const rows = COLOR_POOL.map((color, index) => [color.name, `${items.filter(item => item.colorIndex === index).length}个`]);
        const total = items.length;
        return inputQ('classify', 'simple-table-total', 3, '简单统计表', '把分类结果整理在表中，一共有多少个图形？', total, {
          unit: '个',
          visual: `${V.renderClassifyCards(items)}${V.renderSimpleTable(['颜色', '个数'], rows, '按颜色分类的简单统计表')}`,
          hint: '把统计表中各类的个数合起来；也可以用总个数减去每类个数来检查。',
          explanation: `统计表中三类图形分别有 ${rows.map(row => row[1]).join('、')}，合起来是 ${total} 个。分类后总数不变。`
        });
      }
    },
    {
      level: 3,
      make() {
        const red = randomInt(3, 5);
        const blue = randomInt(2, 4);
        const total = red + blue;
        const circle = randomInt(2, Math.min(4, total - 2));
        const square = randomInt(1, Math.min(3, total - circle - 1));
        const triangle = total - circle - square;
        return inputQ('classify', 'same-total-different-standard', 3, '分类标准与总数', `同一组图形，按颜色分得到红色 ${red} 个、蓝色 ${blue} 个；按形状分得到圆形 ${circle} 个、正方形 ${square} 个、三角形 ${triangle} 个。这组图形一共有多少个？`, red + blue, {
          unit: '个',
          hint: '不管按什么标准分类，物品的总数不会改变。',
          explanation: `按颜色分：${red} + ${blue} = ${red + blue}（个）；按形状分：${circle} + ${square} + ${triangle} = ${red + blue}（个）。分类标准不同，总数不变。`
        });
      }
    }
  ];

  // ---------------------------------------------------------------------------
  // 2. 1～6的表内乘法
  // ---------------------------------------------------------------------------
  const mult16Generators = [
    {
      level: 1,
      make() {
        const a = randomInt(1, 6);
        const b = randomInt(2, 6);
        const product = a * b;
        return inputQ('mult16', 'times-table-16', 1, '2～6的乘法口诀', `${a} × ${b} = ?`, product, {
          hint: `想乘法口诀：${koju(a, b)}。`,
          explanation: `${a} × ${b} 表示 ${a} 个 ${b} 相加，用口诀“${koju(a, b)}”，结果是 ${product}。`
        });
      }
    },
    {
      level: 1,
      make() {
        const a = randomInt(2, 6);
        const b = randomInt(2, 6);
        const correct = `${a} × ${b}`;
        const distractors = [`${a} + ${b}`, `${a} × ${a}`, `${b} + ${b}`].filter(item => item !== correct);
        return singleChoice('mult16', 'meaning-choice-16', 1, '乘法的意义', `${a} 个 ${b} 相加，写成乘法算式是？`, correct, [...new Set(distractors)].slice(0, 3), {
          hint: '“几个几相加”可以用乘法表示。',
          explanation: `${a} 个 ${b} 相加，可以写成 ${a} × ${b} 或 ${b} × ${a}。${correct} 正好表示 ${a} 个 ${b}。`,
          bigOptions: true
        });
      }
    },
    {
      level: 1,
      make() {
        const rows = randomInt(2, 4);
        const cols = randomInt(3, 6);
        return inputQ('mult16', 'array-strawberry-16', 1, '看图列乘法', `每盘有 ${cols} 个草莓，${rows} 盘一共有多少个草莓？`, rows * cols, {
          unit: '个',
          visual: V.renderArray(rows, cols, '🍓'),
          hint: '每盘同样多，就是求几个几相加。',
          explanation: `有 ${rows} 盘，每盘 ${cols} 个，就是 ${rows} 个 ${cols}，用乘法：${rows} × ${cols} = ${rows * cols}（个）。`
        });
      }
    },
    {
      level: 2,
      make() {
        const a = randomInt(2, 6);
        const b = randomInt(2, 6);
        const product = a * b;
        return inputQ('mult16', 'missing-factor-16', 2, '逆向思考乘法', `□ × ${b} = ${product}，□里应填几？`, a, {
          hint: `想乘法口诀：几和 ${b} 相乘得 ${product}？`,
          explanation: `根据口诀“${koju(a, b)}”，${a} × ${b} = ${product}，所以 □ 里填 ${a}。`
        });
      }
    },
    {
      level: 2,
      make() {
        const a = randomInt(2, 6);
        const b = randomInt(2, 6);
        const product = a * b;
        if (Math.random() < 0.5) {
          const c = randomInt(2, 12);
          return inputQ('mult16', 'mul-add-16', 2, '乘加', `${a} × ${b} + ${c} = ?`, product + c, {
            hint: '先算乘法，再把乘得的积加上后面的数。',
            explanation: `先算 ${a} × ${b} = ${product}，再算 ${product} + ${c} = ${product + c}。`
          });
        }
        const c = randomInt(2, Math.min(12, product - 1));
        return inputQ('mult16', 'mul-add-16', 2, '乘减', `${a} × ${b} - ${c} = ?`, product - c, {
          hint: '先算乘法，再用乘得的积减去后面的数。',
          explanation: `先算 ${a} × ${b} = ${product}，再算 ${product} - ${c} = ${product - c}。`
        });
      }
    },
    {
      level: 2,
      make() {
        let a = randomInt(2, 6);
        let b = randomInt(2, 6);
        let c = randomInt(2, 6);
        let d = randomInt(2, 6);
        while (a * b === c * d && a === c && b === d) {
          c = randomInt(2, 6);
          d = randomInt(2, 6);
        }
        const left = a * b;
        const right = c * d;
        const prompt = `${a} × ${b}  ○  ${c} × ${d}`;
        const correct = left > right ? '>' : left < right ? '<' : '=';
        return singleChoice('mult16', 'compare-products-16', 2, '比较积的大小', prompt, correct, ['>', '<', '='].filter(sign => sign !== correct), {
          hint: '先分别算出两边的积，再比较。',
          explanation: `${a} × ${b} = ${left}，${c} × ${d} = ${right}，所以填“${correct}”。`,
          bigOptions: true
        });
      }
    },
    {
      level: 3,
      make() {
        if (Math.random() < 0.5) {
          const a = randomInt(2, 6);
          const b = randomInt(2, 6);
          const correct = `${a} × ${b}`;
          const distractors = [...new Set([`${a} + ${b}`, `${a} - ${b}`, `${b} - ${a}`, `${a} + ${b} + 1`].filter(item => item !== correct))].slice(0, 3);
          return singleChoice('mult16', 'choose-operation', 3, '选择加法或乘法', `每盘有 ${a} 个苹果，${b} 盘一共有多少个苹果？用哪种算式解决？`, correct, distractors, {
            hint: '每盘同样多，求几个几相加，用乘法。',
            explanation: `每盘有 ${a} 个，${b} 盘就是 ${b} 个 ${a} 相加，用乘法：${a} × ${b}。`,
            bigOptions: true
          });
        }
        const a = randomInt(3, 6);
        const b = randomInt(2, 6);
        const correct = `${a} + ${b}`;
        const distractors = [...new Set([`${a} × ${b}`, `${a} - ${b}`, `${b} - ${a}`, `${a} + ${b} + 1`].filter(item => item !== correct))].slice(0, 3);
        return singleChoice('mult16', 'choose-operation', 3, '选择加法或乘法', `盘子里原来有 ${a} 个苹果，妈妈又放进 ${b} 个。现在一共有多少个苹果？用哪种算式解决？`, correct, distractors, {
          hint: '两次放进的苹果数量不一定相同，是把两部分合起来，用加法。',
          explanation: `原来有 ${a} 个，又放进 ${b} 个，把两部分合起来用加法：${a} + ${b}。不是几个相同加数，所以不用乘法。`,
          bigOptions: true
        });
      }
    },
    {
      level: 3,
      make() {
        const a = randomInt(3, 6);
        const b = randomInt(2, 6);
        const c = randomInt(2, 8);
        return inputQ('mult16', 'box-plus-extra-16', 3, '乘加解决问题', `每盒彩笔有 ${a} 支，买了 ${b} 盒，又单独买了 ${c} 支。一共买了多少支彩笔？`, a * b + c, {
          unit: '支',
          hint: `先求 ${b} 盒一共有多少支，再加上单独买的 ${c} 支。`,
          explanation: `${b} 盒彩笔有 ${a} × ${b} = ${a * b}（支），再加上单独买的 ${c} 支：${a * b} + ${c} = ${a * b + c}（支）。`
        });
      }
    }
  ];

  // ---------------------------------------------------------------------------
  // 3. 1～6的表内除法
  // ---------------------------------------------------------------------------
  const div16Generators = [
    {
      level: 1,
      make() {
        const divisor = randomInt(2, 6);
        const per = randomInt(2, 6);
        const total = divisor * per;
        return inputQ('div16', 'equal-share-16', 1, '平均分', `把 ${total} 个苹果平均放进 ${divisor} 个盘子，每个盘子放几个？`, per, {
          unit: '个',
          hint: `把总数平均分成 ${divisor} 份，求每份是多少，用除法。`,
          explanation: `${total} 个苹果平均分成 ${divisor} 份：${total} ÷ ${divisor} = ${per}（个），所以每盘放 ${per} 个。`
        });
      }
    },
    {
      level: 1,
      make() {
        const divisor = randomInt(2, 6);
        const quotient = randomInt(2, 6);
        const dividend = divisor * quotient;
        return inputQ('div16', 'division-table-16', 1, '用2～6口诀求商', `${dividend} ÷ ${divisor} = ?`, quotient, {
          hint: `想：${divisor} 和几相乘得 ${dividend}？`,
          explanation: `想乘法口诀“${koju(divisor, quotient)}”，因为 ${divisor} × ${quotient} = ${dividend}，所以 ${dividend} ÷ ${divisor} = ${quotient}。`
        });
      }
    },
    {
      level: 1,
      make() {
        const divisor = randomInt(2, 6);
        const quotient = randomInt(2, 6);
        const total = divisor * quotient;
        return singleChoice('div16', 'division-meaning-16', 1, '除法的意义', `把 ${total} 个苹果平均分成 ${divisor} 份，求每份有几个。下面哪道算式正确？`, `${total} ÷ ${divisor}`, [`${total} - ${divisor}`, `${total} × ${divisor}`, `${divisor} ÷ ${total}`], {
          hint: '“平均分成几份，求每份是多少”用除法。',
          explanation: `把 ${total} 个苹果平均分成 ${divisor} 份，求每份几个，列式为 ${total} ÷ ${divisor} = ${quotient}（个）。`,
          bigOptions: true
        });
      }
    },
    {
      level: 2,
      make() {
        const divisor = randomInt(2, 6);
        const quotient = randomInt(2, 6);
        const dividend = divisor * quotient;
        return inputQ('div16', 'missing-dividend-16', 2, '乘除互逆', `□ ÷ ${divisor} = ${quotient}，□里应填几？`, dividend, {
          hint: '被除数 = 除数 × 商。',
          explanation: `被除数 = 除数 × 商：${divisor} × ${quotient} = ${dividend}，所以 □ 里填 ${dividend}。`
        });
      }
    },
    {
      level: 2,
      make() {
        const quotient = randomInt(2, 6);
        const divisor = randomInt(2, 6);
        const dividend = divisor * quotient;
        return inputQ('div16', 'missing-divisor-16', 2, '乘除互逆', `${dividend} ÷ □ = ${quotient}，□里应填几？`, divisor, {
          hint: '除数 = 被除数 ÷ 商。',
          explanation: `因为 ${divisor} × ${quotient} = ${dividend}，所以 ${dividend} ÷ ${quotient} = ${divisor}，□ 里填 ${divisor}。`
        });
      }
    },
    {
      level: 2,
      make() {
        const per = randomInt(2, 6);
        const groups = randomInt(2, 6);
        const total = per * groups;
        return inputQ('div16', 'pack-groups-16', 2, '按每份数分', `有 ${total} 颗星星，每 ${per} 颗装一袋，可以装几袋？`, groups, {
          unit: '袋',
          visual: V.renderArray(groups, per, '⭐'),
          hint: `求 ${total} 里面有几个 ${per}，用除法。`,
          explanation: `${total} 颗星星，每 ${per} 颗装一袋，就是求 ${total} 里面有几个 ${per}：${total} ÷ ${per} = ${groups}（袋）。`
        });
      }
    },
    {
      level: 3,
      make() {
        const per = randomInt(2, 6);
        const groups = randomInt(2, 6);
        const total = per * groups;
        return inputQ('div16', 'teams-16', 3, '除法解决问题', `有 ${total} 名同学，每 ${per} 人分成一组，可以分成几组？`, groups, {
          unit: '组',
          hint: `求 ${total} 里面有几个 ${per}，用除法。`,
          explanation: `${total} 名同学，每 ${per} 人一组，求能分成几组：${total} ÷ ${per} = ${groups}（组）。`
        });
      }
    },
    {
      level: 3,
      make() {
        const divisor = randomInt(2, 6);
        const quotient = randomInt(2, 6);
        const total = divisor * quotient;
        const phrase = koju(divisor, quotient);
        const wrongPool = [
          koju(divisor, quotient === 6 ? quotient - 1 : quotient + 1),
          koju(divisor === 6 ? divisor - 1 : divisor + 1, quotient),
          koju(divisor, quotient === 2 ? 3 : quotient - 1)
        ];
        return singleChoice('div16', 'which-koju-16', 3, '用口诀求商', `把 ${total} 个物品平均分成 ${divisor} 份，每份 ${quotient} 个。计算 ${total} ÷ ${divisor} 时，应该想哪句乘法口诀？`, phrase, [...new Set(wrongPool)].slice(0, 3), {
          hint: '除法想乘法：除数 × 商 = 被除数。',
          explanation: `因为 ${divisor} × ${quotient} = ${total}，计算 ${total} ÷ ${divisor} 时想口诀“${phrase}”，商是 ${quotient}。`,
          bigOptions: true
        });
      }
    }
  ];

  // ---------------------------------------------------------------------------
  // 4. 校园小导游
  // ---------------------------------------------------------------------------
  const guideGenerators = [
    {
      level: 1,
      make() {
        const items = [
          { prompt: '早晨，小明面向太阳站立，他的前面是东方，后面是（ ）方。', correct: '西', wrong: ['东', '南', '北'], explanation: '早晨太阳从东方升起，面向太阳就是面向东，后面与东相对，是西方。' },
          { prompt: '早晨，小红面向太阳站立，她的左面是（ ）方。', correct: '北', wrong: ['南', '东', '西'], explanation: '早晨面向东方时，后面是西，左面是北，右面是南。' },
          { prompt: '早晨，小刚面向太阳站立，他的右面是（ ）方。', correct: '南', wrong: ['北', '东', '西'], explanation: '早晨面向东方时，后面是西，左面是北，右面是南。' }
        ];
        const item = pick(items);
        return singleChoice('guide', 'sun-direction', 1, '认识东、南、西、北', item.prompt, item.correct, item.wrong, {
          hint: '先确定早晨面向的是东方，再想后面、左面、右面分别是什么方向。',
          explanation: item.explanation
        });
      }
    },
    {
      level: 1,
      make() {
        return singleChoice('guide', 'map-direction-rule', 1, '地图方向', '地图上通常是“上北下南、左西右东”，那么地图的左边表示（ ）方。', '西', ['东', '南', '北'], {
          visual: V.renderCampusMap(),
          hint: '读一读地图上的方向提示：左西右东。',
          explanation: '地图上通常按照上北、下南、左西、右东来画，所以左边表示西方。'
        });
      }
    },
    {
      level: 1,
      make() {
        const pairs = [['东', '西'], ['南', '北'], ['西', '东'], ['北', '南']];
        const [from, answer] = pick(pairs);
        return singleChoice('guide', 'opposite-direction', 1, '辨认相对方向', `${from}的相对方向是（ ）方。`, answer, ['东', '南', '西', '北'].filter(item => item !== answer && item !== from), {
          hint: '东和西相对，南和北相对。',
          explanation: `东与西相对，南与北相对，所以${from}的相对方向是${answer}方。`
        });
      }
    },
    {
      level: 2,
      make() {
        const relations = [
          { from: '教学楼', to: '图书馆', answer: '北' },
          { from: '教学楼', to: '操场', answer: '南' },
          { from: '教学楼', to: '食堂', answer: '西' },
          { from: '教学楼', to: '科技馆', answer: '东' },
          { from: '操场', to: '大门', answer: '南' },
          { from: '食堂', to: '教学楼', answer: '东' },
          { from: '图书馆', to: '教学楼', answer: '南' },
          { from: '科技馆', to: '教学楼', answer: '西' }
        ];
        const relation = pick(relations);
        return singleChoice('guide', 'relative-direction', 2, '看地图辨认方向', `在校园平面图上，${relation.to}在${relation.from}的（ ）面。`, relation.answer, ['东', '南', '西', '北'].filter(item => item !== relation.answer), {
          visual: V.renderCampusMap(),
          hint: '先找到出发点，再看目标在出发点的上、下、左、右哪一边。',
          explanation: `地图上北下南、左西右东。${relation.to}在${relation.from}的${relation.answer}面。`
        });
      }
    },
    {
      level: 2,
      make() {
        const routes = [
          { from: '大门', to: '教学楼', answer: 2, direction: '北' },
          { from: '操场', to: '图书馆', answer: 2, direction: '北' },
          { from: '图书馆', to: '操场', answer: 2, direction: '南' },
          { from: '食堂', to: '科技馆', answer: 2, direction: '东' },
          { from: '科技馆', to: '食堂', answer: 2, direction: '西' }
        ];
        const route = pick(routes);
        return inputQ('guide', 'route-distance', 2, '用方向和格数说路线', `从${route.from}出发，向${route.direction}走几格可以到达${route.to}？`, route.answer, {
          unit: '格',
          visual: V.renderCampusMap(),
          hint: '在图上找到起点，朝指定方向一格一格地数到终点。',
          explanation: `在校园平面图上，从${route.from}向${route.direction}走 ${route.answer} 格到达${route.to}。`
        });
      }
    },
    {
      level: 2,
      make() {
        const routes = [
          { start: '食堂', steps: '先向东走 1 格，再向北走 1 格', end: '图书馆' },
          { start: '图书馆', steps: '先向南走 1 格，再向东走 1 格', end: '科技馆' },
          { start: '大门', steps: '先向北走 2 格，再向西走 1 格', end: '食堂' },
          { start: '科技馆', steps: '先向南走 1 格，再向西走 1 格', end: '操场' }
        ];
        const route = pick(routes);
        return singleChoice('guide', 'route-destination', 2, '按路线找地点', `从${route.start}出发，${route.steps}，会到达哪里？`, route.end, ['图书馆', '科技馆', '食堂', '教学楼', '操场', '大门'].filter(item => item !== route.end), {
          visual: V.renderCampusMap(),
          hint: '先找到起点，再按路线一步一步移动，看看最后落在哪个地点。',
          explanation: `从${route.start}出发，${route.steps}，最后到达${route.end}。`
        });
      }
    },
    {
      level: 3,
      make() {
        const routes = [
          ['向东走 1 格到教学楼', '向北走 1 格到图书馆', '向东走 1 格到科技馆'],
          ['向北走 2 格到教学楼', '向北走 1 格到图书馆', '向东走 1 格到科技馆'],
          ['向东走 1 格到教学楼', '向南走 1 格到操场', '向南走 1 格到大门']
        ];
        const route = pick(routes);
        const start = route[0].includes('向东走 1 格到教学楼') && route[2].includes('大门') ? '食堂' : route[0].includes('向北走 2 格') ? '大门' : '食堂';
        return orderQ('guide', 'route-order', 3, '按顺序描述路线', `从${start}出发，按先后顺序排列小导游的路线。`, route, {
          visual: V.renderCampusMap(),
          hint: '先确定起点，再一段一段走；每走完一段，看看现在到了哪里。',
          explanation: `完整路线是：${start} → ${route.join(' → ')}。`
        });
      }
    },
    {
      level: 3,
      make() {
        const tasks = [
          { start: '大门', steps: ['向北走 1 格到操场', '向北走 1 格到教学楼'], answer: '教学楼' },
          { start: '教学楼', steps: ['向南走 1 格到操场', '向南走 1 格到大门'], answer: '大门' },
          { start: '科技馆', steps: ['向西走 1 格到教学楼', '向北走 1 格到图书馆'], answer: '图书馆' }
        ];
        const task = pick(tasks);
        return singleChoice('guide', 'small-guide', 3, '校园小导游', `小导游从${task.start}出发，${task.steps.join('，再')}。最后到达哪里？`, task.answer, ['图书馆', '科技馆', '教学楼', '食堂', '操场', '大门'].filter(item => item !== task.answer), {
          visual: V.renderCampusMap(),
          hint: '在地图上一格一格地走，别把方向和格数看漏。',
          explanation: `从${task.start}出发，按路线一步一步走，最后到达${task.answer}。`
        });
      }
    }
  ];

  // ---------------------------------------------------------------------------
  // 5. 厘米和米
  // ---------------------------------------------------------------------------
  const lengthGenerators = [
    {
      level: 1,
      make() {
        const items = [
          ['一张课桌高约 70', '厘米', '米'],
          ['一间教室长约 8', '米', '厘米'],
          ['一支铅笔长约 18', '厘米', '米'],
          ['学校跑道一圈长约 200', '米', '厘米'],
          ['数学书的宽约 18', '厘米', '米'],
          ['一张床长约 2', '米', '厘米']
        ];
        const [text, correct, wrong] = pick(items);
        return singleChoice('length', 'unit-choice', 1, '选择长度单位', `${text}（ ）。`, correct, [wrong], {
          hint: '1厘米大约是一个指甲盖的宽度，1米大约有张开双臂那么长。',
          explanation: `结合生活经验，${text}${correct}比较合适。测量较长的物体用“米”，较短的物体用“厘米”。`
        });
      }
    },
    {
      level: 1,
      make() {
        const cm = randomInt(5, 12);
        return inputQ('length', 'ruler-zero', 1, '用厘米尺测量', `一支铅笔的左端对准直尺的 0 刻度，右端对着 ${cm} 厘米刻度。这支铅笔长多少厘米？`, cm, {
          unit: '厘米',
          hint: '从 0 刻度开始量，物体另一端对着几，长度就是几厘米。',
          explanation: `物体左端对准 0 刻度，右端对着 ${cm} 厘米，所以铅笔长 ${cm} 厘米。`
        });
      }
    },
    {
      level: 1,
      make() {
        return visualChoice('length', 'segment-choice', 1, '认识线段', '下面哪条是线段？', [
          { label: '线段', html: V.renderLineChoice('segment'), correct: true },
          { label: '弯曲线', html: V.renderLineChoice('curve'), correct: false },
          { label: '只有一个端点的线', html: V.renderLineChoice('ray'), correct: false }
        ], {
          hint: '线段是直直的，有两个端点，可以量出长度。',
          explanation: '线段有三个特点：直直的、有两个端点、可以量出长度。标着“线段”的图形符合这些特点。'
        });
      }
    },
    {
      level: 2,
      make() {
        const meters = randomInt(1, 4);
        const cm = randomInt(10, 90);
        if (Math.random() < 0.5) {
          return inputQ('length', 'meter-cm-mixed', 2, '厘米和米的换算', `${meters} 米 ${cm} 厘米 = （ ）厘米`, meters * 100 + cm, {
            unit: '厘米',
            hint: '1米 = 100厘米，先把米换成厘米，再加上原来的厘米数。',
            explanation: `${meters} 米 = ${meters * 100} 厘米，再加上 ${cm} 厘米：${meters * 100} + ${cm} = ${meters * 100 + cm}（厘米）。`
          });
        }
        return inputQ('length', 'meter-to-cm', 2, '厘米和米的换算', `${meters} 米 = （ ）厘米`, meters * 100, {
          unit: '厘米',
          hint: '1米 = 100厘米。',
          explanation: `1 米 = 100 厘米，${meters} 米就是 ${meters} 个 100 厘米：${meters} × 100 = ${meters * 100}（厘米）。`
        });
      }
    },
    {
      level: 2,
      make() {
        const meters = randomInt(1, 3);
        const cm = randomInt(80, 290);
        return compareChoice('length', 'compare-length', 2, '比较长度', `${meters} 米  ○  ${cm} 厘米`, meters * 100, cm, {
          hint: '单位不同，先把它们换成相同的单位再比较。',
          explanation: `${meters} 米 = ${meters * 100} 厘米，因为 ${meters * 100} ${meters * 100 > cm ? '>' : meters * 100 < cm ? '<' : '='} ${cm}，所以填“${meters * 100 > cm ? '>' : meters * 100 < cm ? '<' : '='}”。`,
          bigOptions: true
        });
      }
    },
    {
      level: 2,
      make() {
        const sides = randomInt(3, 6);
        return inputQ('length', 'count-segments', 2, '数线段', `下面的图形是由线段围成的，一共有几条线段？`, sides, {
          unit: '条',
          visual: V.renderPolygon(sides, pick(['#FFD45C', '#72D2BB', '#FF9BAA', '#B7A8F5'])),
          hint: '每条直直的边就是一条线段，沿着图形的边数一数。',
          explanation: `这是一个${sides}边形，每条边都是一条线段，一共有 ${sides} 条线段。`
        });
      }
    },
    {
      level: 3,
      make() {
        const meters = randomInt(2, 4);
        const used = randomInt(35, Math.min(120, meters * 100 - 20));
        return inputQ('length', 'ribbon-word', 3, '长度解决问题', `一根彩带长 ${meters} 米，做手工用去 ${used} 厘米。还剩多少厘米？`, meters * 100 - used, {
          unit: '厘米',
          hint: '先把总长度换成厘米，再减去用去的长度。',
          explanation: `${meters} 米 = ${meters * 100} 厘米，还剩 ${meters * 100} - ${used} = ${meters * 100 - used}（厘米）。`
        });
      }
    },
    {
      level: 3,
      make() {
        const cm = randomInt(18, 42);
        const diff = randomInt(5, 14);
        const total = 100 + cm;
        return inputQ('length', 'height-compare', 3, '长度解决问题', `小明身高 1 米 ${cm} 厘米，小红比小明矮 ${diff} 厘米。小红身高多少厘米？`, total - diff, {
          unit: '厘米',
          hint: '先把小明的身高都换成厘米，再减去相差的厘米数。',
          explanation: `小明身高 1 米 ${cm} 厘米 = ${total} 厘米。小红比他矮 ${diff} 厘米：${total} - ${diff} = ${total - diff}（厘米）。`
        });
      }
    }
  ];

  // ---------------------------------------------------------------------------
  // 6. 身体上的尺子
  // ---------------------------------------------------------------------------
  const bodyrulerGenerators = [
    {
      level: 1,
      make() {
        return singleChoice('bodyruler', 'which-body-ruler', 1, '选择身体尺', '用脚一步一步量教室的长，用到的身体尺是（ ）。', '一步', ['一拃', '一庹', '肩宽'], {
          visual: V.renderBodyRuler('bu'),
          hint: '走路时，两只脚之间的距离叫一步。',
          explanation: '用脚一步一步量教室的长，每一步的长度叫“一步”，是常用的身体尺。'
        });
      }
    },
    {
      level: 1,
      make() {
        return singleChoice('bodyruler', 'zha-definition', 1, '认识一拃', '“一拃”是指（ ）。', '张开手，大拇指尖到中指尖的距离', ['两臂平伸，两手之间的长度', '脚尖到脚后跟的长度', '两肩之间的宽度'], {
          visual: V.renderBodyRuler('zha'),
          hint: '伸出一只手，把大拇指和中指尽量张开。',
          explanation: '一拃是张开手时，大拇指尖到中指尖的距离，常用来估测较短物体的长度。'
        });
      }
    },
    {
      level: 1,
      make() {
        return singleChoice('bodyruler', 'tuo-definition', 1, '认识一庹', '“一庹”是指（ ）。', '两臂平伸，两手之间的长度', ['张开手，大拇指尖到中指尖的距离', '走路时两只脚之间的距离', '两肩之间的宽度'], {
          visual: V.renderBodyRuler('tuo'),
          hint: '把两只手臂向两边平平地伸开。',
          explanation: '一庹是两臂平伸时，两只手之间的长度，常用来估测黑板、布匹等较长物体。'
        });
      }
    },
    {
      level: 2,
      make() {
        return singleChoice('bodyruler', 'why-body-results-differ', 2, '体会统一单位的必要性', '小明和小红都用“一拃”量同一张课桌，结果可能不同，最可能的原因是（ ）。', '两人的一拃长度可能不同', ['课桌自己变长或变短了', '一拃不是长度', '课桌不能用手量'], {
          hint: '每个人的手大小不同，一拃的长度也可能不同。',
          explanation: '每个人的手大小不同，一拃的长度可能不同，所以用身体尺量同一物体，结果可能不同。需要精确比较时，要统一用厘米、米等标准单位。'
        });
      }
    },
    {
      level: 2,
      make() {
        return singleChoice('bodyruler', 'choose-for-book', 2, '选择合适的身体尺', '估测数学书封面的长，用下面哪把“身体尺”比较合适？', '一拃', ['一步', '一庹', '一节课的时间'], {
          visual: V.renderBodyRuler('zha'),
          hint: '数学书的长大约是十几厘米，和一拃的长度比较接近。',
          explanation: '数学书封面的长与一拃的长度比较接近，用“一拃”估测比较方便；一步、一庹都太长了。'
        });
      }
    },
    {
      level: 2,
      make() {
        const length = randomInt(4, 6);
        const width = randomInt(2, length - 1);
        return inputQ('bodyruler', 'zha-difference', 2, '用身体尺测量', `用一拃量课桌，长正好量了 ${length} 拃，宽正好量了 ${width} 拃。课桌的长比宽多几拃？`, length - width, {
          unit: '拃',
          hint: '求长比宽多几拃，用长的拃数减去宽的拃数。',
          explanation: `长量了 ${length} 拃，宽量了 ${width} 拃，长比宽多：${length} - ${width} = ${length - width}（拃）。`
        });
      }
    },
    {
      level: 3,
      make() {
        return singleChoice('bodyruler', 'same-object-different-result', 3, '发现测量中的问题', '用同样长的小棒量同一张课桌，小明量得 5 次，小红量得 4 次。最可能的原因是（ ）。', '两人用的小棒长度不同', ['课桌的长度变了', '小棒没有端点', '小红没有认真数'], {
          hint: '测量的物体没有变，结果不同，可能是用来量的“尺子”长度不同。',
          explanation: '同一张课桌长度不变，用同样长的小棒量结果应该相同。两人量得的次数不同，最可能是他们用的小棒长度不同，所以测量前要先统一长度单位。'
        });
      }
    },
    {
      level: 3,
      make() {
        return multiChoice('bodyruler', 'suitable-estimates', 3, '选择合适的估测方法', '下面哪些测量任务适合先用身体上的尺子估一估？', [
          { label: '教室的长，用“步”估一估', correct: true },
          { label: '课桌的宽，用“拃”估一估', correct: true },
          { label: '操场一圈的长，用“步”估一估', correct: true },
          { label: '一张邮票的边长，用“拃”估一估', correct: false }
        ], {
          hint: '先比较物体和身体尺的长度，太短或太长的物体用身体尺不一定合适。',
          explanation: '教室、课桌和操场用步或拃估测比较方便；邮票的边长很短，用一拃误差太大，应该用直尺量。'
        });
      }
    }
  ];

  // ---------------------------------------------------------------------------
  // 7. 7～9的表内乘、除法
  // ---------------------------------------------------------------------------
  const mult79Generators = [
    {
      level: 1,
      make() {
        const a = randomInt(7, 9);
        const b = randomInt(2, 9);
        const product = a * b;
        return inputQ('mult79', 'times-table-79', 1, '7～9的乘法口诀', `${a} × ${b} = ?`, product, {
          hint: `想乘法口诀：${koju(a, b)}。`,
          explanation: `${a} × ${b} 用口诀“${koju(a, b)}”，结果是 ${product}。`
        });
      }
    },
    {
      level: 1,
      make() {
        const divisor = randomInt(7, 9);
        const quotient = randomInt(2, 9);
        const dividend = divisor * quotient;
        return inputQ('mult79', 'division-table-79', 1, '用7～9口诀求商', `${dividend} ÷ ${divisor} = ?`, quotient, {
          hint: `想：${divisor} 和几相乘得 ${dividend}？`,
          explanation: `想口诀“${koju(divisor, quotient)}”，因为 ${divisor} × ${quotient} = ${dividend}，所以 ${dividend} ÷ ${divisor} = ${quotient}。`
        });
      }
    },
    {
      level: 1,
      make() {
        const a = randomInt(7, 9);
        let b = randomInt(2, 9);
        while (b === a) b = randomInt(2, 9);
        const product = a * b;
        const phrase = koju(a, b);
        const correct = `${product} ÷ ${a} = ${b}`;
        const distractors = [`${product} ÷ ${a} = ${a}`, `${product} ÷ ${b} = ${b}`, `${product - 1} ÷ ${a} = ${b}`].filter(item => item !== correct);
        return singleChoice('mult79', 'fact-family-79', 1, '乘除互逆', `根据口诀“${phrase}”，下面哪道除法算式正确？`, correct, [...new Set(distractors)].slice(0, 3), {
          hint: '一句乘法口诀可以写出两道乘法算式和两道除法算式。',
          explanation: `“${phrase}”表示 ${a} × ${b} = ${product}，所以可以写出 ${product} ÷ ${a} = ${b} 和 ${product} ÷ ${b} = ${a}。`,
          bigOptions: true
        });
      }
    },
    {
      level: 2,
      make() {
        const a = randomInt(7, 9);
        const b = randomInt(2, 9);
        const product = a * b;
        if (Math.random() < 0.5) {
          return inputQ('mult79', 'missing-factor-79', 2, '乘除互逆', `□ × ${b} = ${product}，□里应填几？`, a, {
            hint: `想口诀“${koju(a, b)}”。`,
            explanation: `根据“${koju(a, b)}”，${a} × ${b} = ${product}，所以 □ 里填 ${a}。`
          });
        }
        return inputQ('mult79', 'missing-factor-79', 2, '乘除互逆', `${a} × □ = ${product}，□里应填几？`, b, {
          hint: `想口诀“${koju(a, b)}”。`,
          explanation: `根据“${koju(a, b)}”，${a} × ${b} = ${product}，所以 □ 里填 ${b}。`
        });
      }
    },
    {
      level: 2,
      make() {
        const a = randomInt(7, 9);
        const b = randomInt(7, 9);
        const c = randomInt(7, 9);
        const d = randomInt(7, 9);
        const left = a * b;
        const right = c * d;
        const correct = left > right ? '>' : left < right ? '<' : '=';
        return singleChoice('mult79', 'compare-products-79', 2, '比较积的大小', `${a} × ${b}  ○  ${c} × ${d}`, correct, ['>', '<', '='].filter(sign => sign !== correct), {
          hint: '先分别算出两边的积，再比较大小。',
          explanation: `${a} × ${b} = ${left}，${c} × ${d} = ${right}，所以填“${correct}”。`,
          bigOptions: true
        });
      }
    },
    {
      level: 2,
      make() {
        const a = randomInt(7, 9);
        const b = randomInt(4, 9);
        const product = a * b;
        if (Math.random() < 0.5) {
          return inputQ('mult79', 'word-mul-div-79', 2, '表内乘除法解决问题', `每盒有 ${a} 支彩笔，买了 ${b} 盒，一共有多少支彩笔？`, product, {
            unit: '支',
            hint: `求 ${b} 个 ${a} 是多少，用乘法。`,
            explanation: `每盒 ${a} 支，${b} 盒就是 ${b} 个 ${a}：${a} × ${b} = ${product}（支）。`
          });
        }
        return inputQ('mult79', 'word-mul-div-79', 2, '表内乘除法解决问题', `有 ${product} 支彩笔，每盒装 ${a} 支，可以装几盒？`, b, {
          unit: '盒',
          hint: `求 ${product} 里面有几个 ${a}，用除法。`,
          explanation: `求 ${product} 里面有几个 ${a}，用除法：${product} ÷ ${a} = ${b}（盒），想口诀“${koju(a, b)}”。`
        });
      }
    },
    {
      level: 3,
      make() {
        const a = randomInt(7, 9);
        const b = randomInt(4, 9);
        const c = randomInt(3, 9);
        const answer = a * b + c;
        return inputQ('mult79', 'two-step-79', 3, '乘加解决问题', `有 ${b} 组同学，每组 ${a} 人，又来了 ${c} 人。现在一共有多少人？`, answer, {
          unit: '人',
          hint: `先求 ${b} 组有多少人，再加上又来的 ${c} 人。`,
          explanation: `${b} 组有 ${a} × ${b} = ${a * b}（人），再加上又来的 ${c} 人：${a * b} + ${c} = ${answer}（人）。`
        });
      }
    },
    {
      level: 3,
      make() {
        const a = randomInt(7, 9);
        const b = randomInt(4, 9);
        const product = a * b;
        if (Math.random() < 0.5) {
          return singleChoice('mult79', 'which-expression-79', 3, '选择乘法或除法', `一箱牛奶有 ${a} 盒，${b} 箱一共有多少盒？下面哪道算式可以解决？`, `${a} × ${b}`, [`${a} + ${b}`, `${product} ÷ ${a}`, `${b} - ${a}`], {
            hint: '求几个相同加数的和，用乘法。',
            explanation: `${b} 箱牛奶，每箱 ${a} 盒，求 ${b} 个 ${a} 是多少，用乘法：${a} × ${b}。`,
            bigOptions: true
          });
        }
        return singleChoice('mult79', 'which-expression-79', 3, '选择乘法或除法', `有 ${product} 盒牛奶，每箱 ${a} 盒，一共有几箱？下面哪道算式可以解决？`, `${product} ÷ ${a}`, [`${product} - ${a}`, `${a} × ${b}`, `${product} + ${a}`], {
          hint: '求总数里面有几个每份数，用除法。',
          explanation: `求 ${product} 里面有几个 ${a}，用除法：${product} ÷ ${a} = ${b}（箱）。`,
          bigOptions: true
        });
      }
    }
  ];

  // ---------------------------------------------------------------------------
  // 8. 复习与关联（二上）
  // ---------------------------------------------------------------------------
  const reviewAGenerators = [
    {
      level: 1,
      make() {
        if (Math.random() < 0.5) {
          const a = randomInt(2, 9);
          const b = randomInt(2, 9);
          return inputQ('reviewA', 'mixed-table-review', 1, '表内乘法', `${a} × ${b} = ?`, a * b, {
            hint: `想乘法口诀“${koju(a, b)}”。`,
            explanation: `用口诀“${koju(a, b)}”，${a} × ${b} = ${a * b}。`
          });
        }
        const divisor = randomInt(2, 9);
        const quotient = randomInt(2, 9);
        const dividend = divisor * quotient;
        return inputQ('reviewA', 'mixed-table-review', 1, '表内除法', `${dividend} ÷ ${divisor} = ?`, quotient, {
          hint: `想：${divisor} 和几相乘得 ${dividend}？`,
          explanation: `想口诀“${koju(divisor, quotient)}”，所以 ${dividend} ÷ ${divisor} = ${quotient}。`
        });
      }
    },
    {
      level: 1,
      make() {
        const relations = [
          { from: '教学楼', to: '图书馆', answer: '北' },
          { from: '教学楼', to: '食堂', answer: '西' },
          { from: '教学楼', to: '科技馆', answer: '东' },
          { from: '教学楼', to: '操场', answer: '南' }
        ];
        const relation = pick(relations);
        return singleChoice('reviewA', 'direction-review', 1, '图形的位置', `在校园平面图上，${relation.to}在${relation.from}的（ ）面。`, relation.answer, ['东', '南', '西', '北'].filter(item => item !== relation.answer), {
          visual: V.renderCampusMap(),
          hint: '地图上北下南、左西右东。',
          explanation: `根据地图方向，${relation.to}在${relation.from}的${relation.answer}面。`
        });
      }
    },
    {
      level: 1,
      make() {
        const items = [
          ['一支铅笔长约 18', '厘米', '米'],
          ['教室的门高约 2', '米', '厘米'],
          ['数学书宽约 18', '厘米', '米'],
          ['操场跑道一圈长约 200', '米', '厘米']
        ];
        const [text, correct, wrong] = pick(items);
        return singleChoice('reviewA', 'length-unit-review', 1, '测量与长度单位', `${text}（ ）。`, correct, [wrong], {
          hint: '短物体用厘米，长物体用米；1米 = 100厘米。',
          explanation: `${text}${correct}比较合适。`
        });
      }
    },
    {
      level: 2,
      make() {
        const counts = [[2, 1, 1], [2, 2, 0], [0, 0, 2]];
        const items = classifySet(counts);
        if (Math.random() < 0.5) {
          const answer = items.filter(item => item.shapeIndex === 0 || item.shapeIndex === 1).length;
          return inputQ('reviewA', 'classify-review', 2, '数据分类', '按形状分类，圆形和正方形一共有多少个？', answer, {
            unit: '个',
            visual: V.renderClassifyCards(items),
            hint: '分别数出圆形和正方形的个数，再合起来。',
            explanation: `圆形有 ${items.filter(item => item.shapeIndex === 0).length} 个，正方形有 ${items.filter(item => item.shapeIndex === 1).length} 个，合起来是 ${answer} 个。`
          });
        }
        const answer = items.filter(item => item.colorIndex === 0 || item.colorIndex === 1).length;
        return inputQ('reviewA', 'classify-review', 2, '数据分类', '按颜色分类，红色和蓝色图形一共有多少个？', answer, {
          unit: '个',
          visual: V.renderClassifyCards(items),
          hint: '分别数出红色和蓝色图形的个数，再合起来。',
          explanation: `红色有 ${items.filter(item => item.colorIndex === 0).length} 个，蓝色有 ${items.filter(item => item.colorIndex === 1).length} 个，合起来是 ${answer} 个。`
        });
      }
    },
    {
      level: 2,
      make() {
        return singleChoice('reviewA', 'body-review', 2, '身体上的尺子', '量教室的长，用下面哪把“身体尺”估测比较合适？', '一步', ['一拃', '一庹', '肩宽'], {
          visual: V.renderBodyRuler('bu'),
          hint: '教室比较长，用“步”一步一步量比较方便。',
          explanation: '教室的长比一拃、一庹大得多，用“步”来估测比较合适。'
        });
      }
    },
    {
      level: 2,
      make() {
        let a;
        let b;
        let c;
        let total;
        do {
          a = randomInt(2, 6);
          b = randomInt(2, 6);
          c = randomInt(2, 6);
          total = a * b;
        } while (total % c !== 0 || total / c > 9);
        return inputQ('reviewA', 'two-step-review', 2, '数量关系', `每盒有 ${a} 支铅笔，买了 ${b} 盒，平均分给 ${c} 个小组。每个小组分到几支？`, total / c, {
          unit: '支',
          hint: '先求一共买了多少支，再平均分给几个小组。',
          explanation: `一共有 ${a} × ${b} = ${total}（支），平均分给 ${c} 个小组：${total} ÷ ${c} = ${total / c}（支）。`
        });
      }
    },
    {
      level: 3,
      make() {
        const route = ['向东走 1 格到教学楼', '向北走 1 格到图书馆', '向东走 1 格到科技馆'];
        return orderQ('reviewA', 'route-order-review', 3, '校园路线', '从食堂出发，按先后顺序排列小导游的路线。', route, {
          visual: V.renderCampusMap(),
          hint: '先找到食堂，再按每一段的方向和格数走。',
          explanation: `完整路线是：食堂 → ${route.join(' → ')}。`
        });
      }
    },
    {
      level: 3,
      make() {
        const groups = randomInt(6, 9);
        const each = randomInt(5, 8);
        const extra = randomInt(2, 8);
        return inputQ('reviewA', 'application-review', 3, '应用提升', `小导游带了 ${groups} 名同学，每人拿 ${each} 张地图，还剩 ${extra} 张备用。一共准备了多少张地图？`, groups * each + extra, {
          unit: '张',
          hint: '先求同学们一共拿了多少张，再加上备用的张数。',
          explanation: `同学们拿了 ${groups} × ${each} = ${groups * each}（张），再加上备用的 ${extra} 张：${groups * each} + ${extra} = ${groups * each + extra}（张）。`
        });
      }
    }
  ];

  // ---------------------------------------------------------------------------
  // 9. 时间在哪里
  // ---------------------------------------------------------------------------
  const timeGenerators = [
    {
      level: 1,
      make() {
        const hour = randomInt(1, 11);
        const minute = pick([0, 5, 15, 20, 30, 40, 45, 50]);
        const correct = `${hour}:${String(minute).padStart(2, '0')}`;
        const otherHours = uniqueNumbers(hour, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], 2);
        const options = [
          { label: correct, correct: true },
          { label: `${otherHours[0]}:${String(minute).padStart(2, '0')}`, correct: false },
          { label: `${hour}:${String((minute + 10) % 60).padStart(2, '0')}`, correct: false }
        ];
        return choiceQ('time', 'read-clock', 1, '认识几时几分', '钟面上现在是几时几分？', options, {
          visual: V.renderClock(hour, minute, '一个需要读出时间的钟面'),
          hint: '先看时针走过几，再看分针从 12 起走了多少小格。',
          explanation: `时针走过 ${hour}，是 ${hour} 时多；分针指向 ${minute} 分的位置，所以是 ${hour} 时 ${minute} 分，写作 ${correct}。`
        });
      }
    },
    {
      level: 1,
      make() {
        if (Math.random() < 0.5) {
          return inputQ('time', 'second-hand', 1, '认识秒', '钟面上，秒针走 1 小格是多少秒？', 1, {
            unit: '秒',
            hint: '秒针走 1 小格的时间是 1 秒。',
            explanation: '钟面上，秒针走 1 小格是 1 秒；走一圈是 60 秒，也就是 1 分。'
          });
        }
        return inputQ('time', 'second-hand', 1, '认识秒', '秒针走一圈，经过多少秒？', 60, {
          unit: '秒',
          hint: '秒针走一圈是 60 小格。',
          explanation: '秒针走 1 小格是 1 秒，走一圈是 60 小格，所以经过 60 秒，也就是 1 分。'
        });
      }
    },
    {
      level: 1,
      make() {
        const items = [
          ['跑 50 米大约用 10', '秒', ['分', '时']],
          ['刷牙大约用 2', '分', ['秒', '时']],
          ['晚上睡觉大约用 9', '时', ['秒', '分']],
          ['系红领巾大约用 20', '秒', ['分', '时']],
          ['吃一顿午饭大约用 20', '分', ['秒', '时']]
        ];
        const [text, correct, wrong] = pick(items);
        return singleChoice('time', 'time-unit-choice', 1, '选择时间单位', `${text}（ ）。`, correct, wrong, {
          hint: '很短的动作选“秒”，几分钟的事情选“分”，几个小时的事情选“时”。',
          explanation: `结合生活经验，${text}${correct}比较合适。1 时 = 60 分，1 分 = 60 秒。`
        });
      }
    },
    {
      level: 2,
      make() {
        const mode = pick(['min-sec', 'hour-min', 'min-sec-2']);
        if (mode === 'hour-min') {
          return inputQ('time', 'time-unit-relation', 2, '时、分、秒的关系', '1 时 = （ ）分', 60, {
            unit: '分',
            hint: '分针走一圈是 60 分，同时时针走 1 大格。',
            explanation: '分针走一圈是 60 分钟，时针正好走 1 大格，也就是 1 时，所以 1 时 = 60 分。'
          });
        }
        if (mode === 'min-sec-2') {
          const min = randomInt(2, 5);
          return inputQ('time', 'time-unit-relation', 2, '时、分、秒的关系', `${min} 分 = （ ）秒`, min * 60, {
            unit: '秒',
            hint: '1 分 = 60 秒。',
            explanation: `1 分 = 60 秒，${min} 分就是 ${min} 个 60 秒：${min} × 60 = ${min * 60}（秒）。`
          });
        }
        return inputQ('time', 'time-unit-relation', 2, '时、分、秒的关系', '1 分 = （ ）秒', 60, {
          unit: '秒',
          hint: '秒针走一圈是 60 秒，同时分针走 1 小格。',
          explanation: '秒针走一圈是 60 秒，分针正好走 1 小格，也就是 1 分，所以 1 分 = 60 秒。'
        });
      }
    },
    {
      level: 2,
      make() {
        const startHour = randomInt(6, 10);
        const startMin = pick([10, 15, 20, 30, 35, 40]);
        const elapsed = pick([15, 20, 25, 30, 35, 40]);
        const total = startMin + elapsed;
        const endHour = startHour + Math.floor(total / 60);
        const endMin = total % 60;
        const fmt = (h, m) => `${h}:${String(m).padStart(2, '0')}`;
        const start = fmt(startHour, startMin);
        const end = fmt(endHour, endMin);
        return inputQ('time', 'elapsed-time', 2, '经过时间', `小明 ${start} 从家出发，${end} 到达学校。路上用了多少分钟？`, elapsed, {
          unit: '分钟',
          hint: '可以数一数从出发到到达，分针一共走了多少小格。',
          explanation: `从 ${start} 到 ${end}，一共经过 ${elapsed} 分钟。可以先把分钟数相加，满 60 分就向小时进 1。`
        });
      }
    },
    {
      level: 2,
      make() {
        return singleChoice('time', 'describe-clock', 2, '读写时间', '时针刚过 8，分针指向 6。现在是几时几分？', '8时30分', ['6时8分', '8时6分', '9时30分'], {
          hint: '分针指向 6，表示走了 6 个大格，每个大格是 5 分钟。',
          explanation: '时针刚过 8，是 8 时多；分针指向 6，走了 6 个大格，6 × 5 = 30 分，所以是 8 时 30 分。',
          visual: V.renderClock(8, 30, '时针刚过8，分针指向6的钟面')
        });
      }
    },
    {
      level: 3,
      make() {
        const base = pick([
          ['7:30', '7:50', '8:05', '8:20'],
          ['6:30', '7:10', '7:40', '8:15'],
          ['2:20', '2:55', '3:10', '3:35']
        ]);
        return orderQ('time', 'order-times', 3, '时间小书', '把下面的时间按从早到晚的顺序排一排，整理成时间小书。', base, {
          hint: '先比较小时，小时相同的再比较分钟。',
          explanation: `按从早到晚排列是：${base.join(' → ')}。`
        });
      }
    },
    {
      level: 3,
      make() {
        const startHour = randomInt(7, 9);
        const startMin = pick([35, 40, 45, 50]);
        const elapsed = pick([20, 25, 30, 35, 40]);
        const total = startMin + elapsed;
        const endHour = startHour + Math.floor(total / 60);
        const endMin = total % 60;
        const fmt = (h, m) => `${h}:${String(m).padStart(2, '0')}`;
        return inputQ('time', 'time-book-story', 3, '时间故事', `小丽 ${fmt(startHour, startMin)} 开始吃早饭，${fmt(endHour, endMin)} 吃完。她吃早饭用了多少分钟？`, elapsed, {
          unit: '分钟',
          hint: '先算到下一个整点经过多少分钟，再算剩下的分钟。',
          explanation: `从 ${fmt(startHour, startMin)} 到 ${fmt(endHour, endMin)} 一共经过 ${elapsed} 分钟。可以先算到整点的分钟数，再加整点后的分钟数。`
        });
      }
    }
  ];

  // ---------------------------------------------------------------------------
  // 10. 有余数的除法
  // ---------------------------------------------------------------------------
  const remainderGenerators = [
    {
      level: 1,
      make() {
        const divisor = randomInt(3, 8);
        const quotient = randomInt(2, 7);
        const remainder = randomInt(1, divisor - 1);
        const dividend = divisor * quotient + remainder;
        return inputQ('remainder', 'find-quotient', 1, '认识有余数的除法', `${dividend} ÷ ${divisor} = □ …… ${remainder}，商是几？`, quotient, {
          hint: `试商：${divisor} 和几相乘最接近 ${dividend}，并且不超过 ${dividend}？`,
          explanation: `因为 ${divisor} × ${quotient} = ${divisor * quotient}，再加余数 ${remainder} 是 ${dividend}，所以商是 ${quotient}，余数是 ${remainder}。`
        });
      }
    },
    {
      level: 1,
      make() {
        const divisor = randomInt(3, 9);
        const quotient = randomInt(2, 8);
        const remainder = randomInt(1, divisor - 1);
        const dividend = divisor * quotient + remainder;
        return inputQ('remainder', 'find-remainder', 1, '认识余数', `${dividend} ÷ ${divisor} = ${quotient} …… □，余数是几？`, remainder, {
          hint: '先算除数乘商，再用被除数减去这个积。',
          explanation: `${divisor} × ${quotient} = ${divisor * quotient}，${dividend} - ${divisor * quotient} = ${remainder}，所以余数是 ${remainder}。余数 ${remainder} 小于除数 ${divisor}。`
        });
      }
    },
    {
      level: 1,
      make() {
        return singleChoice('remainder', 'remainder-rule', 1, '余数和除数的关系', '在有余数的除法中，余数一定比除数（ ）。', '小', ['大', '相等'], {
          hint: '如果剩下的数量够再分一份，就还能继续分。',
          explanation: '在有余数的除法中，余数必须比除数小，否则还能再分一份。'
        });
      }
    },
    {
      level: 2,
      make() {
        const divisor = randomInt(4, 9);
        const quotient = randomInt(2, 8);
        const remainder = randomInt(1, divisor - 1);
        const dividend = divisor * quotient + remainder;
        return inputQ('remainder', 'find-dividend', 2, '有余数除法的关系', `□ ÷ ${divisor} = ${quotient} …… ${remainder}，□里应填几？`, dividend, {
          hint: '被除数 = 除数 × 商 + 余数。',
          explanation: `${divisor} × ${quotient} = ${divisor * quotient}，再加上余数 ${remainder}：${divisor * quotient} + ${remainder} = ${dividend}，所以 □ 里填 ${dividend}。`
        });
      }
    },
    {
      level: 2,
      make() {
        const divisor = randomInt(4, 9);
        const quotient = randomInt(3, 8);
        const remainder = randomInt(1, divisor - 1);
        const dividend = divisor * quotient + remainder;
        return singleChoice('remainder', 'quotient-position', 2, '除法竖式', `用竖式计算 ${dividend} ÷ ${divisor}，商应该写在被除数的哪一位上面？`, '个位', ['十位', '百位'], {
          hint: '先看被除数的最高位够不够除；如果不够，就看前两位，商写在个位上面。',
          explanation: `${dividend} 的十位上的数比 ${divisor} 小，十位不够除，要把十位和个位合起来一起除，商写在个位上面，结果是 ${quotient}……${remainder}。`
        });
      }
    },
    {
      level: 2,
      make() {
        const capacity = randomInt(4, 8);
        const full = randomInt(3, 6);
        const extra = randomInt(1, capacity - 1);
        const people = full * capacity + extra;
        const boats = full + 1;
        return inputQ('remainder', 'boat-problem', 2, '进一法解决问题', `有 ${people} 人划船，每条船最多坐 ${capacity} 人。至少需要几条船？`, boats, {
          unit: '条',
          hint: '先看能坐满几条船，剩下的人也需要再租一条船。',
          explanation: `${people} ÷ ${capacity} = ${full}（条）…… ${extra}（人）。坐满 ${full} 条船后还剩 ${extra} 人，他们也需要 1 条船，所以至少需要 ${full} + 1 = ${boats}（条）。`
        });
      }
    },
    {
      level: 3,
      make() {
        const price = randomInt(6, 9);
        const money = randomInt(25, 50);
        const count = Math.floor(money / price);
        const rest = money % price;
        return inputQ('remainder', 'buy-books', 3, '去尾法解决问题', `${money} 元买 ${price} 元一本的书，最多能买几本？`, count, {
          unit: '本',
          hint: '用总钱数除以每本书的价钱，商就是最多能买的本数。',
          explanation: `${money} ÷ ${price} = ${count}（本）…… ${rest}（元）。剩下的 ${rest} 元不够再买一本，所以最多能买 ${count} 本。`
        });
      }
    },
    {
      level: 3,
      make() {
        const colors = ['红', '黄', '蓝', '绿'];
        const position = randomInt(11, 26);
        const answer = colors[(position - 1) % 4];
        const q = Math.floor(position / 4);
        const r = position % 4;
        return singleChoice('remainder', 'cycle-colors', 3, '周期问题', `彩灯按红、黄、蓝、绿的顺序不断重复排列，第 ${position} 盏是什么颜色？`, answer, colors.filter(color => color !== answer), {
          hint: '每 4 盏灯为一组，用总数除以 4，看余数是几。',
          explanation: r === 0
            ? `${position} ÷ 4 = ${q}（组），没有余数，对应每组里的最后一盏，是${answer}色。`
            : `${position} ÷ 4 = ${q}（组）…… ${r}（盏）。余数是 ${r}，就对应每组里的第 ${r} 盏，是${answer}色。`,
          bigOptions: true
        });
      }
    }
  ];

  // ---------------------------------------------------------------------------
  // 11. 数量间的乘除关系
  // ---------------------------------------------------------------------------
  const ratioGenerators = [
    {
      level: 1,
      make() {
        const base = randomInt(2, 4);
        const times = randomInt(2, 4);
        const total = base * times;
        return inputQ('ratio', 'recognize-times', 1, '倍的认识', `第一行有 ${base} 个星星，第二行有 ${total} 个星星。第二行的个数是第一行的几倍？`, times, {
          unit: '倍',
          visual: V.renderRatioDots(base, total, '⭐'),
          hint: '把第一行的个数看作 1 份，看看第二行有这样的几份。',
          explanation: `第一行有 ${base} 个，看作 1 份；第二行有 ${total} 个，每 ${base} 个一份，正好有 ${times} 份，所以第二行是第一行的 ${times} 倍。`
        });
      }
    },
    {
      level: 1,
      make() {
        const base = randomInt(3, 5);
        const times = randomInt(2, 4);
        const total = base * times;
        return inputQ('ratio', 'find-times-division', 1, '求一个数是另一个数的几倍', `有 ${total} 个苹果，${base} 个梨。苹果的个数是梨的几倍？`, times, {
          unit: '倍',
          visual: V.renderRatioDots(base, total, '🍎'),
          hint: `把梨的 ${base} 个看作 1 份，求 ${total} 里面有几个 ${base}，用除法。`,
          explanation: `把 ${base} 个梨看作 1 份，苹果有 ${total} 个，${total} ÷ ${base} = ${times}，所以苹果的个数是梨的 ${times} 倍。`
        });
      }
    },
    {
      level: 1,
      make() {
        const base = randomInt(2, 6);
        const times = randomInt(2, 4);
        const total = base * times;
        return inputQ('ratio', 'find-total-times', 1, '求一个数的几倍是多少', `第一行摆 ${base} 个圆片，第二行摆的个数是第一行的 ${times} 倍。第二行摆多少个？`, total, {
          unit: '个',
          visual: V.renderRatioDots(base, total, '🔵'),
          hint: `第二行是第一行的 ${times} 倍，就是摆 ${times} 个 ${base}。`,
          explanation: `把第一行的 ${base} 个看作 1 份，第二行有这样的 ${times} 份：${base} × ${times} = ${total}（个）。`
        });
      }
    },
    {
      level: 2,
      make() {
        const base = randomInt(2, 6);
        const times = randomInt(2, 4);
        const total = base * times;
        return inputQ('ratio', 'find-base-division', 2, '已知几倍求原数', `一个数的 ${times} 倍是 ${total}，这个数是多少？`, base, {
          hint: `已知一个数的 ${times} 倍是 ${total}，求这个数，用除法。`,
          explanation: `把要求的数看作 1 份，它的 ${times} 倍是 ${total}，所以 ${total} ÷ ${times} = ${base}。`
        });
      }
    },
    {
      level: 2,
      make() {
        const base = randomInt(2, 5);
        const times = randomInt(2, 4);
        const black = base * times;
        const total = base + black;
        return inputQ('ratio', 'two-step-total', 2, '连续两问', `有 ${base} 只白兔，黑兔的只数是白兔的 ${times} 倍。黑兔和白兔一共有多少只？`, total, {
          unit: '只',
          visual: V.renderRatioDots(base, black, '🐰'),
          hint: `先求黑兔有多少只，再和白兔合起来。`,
          explanation: `黑兔有 ${base} × ${times} = ${black}（只），黑兔和白兔一共有 ${black} + ${base} = ${total}（只）。`
        });
      }
    },
    {
      level: 2,
      make() {
        const base = randomInt(2, 6);
        const times = randomInt(2, 4);
        const total = base * times;
        return singleChoice('ratio', 'choose-question', 2, '根据条件提问题', `白兔有 ${base} 只，黑兔有 ${total} 只。下面哪个问题可以用 ${total} ÷ ${base} 解决？`, '黑兔的只数是白兔的几倍？', ['黑兔比白兔多几只？', '黑兔和白兔一共有几只？', '黑兔比白兔少几只？'], {
          hint: '求一个数是另一个数的几倍，用除法。',
          explanation: `求黑兔的只数是白兔的几倍，就是求 ${total} 里面有几个 ${base}，用 ${total} ÷ ${base} = ${times}。`
        });
      }
    },
    {
      level: 3,
      make() {
        const base = randomInt(3, 6);
        const times = randomInt(2, 4);
        return singleChoice('ratio', 'choose-condition', 3, '根据问题补条件', '要求“红花有多少朵”，已知黄花有 5 朵。下面补充哪个条件后，可以用乘法解决？', '红花的朵数是黄花的 3 倍', ['红花比黄花少 2 朵', '黄花比红花少 2 朵', '红花和黄花一共有 8 朵'], {
          hint: '求一个数的几倍是多少，用乘法。',
          explanation: '补充“红花的朵数是黄花的 3 倍”后，红花就是 3 个 5 朵，可以用 5 × 3 解决。其他条件需要用加法或减法。'
        });
      }
    },
    {
      level: 3,
      make() {
        const base = randomInt(4, 6);
        const times = randomInt(3, 4);
        const extra = randomInt(2, 8);
        const answer = base * times + extra;
        return inputQ('ratio', 'ratio-two-step', 3, '数量间乘除关系综合应用', `小华有 ${base} 张邮票，小林的邮票张数是小华的 ${times} 倍，小明的邮票比小林多 ${extra} 张。小明有多少张邮票？`, answer, {
          unit: '张',
          hint: '先求小林有多少张，再求小明比小林多几张。',
          explanation: `小林有 ${base} × ${times} = ${base * times}（张），小明比小林多 ${extra} 张：${base * times} + ${extra} = ${answer}（张）。`
        });
      }
    }
  ];

  // ---------------------------------------------------------------------------
  // 12. 万以内数的认识
  // ---------------------------------------------------------------------------
  const placevalueGenerators = [
    {
      level: 1,
      make() {
        const thousands = randomInt(0, 9);
        let hundreds = randomInt(0, 9);
        let tens = randomInt(0, 9);
        let ones = randomInt(0, 9);
        if (thousands + hundreds + tens + ones === 0) ones = 5;
        const number = thousands * 1000 + hundreds * 100 + tens * 10 + ones;
        const parts = [];
        if (thousands) parts.push(`${thousands}个千`);
        if (hundreds) parts.push(`${hundreds}个百`);
        if (tens) parts.push(`${tens}个十`);
        if (ones) parts.push(`${ones}个一`);
        return inputQ('placevalue', 'number-composition', 1, '数的组成', `由${parts.join('、')}组成的数是多少？`, number, {
          visual: V.renderPlaceValueBlocks(thousands, hundreds, tens, ones),
          hint: '把千位、百位、十位、个位上的数分别写出来，没有计数单位的数位要写 0。',
          explanation: `千位是 ${thousands}，百位是 ${hundreds}，十位是 ${tens}，个位是 ${ones}，合起来写作 ${number}。`
        });
      }
    },
    {
      level: 1,
      make() {
        const items = [
          { prompt: '从右边起，第三位是（ ）位。', correct: '百位', wrong: ['千位', '十位', '万位'], explanation: '数位顺序表从右往左依次是个位、十位、百位、千位、万位，所以第三位是百位。' },
          { prompt: '万位的右边一位是（ ）位。', correct: '千位', wrong: ['百位', '十位', '个位'], explanation: '数位顺序表从右往左是：个、十、百、千、万，所以万位的右边一位是千位。' },
          { prompt: '10 个一千是（ ）。', correct: '10000', wrong: ['1000', '100', '100000'], explanation: '每相邻两个计数单位之间的进率是10，10个一千是一万，也就是10000。' },
          { prompt: '9999 添上 1 是（ ）。', correct: '10000', wrong: ['1000', '9998', '10001'], explanation: '9999的个位添1满十，连续进位，最后得到10000，也就是一万。' }
        ];
        const item = pick(items);
        return singleChoice('placevalue', 'place-order', 1, '数位顺序表', item.prompt, item.correct, item.wrong, {
          hint: '从右边起依次是个位、十位、百位、千位、万位；相邻计数单位的进率是10。',
          explanation: item.explanation
        });
      }
    },
    {
      level: 1,
      make() {
        const pairs = [
          [4060, '四千零六十'],
          [3502, '三千五百零二'],
          [5008, '五千零八'],
          [2080, '二千零八十'],
          [8009, '八千零九'],
          [7002, '七千零二']
        ];
        const [number, chinese] = pick(pairs);
        return inputQ('placevalue', 'read-to-write', 1, '写数', `“${chinese}”写作（ ）。`, number, {
          hint: '先想每个数位上是几，没有计数单位的数位要写 0。',
          explanation: `“${chinese}”写作 ${number}。中间的 0 不能漏写。`
        });
      }
    },
    {
      level: 2,
      make() {
        const pairs = [
          [2306, '二千三百零六', ['二千三百六', '二千零三百零六']],
          [4800, '四千八百', ['四千零八', '四千八百零']],
          [6050, '六千零五十', ['六千五十', '六千零五']],
          [9004, '九千零四', ['九千四', '九千零零四']],
          [3170, '三千一百七十', ['三千零一百七十', '三千一百七']],
          [1028, '一千零二十八', ['一千二十八', '一千零二百八十']]
        ];
        const [number, chinese, wrong] = pick(pairs);
        return singleChoice('placevalue', 'read-number-choice', 2, '读数', `“${number}”读作（ ）。`, chinese, wrong, {
          hint: '从高位读起，中间有一个 0 或连续几个 0，只读一个“零”；末尾的 0 不读。',
          explanation: `${number} 从高位读起，读作“${chinese}”。中间的 0 不能漏读，末尾的 0 不读。`
        });
      }
    },
    {
      level: 2,
      make() {
        const pairs = [
          [999, 1000],
          [4050, 4500],
          [6208, 6280],
          [3009, 3090],
          [789, 798],
          [5005, 5050],
          [7090, 7900]
        ];
        const [left, right] = pick(pairs);
        const correct = left > right ? '>' : left < right ? '<' : '=';
        return singleChoice('placevalue', 'compare-numbers', 2, '比较数的大小', `${left}  ○  ${right}`, correct, ['>', '<', '='].filter(sign => sign !== correct), {
          hint: '先比位数，位数多的数大；位数相同，从最高位开始逐位比较。',
          explanation: `从最高位开始比较，${left} ${correct} ${right}，所以填“${correct}”。`,
          bigOptions: true
        });
      }
    },
    {
      level: 2,
      make() {
        const thousands = randomInt(1, 9);
        const hundreds = randomInt(0, 9);
        const tens = randomInt(0, 9);
        const ones = randomInt(0, 9);
        const number = thousands * 1000 + hundreds * 100 + tens * 10 + ones;
        return inputQ('placevalue', 'read-abacus', 2, '认识算盘', '算盘上表示的数是多少？', number, {
          visual: V.renderAbacus(thousands, hundreds, tens, ones),
          hint: '算盘上一颗上珠表示5，一颗下珠表示1；先看千位，再看百位、十位、个位。',
          explanation: `千位有 ${thousands}，百位有 ${hundreds}，十位有 ${tens}，个位有 ${ones}，所以算盘上的数是 ${number}。`
        });
      }
    },
    {
      level: 2,
      make() {
        const items = [
          ['600 + 700', 1300],
          ['2500 - 800', 1700],
          ['900 + 600', 1500],
          ['4000 - 1200', 2800],
          ['3200 + 900', 4100],
          ['8000 - 3000', 5000]
        ];
        const [expr, answer] = pick(items);
        return inputQ('placevalue', 'simple-large-addsub', 2, '万以内的简单加减法', `${expr} = ?`, answer, {
          hint: '可以先把 0 前面的数相加减，再在末尾添上相应的 0。',
          explanation: `按数位计算：${expr} = ${answer}。也可以想成几个百或几个千相加减。`
        });
      }
    },
    {
      level: 3,
      make() {
        const items = [
          { prompt: '999 添上 1 是多少？', answer: 1000, hint: '个位 9 加 1 满十，要向十位进 1，继续想下去。', explanation: '999 的个位添 1 满十，向十位进1；十位也满十，再向百位进1；百位也满十，得到 1000。' },
          { prompt: '9999 添上 1 是多少？', answer: 10000, hint: '连续进位，个位、十位、百位、千位都会满十。', explanation: '9999 添 1，连续进位，最后得到 10000，也就是一万。' },
          { prompt: '10000 去掉 1 是多少？', answer: 9999, hint: '从一万里面去掉1，得到最大的四位数。', explanation: '10000 - 1 = 9999，9999 是最大的四位数。' }
        ];
        const item = pick(items);
        return inputQ('placevalue', 'rollover', 3, '计数单位的进率', item.prompt, item.answer, {
          hint: item.hint,
          explanation: item.explanation
        });
      }
    },
    {
      level: 3,
      make() {
        const items = [
          { prompt: '一台电视 2988 元，大约是多少元？', correct: '3000元', wrong: ['2000元', '4000元'] },
          { prompt: '一本故事书 398 页，大约是多少页？', correct: '400页', wrong: ['300页', '500页'] },
          { prompt: '一台冰箱 1898 元，大约是多少元？', correct: '2000元', wrong: ['1000元', '3000元'] },
          { prompt: '学校有 603 人，大约是多少人？', correct: '600人', wrong: ['500人', '700人'] }
        ];
        const item = pick(items);
        return singleChoice('placevalue', 'approximate-number', 3, '近似数', item.prompt, item.correct, item.wrong, {
          hint: '看这个数最接近哪个整百数或整千数。',
          explanation: `${item.prompt.replace('大约是多少元？', '').replace('大约是多少页？', '').replace('大约是多少人？', '')}最接近 ${item.correct.replace('元', '').replace('页', '').replace('人', '')}，所以大约是 ${item.correct}。`
        });
      }
    }
  ];

  // ---------------------------------------------------------------------------
  // 13. 万以内的加法和减法
  // ---------------------------------------------------------------------------
  function makeAddOneCarry() {
    const aH = randomInt(1, 4);
    const bH = randomInt(1, Math.min(4, 8 - aH));
    const aT = randomInt(1, 4);
    const bT = randomInt(1, 8 - aT);
    const aO = randomInt(5, 9);
    const bO = randomInt(10 - aO, 9);
    const a = aH * 100 + aT * 10 + aO;
    const b = bH * 100 + bT * 10 + bO;
    return { a, b, answer: a + b };
  }

  function makeAddContinuousCarry() {
    const aH = randomInt(1, 4);
    const bH = randomInt(1, Math.min(4, 8 - aH));
    const aT = randomInt(5, 8);
    const bT = randomInt(10 - aT, 9);
    const aO = randomInt(5, 9);
    const bO = randomInt(10 - aO, 9);
    const a = aH * 100 + aT * 10 + aO;
    const b = bH * 100 + bT * 10 + bO;
    return { a, b, answer: a + b };
  }

  function makeSubOneBorrow() {
    const aH = randomInt(3, 8);
    const bH = randomInt(1, aH - 1);
    const aT = randomInt(2, 8);
    const bT = randomInt(0, aT - 1);
    const aO = randomInt(1, 7);
    const bO = randomInt(aO + 1, 9);
    const a = aH * 100 + aT * 10 + aO;
    const b = bH * 100 + bT * 10 + bO;
    return { a, b, answer: a - b };
  }

  function makeSubContinuousBorrow() {
    const aH = randomInt(4, 8);
    const bH = randomInt(1, aH - 2);
    const aT = randomInt(1, 7);
    const bT = randomInt(aT, 9);
    const aO = randomInt(1, 7);
    const bO = randomInt(aO + 1, 9);
    const a = aH * 100 + aT * 10 + aO;
    const b = bH * 100 + bT * 10 + bO;
    return { a, b, answer: a - b };
  }

  function makeSubMiddleZero() {
    const aH = randomInt(3, 8);
    const bH = randomInt(1, aH - 2);
    const aO = randomInt(1, 8);
    const bO = randomInt(aO + 1, 9);
    const bT = randomInt(1, 9);
    const a = aH * 100 + aO;
    const b = bH * 100 + bT * 10 + bO;
    return { a, b, answer: a - b };
  }

  const addsubBigGenerators = [
    {
      level: 1,
      make() {
        const { a, b, answer } = makeAddOneCarry();
        return inputQ('addsubBig', 'add-one-carry', 1, '万以内的加法（一次进位）', `${a} + ${b} = ?`, answer, {
          visual: V.renderVerticalMath(a, b, '+'),
          hint: '相同数位对齐，从个位加起；个位满十，向十位进1。',
          explanation: `个位相加满十，向十位进1；十位相加不满十，百位相加也不满十，结果是 ${answer}。`
        });
      }
    },
    {
      level: 1,
      make() {
        const { a, b, answer } = makeSubOneBorrow();
        return inputQ('addsubBig', 'sub-one-borrow', 1, '万以内的减法（一次退位）', `${a} - ${b} = ?`, answer, {
          visual: V.renderVerticalMath(a, b, '−'),
          hint: '相同数位对齐，从个位减起；个位不够减，从十位退1当10。',
          explanation: `个位不够减，从十位退1当10；十位退1后仍够减，不需要再向百位退位，结果是 ${answer}。`
        });
      }
    },
    {
      level: 2,
      make() {
        const { a, b, answer } = makeAddContinuousCarry();
        return inputQ('addsubBig', 'add-continuous-carry', 2, '万以内的加法（连续进位）', `${a} + ${b} = ?`, answer, {
          visual: V.renderVerticalMath(a, b, '+'),
          hint: '个位满十向十位进1；十位相加再加进位的1又满十，继续向百位进1。',
          explanation: `个位满十向十位进1；十位相加再加1又满十，向百位进1；百位别忘了加上进位的1，结果是 ${answer}。`
        });
      }
    },
    {
      level: 2,
      make() {
        const { a, b, answer } = makeSubContinuousBorrow();
        return inputQ('addsubBig', 'sub-continuous-borrow', 2, '万以内的减法（连续退位）', `${a} - ${b} = ?`, answer, {
          visual: V.renderVerticalMath(a, b, '−'),
          hint: '个位不够减，向十位借1；十位退1后仍不够减，再向百位借1。',
          explanation: `个位不够减，向十位退1；十位退1后仍不够减，再向百位退1当10。连续退位后结果是 ${answer}。`
        });
      }
    },
    {
      level: 2,
      make() {
        const { a, b, answer } = makeSubMiddleZero();
        return inputQ('addsubBig', 'sub-middle-zero', 2, '被减数中间有0的退位', `${a} - ${b} = ?`, answer, {
          visual: V.renderVerticalMath(a, b, '−'),
          hint: '个位不够减，十位是0，要先向百位借1，再从十位退1给个位。',
          explanation: `个位不够减，十位是0，先向百位借1当10；十位再退1给个位，十位剩9。按数位计算，结果是 ${answer}。`
        });
      }
    },
    {
      level: 2,
      make() {
        const a = randomInt(120, 450);
        const b = randomInt(110, 450);
        const sum = a + b;
        if (Math.random() < 0.5) {
          return inputQ('addsubBig', 'missing-addend', 2, '加法各部分间关系', `□ + ${b} = ${sum}，□里应填几？`, a, {
            hint: '一个加数 = 和 - 另一个加数。',
            explanation: `根据“一个加数 = 和 - 另一个加数”，${sum} - ${b} = ${a}，所以 □ 里填 ${a}。`
          });
        }
        return inputQ('addsubBig', 'missing-addend', 2, '加法各部分间关系', `${a} + □ = ${sum}，□里应填几？`, b, {
          hint: '一个加数 = 和 - 另一个加数。',
          explanation: `根据“一个加数 = 和 - 另一个加数”，${sum} - ${a} = ${b}，所以 □ 里填 ${b}。`
        });
      }
    },
    {
      level: 2,
      make() {
        const a = randomInt(320, 920);
        const b = randomInt(120, a - 120);
        const diff = a - b;
        if (Math.random() < 0.5) {
          return inputQ('addsubBig', 'missing-subtrahend', 2, '减法各部分间关系', `${a} - □ = ${diff}，□里应填几？`, b, {
            hint: '减数 = 被减数 - 差。',
            explanation: `根据“减数 = 被减数 - 差”，${a} - ${diff} = ${b}，所以 □ 里填 ${b}。`
          });
        }
        return inputQ('addsubBig', 'missing-subtrahend', 2, '减法各部分间关系', `□ - ${b} = ${diff}，□里应填几？`, a, {
          hint: '被减数 = 差 + 减数。',
          explanation: `根据“被减数 = 差 + 减数”，${diff} + ${b} = ${a}，所以 □ 里填 ${a}。`
        });
      }
    },
    {
      level: 3,
      make() {
        const a = randomInt(120, 480);
        const b = randomInt(110, 480);
        const sum = a + b;
        const correct = `${sum} - ${b} = ${a}`;
        const distractors = [...new Set([
          `${sum} + ${b} = ${a}`,
          `${a} - ${b} = ${sum}`,
          `${sum} + ${a} = ${b}`,
          `${a} + ${b} = ${sum + 1}`
        ].filter(item => item !== correct))].slice(0, 3);
        return singleChoice('addsubBig', 'check-addition', 3, '加法验算', `计算 ${a} + ${b} = ${sum} 后，下面哪种验算方法正确？`, correct, distractors, {
          hint: '加法可以用“和 - 一个加数 = 另一个加数”来验算。',
          explanation: `根据加法各部分间的关系，交换加数再算，或者用“和 - 一个加数 = 另一个加数”验算。${sum} - ${b} = ${a} 是正确的验算方法。`,
          bigOptions: true
        });
      }
    },
    {
      level: 3,
      make() {
        const items = [
          { prompt: '一台电风扇 298 元，一件衣服 198 元，买这两件商品大约需要准备多少元？', correct: '500元', wrong: ['400元', '600元'], explanation: '298 接近 300，198 接近 200，300 + 200 = 500，所以大约需要 500 元。' },
          { prompt: '一本书 402 页，另一本书 297 页，两本书大约一共有多少页？', correct: '700页', wrong: ['600页', '800页'], explanation: '402 接近 400，297 接近 300，400 + 300 = 700，所以大约一共有 700 页。' },
          { prompt: '图书馆有 603 本书，借走 298 本，大约还剩多少本？', correct: '300本', wrong: ['200本', '400本'], explanation: '603 接近 600，298 接近 300，600 - 300 = 300，所以大约还剩 300 本。' },
          { prompt: '商店有 812 个气球，卖出 395 个，大约还剩多少个？', correct: '400个', wrong: ['300个', '500个'], explanation: '812 接近 800，395 接近 400，800 - 400 = 400，所以大约还剩 400 个。' }
        ];
        const item = pick(items);
        return singleChoice('addsubBig', 'estimate-problem', 3, '用加减法估算解决问题', item.prompt, item.correct, item.wrong, {
          hint: '把两个数分别看成最接近的整百数，再算一算。',
          explanation: item.explanation
        });
      }
    },
    {
      level: 3,
      make() {
        const puzzle = V.SUDOKU_PUZZLE;
        const solution = V.SUDOKU_SOLUTION;
        const blanks = [];
        puzzle.forEach((row, r) => row.forEach((value, c) => {
          if (value === 0) blanks.push([r, c]);
        }));
        const [row, col] = pick(blanks);
        return inputQ('addsubBig', 'sudoku-4x4', 3, '数独游戏', '四宫数独中，问号处应填几？', solution[row][col], {
          visual: V.renderSudoku4x4(puzzle, row, col),
          hint: '每行、每列和每个 2×2 方格里都要有 1～4，而且不能重复。',
          explanation: `每行、每列和每个 2×2 方格里都要有 1～4 且不重复。观察问号所在的行、列和方格，排除已有数字后，问号处只能填 ${solution[row][col]}。`
        });
      }
    }
  ];

  // ---------------------------------------------------------------------------
  // 14. 数学连环画
  // ---------------------------------------------------------------------------
  const comicGenerators = [
    {
      level: 1,
      make() {
        const red = randomInt(3, 6);
        const blue = randomInt(2, 5);
        const gift = randomInt(1, Math.min(2, red - 1));
        const panels = [
          { icon: '🎈', text: `我有 ${red} 个红气球` },
          { icon: '🎈', text: `又拿来 ${blue} 个蓝气球` },
          { icon: '🎁', text: `送给小红 ${gift} 个红气球` }
        ];
        return inputQ('comic', 'comic-original-total', 1, '从连环画中提取信息', '小明在送气球之前，一共有几个气球？', red + blue, {
          unit: '个',
          visual: V.renderComicPanels(panels),
          hint: '问题问的是“送之前”的总数，只需要前两格的信息。',
          explanation: `送之前有 ${red} 个红气球和 ${blue} 个蓝气球，一共 ${red} + ${blue} = ${red + blue}（个）。“送给小红”发生在求总数之后，不用减。`
        });
      }
    },
    {
      level: 1,
      make() {
        const a = randomInt(5, 9);
        const b = randomInt(2, 6);
        const panels = [
          { icon: '🍎', text: `盘里有 ${a} 个苹果` },
          { icon: '🍎', text: `妈妈又放进 ${b} 个` },
          { icon: '❓', text: '现在有多少个苹果？' }
        ];
        return singleChoice('comic', 'comic-choose-equation', 1, '为连环画选算式', '下面哪个算式能解决连环画里的问题？', `${a} + ${b}`, [`${a} - ${b}`, `${a} × ${b}`, `${a} ÷ ${b}`], {
          visual: V.renderComicPanels(panels),
          hint: '把原来的和又放进的合起来，用加法。',
          explanation: `原来有 ${a} 个，又放进 ${b} 个，求现在一共有多少个，用加法：${a} + ${b}。`,
          bigOptions: true
        });
      }
    },
    {
      level: 1,
      make() {
        const start = randomInt(7, 10);
        const ate = randomInt(2, 4);
        const add = randomInt(2, 4);
        const labels = [
          `篮子里有 ${start} 个桃子`,
          `小猴吃了 ${ate} 个桃子`,
          `篮子里还剩 ${start - ate} 个桃子`,
          `妈妈又放进 ${add} 个桃子`
        ];
        return orderQ('comic', 'comic-story-order', 1, '按事情发展排序', '把“小猴摘桃”的连环画按事情发展的顺序排一排。', labels, {
          hint: '先看原来有多少，再看吃掉了多少、还剩多少，最后看又放进了多少。',
          explanation: `事情发展的顺序是：${labels.join(' → ')}。`
        });
      }
    },
    {
      level: 2,
      make() {
        const boxes = randomInt(3, 4);
        const per = randomInt(5, 8);
        const panels = [
          { icon: '✏️', text: `有 ${boxes} 盒铅笔` },
          { icon: '✏️', text: `每盒有 ${per} 支` },
          { icon: '❓', text: '可以提出什么数学问题？' }
        ];
        return singleChoice('comic', 'comic-choose-question', 2, '根据连环画提出问题', '下面哪个问题可以用“每盒的支数 × 盒数”解决？', '一共有多少支铅笔？', ['平均每盒有几支铅笔？', '每支铅笔多少钱？', '还剩多少支铅笔？'], {
          visual: V.renderComicPanels(panels),
          hint: '已知每盒的支数和盒数，求总数，用乘法。',
          explanation: `每盒 ${per} 支，有 ${boxes} 盒，求一共有多少支铅笔，就是求 ${boxes} 个 ${per}，用乘法 ${per} × ${boxes}。`
        });
      }
    },
    {
      level: 2,
      make() {
        const given = randomInt(4, 8);
        const left = randomInt(4, 8);
        const panels = [
          { icon: '🌟', text: '小华有一些贴纸' },
          { icon: '🎁', text: `送给同学 ${given} 张` },
          { icon: '🌟', text: `还剩 ${left} 张` }
        ];
        return singleChoice('comic', 'comic-missing-information', 2, '找到缺少的信息', '要求小华原来有多少张贴纸，应该怎样列式？', `${given} + ${left}`, [`${left} - ${given}`, `${given} × ${left}`, `${left} ÷ ${given}`], {
          visual: V.renderComicPanels(panels),
          hint: '原来的贴纸 = 送出的贴纸 + 还剩的贴纸。',
          explanation: `送出的 ${given} 张和还剩的 ${left} 张合起来就是原来的贴纸数：${given} + ${left}。`,
          bigOptions: true
        });
      }
    },
    {
      level: 2,
      make() {
        const cm = randomInt(5, 12);
        const panels = [
          { icon: '📏', text: '用直尺量彩带' },
          { icon: '0️⃣', text: '左端对准 0 刻度' },
          { icon: '📏', text: `右端对着 ${cm} 厘米刻度` }
        ];
        return inputQ('comic', 'comic-measure-story', 2, '连环画里的测量', '这条彩带长多少厘米？', cm, {
          unit: '厘米',
          visual: V.renderComicPanels(panels),
          hint: '左端对准 0 刻度，右端对着几厘米，长度就是几厘米。',
          explanation: `彩带左端对准 0 刻度，右端对着 ${cm} 厘米刻度，所以彩带长 ${cm} 厘米。`
        });
      }
    },
    {
      level: 3,
      make() {
        const groups = randomInt(4, 6);
        const each = randomInt(5, 7);
        const extra = randomInt(2, 6);
        const panels = [
          { icon: '🧑‍🤝‍🧑', text: `有 ${groups} 组小朋友` },
          { icon: '🧑‍🤝‍🧑', text: `每组 ${each} 人` },
          { icon: '🚶', text: `又来了 ${extra} 人` }
        ];
        return inputQ('comic', 'comic-two-step', 3, '连环画里的两步问题', '现在一共有多少人？', groups * each + extra, {
          unit: '人',
          visual: V.renderComicPanels(panels),
          hint: '先求原来的小朋友一共有多少人，再加上又来的。',
          explanation: `原来有 ${groups} × ${each} = ${groups * each}（人），再加上又来的 ${extra} 人：${groups * each} + ${extra} = ${groups * each + extra}（人）。`
        });
      }
    },
    {
      level: 3,
      make() {
        return singleChoice('comic', 'comic-match-story', 3, '为算式编故事', '要编一个用 24 ÷ 4 解决的数学故事，下面哪个故事合适？', '24 颗糖平均分给 4 个小朋友，每人分几颗？', ['有 24 颗糖，吃了 4 颗，还剩几颗？', '每人 4 颗糖，4 个小朋友一共几颗？', '有 24 颗糖，又买来 4 颗，一共有几颗？'], {
          visual: V.renderComicPanels([
            { icon: '🍬', text: '有 24 颗糖' },
            { icon: '🧒', text: '平均分给 4 个小朋友' },
            { icon: '❓', text: '每人分几颗？' }
          ]),
          hint: '24 ÷ 4 表示把 24 平均分成 4 份，求每份是多少。',
          explanation: '“24颗糖平均分给4个小朋友，每人分几颗”是平均分问题，用 24 ÷ 4 解决。其他故事分别用减法、乘法或加法。'
        });
      }
    }
  ];

  // ---------------------------------------------------------------------------
  // 15. 复习与关联（二下）
  // ---------------------------------------------------------------------------
  const reviewBGenerators = [
    {
      level: 1,
      make() {
        const startMin = pick([20, 25, 30, 35]);
        const elapsed = pick([20, 25, 30, 35]);
        const total = startMin + elapsed;
        const endHour = 8 + Math.floor(total / 60);
        const endMin = total % 60;
        const fmt = (h, m) => `${h}:${String(m).padStart(2, '0')}`;
        return inputQ('reviewB', 'time-review', 1, '时间在哪里', `从 8:${String(startMin).padStart(2, '0')} 到 ${fmt(endHour, endMin)}，一共经过多少分钟？`, elapsed, {
          unit: '分钟',
          hint: '先算到 9:00 经过多少分钟，再加 9:00 之后的分钟数。',
          explanation: `从 8:${String(startMin).padStart(2, '0')} 到 ${fmt(endHour, endMin)} 一共经过 ${elapsed} 分钟。`
        });
      }
    },
    {
      level: 1,
      make() {
        const divisor = randomInt(3, 8);
        const quotient = randomInt(2, 7);
        const remainder = randomInt(1, divisor - 1);
        const dividend = divisor * quotient + remainder;
        if (Math.random() < 0.5) {
          return inputQ('reviewB', 'remainder-review', 1, '有余数的除法', `${dividend} ÷ ${divisor} = □ …… ${remainder}，商是几？`, quotient, {
            hint: '想除数乘几最接近被除数且不超过它。',
            explanation: `${divisor} × ${quotient} = ${divisor * quotient}，再加 ${remainder} 是 ${dividend}，所以商是 ${quotient}。`
          });
        }
        return inputQ('reviewB', 'remainder-review', 1, '有余数的除法', `${dividend} ÷ ${divisor} = ${quotient} …… □，余数是几？`, remainder, {
          hint: '余数 = 被除数 - 除数 × 商。',
          explanation: `${dividend} - ${divisor} × ${quotient} = ${dividend} - ${divisor * quotient} = ${remainder}，所以余数是 ${remainder}。`
        });
      }
    },
    {
      level: 1,
      make() {
        const base = randomInt(2, 4);
        const times = randomInt(2, 4);
        const total = base * times;
        return inputQ('reviewB', 'ratio-review', 1, '数量间的乘除关系', `第一行有 ${base} 个圆片，第二行有 ${total} 个圆片。第二行是第一行的几倍？`, times, {
          unit: '倍',
          visual: V.renderRatioDots(base, total, '🔵'),
          hint: '把第一行看作 1 份，看第二行有这样的几份。',
          explanation: `把 ${base} 个圆片看作 1 份，${total} 里面有 ${times} 个 ${base}，所以第二行是第一行的 ${times} 倍。`
        });
      }
    },
    {
      level: 2,
      make() {
        const thousands = randomInt(1, 9);
        const hundreds = randomInt(0, 9);
        const tens = randomInt(0, 9);
        const ones = randomInt(0, 9);
        const number = thousands * 1000 + hundreds * 100 + tens * 10 + ones;
        return inputQ('reviewB', 'abacus-review', 2, '万以内数的认识', '算盘上表示的数是多少？', number, {
          visual: V.renderAbacus(thousands, hundreds, tens, ones),
          hint: '上珠一颗表示5，下珠一颗表示1；按千、百、十、个位依次读数。',
          explanation: `算盘上从千位到个位分别是 ${thousands}、${hundreds}、${tens}、${ones}，所以这个数是 ${number}。`
        });
      }
    },
    {
      level: 2,
      make() {
        if (Math.random() < 0.5) {
          const { a, b, answer } = makeAddOneCarry();
          return inputQ('reviewB', 'addsub-review', 2, '万以内的加减法', `${a} + ${b} = ?`, answer, {
            visual: V.renderVerticalMath(a, b, '+'),
            hint: '相同数位对齐，从个位加起，满十进1。',
            explanation: `按竖式计算 ${a} + ${b} = ${answer}，注意个位满十向十位进1。`
          });
        }
        const { a, b, answer } = makeSubOneBorrow();
        return inputQ('reviewB', 'addsub-review', 2, '万以内的加减法', `${a} - ${b} = ?`, answer, {
          visual: V.renderVerticalMath(a, b, '−'),
          hint: '相同数位对齐，从个位减起，不够减向前一位借1当10。',
          explanation: `按竖式计算 ${a} - ${b} = ${answer}，个位不够减时向十位借1当10。`
        });
      }
    },
    {
      level: 2,
      make() {
        const items = [
          { prompt: '一台电风扇 298 元，一件衣服 198 元，买这两件商品大约需要多少元？', correct: '500元', wrong: ['400元', '600元'], explanation: '298 接近 300，198 接近 200，300 + 200 = 500，所以大约需要 500 元。' },
          { prompt: '一本故事书 398 页，另一本 297 页，两本书大约一共有多少页？', correct: '700页', wrong: ['600页', '800页'], explanation: '398 接近 400，297 接近 300，400 + 300 = 700，所以大约一共有 700 页。' },
          { prompt: '学校有 603 人，其中 298 人参加合唱，大约还有多少人没有参加？', correct: '300人', wrong: ['200人', '400人'], explanation: '603 接近 600，298 接近 300，600 - 300 = 300，所以大约还有 300 人没有参加。' }
        ];
        const item = pick(items);
        return singleChoice('reviewB', 'estimate-review', 2, '估算解决问题', item.prompt, item.correct, item.wrong, {
          hint: '先把两个数看成最接近的整百数，再计算。',
          explanation: item.explanation
        });
      }
    },
    {
      level: 3,
      make() {
        const boxes = randomInt(4, 7);
        const per = randomInt(6, 8);
        return singleChoice('reviewB', 'comic-review', 3, '数学连环画', `连环画里画了 ${boxes} 盒彩笔，每盒 ${per} 支。下面哪个算式能求出一共有多少支？`, `${boxes} × ${per}`, [`${boxes} + ${per}`, `${per} - ${boxes}`, `${per} ÷ ${boxes}`], {
          visual: V.renderComicPanels([
            { icon: '🖍️', text: `有 ${boxes} 盒彩笔` },
            { icon: '🖍️', text: `每盒 ${per} 支` },
            { icon: '❓', text: '一共有多少支？' }
          ]),
          hint: '求几个相同加数的和，用乘法。',
          explanation: `每盒 ${per} 支，有 ${boxes} 盒，求 ${boxes} 个 ${per} 是多少，用乘法 ${boxes} × ${per}。`,
          bigOptions: true
        });
      }
    },
    {
      level: 3,
      make() {
        const base = randomInt(5, 8);
        const times = randomInt(5, 8);
        const answer = base * times + base;
        return inputQ('reviewB', 'mixed-review', 3, '综合应用', `科技书有 ${base} 本，故事书的本数是科技书的 ${times} 倍。两种书一共有多少本？`, answer, {
          unit: '本',
          hint: '先求故事书有多少本，再把两种书的本数合起来。',
          explanation: `故事书有 ${base} × ${times} = ${base * times}（本），两种书一共有 ${base * times} + ${base} = ${answer}（本）。`
        });
      }
    }
  ];

  const GENERATOR_GROUPS = {
    classify: classifyGenerators,
    mult16: mult16Generators,
    div16: div16Generators,
    guide: guideGenerators,
    length: lengthGenerators,
    bodyruler: bodyrulerGenerators,
    mult79: mult79Generators,
    reviewA: reviewAGenerators,
    time: timeGenerators,
    remainder: remainderGenerators,
    ratio: ratioGenerators,
    placevalue: placevalueGenerators,
    addsubBig: addsubBigGenerators,
    comic: comicGenerators,
    reviewB: reviewBGenerators
  };

  function generateOne(chapterId, levels = [1, 2, 3]) {
    const candidates = GENERATOR_GROUPS[chapterId].filter(group => levels.includes(group.level));
    return pick(candidates).make();
  }

  function generateChapterMission(chapterId, count = 7) {
    const groups = GENERATOR_GROUPS[chapterId];
    const pool = groups.map(group => group.make());
    const byLevel = [1, 2, 3].map(level => shuffle(pool.filter(q => q.level === level)));
    const selected = [];
    const usedTemplates = new Set();
    const take = question => {
      if (question && !usedTemplates.has(question.template)) {
        selected.push(question);
        usedTemplates.add(question.template);
      }
    };
    const quotas = count >= 7 ? [2, 3, 2] : [2, 2, 2];
    [1, 2, 3].forEach((level, index) => {
      byLevel[index].slice(0, quotas[index]).forEach(take);
    });
    shuffle(pool).forEach(take);
    return selected.slice(0, count).sort((a, b) => a.level - b.level || a.template.localeCompare(b.template));
  }

  function generateMixedMission(count, chapterIds, levels = [1, 2]) {
    const result = [];
    const used = new Set();
    let guard = 0;
    while (result.length < count && guard < count * 40) {
      guard += 1;
      const chapterId = pick(chapterIds);
      const question = generateOne(chapterId, levels);
      const key = `${question.chapterId}:${question.template}:${question.prompt}`;
      if (!used.has(key)) {
        used.add(key);
        result.push(question);
      }
    }
    return result;
  }

  function getChapter(chapterId) {
    return CHAPTER_MAP[chapterId];
  }

  window.MathIslandData = {
    EDITION: '2026 现行人教版二年级（2024审定）',
    CHAPTERS,
    CHAPTER_MAP,
    LEVEL_NAMES,
    GENERATOR_GROUPS,
    generateOne,
    generateChapterMission,
    generateMixedMission,
    getChapter,
    randomInt,
    pick,
    shuffle
  };
})();
