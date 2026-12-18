(function () {
  'use strict';

  const V = window.MathIslandVisuals;
  const D = window.MathIslandData;

  const shape = (s, c) => ({ shape: s, color: c });
  const classifyDemo = [
    shape('circle', '#FF8B73'), shape('circle', '#8CC6F7'), shape('square', '#FFD45C'),
    shape('square', '#FF8B73'), shape('triangle', '#FFD45C'), shape('triangle', '#8CC6F7')
  ];

  const LESSONS = {
    classify: {
      bigIdea: '分类先定标准；同一组物品，标准不同，结果可能不同。',
      steps: [
        {
          title: '第一步：先选一个标准',
          text: '分类前先说清楚：按颜色、按形状，还是按大小？一次只用一个标准，才不会把物品分乱。',
          visual: V.renderClassifyCards(classifyDemo),
          note: '同一组图形，可以按颜色分，也可以按形状分。'
        },
        {
          title: '第二步：逐一分，不重不漏',
          text: '分的时候，可以边指边数，给分过的图形做个小标记。分完再检查：有没有漏掉？有没有重复？',
          visual: V.renderClassifyCards(classifyDemo.slice(0, 4)),
          note: '先确定标准，再逐个放进对应的组。'
        },
        {
          title: '第三步：把结果整理成表',
          text: '分类后数一数每一类有几个，把结果填进简单统计表。统计表能帮助我们一眼看清数据。',
          visual: V.renderSimpleTable(['颜色', '个数'], [['红色', '2个'], ['蓝色', '2个'], ['黄色', '2个']], '按颜色分类的简单统计表'),
          note: '分类标准不同，总数不变，分成的组数可能不同。'
        }
      ],
      links: ['分类 ↔ 统计表：分类后数一数，就得到统计表', '标准 ↔ 结果：标准不同，组数可能不同'],
      lab: {
        title: '分类小实验',
        prompt: '先按颜色分，再把红色图形按形状分。红色图形会分成几类？',
        visual: V.renderClassifyCards([shape('circle', '#FF8B73'), shape('square', '#FF8B73'), shape('triangle', '#FF8B73'), shape('circle', '#8CC6F7')]),
        options: [
          { label: '2类', correct: false },
          { label: '3类', correct: true },
          { label: '4类', correct: false }
        ],
        explanation: '红色图形有圆形、正方形、三角形，所以按形状分可以分成3类。',
        successText: '你发现了：逐层分类时，每一层都要重新明确标准。'
      },
      recap: ['先定标准，再逐一分；不重复、不遗漏。', '分类标准不同，结果可能不同，但总数不变。']
    },

    mult16: {
      bigIdea: '乘法是求几个相同加数的和；一句口诀能帮我们算乘法，也能帮我们想除法。',
      steps: [
        {
          title: '先看“几个几”',
          text: '每盘放4个草莓，有3盘，就是3个4相加。相同加数相加，可以用乘法表示。',
          visual: V.renderGroups(3, 4, '🍓'),
          note: '3个4相加，写成 3×4 或 4×3。'
        },
        {
          title: '用口诀算得又对又快',
          text: '把乘法算式和口诀连起来：“三四十二”能同时解决3×4和4×3。',
          visual: V.renderArray(3, 4, '🍓'),
          note: '一句口诀通常可以写出两道乘法算式。'
        },
        {
          title: '先判断，再选加法或乘法',
          text: '每份同样多、求几个几，用乘法；把不同数量的两部分合起来，用加法。',
          visual: V.renderArray(2, 5, '⭐'),
          note: '看到“一共”不要急着加，先看每份是不是同样多。'
        }
      ],
      links: ['相同加数相加 ↔ 乘法', '乘法口诀 ↔ 除法求商'],
      lab: {
        title: '乘法小实验',
        prompt: '3个4相加，下面哪个乘法算式表示它的意思？',
        visual: V.renderGroups(3, 4, '🍓'),
        options: [
          { label: '3 + 4', correct: false },
          { label: '3 × 4', correct: true },
          { label: '4 + 4', correct: false }
        ],
        explanation: '3个4相加，可以写成3×4或4×3，不能用3+4表示。',
        successText: '你已经能把“几个几”翻译成乘法算式了。'
      },
      recap: ['乘法表示几个相同加数的和。', '每份同样多用乘法；不同数量合起来用加法。']
    },

    div16: {
      bigIdea: '平均分就是每份分得同样多；除法可以帮我们算每份多少或能分几份。',
      steps: [
        {
          title: '每份同样多，才叫平均分',
          text: '把12个苹果平均放进3个盘子，每个盘子要一样多，每盘就是4个。',
          visual: V.renderGroups(3, 4, '🍎'),
          note: '平均分：每份同样多，不能一份多一份少。'
        },
        {
          title: '用除法表示平均分',
          text: '把12个苹果平均分成3份，求每份几个，用12÷3=4；想口诀“三四十二”就能求商。',
          visual: V.renderArray(3, 4, '🍎'),
          note: '被除数÷除数=商；除数和商相乘等于被除数。'
        },
        {
          title: '看清是“分成几份”还是“每几个一份”',
          text: '12÷3，可以表示平均分成3份，也可以表示每3个一份。说清算式在讲什么，才算真正会除法。',
          visual: V.renderGroups(4, 3, '⭐'),
          note: '总数相同，分法不同，算式和商也可能不同。'
        }
      ],
      links: ['平均分 ↔ 除法', '乘法口诀 ↔ 除法求商'],
      lab: {
        title: '平均分小实验',
        prompt: '12个苹果平均放进3个盘子，每盘放几个？',
        visual: V.renderGroups(3, 4, '🍎'),
        options: [
          { label: '3个', correct: false },
          { label: '4个', correct: true },
          { label: '6个', correct: false }
        ],
        explanation: '12÷3=4，每盘放4个。因为3×4=12。',
        successText: '你把平均分和乘法口诀连起来了。'
      },
      recap: ['平均分要求每份同样多。', '求每份多少或能分几份，都可以用除法。']
    },

    guide: {
      bigIdea: '地图上北下南、左西右东；描述路线要说清方向和走了几格。',
      steps: [
        {
          title: '先记住地图方向',
          text: '看地图时，上面是北，下面是南，左边是西，右边是东。方向记牢，找位置就不迷路。',
          visual: V.renderCampusMap(),
          note: '上北、下南、左西、右东。'
        },
        {
          title: '找一找相对位置',
          text: '先找到出发点，再看目标在出发点的哪个方向。比如图书馆在教学楼的北面。',
          visual: V.renderCampusMap({ highlight: 'library' }),
          note: '说方向前，先确认“从哪里看”。'
        },
        {
          title: '把路线说完整',
          text: '一条路线要包含“向哪个方向走、走几格”。从大门到教学楼，要向北走2格。',
          visual: V.renderCampusMap({ highlight: 'teaching' }),
          note: '方向 + 格数，路线才说得清楚。'
        }
      ],
      links: ['方向 ↔ 位置：先找起点，再判断方向', '路线 ↔ 格数：一段一段说清楚'],
      lab: {
        title: '校园导游小实验',
        prompt: '从大门出发，到教学楼要向哪个方向走？',
        visual: V.renderCampusMap({ highlight: 'gate' }),
        options: [
          { label: '向东', correct: false },
          { label: '向南', correct: false },
          { label: '向北', correct: true }
        ],
        explanation: '大门在教学楼的南面，所以从大门到教学楼要向北走。',
        successText: '先找起点，再看目标在它的哪个方向。'
      },
      recap: ['地图方向：上北下南、左西右东。', '描述路线要说清方向和格数。']
    },

    length: {
      bigIdea: '测量长度要统一单位；1米=100厘米；线段是直直的、有两个端点的线。',
      steps: [
        {
          title: '为什么要统一长度单位',
          text: '用不同人的“一拃”量同一张课桌，结果可能不一样。为了说清楚长度，大家约定用厘米和米作单位。',
          visual: V.renderBodyRuler('zha'),
          note: '身体尺方便估测，精确比较要用统一单位。'
        },
        {
          title: '认识厘米和米',
          text: '1厘米很短，大约是一个指甲盖的宽度；1米大约有张开双臂那么长。1米=100厘米。',
          visual: `<div class="lesson-ruler">${V.renderArray(1, 10, '🟨')}</div>`,
          note: '量较短物体用厘米，量较长物体用米。'
        },
        {
          title: '认识线段，学会测量',
          text: '线段是直直的，有两个端点，可以量出长度。量物体时，把一端对准直尺的0刻度。',
          visual: V.renderLineChoice('segment'),
          note: '从0刻度量起，另一端对着几，长度就是几厘米。'
        }
      ],
      links: ['身体尺 ↔ 标准单位：先估测，再用直尺验证', '米 ↔ 厘米：1米=100厘米'],
      lab: {
        title: '量一量小实验',
        prompt: '彩带左端对准0刻度，右端对着7厘米。彩带长多少厘米？',
        visual: V.renderLineChoice('segment'),
        options: [
          { label: '7厘米', correct: true },
          { label: '6厘米', correct: false },
          { label: '8厘米', correct: false }
        ],
        explanation: '左端对准0刻度，右端对着7厘米，长度就是7厘米。',
        successText: '测量时，起点对准0刻度很重要。'
      },
      recap: ['统一长度单位，才能准确比较长度。', '线段直直的，有两个端点，可以量出长度。']
    },

    bodyruler: {
      bigIdea: '一拃、一步、一庹都是身体尺；身体尺方便估测，但每个人不完全相同。',
      steps: [
        {
          title: '认识三把身体尺',
          text: '张开手，大拇指尖到中指尖的距离，叫作一拃；两臂平伸，两手之间是一庹；走路时两脚之间是一步。',
          visual: `<div class="lesson-three-rulers">${V.renderBodyRuler('zha')}${V.renderBodyRuler('bu')}${V.renderBodyRuler('tuo')}</div>`,
          note: '身体尺就在我们身上，随时可以拿来估测。'
        },
        {
          title: '先估测，再验证',
          text: '量数学书可以用一拃估一估，量教室可以用一步估一估。估完再用直尺或卷尺验证。',
          visual: V.renderBodyRuler('bu'),
          note: '估测不是乱猜，要选择合适的身体尺。'
        },
        {
          title: '为什么结果会不一样',
          text: '每个人的手大小不同，一拃长度也可能不同。需要精确比较时，要统一用厘米和米来测量。',
          visual: V.renderBodyRuler('zha'),
          note: '身体尺因人而异，标准单位人人相同。'
        }
      ],
      links: ['身体尺 ↔ 厘米和米：估测后要统一单位验证', '一拃 ↔ 短物体；一步、一庹 ↔ 长物体'],
      lab: {
        title: '身体尺小实验',
        prompt: '量一量数学书封面的长，选哪把身体尺更合适？',
        visual: V.renderBodyRuler('zha'),
        options: [
          { label: '一拃', correct: true },
          { label: '一步', correct: false },
          { label: '一庹', correct: false }
        ],
        explanation: '数学书的长和一拃比较接近，用一拃估测更方便。',
        successText: '选身体尺，要先比较物体和身体尺的长度。'
      },
      recap: ['一拃、一步、一庹都是身体尺。', '身体尺因人而异，精确比较要统一单位。']
    },

    mult79: {
      bigIdea: '7～9的乘法口诀既能算乘法，也能求商；乘法和除法是一对好朋友。',
      steps: [
        {
          title: '一句口诀，四道算式',
          text: '“七八五十六”能写出7×8=56、8×7=56，也能写出56÷7=8、56÷8=7。',
          visual: V.renderArray(7, 8, '⭐'),
          note: '乘法想积，除法想商；它们用的是同一句口诀。'
        },
        {
          title: '求商时，想“几乘几”',
          text: '计算56÷7，先想：7和几相乘得56？七八五十六，所以56÷7=8。',
          visual: V.renderRatioDots(7, 56, '⭐'),
          note: '除法求商，想除数乘几等于被除数。'
        },
        {
          title: '把乘法和除法用到两步问题里',
          text: '先求几个几，再用结果完成下一步。读题时先说清楚每一步求的是什么。',
          visual: V.renderArray(4, 8, '🎈'),
          note: '多步问题先分步，再列综合算式。'
        }
      ],
      links: ['7～9乘法口诀 ↔ 用口诀求商', '乘法 ↔ 除法：乘除互逆'],
      lab: {
        title: '口诀星河小实验',
        prompt: '根据口诀“七八五十六”，56÷7的商是多少？',
        visual: V.renderArray(7, 8, '⭐'),
        options: [
          { label: '7', correct: false },
          { label: '8', correct: true },
          { label: '9', correct: false }
        ],
        explanation: '因为7×8=56，所以56÷7=8。',
        successText: '一句口诀可以同时解决乘法和除法。'
      },
      recap: ['7～9口诀既能算乘法，也能求商。', '乘法和除法互为逆运算。']
    },

    reviewA: {
      bigIdea: '把表内乘除、方向测量、分类统计连成一张知识网，遇到新情境就能找到合适的方法。',
      steps: [
        {
          title: '数与运算：先看数量关系',
          text: '几个相同加数相加用乘法；平均分用除法；把两部分合起来用加法。先判断关系，再选运算。',
          visual: V.renderArray(4, 6, '🍓'),
          note: '不要只看“一共”就用加法，要看清数量关系。'
        },
        {
          title: '图形的位置与测量',
          text: '方向看地图，长度用单位，身体尺可以估测。测量和位置都要先说清标准。',
          visual: V.renderCampusMap(),
          note: '地图方向、长度单位、身体尺是同一组“位置与测量”知识。'
        },
        {
          title: '分类与数据，让信息更清楚',
          text: '分类后填统计表，读图时看清类别和数据。再把分类、乘除、测量组合起来解决生活问题。',
          visual: V.renderSimpleTable(['图形', '个数'], [['圆形', '4个'], ['正方形', '3个'], ['三角形', '2个']], '按形状分类的统计表'),
          note: '把知识连起来，解决问题的方法就更多。'
        }
      ],
      links: ['分类整理 ↔ 统计表 ↔ 解决问题', '方向、长度、身体尺 ↔ 生活中的测量'],
      lab: {
        title: '知识联结小实验',
        prompt: '每组6人，有4组，又来了5人。现在一共有多少人？',
        visual: V.renderGroups(4, 6, '🧑‍🤝‍🧑'),
        options: [
          { label: '24人', correct: false },
          { label: '29人', correct: true },
          { label: '34人', correct: false }
        ],
        explanation: '先求4组有多少人：6×4=24；再加上又来的5人：24+5=29。',
        successText: '先分组求总数，再把新增的数量合起来。'
      },
      recap: ['先判断数量关系，再选择加法、乘法或除法。', '分类、测量、方向和运算可以连起来解决问题。']
    },

    time: {
      bigIdea: '时针看走过几，分针看走了几个大格，秒针看小格；1时=60分，1分=60秒。',
      steps: [
        {
          title: '先读时针，再读分针',
          text: '时针走过几，就是几时多；分针每走1个大格是5分。时针刚过8，分针指向6，就是8时30分。',
          visual: V.renderClock(8, 30, '8时30分的钟面'),
          note: '分针看数字要5个5个地数。'
        },
        {
          title: '时、分、秒的关系',
          text: '分针走一圈是60分，同时时针走1大格，所以1时=60分；秒针走一圈是60秒，也就是1分。',
          visual: `<div class="lesson-clock-pair">${V.renderClock(3, 0, '3时整')}<div class="lesson-big-eq">1时=60分<br>1分=60秒</div>${V.renderClock(3, 0, '3时整')}</div>`,
          note: '时间单位之间进率是60，不是100。'
        },
        {
          title: '经过时间怎么算',
          text: '从开始时间到结束时间，可以数分针走了多少小格，也可以先算到整点，再算剩下的分钟。',
          visual: V.renderClock(8, 20, '8时20分'),
          note: '算经过时间时，起点和终点都要看准。'
        }
      ],
      links: ['钟面读数 ↔ 经过时间', '1时=60分 ↔ 1分=60秒'],
      lab: {
        title: '时钟小实验',
        prompt: '分针从12走到9，经过多少分钟？',
        visual: V.renderClock(9, 45, '分针指向9的钟面'),
        options: [
          { label: '15分钟', correct: false },
          { label: '45分钟', correct: true },
          { label: '9分钟', correct: false }
        ],
        explanation: '分针从12走到9，走了9个大格，每个大格5分钟，9×5=45分钟。',
        successText: '分针每走1个大格是5分钟。'
      },
      recap: ['先看时针走过几，再看分针走了几个大格。', '1时=60分，1分=60秒；经过时间可以数格子或分段算。']
    },

    remainder: {
      bigIdea: '平均分后剩下的就是余数；余数一定比除数小；解决问题时根据实际选进一法或去尾法。',
      steps: [
        {
          title: '分不完的部分叫余数',
          text: '17颗糖每5颗装一袋，能装满3袋，还剩2颗。写成17÷5=3……2，2就是余数。',
          visual: V.renderGroups(3, 5, '🍬'),
          note: '商表示装满几袋，余数表示还剩几颗。'
        },
        {
          title: '余数为什么必须比除数小',
          text: '如果剩下的够再分一份，就还能继续分。所以余数一定比除数小；余数和除数相等也不可以。',
          visual: V.renderSimpleTable(['算式', '余数'], [['17÷5=3……2', '2<5'], ['23÷4=5……3', '3<4']], '余数要比除数小'),
          note: '看到余数≥除数，说明还可以继续分。'
        },
        {
          title: '竖式和进一法、去尾法',
          text: '竖式里商写在个位上面。实际问题中，剩下的人也要坐船，用进一法；钱不够再买一本，用去尾法。',
          visual: V.renderSimpleTable(['情境', '方法'], [['22人划船，每船4人', '进一法：6条'], ['30元买8元的书', '去尾法：3本']], '根据实际选方法'),
          note: '先判断“剩下的还要不要算”，再决定进一还是去尾。'
        }
      ],
      links: ['余数 ↔ 除数：余数一定比除数小', '竖式试商 ↔ 进一法/去尾法'],
      lab: {
        title: '余数码头小实验',
        prompt: '17颗糖每5颗装一袋，能装满几袋？还剩几颗？',
        visual: V.renderGroups(3, 5, '🍬'),
        options: [
          { label: '3袋，余2颗', correct: true },
          { label: '2袋，余7颗', correct: false },
          { label: '4袋，余1颗', correct: false }
        ],
        explanation: '17÷5=3……2，余数2比除数5小，不能再装满一袋。',
        successText: '装满几袋看商，剩下几颗看余数。'
      },
      recap: ['余数表示平均分后剩下的部分，余数必须比除数小。', '解决实际问题时，要判断剩下的部分要不要继续算一份。']
    },

    ratio: {
      bigIdea: '倍是“几份”的关系：先找1份，再看另一个量有这样的几份。',
      steps: [
        {
          title: '先找1份，再数几份',
          text: '第一行有2个，看作1份；第二行有6个，正好有这样的3份，所以第二行是第一行的3倍。',
          visual: V.renderRatioDots(2, 6, '⭐'),
          note: '倍不是单位，不能写成“3倍个”。'
        },
        {
          title: '看清求的是哪一类问题',
          text: '求一个数是另一个数的几倍，用除法；求一个数的几倍是多少，用乘法；已知几倍求原数，也用除法。',
          visual: V.renderSimpleTable(['问题', '方法'], [['12是3的几倍？', '12÷3'], ['4的3倍是多少？', '4×3'], ['一个数的3倍是12', '12÷3']], '倍的三类问题'),
          note: '先判断谁是1份，再判断求的是几倍、几份还是1份。'
        },
        {
          title: '连续两问，先说清中间量',
          text: '白兔有4只，黑兔是白兔的3倍。先求黑兔有12只，再求黑兔和白兔一共有16只。',
          visual: V.renderRatioDots(4, 12, '🐰'),
          note: '两步问题先找中间问题，再求最后的问题。'
        }
      ],
      links: ['倍 ↔ 乘法：求一个数的几倍是多少', '倍 ↔ 除法：求一个数是另一个数的几倍'],
      lab: {
        title: '倍数花园小实验',
        prompt: '第一行有4个圆片，第二行有12个圆片。第二行是第一行的几倍？',
        visual: V.renderRatioDots(4, 12, '🔵'),
        options: [
          { label: '3倍', correct: true },
          { label: '4倍', correct: false },
          { label: '8倍', correct: false }
        ],
        explanation: '把4个看作1份，12里面有3个4，12÷4=3，所以是3倍。',
        successText: '先圈出1份，再数另一个量有这样的几份。'
      },
      recap: ['先找1份，再看另一个量有这样的几份。', '求几倍或求原数用除法；求一个数的几倍是多少用乘法。']
    },

    placevalue: {
      bigIdea: '数位从右往左是个、十、百、千、万；相邻计数单位进率是10，算盘上珠表示5、下珠表示1。',
      steps: [
        {
          title: '数位顺序表和“满十进一”',
          text: '从右边起依次是个位、十位、百位、千位、万位。9999添1，连续进位，得到10000。',
          visual: V.renderPlaceValueBlocks(3, 5, 0, 2),
          note: '10个一千是一万；中间没有单位的数位要写0。'
        },
        {
          title: '认识算盘',
          text: '算盘上一颗上珠表示5，一颗下珠表示1。先看千位，再看百位、十位、个位。',
          visual: V.renderAbacus(3, 5, 0, 2),
          note: '上珠不是10，一颗上珠表示5。'
        },
        {
          title: '读写、比较和近似数',
          text: '读数从高位读起，中间的0只读一个“零”，末尾的0不读。比较大小先比位数，再比最高位。',
          visual: V.renderSimpleTable(['数', '读作'], [['3502', '三千五百零二'], ['4060', '四千零六十'], ['8009', '八千零九']], '中间和末尾的0要分清'),
          note: '求近似数时，看它最接近哪个整百数或整千数。'
        }
      ],
      links: ['数位顺序表 ↔ 读写数', '算盘 ↔ 万以内数的组成'],
      lab: {
        title: '千数星河小实验',
        prompt: '算盘上千位3、百位5、十位0、个位2，表示哪个数？',
        visual: V.renderAbacus(3, 5, 0, 2),
        options: [
          { label: '3502', correct: true },
          { label: '3052', correct: false },
          { label: '3504', correct: false }
        ],
        explanation: '千位3、百位5、十位0、个位2，合起来是3502。',
        successText: '先看数位，再读每一位上的数。'
      },
      recap: ['从右往左依次是个、十、百、千、万位。', '算盘上珠表示5、下珠表示1；读写数时注意0占位。']
    },

    addsubBig: {
      bigIdea: '相同数位对齐，从个位算起；满十进1，不够减退1当10；验算和估算能帮我们检查。',
      steps: [
        {
          title: '加法：满十进1',
          text: '356+278，个位6+8=14，写4进1；十位5+7+1=13，写3进1；百位3+2+1=6，结果是634。',
          visual: V.renderVerticalMath(356, 278, '+', { answer: 634, carries: { 1: '1', 2: '1' } }),
          note: '进位的1不要忘记加。'
        },
        {
          title: '减法：不够减要退位',
          text: '402-136，个位2不够减6，十位是0，要先向百位借1，再从十位退1给个位，结果是266。',
          visual: V.renderVerticalMath(402, 136, '−', { answer: 266, borrows: { 1: '·', 2: '·' } }),
          note: '被减数中间有0时，退位要连续借。'
        },
        {
          title: '验算和估算',
          text: '加法可以用“和-一个加数=另一个加数”验算；估算时把数看成接近的整百数，帮助判断结果是否合理。',
          visual: V.renderSimpleTable(['算式', '估算'], [['298+198', '300+200=500'], ['603-298', '600-300=300']], '先估算，再精算'),
          note: '先估一估，再算一算，最后用逆运算检查。'
        }
      ],
      links: ['加法 ↔ 减法：逆运算关系', '竖式进退位 ↔ 估算与验算'],
      lab: {
        title: '运算工厂小实验',
        prompt: '计算402-136时，个位2减6不够，十位是0，应该怎么办？',
        visual: V.renderVerticalMath(402, 136, '−'),
        options: [
          { label: '先向百位借1，再退1给个位', correct: true },
          { label: '直接把6改成0', correct: false },
          { label: '向十位借1就可以', correct: false }
        ],
        explanation: '十位是0，没有1可借，要先向百位借1当10，再从十位退1给个位。',
        successText: '中间有0的退位，要连续借位。'
      },
      recap: ['竖式计算要相同数位对齐，从个位算起。', '连续进位别忘加1；中间有0的退位要连续借。']
    },

    comic: {
      bigIdea: '数学连环画要提取数学信息、提出问题、选择正确算式，并按顺序讲故事。',
      steps: [
        {
          title: '从图画里找数学信息',
          text: '先看每一格告诉了我们什么：有几个、发生什么变化、要求什么问题。把信息和问题分开。',
          visual: V.renderComicPanels([
            { icon: '🍎', count: 6, text: '盘里有 6 个苹果' },
            { icon: '🍎', count: 3, text: '妈妈又放进 3 个' },
            { icon: '❓', text: '现在有多少个？' }
          ]),
          note: '已知信息和问题是连环画里的两条线。'
        },
        {
          title: '根据信息提出问题',
          text: '看到“每盒6支，有3盒”，可以提出“一共有多少支”；看到“24支平均装进4盒”，可以提出“每盒几支”。',
          visual: V.renderComicPanels([
            { icon: '✏️', count: 3, text: '3 盒铅笔' },
            { icon: '✏️', count: 6, text: '每盒 6 支' },
            { icon: '❓', text: '一共有多少支？' }
          ]),
          note: '问题要和已知信息对得上。'
        },
        {
          title: '按顺序讲一个数学故事',
          text: '先画“原来有什么”，再画“发生了什么”，最后画“要解决什么”。讲清楚每一格，别人才能看懂。',
          visual: V.renderComicPanels([
            { icon: '🥏', count: 8, text: '原来有 8 个' },
            { icon: '🍽️', count: 3, text: '用掉 3 个' },
            { icon: '❓', text: '还剩几个？' }
          ]),
          note: '连环画既要有故事，也要有数学。'
        }
      ],
      links: ['图画信息 ↔ 数学问题', '数学连环画 ↔ 生活应用'],
      lab: {
        title: '连环画小实验',
        prompt: '盘里有6个苹果，妈妈又放进3个。哪个算式能解决问题？',
        visual: V.renderComicPanels([
          { icon: '🍎', count: 6, text: '盘里有 6 个苹果' },
          { icon: '🍎', count: 3, text: '妈妈又放进 3 个' },
          { icon: '❓', text: '现在有多少个？' }
        ]),
        options: [
          { label: '6 + 3', correct: true },
          { label: '6 - 3', correct: false },
          { label: '6 × 3', correct: false }
        ],
        explanation: '原来的6个和又放进的3个合起来，用加法：6+3。',
        successText: '先分清“合起来”还是“去掉”，再选运算。'
      },
      recap: ['从连环画中找出已知信息和问题。', '先判断数量关系，再选正确的算式讲故事。']
    },

    reviewB: {
      bigIdea: '把时间、有余数除法、倍、万以内数与加减法连成一张知识地图，综合解决生活问题。',
      steps: [
        {
          title: '数与运算：大数和小数连起来',
          text: '万以内的数要数位对齐；加减法要看清进位退位；有余数除法和倍数问题都要先判断数量关系。',
          visual: V.renderVerticalMath(356, 278, '+', { answer: 634, carries: { 1: '1', 2: '1' } }),
          note: '大数计算和表内乘除，都是在研究数量关系。'
        },
        {
          title: '时间与数量关系',
          text: '时间问题先找起点和终点；倍数问题先找1份；有余数问题先想每份多少、还剩多少。',
          visual: V.renderClock(8, 30, '8时30分'),
          note: '不同情境，先找“谁和谁比、怎么分”。'
        },
        {
          title: '综合实践：把知识用起来',
          text: '数学连环画、校园小导游、身体尺都在提醒我们：数学不是只写在纸上，还能帮我们安排时间、测量和讲故事。',
          visual: V.chapterScene('reviewB'),
          note: '会选方法、会说思路，才是真的学会。'
        }
      ],
      links: ['万以内数 ↔ 加减法 ↔ 估算验算', '时间、余数、倍数 ↔ 生活中的数量关系'],
      lab: {
        title: '总复习小实验',
        prompt: '科技书有6本，故事书是科技书的8倍。两种书一共有多少本？',
        visual: V.renderRatioDots(6, 48, '📚'),
        options: [
          { label: '48本', correct: false },
          { label: '54本', correct: true },
          { label: '42本', correct: false }
        ],
        explanation: '故事书有6×8=48本，再加上科技书6本：48+6=54本。',
        successText: '先求故事书，再把两种书合起来。'
      },
      recap: ['先找数量关系，再选时间、余数、倍数或大数加减。', '把知识连起来，就能解决更复杂的生活问题。']
    }
  };

  for (const chapter of D.CHAPTERS) {
    chapter.lesson = LESSONS[chapter.id];
  }
  D.LESSONS = LESSONS;
})();
