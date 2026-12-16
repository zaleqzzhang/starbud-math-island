(function () {
  'use strict';

  const V = window.MathIslandVisuals;

  const CHAPTERS = [
    {
      id: 'addsub',
      semester: 'A',
      no: 1,
      title: '糖果森林',
      subject: '100以内的加法和减法',
      short: '100以内加减法',
      color: '#F17D65',
      soft: '#FFF0E8',
      accent: '#FFD45C',
      tagline: '算对每一步，糖果树就会发芽。',
      skills: ['进位加', '退位减', '连加连减', '比多比少'],
      parentIntro: '这一章把两位数加减法放进具体情境里。孩子不仅要会算，还要能说清“满十进一”和“不够减，借一当十”。',
      parentTip: '用十根小棒捆成一捆，把进位和退位摆出来。先让孩子口述过程，再动笔写竖式；比多比少题先画一条线段图。',
      misconception: '常见错误是忘记进位或退位，或者看到“多”就加、看到“少”就减。请孩子圈出“谁和谁比”。'
    },
    {
      id: 'multiply',
      semester: 'A',
      no: 2,
      title: '泡泡海湾',
      subject: '表内乘法',
      short: '表内乘法',
      color: '#29A7A2',
      soft: '#E7FAF7',
      accent: '#FFD45C',
      tagline: '数清几个几，泡泡就会变成乘法口诀。',
      skills: ['乘法的意义', '2～9口诀', '乘加乘减', '解决问题'],
      parentIntro: '乘法不是提前背口诀，而是把“几个相同加数相加”看得见。孩子要能说出每个数在图中代表什么。',
      parentTip: '先问“几个几”，再让孩子用纽扣或积木摆出阵列。遇到口诀卡住时，回到连加，不要求机械抢答。',
      misconception: '孩子可能把“3个4相加”写成“3+4”。请让孩子边指图边说“3个4”，再写“3×4”或“4×3”。'
    },
    {
      id: 'length',
      semester: 'A',
      no: 3,
      title: '量量峡谷',
      subject: '长度单位',
      short: '长度单位',
      color: '#D99834',
      soft: '#FFF7E3',
      accent: '#62B990',
      tagline: '带上身体尺，去量一量山谷有多宽。',
      skills: ['厘米和米', '单位换算', '认识线段', '长度估测'],
      parentIntro: '长度学习的关键是量感：知道1厘米、1米大约有多长，并能选择合适的单位。',
      parentTip: '先用手比划1厘米、1米，再找身边物体估一估。量长度时提醒孩子把物体一端对准直尺的0刻度。',
      misconception: '孩子容易把“厘米”和“米”混用，或从直尺的1刻度开始量。请让孩子在真实直尺上指出起点和终点。'
    },
    {
      id: 'angles',
      semester: 'A',
      no: 4,
      title: '折角山',
      subject: '角的初步认识',
      short: '角的初步认识',
      color: '#8371DD',
      soft: '#F1EEFF',
      accent: '#FFB45E',
      tagline: '把山折一折，直角和锐角就跳出来啦。',
      skills: ['认识角', '直角', '锐角和钝角', '数角'],
      parentIntro: '二年级先建立角的直观认识：一个顶点、两条边；角的大小与两边张开的大小有关，与边的长短无关。',
      parentTip: '用两根硬纸条和一个图钉做一个活动角，转出锐角、直角、钝角；再拿三角尺上的直角去比一比。',
      misconception: '孩子常以为边越长角越大。请把同一个活动角的两条边剪短，让孩子发现角的大小没有变。'
    },
    {
      id: 'observation',
      semester: 'A',
      no: 5,
      title: '观察小屋',
      subject: '观察物体',
      short: '观察物体',
      color: '#DA7398',
      soft: '#FFF0F6',
      accent: '#70B7E8',
      tagline: '换个位置看一看，秘密就藏在另一边。',
      skills: ['正面观察', '上面观察', '侧面观察', '空间想象'],
      parentIntro: '观察物体重在建立“位置不同，看到的形状可能不同”的空间经验。',
      parentTip: '拿几个相同的方块或纸盒搭一搭，让孩子绕着走一圈，分别画出正面、上面和侧面看到的形状。',
      misconception: '孩子容易把立体图直接当成正面图，或忽略遮挡。请用真实积木，从正前方蹲下来平视观察。'
    },
    {
      id: 'time',
      semester: 'A',
      no: 6,
      title: '时钟小镇',
      subject: '认识时间',
      short: '认识时间',
      color: '#398CD8',
      soft: '#EAF5FF',
      accent: '#FFD15C',
      tagline: '跟着指针跑一圈，把一天安排得刚刚好。',
      skills: ['认识几时几分', '时分关系', '经过时间', '时间顺序'],
      parentIntro: '时间学习要回到真实钟面：时针走过几就是几时多，分针每走1小格是1分。',
      parentTip: '用可以拨动指针的钟表，先读整时、半时，再读5分、5分。计算经过时间时，可以数格子或画时间线。',
      misconception: '孩子常把分针指向6读成6分，而不是30分。请提醒孩子“分针看数字要5个5个数”。'
    },
    {
      id: 'logic',
      semester: 'A',
      no: 7,
      title: '智慧树屋',
      subject: '数学广角：搭配与推理',
      short: '搭配与推理',
      color: '#4FAF69',
      soft: '#ECFAEE',
      accent: '#FF9A76',
      tagline: '不遗漏、不重复，把智慧的钥匙一把把找出来。',
      skills: ['有序搭配', '排列计数', '简单推理', '找规律'],
      parentIntro: '搭配与推理是思维拓展：鼓励孩子用画图、列表、连线等方法，把想法有序地表达出来。',
      parentTip: '准备两堆实物让孩子实际搭配，再用符号记录。推理题可以先画表格，把“不是”的条件打上叉。',
      misconception: '孩子常靠猜，容易重复或遗漏。请让孩子给搭配编号，按固定顺序（先选第一件，再配第二件）逐一列出。'
    },
    {
      id: 'data',
      semester: 'B',
      no: 8,
      title: '数据花园',
      subject: '数据收集整理',
      short: '数据收集整理',
      color: '#CF7049',
      soft: '#FFF2EA',
      accent: '#6DC7A5',
      tagline: '每一朵小花都是一条信息，花园会说话。',
      skills: ['收集数据', '正字记录', '读统计表', '读条形图'],
      parentIntro: '数据单元让孩子经历“提问—收集—记录—整理—回答”的完整过程，而不仅是会数数。',
      parentTip: '调查家里一周吃水果的种类，用画“正”字或打√记录，再一起读图回答“最多、最少、相差多少”。',
      misconception: '孩子读图时可能只看最高柱，忽略单位或图例。请用手指点着横轴和纵轴，说出每个数据表示什么。'
    },
    {
      id: 'division',
      semester: 'B',
      no: 9,
      title: '云朵集市',
      subject: '表内除法',
      short: '表内除法',
      color: '#3B98CB',
      soft: '#EBF8FF',
      accent: '#FF9EB5',
      tagline: '平均分一分，云朵集市就热闹起来。',
      skills: ['平均分', '用口诀求商', '除法解决问题', '乘除联系'],
      parentIntro: '除法从“平均分”出发：每份同样多，求每份多少或能分几份。它与乘法是一对好朋友。',
      parentTip: '用12颗豆子和3个小杯，先让孩子动手平均分，再写出除法算式，并问“用哪句乘法口诀想商？”',
      misconception: '孩子可能把“每份数”和“份数”混淆。请用“每几个一份”和“分成几份”的句式帮助孩子区分。'
    },
    {
      id: 'movement',
      semester: 'B',
      no: 10,
      title: '光影乐园',
      subject: '图形的运动',
      short: '图形的运动',
      color: '#D85F91',
      soft: '#FFF0F7',
      accent: '#FFD15C',
      tagline: '推一推、转一转、折一折，影子也有魔法。',
      skills: ['轴对称图形', '平移', '旋转', '辨认现象'],
      parentIntro: '图形运动帮助孩子从“形状不变、位置或方向改变”的角度观察生活。',
      parentTip: '用推拉窗、门把手、风车和折纸做演示。让孩子用自己的话说“哪里变了，哪里没变”。',
      misconception: '孩子容易把旋转看成平移，或认为平移后方向会改变。请强调：平移时形状、大小、方向都不变。'
    },
    {
      id: 'mixedops',
      semester: 'B',
      no: 11,
      title: '运算工厂',
      subject: '混合运算',
      short: '混合运算',
      color: '#6178D2',
      soft: '#EEF1FF',
      accent: '#FFB454',
      tagline: '排好运算顺序，工厂才能顺利开工。',
      skills: ['先乘除后加减', '小括号', '两步解决问题', '计算顺序'],
      parentIntro: '混合运算的核心是“读懂算式中的运算顺序”，并能说出每一步求的是什么。',
      parentTip: '先让孩子给要先算的部分画横线，再逐步计算。有小括号时，把括号比作“优先通道”。',
      misconception: '孩子常从左往右一律计算，忽略先乘除或括号。请先圈运算符号，再确定第一步。'
    },
    {
      id: 'remainder',
      semester: 'B',
      no: 12,
      title: '余数码头',
      subject: '有余数的除法',
      short: '有余数的除法',
      color: '#279996',
      soft: '#E7FAF8',
      accent: '#FF9E66',
      tagline: '装满一船再出发，剩下的也有自己的名字。',
      skills: ['余数意义', '余数比除数小', '周期问题', '进一法'],
      parentIntro: '有余数的除法让孩子理解“分不完的部分”也有意义，并牢记余数必须比除数小。',
      parentTip: '用17颗豆子每5颗放一盘，看看能放几盘、剩几颗；再问“剩下的2颗还能放一盘吗？”',
      misconception: '孩子可能把余数写得比除数大，或在“至少需要几条船”中忘记余下的人也要一条船。请回到实物分一分。'
    },
    {
      id: 'placevalue',
      semester: 'B',
      no: 13,
      title: '千数星河',
      subject: '万以内数的认识',
      short: '万以内数的认识',
      color: '#6454B8',
      soft: '#F0EEFF',
      accent: '#FFCF5A',
      tagline: '穿过千数星河，把每个数字送回它的数位。',
      skills: ['数位与组成', '读写数', '比较大小', '近似数与整百整千加减'],
      parentIntro: '万以内数把数位扩展到千位，孩子要建立“满十进一”的十进制结构，并会读写、比较和估算。',
      parentTip: '用计数器、小棒捆或数字卡片摆数。读中间有0的数时，让孩子说清楚“哪一位上一个单位也没有”。',
      misconception: '孩子容易漏写中间的0，如把“四千零六十”写成“460”。请用四位数的数位表一格一格填。'
    },
    {
      id: 'mass',
      semester: 'B',
      no: 14,
      title: '量感厨房',
      subject: '克和千克',
      short: '克和千克',
      color: '#C77E37',
      soft: '#FFF4E5',
      accent: '#68BD8E',
      tagline: '掂一掂、称一称，轻重就在手心里。',
      skills: ['认识克', '认识千克', '单位换算', '质量估测'],
      parentIntro: '质量单位学习重在量感：知道1克很轻，1千克大约有多重，并能结合生活经验选单位。',
      parentTip: '走进厨房：先掂一掂鸡蛋、苹果和一袋米，再上秤验证。记住1千克=1000克，但不要求死背。',
      misconception: '孩子常把“克”和“千克”用反，或把1千克想成100克。请用两袋500克的盐直观感受1千克。'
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

  function numericOptions(correct, candidates) {
    return [String(correct), ...uniqueNumbers(Number(correct), candidates).map(String)];
  }

  // ---------------------------------------------------------------------------
  // 1. 100以内的加法和减法
  // ---------------------------------------------------------------------------
  const addsubGenerators = [
    {
      level: 1,
      make() {
        let a = randomInt(23, 48);
        while (a % 10 === 0 || a % 10 === 1) a = randomInt(23, 48);
        const minOnes = 10 - (a % 10);
        let bTens = randomInt(2, Math.max(2, Math.floor((99 - a) / 10)));
        let maxBOnes = Math.min(9, 99 - a - bTens * 10);
        if (maxBOnes < minOnes) {
          bTens -= 1;
          maxBOnes = Math.min(9, 99 - a - bTens * 10);
        }
        const bOnes = randomInt(minOnes, maxBOnes);
        const b = bTens * 10 + bOnes;
        return inputQ('addsub', 'carry-add', 1, '进位加法', `${a} + ${b} = ?`, a + b, {
          hint: '个位相加满十，要向十位进1。',
          explanation: `个位 ${a % 10} + ${b % 10} = ${a % 10 + b % 10}，满十向十位进1；十位 ${Math.floor(a / 10)} + ${Math.floor(b / 10)} + 1 = ${Math.floor(a / 10) + Math.floor(b / 10) + 1}。结果是 ${a + b}。`
        });
      }
    },
    {
      level: 1,
      make() {
        let a = randomInt(42, 94);
        while (a % 10 === 0 || a % 10 === 9) a = randomInt(42, 94);
        const bOnes = randomInt(a % 10 + 1, 9);
        const maxTens = Math.floor((a - 10 - bOnes) / 10);
        const bTens = randomInt(1, Math.max(1, Math.min(4, maxTens)));
        const b = bTens * 10 + bOnes;
        return inputQ('addsub', 'borrow-sub', 1, '退位减法', `${a} - ${b} = ?`, a - b, {
          hint: '个位不够减，从十位借1当10再减。',
          explanation: `个位 ${a % 10} 不够减 ${b % 10}，从十位借1当10：${a % 10 + 10} - ${b % 10} = ${a % 10 + 10 - b % 10}；十位少1后再减。结果是 ${a - b}。`
        });
      }
    },
    {
      level: 1,
      make() {
        const a = randomInt(48, 86);
        const b = randomInt(16, 39);
        return inputQ('addsub', 'book-word', 1, '减法解决问题', `图书角原来有 ${a} 本书，同学们借走 ${b} 本，还剩多少本？`, a - b, {
          unit: '本',
          hint: '从原来的书里去掉借走的，用减法。',
          explanation: `求还剩多少本，用原来的本数减去借走的本数：${a} - ${b} = ${a - b}（本）。`
        });
      }
    },
    {
      level: 2,
      make() {
        const a = randomInt(18, 34);
        const b = randomInt(16, 33);
        const c = randomInt(12, Math.max(13, 96 - a - b));
        const total = a + b + c;
        return inputQ('addsub', 'chain-add', 2, '连加', `${a} + ${b} + ${c} = ?`, total, {
          hint: '从左往右算，先把前两个数相加。',
          explanation: `先算 ${a} + ${b} = ${a + b}，再算 ${a + b} + ${c} = ${total}。连加可以按从左往右的顺序算。`
        });
      }
    },
    {
      level: 2,
      make() {
        const a = randomInt(46, 68);
        const b = randomInt(14, 22);
        const diff = randomInt(7, 17);
        return inputQ('addsub', 'compare-more-less', 2, '比多比少', `小猴摘了 ${a} 个桃，小熊比小猴少摘 ${diff} 个。小熊摘了多少个桃？`, a - diff, {
          unit: '个',
          hint: '小熊比小猴少，求小熊的个数要从大数里去掉相差的部分。',
          explanation: `“小熊比小猴少摘 ${diff} 个”，所以小熊摘了 ${a} - ${diff} = ${a - diff}（个）。求较小数，用减法。`
        });
      }
    },
    {
      level: 2,
      make() {
        const target = randomInt(42, 78);
        const pairs = [
          [`${target + 1} - 1`, target],
          [`${target - 9} + 8`, target - 1],
          [`${target - 12} + 13`, target + 1],
          [`${target + 6} - 7`, target - 1]
        ];
        const correctExpr = pick([`${target - 16} + 16`, `${target + 12} - 12`, `${target - 8} + 8`]);
        const distractors = [
          `${target + 10} - 9`,
          `${target - 10} + 9`,
          `${target + 7} - 6`,
          `${target - 5} + 4`
        ];
        return singleChoice('addsub', 'which-expression', 2, '加减混合', `下面哪道算式的结果是 ${target}？`, correctExpr, shuffle(distractors).slice(0, 3), {
          hint: '可以先估一估，再算一算每道算式。',
          explanation: `分别计算每道算式，只有 ${correctExpr} 的结果是 ${target}。检验时可以用逆运算再算一次。`,
          bigOptions: true
        });
      }
    },
    {
      level: 3,
      make() {
        const start = randomInt(36, 52);
        const off = randomInt(9, 18);
        const on = randomInt(6, 15);
        const answer = start - off + on;
        return inputQ('addsub', 'bus-two-step', 3, '加减混合解决问题', `公交车上原来有 ${start} 人，到站后下车 ${off} 人，又上来 ${on} 人。现在车上有多少人？`, answer, {
          unit: '人',
          hint: '先求下车后还剩多少人，再加上又上来的人数。',
          explanation: `先算下车后：${start} - ${off} = ${start - off}（人）；再算又上来：${start - off} + ${on} = ${answer}（人）。`
        });
      }
    },
    {
      level: 3,
      make() {
        const money = pick([80, 100]);
        const price1 = randomInt(22, 38);
        const price2 = randomInt(16, 27);
        const answer = money - price1 - price2;
        return inputQ('addsub', 'shopping-two-step', 3, '连减解决问题', `小丽带了 ${money} 元，买一本书用了 ${price1} 元，买一个文具盒用了 ${price2} 元。还剩多少元？`, answer, {
          unit: '元',
          hint: '先求一共花了多少钱，也可以连续减两次。',
          explanation: `一共花了 ${price1} + ${price2} = ${price1 + price2}（元），还剩 ${money} - ${price1 + price2} = ${answer}（元）；也可以 ${money} - ${price1} - ${price2} = ${answer}（元）。`
        });
      }
    }
  ];

  // ---------------------------------------------------------------------------
  // 2. 表内乘法
  // ---------------------------------------------------------------------------
  const multiplyGenerators = [
    {
      level: 1,
      make() {
        const a = randomInt(2, 9);
        const b = randomInt(2, 9);
        return inputQ('multiply', 'times-table', 1, '表内乘法', `${a} × ${b} = ?`, a * b, {
          hint: `想一想乘法口诀：${a}${b}${a * b <= 9 ? '得' : ''}${a * b}。`,
          explanation: `${a} × ${b} 表示 ${a} 个 ${b} 相加，用口诀“${a}${b}${a * b <= 9 ? '得' : ''}${a * b}”，结果是 ${a * b}。`
        });
      }
    },
    {
      level: 1,
      make() {
        const a = randomInt(2, 6);
        const b = randomInt(3, 9);
        const correct = `${a} × ${b}`;
        const distractors = [`${a} + ${b}`, `${a} × ${a}`, `${b} + ${b}`, `${a} + ${b} + 1`];
        return singleChoice('multiply', 'meaning-choice', 1, '乘法的意义', `${a} 个 ${b} 相加，写成乘法算式是？`, correct, shuffle([...new Set(distractors)].filter(x => x !== correct)).slice(0, 3), {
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
        return inputQ('multiply', 'array-strawberry', 1, '看图列乘法', `每盘有 ${cols} 个草莓，${rows} 盘一共有多少个草莓？`, rows * cols, {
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
        const a = randomInt(2, 9);
        const b = randomInt(2, 9);
        const product = a * b;
        return inputQ('multiply', 'missing-factor', 2, '逆向思考乘法', `□ × ${b} = ${product}，□里应填几？`, a, {
          hint: `想乘法口诀：几和 ${b} 相乘得 ${product}？`,
          explanation: `根据口诀“${a}${b}${product <= 9 ? '得' : ''}${product}”，${a} × ${b} = ${product}，所以 □ 里填 ${a}。`
        });
      }
    },
    {
      level: 2,
      make() {
        const a = randomInt(2, 9);
        const b = randomInt(2, 9);
        let c = randomInt(2, 9);
        let d = randomInt(2, 9);
        while (a * b === c * d && !(a === c && b === d)) {
          c = randomInt(2, 9);
          d = randomInt(2, 9);
        }
        const left = a * b;
        const right = c * d;
        const prompt = `${a} × ${b}  ○  ${c} × ${d}`;
        const correct = left > right ? '>' : left < right ? '<' : '=';
        return singleChoice('multiply', 'compare-products', 2, '比较积的大小', prompt, correct, ['>', '<', '='].filter(x => x !== correct), {
          hint: '先分别算出两边的积，再比较。',
          explanation: `${a} × ${b} = ${left}，${c} × ${d} = ${right}，因为 ${left} ${correct} ${right}，所以填“${correct}”。`,
          bigOptions: true
        });
      }
    },
    {
      level: 2,
      make() {
        const a = randomInt(3, 8);
        const b = randomInt(3, 8);
        const c = randomInt(4, 12);
        const answer = a * b + c;
        return inputQ('multiply', 'mul-add', 2, '乘加', `${a} × ${b} + ${c} = ?`, answer, {
          hint: '先算乘法，再把乘得的积加上后面的数。',
          explanation: `先算 ${a} × ${b} = ${a * b}，再算 ${a * b} + ${c} = ${answer}。`
        });
      }
    },
    {
      level: 3,
      make() {
        const a = randomInt(4, 8);
        const b = randomInt(3, 7);
        const c = randomInt(2, 6);
        const answer = a * b + c;
        return inputQ('multiply', 'pen-box-word', 3, '乘法解决问题', `每盒彩笔有 ${a} 支，买了 ${b} 盒，又单独买了 ${c} 支。一共买了多少支彩笔？`, answer, {
          unit: '支',
          hint: '先求 ${b} 盒一共有多少支，再加上单独买的 ${c} 支。'.replaceAll('${b}', b).replaceAll('${c}', c),
          explanation: `${b} 盒彩笔有 ${a} × ${b} = ${a * b}（支），再加上单独买的 ${c} 支：${a * b} + ${c} = ${answer}（支）。`
        });
      }
    },
    {
      level: 3,
      make() {
        const a = randomInt(3, 9);
        const b = randomInt(4, 9);
        return inputQ('multiply', 'jump-word', 3, '乘法解决问题', `小兔每次跳 ${a} 格，连续跳了 ${b} 次。它从 0 格开始，最后跳到第几格？`, a * b, {
          unit: '格',
          hint: '每次跳 ${a} 格，跳 ${b} 次就是求 ${b} 个 ${a}。'.replaceAll('${a}', a).replaceAll('${b}', b),
          explanation: `求 ${b} 个 ${a} 是多少，用乘法：${a} × ${b} = ${a * b}（格）。`
        });
      }
    }
  ];

  // ---------------------------------------------------------------------------
  // 3. 长度单位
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
          hint: '想一想：1厘米大约是一个指甲盖的宽度，1米大约有张开双臂那么长。',
          explanation: `结合生活经验，${text}${correct}比较合适。测量较长的物体用“米”，较短的物体用“厘米”。`
        });
      }
    },
    {
      level: 1,
      make() {
        const meters = randomInt(2, 6);
        return inputQ('length', 'meter-to-cm', 1, '米和厘米的换算', `${meters} 米 = （ ）厘米`, meters * 100, {
          unit: '厘米',
          hint: '1米 = 100厘米。',
          explanation: `1米 = 100厘米，${meters} 米就是 ${meters} 个 100 厘米：${meters} × 100 = ${meters * 100}（厘米）。`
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
          explanation: '线段有三个特点：直直的、有两个端点、可以量出长度。第一幅图符合这些特点。'
        });
      }
    },
    {
      level: 2,
      make() {
        const meters = randomInt(1, 3);
        const cm = randomInt(15, 85);
        const answer = meters * 100 + cm;
        return inputQ('length', 'meter-cm-mixed', 2, '长度换算', `${meters} 米 ${cm} 厘米 = （ ）厘米`, answer, {
          unit: '厘米',
          hint: '先把米换成厘米，再加上原来的厘米数。',
          explanation: `${meters} 米 = ${meters * 100} 厘米，再加上 ${cm} 厘米：${meters * 100} + ${cm} = ${answer}（厘米）。`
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
        const meters = randomInt(2, 4);
        const used = randomInt(35, Math.min(120, meters * 100 - 20));
        return inputQ('length', 'ribbon-word', 2, '长度解决问题', `一根彩带长 ${meters} 米，做手工用去 ${used} 厘米。还剩多少厘米？`, meters * 100 - used, {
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
        const answer = total - diff;
        return inputQ('length', 'height-compare', 3, '长度解决问题', `小明身高 1 米 ${cm} 厘米，小红比小明矮 ${diff} 厘米。小红身高多少厘米？`, answer, {
          unit: '厘米',
          hint: '先把小明的身高都换成厘米，再减去相差的厘米数。',
          explanation: `小明身高 1 米 ${cm} 厘米 = ${total} 厘米。小红比他矮 ${diff} 厘米：${total} - ${diff} = ${answer}（厘米）。`
        });
      }
    },
    {
      level: 3,
      make() {
        return multiChoice('length', 'unit-multi', 3, '选择合适的长度单位', '下面哪些物体的长度适合用“米”作单位？', [
          { label: '教室的长', correct: true },
          { label: '学校跑道的长', correct: true },
          { label: '床的长', correct: true },
          { label: '铅笔的长', correct: false },
          { label: '橡皮的长', correct: false }
        ], {
          hint: '较长的物体用“米”，较短的物体用“厘米”。',
          explanation: '教室的长、学校跑道的长和床的长都比较长，适合用“米”；铅笔和橡皮比较短，用“厘米”更合适。'
        });
      }
    }
  ];

  // ---------------------------------------------------------------------------
  // 4. 角的初步认识
  // ---------------------------------------------------------------------------
  const simpleShape = {
    circle: `<svg class="angle-option-svg" viewBox="0 0 150 100" aria-hidden="true"><circle cx="75" cy="50" r="36" fill="#7EB9F2" stroke="#26344D" stroke-width="6"/></svg>`,
    square: `<svg class="angle-option-svg" viewBox="0 0 150 100" aria-hidden="true"><rect x="40" y="18" width="64" height="64" rx="5" fill="#FFD45C" stroke="#26344D" stroke-width="6"/></svg>`,
    rectangle: `<svg class="angle-option-svg" viewBox="0 0 150 100" aria-hidden="true"><rect x="27" y="25" width="96" height="54" rx="5" fill="#FFD45C" stroke="#26344D" stroke-width="6"/></svg>`,
    line: `<svg class="angle-option-svg" viewBox="0 0 150 100" aria-hidden="true"><path d="M30 50h90" stroke="#26344D" stroke-width="7" stroke-linecap="round"/><circle cx="30" cy="50" r="6" fill="#FFD45C" stroke="#26344D" stroke-width="3"/><circle cx="120" cy="50" r="6" fill="#FFD45C" stroke="#26344D" stroke-width="3"/></svg>`,
    rightTriangle: `<svg class="angle-option-svg" viewBox="0 0 150 110" aria-hidden="true"><path d="M35 82V28h72Z" fill="#72D2BB" stroke="#26344D" stroke-width="6" stroke-linejoin="round"/><path d="M35 66h16V82" fill="none" stroke="#FF6E5B" stroke-width="4"/></svg>`
  };

  const anglesGenerators = [
    {
      level: 1,
      make() {
        return visualChoice('angles', 'which-is-angle', 1, '认识角', '下面哪个图形是一个角？', [
          { label: '角', html: V.renderAngle('acute', '由同一个顶点引出的两条边组成的图形'), correct: true },
          { label: '圆', html: simpleShape.circle, correct: false },
          { label: '正方形', html: simpleShape.square, correct: false }
        ], {
          hint: '角有一个顶点和两条边。',
          explanation: '角由一个顶点和从顶点引出的两条边组成。只有标着“角”的图形正好有一个顶点和两条边。'
        });
      }
    },
    {
      level: 1,
      make() {
        const type = pick(['acute', 'right', 'obtuse']);
        const name = { acute: '锐角', right: '直角', obtuse: '钝角' }[type];
        return visualChoice('angles', 'classify-angle', 1, '认识锐角、直角和钝角', '这是一个什么角？', [
          { label: '锐角', correct: type === 'acute' },
          { label: '直角', correct: type === 'right' },
          { label: '钝角', correct: type === 'obtuse' }
        ], {
          visual: V.renderAngle(type, '一个等待分类的角'),
          hint: '和三角尺上的直角比一比：比直角小是锐角，比直角大是钝角。',
          explanation: `比直角小的角是锐角，等于直角的是直角，比直角大（但小于平角）的是钝角。这个角是${name}。`
        });
      }
    },
    {
      level: 1,
      make() {
        const sides = randomInt(3, 6);
        return inputQ('angles', 'polygon-angles', 1, '数角', `下面这个图形一共有几个角？`, sides, {
          unit: '个',
          visual: V.renderPolygon(sides, pick(['#FFD45C', '#72D2BB', '#FF9BAA', '#B7A8F5'])),
          hint: '从每个顶点出发，看看一共能找到几个角。',
          explanation: `这是一个${sides}边形，每个顶点处都有一个角，一共有 ${sides} 个角。`
        });
      }
    },
    {
      level: 2,
      make() {
        return singleChoice('angles', 'set-square', 2, '认识直角', '一副三角尺上，最大的角是什么角？', '直角', ['锐角', '钝角'], {
          hint: '拿出三角尺看一看，每个三角尺上都有一个最大的角。',
          explanation: '三角尺上最大的角是直角，另外两个角都是锐角。可以用三角尺上的直角去判断其他角是不是直角。'
        });
      }
    },
    {
      level: 2,
      make() {
        return singleChoice('angles', 'combine-angles', 2, '角的大小', '一个直角和一个锐角拼在一起，形成的是什么角？', '钝角', ['锐角', '直角'], {
          hint: '直角是 90°，锐角比 90° 小；拼起来会比直角大。',
          explanation: '直角和一个锐角拼成的角比直角大、比平角小，所以是钝角。'
        });
      }
    },
    {
      level: 2,
      make() {
        return visualChoice('angles', 'find-right-angle', 2, '辨认直角', '下面哪个角是直角？', [
          { label: '锐角', html: V.renderAngle('acute', '选项一'), correct: false },
          { label: '直角', html: V.renderAngle('right', '选项二'), correct: true },
          { label: '钝角', html: V.renderAngle('obtuse', '选项三'), correct: false }
        ], {
          hint: '用三角尺上的直角比一比，两条边正好重合的就是直角。',
          explanation: '标着“直角”的图形，两条边正好和三角尺直角的两条边重合，所以它是直角。'
        });
      }
    },
    {
      level: 3,
      make() {
        const options = [
          { hour: 3, type: '直角', answer: '直角' },
          { hour: 5, type: '钝角', answer: '钝角' },
          { hour: 1, type: '锐角', answer: '锐角' }
        ];
        const chosen = pick(options);
        return singleChoice('angles', 'clock-angle', 3, '生活中的角', `钟面上 ${chosen.hour} 时整，时针和分针形成的角是什么角？`, chosen.answer, ['锐角', '直角', '钝角'].filter(item => item !== chosen.answer), {
          visual: V.renderClock(chosen.hour, 0, `${chosen.hour}时整的钟面`),
          hint: '先看两根针张开的程度，再和直角比一比。',
          explanation: `${chosen.hour} 时整时，分针指向 12，时针指向 ${chosen.hour}。两根针形成的角是${chosen.answer}。`
        });
      }
    },
    {
      level: 3,
      make() {
        return multiChoice('angles', 'right-angle-shapes', 3, '寻找直角', '下面哪些图形中能找到直角？', [
          { label: '长方形', html: simpleShape.rectangle, correct: true },
          { label: '直角三角形', html: simpleShape.rightTriangle, correct: true },
          { label: '圆', html: simpleShape.circle, correct: false },
          { label: '一条线段', html: simpleShape.line, correct: false }
        ], {
          hint: '长方形和直角三角形里都藏着直角，用三角尺比一比。',
          explanation: '长方形有四个直角，直角三角形有一个直角；圆和一条线段中没有角。'
        });
      }
    }
  ];

  // ---------------------------------------------------------------------------
  // 5. 观察物体
  // ---------------------------------------------------------------------------
  const observationGenerators = [
    {
      level: 1,
      make() {
        return singleChoice('observation', 'ball-top-view', 1, '从上面观察', '从上面看一个皮球，看到的形状是（ ）。', '圆形', ['正方形', '长方形'], {
          visual: V.renderMassItem('⚽', '一个皮球'),
          hint: '想一想皮球从各个方向看过去的样子。',
          explanation: '皮球是球体，从上面、正面或侧面看，看到的都是圆形。'
        });
      }
    },
    {
      level: 1,
      make() {
        return visualChoice('observation', 'row-front-view', 1, '正面观察', '把 3 个正方体排成一排，从正面看，看到的是哪个图形？', [
          { label: '3个正方形排成一排', html: V.renderFlatCubes(['111'], '#FFD45C'), correct: true },
          { label: '2个正方形排成一排', html: V.renderFlatCubes(['11'], '#FF8B73'), correct: false },
          { label: '1个正方形', html: V.renderFlatCubes(['1'], '#72D2BB'), correct: false }
        ], {
          visual: V.renderCubeStack([1, 1, 1], ['#FFD45C', '#FF8B73', '#72D2BB']),
          hint: '从正面平视过去，每个正方体都能看到一个正方形。',
          explanation: '3 个正方体排成一排，从正面看，能看到 3 个正方形排成一排。'
        });
      }
    },
    {
      level: 1,
      make() {
        return inputQ('observation', 'row-side-view', 1, '侧面观察', '把 4 个正方体排成一排，从右面看，能看到几个正方形？', 1, {
          unit: '个',
          visual: V.renderCubeStack([1, 1, 1, 1], ['#FFD45C', '#FF8B73', '#72D2BB', '#7EB9F2']),
          hint: '从右边看过去，前面的正方体会挡住后面的。',
          explanation: '4 个正方体排成一排，从右面看，只能看到最右边那个正方体的一个面，所以是 1 个正方形。'
        });
      }
    },
    {
      level: 2,
      make() {
        return visualChoice('observation', 'stack-front-view', 2, '正面观察', '观察下面的积木，从正面看，看到的是哪个图形？', [
          { label: '下排3个、上排左边1个', html: V.renderFlatCubes(['100', '111'], '#FFD45C'), correct: true },
          { label: '下排3个正方形', html: V.renderFlatCubes(['111'], '#72D2BB'), correct: false },
          { label: '2层各2个正方形', html: V.renderFlatCubes(['11', '11'], '#FF8B73'), correct: false }
        ], {
          visual: V.renderCubeStack([2, 1, 1], ['#FFD45C', '#FF8B73', '#72D2BB']),
          hint: '下面一层有 3 个正方体，上面一层只有最左边 1 个。',
          explanation: '从正面看，下面有 3 个正方形排成一排，最左边上面还有 1 个正方形，所以是“下排 3 个、上排左边 1 个”。'
        });
      }
    },
    {
      level: 2,
      make() {
        return visualChoice('observation', 'stack-top-view', 2, '上面观察', '观察同一堆积木，从上面看，看到的是哪个图形？', [
          { label: '3个正方形排成一排', html: V.renderFlatCubes(['111'], '#72D2BB'), correct: true },
          { label: '下排3个、上排左边1个', html: V.renderFlatCubes(['100', '111'], '#FFD45C'), correct: false },
          { label: '2个正方形叠在一起', html: V.renderFlatCubes(['1', '1'], '#FF8B73'), correct: false }
        ], {
          visual: V.renderCubeStack([2, 1, 1], ['#FFD45C', '#FF8B73', '#72D2BB']),
          hint: '从上面往下看，只能看到每一列最上面的那个面。',
          explanation: '这堆积木下面一排有 3 列，从上面看，每一列都只露出 1 个正方形，所以看到 3 个正方形排成一排。'
        });
      }
    },
    {
      level: 2,
      make() {
        const count = randomInt(2, 4);
        return singleChoice('observation', 'side-count-choice', 2, '侧面观察', `把 ${count} 个正方体排成一排，从右面看，能看到几个正方形？`, '1个', [`${count}个`, `${count + 1}个`], {
          visual: V.renderCubeStack(Array(count).fill(1), ['#FFD45C', '#FF8B73', '#72D2BB', '#7EB9F2']),
          hint: '从侧面看，排成一排的正方体会互相遮挡。',
          explanation: `无论排成一排的正方体有几个，从右面看都只能看到最右边的一个面，所以是 1 个正方形。`
        });
      }
    },
    {
      level: 3,
      make() {
        return visualChoice('observation', 'infer-stack', 3, '根据视图想象', '从正面看是 3 个正方形排成一排，从上面看也是 3 个正方形排成一排。这堆积木可能是下面的哪一种？', [
          { label: '3个正方体排成一排', html: V.renderCubeStack([1, 1, 1], ['#FFD45C', '#FF8B73', '#72D2BB']), correct: true },
          { label: '3个正方体叠成一列', html: V.renderCubeStack([3], ['#FFD45C']), correct: false },
          { label: '下面2个、上面1个', html: V.renderCubeStack([2, 1], ['#FF8B73', '#72D2BB']), correct: false }
        ], {
          hint: '正面和上面都看到一排 3 个，说明这堆积木只有一层、一排。',
          explanation: '从正面和上面都看到 3 个正方形排成一排，说明积木只有一层，并且横着排了 3 个。'
        });
      }
    },
    {
      level: 3,
      make() {
        return singleChoice('observation', 'different-positions', 3, '观察位置与形状', '从不同位置观察同一个水壶，看到的形状（ ）。', '可能不同', ['一定相同', '一定不同'], {
          hint: '想象从正面、侧面和上面看一个带把手的水壶。',
          explanation: '同一个物体从不同位置观察，看到的形状可能不同，也可能有相同的部分；但不会“一定相同”或“一定不同”。'
        });
      }
    }
  ];

  // ---------------------------------------------------------------------------
  // 6. 认识时间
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
        const stop = pick([3, 6, 9]);
        const answer = stop * 5;
        return inputQ('time', 'minute-hand', 1, '分针走过的时间', `分针从 12 走到 ${stop}，经过多少分钟？`, answer, {
          unit: '分钟',
          hint: '分针走 1 个大格是 5 分钟。',
          explanation: `钟面上 1 个大格是 5 分钟，分针从 12 走到 ${stop}，走了 ${stop} 个大格：${stop} × 5 = ${answer}（分钟）。`
        });
      }
    },
    {
      level: 1,
      make() {
        return singleChoice('time', 'hour-minute', 1, '时和分的关系', '1 时 = （ ）分', '60', ['30', '100'], {
          hint: '分针走一圈是 60 小格，时针正好走 1 大格。',
          explanation: '分针走一圈是 60 分钟，同时时针走 1 大格，也就是 1 时，所以 1 时 = 60 分。',
          bigOptions: true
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
        const format = (h, m) => `${h}:${String(m).padStart(2, '0')}`;
        const start = format(startHour, startMin);
        const end = format(endHour, endMin);
        return inputQ('time', 'elapsed-time', 2, '经过时间', `小明 ${start} 从家出发，${end} 到达学校。路上用了多少分钟？`, elapsed, {
          unit: '分钟',
          hint: '可以数一数从出发到到达，分针一共走了多少小格。',
          explanation: `从 ${start} 到 ${end}，可以先算到整点或半点的分钟数，再合起来，一共经过 ${elapsed} 分钟。`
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
      level: 2,
      make() {
        const startHour = randomInt(1, 8);
        const startMin = pick([10, 20, 30]);
        const duration = pick([30, 40, 50]);
        const total = startMin + duration;
        const endHour = startHour + Math.floor(total / 60);
        const endMin = total % 60;
        const fmt = (h, m) => `${h}:${String(m).padStart(2, '0')}`;
        const start = fmt(startHour, startMin);
        const correct = fmt(endHour, endMin);
        const distractors = [
          fmt(endHour, (endMin + 10) % 60),
          fmt(endHour + 1, endMin),
          fmt(startHour, (startMin + duration + 20) % 60)
        ].filter(item => item !== correct);
        return singleChoice('time', 'movie-end', 2, '计算结束时间', `一场动画电影 ${start} 开始，播放 ${duration} 分钟。几时几分结束？`, correct, [...new Set(distractors)].slice(0, 3), {
          hint: '从开始时间往后数，先算到整点，再算剩下的分钟。',
          explanation: `${start} 再过 ${duration} 分钟是 ${correct}。可以先把分钟数相加，满 60 分就向小时进 1。`
        });
      }
    },
    {
      level: 3,
      make() {
        const startMin = pick([15, 20, 25, 30, 35, 40]);
        const elapsed = pick([35, 40, 45, 50, 55]);
        const total = startMin + elapsed;
        const endHour = 8 + Math.floor(total / 60);
        const endMin = total % 60;
        return inputQ('time', 'elapsed-across-hour', 3, '经过时间', `从 8:${String(startMin).padStart(2, '0')} 到 ${endHour}:${String(endMin).padStart(2, '0')}，一共经过多少分钟？`, elapsed, {
          unit: '分钟',
          hint: '先算从 8:${startMin} 到 9:00 经过多少分钟，再算从 9:00 到结束时间。'.replaceAll('${startMin}', startMin),
          explanation: `从 8:${String(startMin).padStart(2, '0')} 到 9:00 是 ${60 - startMin} 分钟，再到 ${endHour}:${String(endMin).padStart(2, '0')} 是 ${endMin} 分钟，一共 ${60 - startMin} + ${endMin} = ${elapsed} 分钟。`
        });
      }
    },
    {
      level: 3,
      make() {
        const base = pick([
          ['7:50', '8:05', '8:20', '8:45'],
          ['6:30', '7:10', '7:40', '8:15'],
          ['2:20', '2:55', '3:10', '3:35']
        ]);
        return orderQ('time', 'order-times', 3, '时间顺序', '把下面的时间按从早到晚的顺序排一排。', base, {
          hint: '先比较小时，小时相同的再比较分钟。',
          explanation: `按从早到晚排列是：${base.join(' → ')}。`
        });
      }
    }
  ];

  // ---------------------------------------------------------------------------
  // 7. 数学广角：搭配与推理
  // ---------------------------------------------------------------------------
  const logicGenerators = [
    {
      level: 1,
      make() {
        const tops = randomInt(2, 4);
        const pants = randomInt(2, 4);
        return inputQ('logic', 'outfit-match', 1, '有序搭配', `${tops} 件上衣和 ${pants} 条裤子，一共有多少种不同的搭配方法？`, tops * pants, {
          unit: '种',
          hint: '先选一件上衣，它可以和每条裤子各配成一种。',
          explanation: `每件上衣都能和 ${pants} 条裤子搭配，${tops} 件上衣就有 ${tops} 个 ${pants}：${tops} × ${pants} = ${tops * pants}（种）。`
        });
      }
    },
    {
      level: 1,
      make() {
        return singleChoice('logic', 'two-digit-count', 1, '排列计数', '用数字卡片 1、2、3 组成没有重复数字的两位数，一共能组成几个？', '6个', ['3个', '9个', '12个'], {
          hint: '先固定十位，再依次搭配个位，做到不重复、不遗漏。',
          explanation: '十位是 1：12、13；十位是 2：21、23；十位是 3：31、32，一共 6 个。'
        });
      }
    },
    {
      level: 1,
      make() {
        return inputQ('logic', 'lineup-three', 1, '排列计数', '3 名同学排成一排照相，一共有多少种不同的排法？', 6, {
          unit: '种',
          hint: '先确定站在最左边的同学，再安排后面两名同学。',
          explanation: '最左边有 3 种选择；确定后，中间有 2 种选择；最后一名只有 1 种选择：3 × 2 × 1 = 6（种）。'
        });
      }
    },
    {
      level: 2,
      make() {
        const puzzles = [
          {
            prompt: '小明、小红、小刚分别喜欢足球、篮球、乒乓球。小红喜欢篮球，小明不喜欢足球。小刚喜欢什么？',
            answer: '足球',
            choices: ['足球', '篮球', '乒乓球'],
            explanation: '小红喜欢篮球；小明不喜欢足球，也不能选篮球，所以小明喜欢乒乓球；剩下小刚喜欢足球。'
          },
          {
            prompt: '甲、乙、丙分别拿着苹果、香蕉、橘子。乙拿着香蕉，甲不拿苹果。甲拿着什么？',
            answer: '橘子',
            choices: ['苹果', '香蕉', '橘子'],
            explanation: '乙拿香蕉；剩下苹果和橘子。甲不拿苹果，所以甲拿橘子，丙拿苹果。'
          },
          {
            prompt: 'A、B、C 三人赛跑，B 是第二名，A 不是第一名。谁是第一名？',
            answer: 'C',
            choices: ['A', 'B', 'C'],
            explanation: 'B 是第二名；A 不是第一名，也不能是第二名，所以 A 是第三名；剩下的 C 是第一名。'
          }
        ];
        const puzzle = pick(puzzles);
        return singleChoice('logic', 'deduce', 2, '简单推理', puzzle.prompt, puzzle.answer, puzzle.choices.filter(x => x !== puzzle.answer), {
          hint: '先把已经确定的信息画出来，再把“不是”的条件逐个排除。',
          explanation: puzzle.explanation
        });
      }
    },
    {
      level: 2,
      make() {
        const patterns = [
          [1, 4, 7, 10, 13, '+3'],
          [2, 5, 8, 11, 14, '+3'],
          [20, 18, 16, 14, 12, '-2'],
          [3, 6, 9, 12, 15, '+3'],
          [45, 40, 35, 30, 25, '-5']
        ];
        const row = pick(patterns);
        const seq = row.slice(0, 5);
        const answer = row[4];
        const rule = row[5];
        return inputQ('logic', 'number-pattern', 2, '找规律', `找规律，填一填：${seq.slice(0, 4).join('，')}，□。`, answer, {
          hint: '看看相邻两个数之间发生了什么变化。',
          explanation: `相邻两个数的变化规律是“${rule}”，所以 ${seq[3]} 后面应填 ${answer}。`
        });
      }
    },
    {
      level: 2,
      make() {
        return singleChoice('logic', 'shape-pattern', 2, '图形规律', '按“△、○、△、○、○、△、○、○、○……”的规律排列，下一个图形是什么？', '△', ['○', '□'], {
          hint: '把图形分组看看：△后面跟着的○越来越多。',
          explanation: '这组图形可以看成“1个△和1个○、1个△和2个○、1个△和3个○……”每一组开头都是△，所以下一个是△。',
          bigOptions: true
        });
      }
    },
    {
      level: 3,
      make() {
        return singleChoice('logic', 'largest-two-digit', 3, '有序思考', '用数字卡片 1、2、3 摆两位数（每个数字只能用一次），其中最大的两位数是多少？', '32', ['31', '23', '21'], {
          hint: '要使两位数最大，十位上的数字要尽量大。',
          explanation: '十位放最大的数字 3，个位放剩下的最大数字 2，得到最大的两位数 32。',
          bigOptions: true
        });
      }
    },
    {
      level: 3,
      make() {
        return inputQ('logic', 'hat-match', 3, '有序搭配', '有红、黄、蓝 3 顶帽子，两个小朋友各戴一顶不同的帽子，一共有多少种不同的戴法？', 6, {
          unit: '种',
          hint: '先给第一个小朋友选帽子，再给第二个小朋友选。',
          explanation: '第一个小朋友有 3 种选择；第二个小朋友只能从剩下的 2 顶中选，有 2 种选择：3 × 2 = 6（种）。'
        });
      }
    }
  ];

  // ---------------------------------------------------------------------------
  // 8. 数据收集整理
  // ---------------------------------------------------------------------------
  const DATA_SETS = [
    { labels: ['跳绳', '踢球', '拍球'], values: [12, 9, 15], color: '#FF8B73', title: '二（1）班最喜欢的运动人数' },
    { labels: ['苹果', '香蕉', '草莓'], values: [14, 8, 11], color: '#72D2BB', title: '二（2）班最喜欢的水果人数' },
    { labels: ['故事书', '科学书', '漫画书'], values: [10, 16, 13], color: '#FFD45C', title: '图书角最受欢迎的书' }
  ];

  const dataGenerators = [
    {
      level: 1,
      make() {
        const set = pick(DATA_SETS);
        const maxIndex = set.values.indexOf(Math.max(...set.values));
        return singleChoice('data', 'chart-most', 1, '读条形统计图', '从统计图中看，人数最多的是哪一项？', set.labels[maxIndex], set.labels.filter((_, index) => index !== maxIndex), {
          visual: V.renderBarChart(set),
          hint: '条形越高，表示的人数越多。',
          explanation: `${set.labels[maxIndex]}的条形最高，是 ${set.values[maxIndex]} 人，所以人数最多的是${set.labels[maxIndex]}。`
        });
      }
    },
    {
      level: 1,
      make() {
        return singleChoice('data', 'zhengzi-ten', 1, '用“正”字记录', '调查结果用画“正”字的方法记录，“正正”表示多少人？', '10人', ['2人', '5人', '12人'], {
          hint: '一个完整的“正”字有 5 画，表示 5 人。',
          explanation: '一个“正”字有 5 画，表示 5 人；两个“正”字就是 2 个 5，5 × 2 = 10（人）。'
        });
      }
    },
    {
      level: 1,
      make() {
        const full = randomInt(2, 4);
        const extra = randomInt(1, 4);
        const answer = full * 5 + extra;
        return inputQ('data', 'zhengzi-strokes', 1, '用“正”字记录', `调查时记录了 ${full} 个完整的“正”字，又画了 ${extra} 画。一共记录了多少人？`, answer, {
          unit: '人',
          hint: '先算完整的“正”字表示多少人，再加上多画的画数。',
          explanation: `${full} 个完整的“正”字表示 ${full} × 5 = ${full * 5}（人），再加上 ${extra} 画：${full * 5} + ${extra} = ${answer}（人）。`
        });
      }
    },
    {
      level: 2,
      make() {
        const set = pick(DATA_SETS);
        const pairs = [[2, 0], [2, 1], [0, 1]];
        const [a, b] = pick(pairs);
        const diff = Math.abs(set.values[a] - set.values[b]);
        return inputQ('data', 'chart-diff', 2, '比较统计数据', `最喜欢${set.labels[a]}的有 ${set.values[a]} 人，最喜欢${set.labels[b]}的有 ${set.values[b]} 人。两者相差多少人？`, diff, {
          unit: '人',
          visual: V.renderBarChart(set),
          hint: '求两个数量相差多少，用较大的数减去较小的数。',
          explanation: `求相差多少，用减法：${Math.max(set.values[a], set.values[b])} - ${Math.min(set.values[a], set.values[b])} = ${diff}（人）。`
        });
      }
    },
    {
      level: 2,
      make() {
        const set = pick(DATA_SETS);
        const pairs = [[0, 1], [1, 2], [0, 2]];
        const [a, b] = pick(pairs);
        const sum = set.values[a] + set.values[b];
        return inputQ('data', 'chart-sum', 2, '合并统计数据', `最喜欢${set.labels[a]}和${set.labels[b]}的一共有多少人？`, sum, {
          unit: '人',
          visual: V.renderBarChart(set),
          hint: '把两项的人数合起来，用加法。',
          explanation: `把两项人数相加：${set.values[a]} + ${set.values[b]} = ${sum}（人）。`
        });
      }
    },
    {
      level: 2,
      make() {
        return multiChoice('data', 'record-methods', 2, '数据记录方法', '下面哪些方法可以用来记录调查数据？', [
          { label: '画“正”字', correct: true },
          { label: '画“√”', correct: true },
          { label: '画“○”', correct: true },
          { label: '随便猜一个数', correct: false }
        ], {
          hint: '记录数据要有顺序，做到不重复、不遗漏。',
          explanation: '画“正”字、画“√”、画“○”都能帮助我们有条理地记录数据；“随便猜”不能得到真实结果。'
        });
      }
    },
    {
      level: 3,
      make() {
        const more = randomInt(3, 8);
        const basketball = randomInt(5, 12);
        const football = basketball + more;
        return inputQ('data', 'data-more-less', 3, '数据分析与比较', `最喜欢足球的有 ${football} 人，比最喜欢篮球的多 ${more} 人。最喜欢篮球的有多少人？`, basketball, {
          unit: '人',
          hint: '足球人数比篮球多，求篮球人数要去掉多出来的部分。',
          explanation: `篮球人数是较小数：${football} - ${more} = ${basketball}（人）。`
        });
      }
    },
    {
      level: 3,
      make() {
        const set = pick(DATA_SETS);
        const total = set.values.reduce((sum, value) => sum + value, 0);
        return inputQ('data', 'chart-total', 3, '汇总数据', '如果每人只选一项，参加这项调查的一共有多少人？', total, {
          unit: '人',
          visual: V.renderBarChart(set),
          hint: '把每一类的人数都加起来。',
          explanation: `把三类人数合起来：${set.values.join(' + ')} = ${total}（人）。`
        });
      }
    }
  ];

  // ---------------------------------------------------------------------------
  // 9. 表内除法
  // ---------------------------------------------------------------------------
  const divisionGenerators = [
    {
      level: 1,
      make() {
        const divisor = randomInt(3, 6);
        const per = randomInt(2, 6);
        const total = divisor * per;
        return inputQ('division', 'equal-share', 1, '平均分', `把 ${total} 个苹果平均放进 ${divisor} 个盘子，每个盘子放几个？`, per, {
          unit: '个',
          hint: '把总数平均分成 ${divisor} 份，求每份是多少，用除法。'.replaceAll('${divisor}', divisor),
          explanation: `${total} 个苹果平均分成 ${divisor} 份：${total} ÷ ${divisor} = ${per}（个），所以每盘放 ${per} 个。`
        });
      }
    },
    {
      level: 1,
      make() {
        const divisor = randomInt(2, 9);
        const quotient = randomInt(2, 9);
        const dividend = divisor * quotient;
        return inputQ('division', 'division-table', 1, '用乘法口诀求商', `${dividend} ÷ ${divisor} = ?`, quotient, {
          hint: `想：${divisor} 和几相乘得 ${dividend}？`,
          explanation: `想乘法口诀“${divisor}${quotient}${dividend <= 9 ? '得' : ''}${dividend}”，因为 ${divisor} × ${quotient} = ${dividend}，所以 ${dividend} ÷ ${divisor} = ${quotient}。`
        });
      }
    },
    {
      level: 1,
      make() {
        const per = randomInt(3, 8);
        const groups = randomInt(2, 7);
        const total = per * groups;
        return inputQ('division', 'pack-groups', 1, '按每份数分', `有 ${total} 颗星星，每 ${per} 颗装一袋，可以装几袋？`, groups, {
          unit: '袋',
          visual: V.renderArray(groups, per, '⭐'),
          hint: `求 ${total} 里面有几个 ${per}，用除法。`,
          explanation: `${total} 颗星星，每 ${per} 颗装一袋，就是求 ${total} 里面有几个 ${per}：${total} ÷ ${per} = ${groups}（袋）。`
        });
      }
    },
    {
      level: 2,
      make() {
        const divisor = randomInt(3, 9);
        const quotient = randomInt(2, 9);
        const dividend = divisor * quotient;
        return inputQ('division', 'missing-dividend', 2, '乘除互逆', `□ ÷ ${divisor} = ${quotient}，□里应填几？`, dividend, {
          hint: '被除数 = 除数 × 商。',
          explanation: `根据除法各部分的关系，被除数 = 除数 × 商：${divisor} × ${quotient} = ${dividend}，所以 □ 里填 ${dividend}。`
        });
      }
    },
    {
      level: 2,
      make() {
        const quotient = randomInt(2, 8);
        const divisor = randomInt(2, 9);
        const dividend = divisor * quotient;
        return inputQ('division', 'missing-divisor', 2, '乘除互逆', `${dividend} ÷ □ = ${quotient}，□里应填几？`, divisor, {
          hint: '除数 = 被除数 ÷ 商。',
          explanation: `因为 ${divisor} × ${quotient} = ${dividend}，所以 ${dividend} ÷ ${quotient} = ${divisor}，□ 里填 ${divisor}。`
        });
      }
    },
    {
      level: 2,
      make() {
        const teams = randomInt(4, 8);
        const per = randomInt(4, 8);
        const total = teams * per;
        return inputQ('division', 'class-teams', 2, '除法解决问题', `二（1）班有 ${total} 名同学，平均排成 ${teams} 队。每队有多少人？`, per, {
          unit: '人',
          hint: '把总人数平均分成若干份，求每份是多少，用除法。',
          explanation: `把 ${total} 人平均分成 ${teams} 队：${total} ÷ ${teams} = ${per}（人）。`
        });
      }
    },
    {
      level: 3,
      make() {
        const groups = randomInt(4, 8);
        const perGroup = randomInt(2, 4);
        const total = groups * perGroup * 2;
        const answer = perGroup;
        return inputQ('division', 'double-share', 3, '连除解决问题', `老师把 ${total} 本本子平均分给 ${groups} 个小组，每个小组再平均分给 2 名同学。每名同学分到几本？`, answer, {
          unit: '本',
          hint: '先求每个小组分到几本，再求每名同学分到几本。',
          explanation: `先分给 ${groups} 个小组：${total} ÷ ${groups} = ${total / groups}（本）；每个小组再平均分给 2 名同学：${total / groups} ÷ 2 = ${perGroup}（本）。`
        });
      }
    },
    {
      level: 3,
      make() {
        return singleChoice('division', 'division-meaning', 3, '除法算式的意义', '下面哪道算式表示“把 20 平均分成 5 份，每份是多少”？', '20 ÷ 5', ['20 - 5', '20 × 5', '5 ÷ 20'], {
          hint: '“平均分成几份，求每份是多少”用除法。',
          explanation: '把 20 平均分成 5 份，求每份是多少，列式为 20 ÷ 5。',
          bigOptions: true
        });
      }
    }
  ];

  // ---------------------------------------------------------------------------
  // 10. 图形的运动
  // ---------------------------------------------------------------------------
  const movementGenerators = [
    {
      level: 1,
      make() {
        const actions = [
          ['推开推拉窗，窗扇的运动', '平移'],
          ['风车迎风转动', '旋转'],
          ['电梯上下运动', '平移'],
          ['拧开水龙头，水龙头的转动', '旋转'],
          ['拉出抽屉', '平移'],
          ['旋转木马转动', '旋转']
        ];
        const [action, correct] = pick(actions);
        return singleChoice('movement', 'life-motion', 1, '辨认平移和旋转', `${action}属于（ ）。`, correct, [correct === '平移' ? '旋转' : '平移'], {
          hint: '沿直线移动、方向不变的是平移；绕一个点转动的是旋转。',
          explanation: `${action}时，物体是${correct === '平移' ? '沿直线移动，方向和形状都不变，所以是平移' : '绕着一个点转动，所以是旋转'}。`
        });
      }
    },
    {
      level: 1,
      make() {
        return singleChoice('movement', 'symmetry-definition', 1, '认识轴对称图形', '把一张纸对折后剪出一个图形，展开后折痕两边完全一样，这样的图形叫（ ）。', '轴对称图形', ['平移图形', '旋转图形'], {
          hint: '沿着一条直线对折，两边能够完全重合。',
          explanation: '沿着一条直线对折，直线两边能够完全重合的图形叫轴对称图形，这条直线就是它的对称轴。'
        });
      }
    },
    {
      level: 1,
      make() {
        return singleChoice('movement', 'clock-hands', 1, '生活中的旋转', '钟表指针的运动属于（ ）。', '旋转', ['平移'], {
          visual: V.renderClock(3, 15, '钟表指针'),
          hint: '指针是绕着钟面的中心转动的。',
          explanation: '钟表指针绕着钟面中心转动，所以属于旋转。'
        });
      }
    },
    {
      level: 2,
      make() {
        return multiChoice('movement', 'symmetric-shapes', 2, '辨认轴对称图形', '下面哪些图形是轴对称图形？', [
          { label: '爱心', html: V.renderSymmetryShape('heart'), correct: true },
          { label: '长方形', html: V.renderSymmetryShape('rectangle'), correct: true },
          { label: '平行四边形', html: V.renderSymmetryShape('parallelogram'), correct: false },
          { label: '箭头', html: V.renderSymmetryShape('arrow'), correct: true }
        ], {
          hint: '想象沿着一条直线对折，看看两边能不能完全重合。',
          explanation: '爱心、长方形和箭头都能找到一条直线，对折后两边完全重合；这个平行四边形沿任何一条直线对折，两边都不能完全重合。'
        });
      }
    },
    {
      level: 2,
      make() {
        const shape = pick(['长方形', '正方形']);
        const answer = shape === '长方形' ? 2 : 4;
        return inputQ('movement', 'axis-count', 2, '对称轴数量', `${shape}有几条对称轴？`, answer, {
          unit: '条',
          hint: '试着横着折、竖着折，再沿对角线折一折。',
          explanation: `${shape}有 ${answer} 条对称轴。${shape === '长方形' ? '横着、竖着各有一条，沿对角线折不能完全重合。' : '横、竖和两条对角线都是对称轴。'}`
        });
      }
    },
    {
      level: 2,
      make() {
        return singleChoice('movement', 'which-translation', 2, '辨认平移现象', '下面哪种现象属于平移？', '电梯上下运动', ['风车转动', '拧开瓶盖', '翻书页'], {
          hint: '平移时，物体沿直线移动，方向不变。',
          explanation: '电梯上下运动是沿直线移动，方向不变，属于平移；另外三种都绕着一个点或一条轴转动。'
        });
      }
    },
    {
      level: 3,
      make() {
        return singleChoice('movement', 'translation-property', 3, '平移的特点', '一个图形平移后，它的形状和大小（ ），方向（ ）。', '不变；不变', ['改变；不变', '不变；改变', '改变；改变'], {
          hint: '把一本书沿桌面平平地推过去，观察它有没有变形或转向。',
          explanation: '平移只是改变了图形的位置，图形的形状、大小和方向都不变。',
          bigOptions: true
        });
      }
    },
    {
      level: 3,
      make() {
        return singleChoice('movement', 'two-moves', 3, '综合理解图形运动', '一个图形先向右平移 3 格，再向上平移 2 格。和原来相比，它（ ）。', '位置变了，形状和大小不变', ['位置、形状和大小都变了', '位置没变，方向变了', '形状变大了，位置没变'], {
          hint: '两次都是平移，平移不会改变图形的形状、大小和方向。',
          explanation: '平移只改变图形的位置。无论平移几次，图形的形状、大小和方向都不变，只是最后的位置与原来不同。'
        });
      }
    }
  ];

  // ---------------------------------------------------------------------------
  // 11. 混合运算
  // ---------------------------------------------------------------------------
  const mixedopsGenerators = [
    {
      level: 1,
      make() {
        const a = randomInt(2, 9);
        const b = randomInt(2, 9);
        const c = randomInt(4, 18);
        const answer = a * b + c;
        return inputQ('mixedops', 'mul-then-add', 1, '先乘后加', `${a} × ${b} + ${c} = ?`, answer, {
          hint: '算式里有乘法和加法，先算乘法。',
          explanation: `先算乘法 ${a} × ${b} = ${a * b}，再算加法 ${a * b} + ${c} = ${answer}。`
        });
      }
    },
    {
      level: 1,
      make() {
        const b = randomInt(2, 6);
        const c = randomInt(2, 6);
        const product = b * c;
        const a = randomInt(product + 8, Math.min(90, product + 55));
        const answer = a - product;
        return inputQ('mixedops', 'sub-after-mul', 1, '先乘后减', `${a} - ${b} × ${c} = ?`, answer, {
          hint: '先算乘法，再用前面的数减去乘得的积。',
          explanation: `先算 ${b} × ${c} = ${product}，再算 ${a} - ${product} = ${answer}。`
        });
      }
    },
    {
      level: 1,
      make() {
        const divisor = randomInt(2, 8);
        const quotient = randomInt(2, 9);
        const dividend = divisor * quotient;
        const add = randomInt(4, 16);
        const answer = quotient + add;
        return inputQ('mixedops', 'div-then-add', 1, '先除后加', `${dividend} ÷ ${divisor} + ${add} = ?`, answer, {
          hint: '算式里有除法和加法，先算除法。',
          explanation: `先算 ${dividend} ÷ ${divisor} = ${quotient}，再算 ${quotient} + ${add} = ${answer}。`
        });
      }
    },
    {
      level: 2,
      make() {
        const divisor = randomInt(3, 8);
        const quotient = randomInt(2, 8);
        const total = divisor * quotient;
        const a = randomInt(4, total - 4);
        const b = total - a;
        return inputQ('mixedops', 'paren-add-div', 2, '带小括号的运算', `(${a} + ${b}) ÷ ${divisor} = ?`, quotient, {
          hint: '有小括号，先算小括号里面的。',
          explanation: `先算小括号里：${a} + ${b} = ${total}；再算 ${total} ÷ ${divisor} = ${quotient}。`
        });
      }
    },
    {
      level: 2,
      make() {
        const a = randomInt(3, 8);
        const c = randomInt(2, 8);
        const b = c + randomInt(2, 7);
        const diff = b - c;
        const answer = a * diff;
        return inputQ('mixedops', 'mul-paren', 2, '带小括号的运算', `${a} × (${b} - ${c}) = ?`, answer, {
          hint: '先算小括号里的减法，再算乘法。',
          explanation: `先算 ${b} - ${c} = ${diff}，再算 ${a} × ${diff} = ${answer}。`
        });
      }
    },
    {
      level: 2,
      make() {
        const a = randomInt(20, 46);
        const b = randomInt(2, 8);
        const c = randomInt(3, 8);
        return singleChoice('mixedops', 'first-step', 2, '运算顺序', `计算 ${a} - ${b} × ${c} 时，应该先算什么？`, `${b} × ${c}`, [`${a} - ${b}`, `${a} × ${c}`, `${a} - ${b} × ${c} 从左往右`], {
          hint: '在没有括号的算式里，既有减法又有乘法，要先算乘法。',
          explanation: `按照“先乘除，后加减”的顺序，应该先算 ${b} × ${c}，再算 ${a} - ${b} × ${c} 的差。`,
          bigOptions: true
        });
      }
    },
    {
      level: 3,
      make() {
        const price = randomInt(4, 8);
        const count = randomInt(4, 7);
        const cost = price * count;
        const paid = cost <= 50 ? 50 : 100;
        const change = paid - cost;
        return inputQ('mixedops', 'shopping-change', 3, '两步解决问题', `每支笔 ${price} 元，买 ${count} 支，付给售货员 ${paid} 元。应找回多少元？`, change, {
          unit: '元',
          hint: '先求买笔一共花了多少元，再用付的钱减去花的钱。',
          explanation: `买笔花了 ${price} × ${count} = ${cost}（元），应找回 ${paid} - ${cost} = ${change}（元），综合算式：${paid} - ${price} × ${count} = ${change}（元）。`
        });
      }
    },
    {
      level: 3,
      make() {
        const perPlate = randomInt(4, 8);
        const plates = randomInt(3, 6);
        const placed = randomInt(2, plates);
        const total = perPlate * (plates + 1) + randomInt(1, perPlate - 1);
        const answer = total - perPlate * placed;
        return inputQ('mixedops', 'oranges-plates', 3, '两步解决问题', `有 ${total} 个橘子，每盘放 ${perPlate} 个，已经放了 ${placed} 盘。还剩多少个橘子？`, answer, {
          unit: '个',
          hint: '先求已经放了多少个橘子，再从总数里减去。',
          explanation: `已经放了 ${perPlate} × ${placed} = ${perPlate * placed}（个），还剩 ${total} - ${perPlate * placed} = ${answer}（个）。综合算式：${total} - ${perPlate} × ${placed} = ${answer}（个）。`
        });
      }
    }
  ];

  // ---------------------------------------------------------------------------
  // 12. 有余数的除法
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
          hint: `想：${divisor} 和几相乘最接近 ${dividend}，并且不超过 ${dividend}？`,
          explanation: `因为 ${divisor} × ${quotient} = ${divisor * quotient}，${divisor * quotient} 再加 ${remainder} 是 ${dividend}，所以商是 ${quotient}，余数是 ${remainder}。`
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
          explanation: '在有余数的除法中，剩下的数量必须比除数小，否则还能再分一份，所以余数一定比除数小。'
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
        const divisor = randomInt(5, 9);
        const wrongRemainders = [1, 2, 3, 4, 5, 6, 7, 8].filter(n => n !== divisor).slice(0, 3);
        return singleChoice('remainder', 'impossible-remainder', 2, '余数必须比除数小', `除数是 ${divisor}，下面哪个数不可能是余数？`, String(divisor), shuffle(wrongRemainders).filter(n => n < divisor).slice(0, 3).map(String), {
          hint: '余数必须比除数小。',
          explanation: `余数一定小于除数 ${divisor}，而 ${divisor} 不小于 ${divisor}，所以 ${divisor} 不可能是余数。`,
          bigOptions: true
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
        return inputQ('remainder', 'buy-books', 3, '有余数除法的应用', `${money} 元买 ${price} 元一本的书，最多能买几本？`, count, {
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
  // 13. 万以内数的认识
  // ---------------------------------------------------------------------------
  const placevalueGenerators = [
    {
      level: 1,
      make() {
        let thousands = randomInt(1, 9);
        let hundreds = randomInt(0, 9);
        let tens = randomInt(0, 9);
        let ones = randomInt(0, 9);
        if (hundreds + tens + ones === 0) ones = 5;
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
        const pairs = [
          [4060, '四千零六十'],
          [3502, '三千五百零二'],
          [5008, '五千零八'],
          [2080, '二千零八十'],
          [1205, '一千二百零五'],
          [7002, '七千零二']
        ];
        const [number, chinese] = pick(pairs);
        return inputQ('placevalue', 'read-to-write', 1, '写数', `“${chinese}”写作（ ）。`, number, {
          hint: '先想每个数位上是几，没有单位的数位写 0。',
          explanation: `“${chinese}”的千位、百位、十位、个位分别确定后，写作 ${number}。中间的 0 不能漏写。`
        });
      }
    },
    {
      level: 1,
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
        return singleChoice('placevalue', 'write-to-read-number', 1, '读数', `“${number}”读作（ ）。`, chinese, wrong, {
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
        const items = [
          { prompt: '一台电视 2988 元，大约是多少元？', correct: '3000元', wrong: ['2000元', '4000元'] },
          { prompt: '一本故事书 398 页，大约是多少页？', correct: '400页', wrong: ['300页', '500页'] },
          { prompt: '一台冰箱 1898 元，大约是多少元？', correct: '2000元', wrong: ['1000元', '3000元'] },
          { prompt: '学校有 603 人，大约是多少人？', correct: '600人', wrong: ['500人', '700人'] }
        ];
        const item = pick(items);
        return singleChoice('placevalue', 'approximate-number', 2, '近似数', item.prompt, item.correct, item.wrong, {
          hint: '看这个数最接近哪个整百数或整千数。',
          explanation: `${item.prompt.replace('大约是多少元？', '').replace('大约是多少页？', '').replace('大约是多少人？', '')}最接近 ${item.correct.replace('元', '').replace('页', '').replace('人', '')}，所以大约是 ${item.correct}。`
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
          ['3200 + 900', 4100]
        ];
        const [expr, answer] = pick(items);
        return inputQ('placevalue', 'whole-hundreds', 2, '整百整千数加减法', `${expr} = ?`, answer, {
          hint: '可以先把 0 前面的数相加减，再在末尾添上相应的 0。',
          explanation: `按数位计算：${expr} = ${answer}。也可以想成几个百或几个千相加减。`
        });
      }
    },
    {
      level: 3,
      make() {
        const sets = [
          [2, 0, 5, 520],
          [3, 0, 7, 730],
          [4, 0, 6, 640],
          [1, 0, 8, 810],
          [5, 0, 9, 950]
        ];
        const [a, b, c, answer] = pick(sets);
        return inputQ('placevalue', 'arrange-largest', 3, '组数与比较', `用数字卡片 ${a}、${b}、${c} 组成最大的三位数是多少？`, answer, {
          hint: '要使三位数最大，百位放最大的数字，十位放剩下的最大数字。',
          explanation: `把较大的数字放在高位：百位放 ${Math.max(a, c)}，十位放 ${Math.min(a, c)}，个位放 ${b}，得到最大的三位数 ${answer}。`
        });
      }
    },
    {
      level: 3,
      make() {
        const ones1 = randomInt(1, 9);
        const ones2 = randomInt(1, 9);
        const good1 = 4660 + ones1;
        const good2 = 2360 + ones2;
        const bad1 = 4600 + randomInt(1, 4) * 10 + randomInt(1, 9);
        const bad2 = 5000 + 700 + randomInt(7, 9) * 10 + randomInt(1, 9);
        return multiChoice('placevalue', 'tens-digit-six', 3, '辨认数位', '下面哪些数的十位上是 6？', [
          { label: String(good1), correct: true },
          { label: String(good2), correct: true },
          { label: String(bad1), correct: false },
          { label: String(bad2), correct: false }
        ], {
          hint: '从右往左数：第一位是个位，第二位是十位。',
          explanation: `${good1} 和 ${good2} 从右往左数第二位都是 6，所以它们的十位上是 6；${bad1} 和 ${bad2} 的十位上不是 6。`
        });
      }
    }
  ];

  // ---------------------------------------------------------------------------
  // 14. 克和千克
  // ---------------------------------------------------------------------------
  const massGenerators = [
    {
      level: 1,
      make() {
        const items = [
          ['一个鸡蛋约重 50', '克', '千克', '🥚'],
          ['一个苹果约重 200', '克', '千克', '🍎'],
          ['一袋大米约重 10', '千克', '克', '🍚'],
          ['一个西瓜约重 4', '千克', '克', '🍉'],
          ['一枚 1 元硬币约重 6', '克', '千克', '🪙'],
          ['爸爸的体重约 70', '千克', '克', '🧑']
        ];
        const [text, correct, wrong, icon] = pick(items);
        return singleChoice('mass', 'mass-unit', 1, '选择质量单位', `${text}（ ）。`, correct, [wrong], {
          visual: V.renderMassItem(icon, text),
          hint: '很轻的物体用“克”，比较重的物体用“千克”。',
          explanation: `结合生活经验，${text}${correct}比较合适。1 千克 = 1000 克，千克是比克大的质量单位。`
        });
      }
    },
    {
      level: 1,
      make() {
        if (Math.random() < 0.5) {
          const kg = randomInt(2, 8);
          return inputQ('mass', 'kg-to-g', 1, '千克和克的换算', `${kg} 千克 = （ ）克`, kg * 1000, {
            unit: '克',
            hint: '1 千克 = 1000 克。',
            explanation: `1 千克 = 1000 克，${kg} 千克就是 ${kg} 个 1000 克：${kg} × 1000 = ${kg * 1000}（克）。`
          });
        }
        const kg = randomInt(2, 8);
        return inputQ('mass', 'g-to-kg', 1, '千克和克的换算', `${kg * 1000} 克 = （ ）千克`, kg, {
          unit: '千克',
          hint: '每 1000 克是 1 千克。',
          explanation: `${kg * 1000} 克里面有 ${kg} 个 1000 克，所以是 ${kg} 千克。`
        });
      }
    },
    {
      level: 1,
      make() {
        return singleChoice('mass', 'unit-relation', 1, '千克和克的关系', '1 千克 = （ ）克', '1000', ['100', '10'], {
          hint: '两袋 500 克的盐合起来正好是 1 千克。',
          explanation: '两袋 500 克的盐合起来是 1000 克，也就是 1 千克，所以 1 千克 = 1000 克。',
          bigOptions: true
        });
      }
    },
    {
      level: 2,
      make() {
        const pairs = [
          ['1千克', 1000, '999克', 999],
          ['2千克', 2000, '2000克', 2000],
          ['800克', 800, '1千克', 1000],
          ['3千克', 3000, '2900克', 2900],
          ['5千克', 5000, '5001克', 5001]
        ];
        const [leftText, left, rightText, right] = pick(pairs);
        const correct = left > right ? '>' : left < right ? '<' : '=';
        return singleChoice('mass', 'compare-mass', 2, '比较轻重', `${leftText}  ○  ${rightText}`, correct, ['>', '<', '='].filter(sign => sign !== correct), {
          hint: '先把两边换成相同的单位，再比较数的大小。',
          explanation: `${leftText} = ${left} 克，${rightText} = ${right} 克，因为 ${left} ${correct} ${right}，所以填“${correct}”。`,
          bigOptions: true
        });
      }
    },
    {
      level: 2,
      make() {
        const kg = randomInt(1, 4);
        const g = randomInt(1, 9) * 100 + randomInt(0, 9) * 10 + randomInt(1, 9);
        const answer = kg * 1000 + g;
        return inputQ('mass', 'kg-g-composite', 2, '质量单位换算', `${kg} 千克 ${g} 克 = （ ）克`, answer, {
          unit: '克',
          hint: '先把千克换成克，再加上后面的克数。',
          explanation: `${kg} 千克 = ${kg * 1000} 克，再加上 ${g} 克：${kg * 1000} + ${g} = ${answer}（克）。`
        });
      }
    },
    {
      level: 2,
      make() {
        return inputQ('mass', 'salt-bags', 2, '质量解决问题', '一袋盐重 500 克，两袋盐一共重多少克？', 1000, {
          unit: '克',
          visual: V.renderMassItem('🧂', '两袋各重500克的盐'),
          hint: '两袋就是 2 个 500 克。',
          explanation: '500 + 500 = 1000（克），也可以写成 500 × 2 = 1000（克），1000 克 = 1 千克。'
        });
      }
    },
    {
      level: 3,
      make() {
        const totalKg = randomInt(3, 5);
        const boxG = randomInt(2, 5) * 100;
        const answer = totalKg * 1000 - boxG;
        return inputQ('mass', 'orange-net-weight', 3, '质量解决问题', `一箱橙子连箱重 ${totalKg} 千克，空箱重 ${boxG} 克。橙子净重多少克？`, answer, {
          unit: '克',
          visual: V.renderMassItem('🍊', '一箱橙子和空箱子'),
          hint: '先把总质量换成克，再减去空箱的质量。',
          explanation: `${totalKg} 千克 = ${totalKg * 1000} 克，橙子净重 ${totalKg * 1000} - ${boxG} = ${answer}（克）。`
        });
      }
    },
    {
      level: 3,
      make() {
        return multiChoice('mass', 'mass-statements', 3, '判断质量说法', '下面哪些说法是正确的？', [
          { label: '1千克 = 1000克', correct: true },
          { label: '一枚1元硬币约重6克', correct: true },
          { label: '一袋大米约重10千克', correct: true },
          { label: '一个西瓜约重4克', correct: false }
        ], {
          hint: '联系生活中的真实感受，想一想西瓜大概有多重。',
          explanation: '1 千克 = 1000 克；硬币很轻，约 6 克；一袋大米约 10 千克；西瓜比鸡蛋重得多，约 4 千克而不是 4 克。'
        });
      }
    }
  ];

  const GENERATOR_GROUPS = {
    addsub: addsubGenerators,
    multiply: multiplyGenerators,
    length: lengthGenerators,
    angles: anglesGenerators,
    observation: observationGenerators,
    time: timeGenerators,
    logic: logicGenerators,
    data: dataGenerators,
    division: divisionGenerators,
    movement: movementGenerators,
    mixedops: mixedopsGenerators,
    remainder: remainderGenerators,
    placevalue: placevalueGenerators,
    mass: massGenerators
  };

  function generateOne(chapterId, levels = [1, 2, 3]) {
    const candidates = GENERATOR_GROUPS[chapterId].filter(group => levels.includes(group.level));
    return pick(candidates).make();
  }

  function generateChapterMission(chapterId, count = 6) {
    const groups = GENERATOR_GROUPS[chapterId];
    const pool = groups.map(group => group.make());
    const byLevel = [1, 2, 3].map(level => shuffle(pool.filter(q => q.level === level)));
    const selected = [];
    const usedIds = new Set();
    const take = q => {
      if (q && !usedIds.has(q.template)) {
        selected.push(q);
        usedIds.add(q.template);
      }
    };
    [1, 2, 3].forEach(level => {
      byLevel[level - 1].slice(0, 2).forEach(take);
    });
    shuffle(pool).forEach(take);
    return selected.slice(0, count).sort((a, b) => a.level - b.level || a.template.localeCompare(b.template));
  }

  function generateMixedMission(count, chapterIds, levels = [1, 2]) {
    const result = [];
    const used = new Set();
    let guard = 0;
    while (result.length < count && guard < count * 30) {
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
