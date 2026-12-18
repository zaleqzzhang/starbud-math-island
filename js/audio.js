(function () {
  'use strict';

  const VOICE_REVISION = 'neural-20261218';
  const MUSIC_VOLUME = 0.15;
  const MUSIC_DUCKED_VOLUME = 0.065;
  const VOICE_VOLUME = 0.95;

  const MUSIC = {
    home: 'assets/audio/music/home.mp3',
    classify: 'assets/audio/music/classify.mp3',
    mult16: 'assets/audio/music/mult16.mp3',
    div16: 'assets/audio/music/div16.mp3',
    guide: 'assets/audio/music/guide.mp3',
    length: 'assets/audio/music/length.mp3',
    bodyruler: 'assets/audio/music/bodyruler.mp3',
    mult79: 'assets/audio/music/mult79.mp3',
    reviewA: 'assets/audio/music/reviewA.mp3',
    time: 'assets/audio/music/time.mp3',
    remainder: 'assets/audio/music/remainder.mp3',
    ratio: 'assets/audio/music/ratio.mp3',
    placevalue: 'assets/audio/music/placevalue.mp3',
    addsubBig: 'assets/audio/music/addsubBig.mp3',
    comic: 'assets/audio/music/comic.mp3',
    reviewB: 'assets/audio/music/reviewB.mp3'
  };

  const SFX = {
    click: 'assets/audio/sfx/click.mp3',
    pop: 'assets/audio/sfx/pop.mp3',
    correct: 'assets/audio/sfx/correct.mp3',
    wrong: 'assets/audio/sfx/wrong.mp3',
    win: 'assets/audio/sfx/win.mp3',
    coin: 'assets/audio/sfx/coin.mp3'
  };

  const SFX_VOLUME = {
    click: 0.34,
    pop: 0.46,
    correct: 0.58,
    wrong: 0.48,
    win: 0.68,
    coin: 0.54
  };

  const VOICE_TEXT = {
    welcome: '嗨，欢迎来到星芽数学岛！我是小芽老师，也是你的探险伙伴。准备好了吗？我们一起出发，去发现藏在生活里的数学吧！',
    'intro-warmup': '每日热身开始啦！先活动活动小脑筋，不着急，慢慢算。',
    'intro-practice': '口算碰碰车出发喽！看清数字和符号，稳稳地算，准确最重要。',
    'intro-review': '错题小怪兽来啦！别怕，我们一起把卡住的地方再看一遍，把它变成你的新本领。',
    'intro-classify': '欢迎来到彩虹分类屋！这里的东西五颜六色。先选好分类标准，再一个一个分清楚，做到不重复、不遗漏。',
    'intro-mult16': '泡泡海湾到啦！看，每盘都有同样多的泡泡。数一数有几个几，你就会发现，乘法就是把几个相同加数合起来。',
    'intro-div16': '欢迎来到云朵集市！把东西每份分得同样多，叫作平均分。除法呀，就藏在这种公平的分法里。',
    'intro-guide': '方向罗盘岛到啦！看地图，先记牢：上北、下南、左西、右东。说路线时，别忘了讲清方向和走了几格。',
    'intro-length': '这里是量量峡谷。测量前，先统一长度单位。记住，一米等于一百厘米，小尺子也能量出大世界。',
    'intro-bodyruler': '欢迎来到身体尺子谷！伸出小手量一拃，张开手臂量一庹，再迈开步子走一步。身体尺很方便，不过每个人的可不一样哦。',
    'intro-mult79': '欢迎来到口诀星河！七、八、九的乘法口诀，就像会发光的小星星。同一句口诀，既能算乘法，也能帮我们求商。',
    'intro-reviewA': '欢迎来到联结星球！把表内乘除、方向和测量、分类和统计，连成一张知识网。你会发现，知识越连越牢固。',
    'intro-time': '时钟小镇到啦！先看时针走过几，再看分针走了几个大格，最后别忘了小小的秒针。记住，一时等于六十分。',
    'intro-remainder': '欢迎来到余数码头！平均分完以后，还剩下的那一点，就是余数。余数一定要比除数小，这一点可别忘啦。',
    'intro-ratio': '欢迎来到倍数花园！先找到一份是多少，再看另一个量有这样的几份。看懂了这个关系，倍数问题就不难啦。',
    'intro-placevalue': '千数星河到了！个、十、百、千、万，相邻数位满十进一。算盘上，一颗上珠表示五，一颗下珠表示一。',
    'intro-addsubBig': '这里是运算工厂！做万以内的加减法，相同数位要对齐，从个位算起。满十进一，不够减，就退一当十。',
    'intro-comic': '欢迎来到数学连环画馆！读故事时，先找数学信息，再提出数学问题，最后选对算式，把故事讲清楚。',
    'intro-reviewB': '总复习航站到啦！把时间、有余数的除法、倍数，还有万以内的加减法，连起来用一用。准备好了吗？我们出发！',
    'praise-0': '答对啦，你的思路真清楚！',
    'praise-1': '太棒了，这一步走得很稳！',
    'praise-2': '真不错，你把题目看懂了！',
    'praise-3': '亮晶晶的一颗星，送给你！',
    'praise-4': '就是这样做，继续保持！',
    'praise-5': '答对啦，你越来越会思考了！',
    'retry-0': '差一点点，再想一想。',
    'retry-1': '没关系，看看提示，再试一次。',
    'retry-2': '别着急，你可以的，慢慢来。',
    solution: '没关系，看懂这一步，就是往前迈了一大步。',
    'result-3': '太棒啦！你把这座知识岛点亮了！',
    'result-2': '真不错，你的思考很稳。再练一次，会更棒！',
    'result-1': '完成就是进步，我们继续向前！'
  };

  const VOICE = Object.fromEntries(
    Object.entries(VOICE_TEXT).map(([key, text]) => [key, { file: `assets/audio/voice/${key}.mp3`, text }])
  );

  function versioned(path) {
    return `${path}?v=${VOICE_REVISION}`;
  }

  class AudioDirector {
    constructor() {
      this.enabled = true;
      this.unlocked = false;
      this.currentMusic = null;
      this.voiceDucked = false;
      this.musicDecks = [this.createMusicDeck(), this.createMusicDeck()];
      this.activeDeck = 0;
      this.voiceAudio = null;
      this.speechVoices = [];
      this.loadSpeechVoices();
    }

    createMusicDeck() {
      const audio = new Audio();
      audio.loop = true;
      audio.preload = 'auto';
      audio.volume = 0;
      return { audio, timer: null };
    }

    activeMusicDeck() {
      return this.musicDecks[this.activeDeck];
    }

    musicTarget() {
      return this.voiceDucked ? MUSIC_DUCKED_VOLUME : MUSIC_VOLUME;
    }

    loadSpeechVoices() {
      if (!('speechSynthesis' in window)) return;
      const refresh = () => {
        try {
          this.speechVoices = window.speechSynthesis.getVoices() || [];
        } catch (error) {
          this.speechVoices = [];
        }
      };
      refresh();
      try {
        window.speechSynthesis.addEventListener('voiceschanged', refresh);
      } catch (error) {
        window.speechSynthesis.onvoiceschanged = refresh;
      }
    }

    setEnabled(enabled) {
      this.enabled = Boolean(enabled);
      if (!this.enabled) {
        this.stopVoice();
        this.musicDecks.forEach((deck) => {
          this.clearDeckTimer(deck);
          deck.audio.pause();
          deck.audio.volume = 0;
        });
      } else if (this.unlocked && this.currentMusic) {
        this.playMusic(this.currentMusic, true);
      }
    }

    unlock() {
      if (this.unlocked) return;
      this.unlocked = true;
      if (this.enabled && this.currentMusic) this.playMusic(this.currentMusic, true);
    }

    clearDeckTimer(deck) {
      if (deck.timer) {
        window.clearInterval(deck.timer);
        deck.timer = null;
      }
    }

    fadeDeck(deck, target, duration = 500, stopAtEnd = false) {
      this.clearDeckTimer(deck);
      const safeTarget = Math.max(0, Math.min(1, target));
      const start = deck.audio.volume;
      if (duration <= 0) {
        deck.audio.volume = stopAtEnd ? 0 : safeTarget;
        if (stopAtEnd) deck.audio.pause();
        return;
      }
      const steps = Math.max(1, Math.round(duration / 40));
      let step = 0;
      deck.timer = window.setInterval(() => {
        step += 1;
        const progress = Math.min(1, step / steps);
        deck.audio.volume = Math.max(0, Math.min(1, start + (safeTarget - start) * progress));
        if (progress >= 1) {
          this.clearDeckTimer(deck);
          if (stopAtEnd) {
            deck.audio.pause();
            deck.audio.volume = 0;
          }
        }
      }, 40);
    }

    playMusic(id, force = false) {
      const nextId = id && MUSIC[id] ? id : 'home';
      const sameTrack = this.currentMusic === nextId;
      this.currentMusic = nextId;
      if (!this.enabled) return;
      const url = MUSIC[nextId];
      const target = this.musicTarget();
      const current = this.activeMusicDeck();
      if (sameTrack && current.audio.src && current.audio.src.endsWith(`/${nextId}.mp3`)) {
        if (!current.audio.paused) {
          if (force) this.fadeDeck(current, target, 450);
          return;
        }
        const retry = current.audio.play();
        if (retry && retry.catch) retry.catch(() => { this.unlocked = false; });
        this.fadeDeck(current, target, 650);
        return;
      }

      if (current.audio.src) this.fadeDeck(current, 0, 520, true);

      this.activeDeck = 1 - this.activeDeck;
      const next = this.activeMusicDeck();
      this.clearDeckTimer(next);
      next.audio.pause();
      next.audio.src = url;
      next.audio.loop = true;
      next.audio.currentTime = 0;
      next.audio.volume = 0;
      const promise = next.audio.play();
      if (promise && promise.catch) promise.catch(() => { this.unlocked = false; });
      this.fadeDeck(next, target, 850);
    }

    stopMusic() {
      this.musicDecks.forEach((deck) => {
        this.clearDeckTimer(deck);
        deck.audio.pause();
        deck.audio.volume = 0;
      });
    }

    duck(on) {
      if (this.voiceDucked === on) return;
      this.voiceDucked = on;
      if (!this.enabled || !this.currentMusic) return;
      const current = this.activeMusicDeck();
      if (!current.audio.paused) this.fadeDeck(current, this.musicTarget(), on ? 220 : 560);
    }

    playSfx(kind) {
      if (!this.enabled) return;
      const source = SFX[kind];
      if (!source) return;
      try {
        const audio = new Audio(source);
        audio.preload = 'auto';
        audio.volume = SFX_VOLUME[kind] ?? 0.5;
        const promise = audio.play();
        if (promise && promise.catch) promise.catch(() => {});
      } catch (error) {
        // Ignore blocked playback in restricted browsers.
      }
    }

    stopVoice(restoreMusic = true) {
      if (this.voiceAudio) {
        this.voiceAudio.onended = null;
        this.voiceAudio.onerror = null;
        this.voiceAudio.pause();
        this.voiceAudio.currentTime = 0;
        this.voiceAudio = null;
      }
      if ('speechSynthesis' in window) {
        try { window.speechSynthesis.cancel(); } catch (error) {}
      }
      if (restoreMusic) this.duck(false);
    }

    playVoiceFile(file, fallbackText = '') {
      if (!this.enabled || !file) return false;
      this.stopVoice(false);
      this.duck(true);
      try {
        const audio = new Audio(versioned(file));
        audio.preload = 'auto';
        audio.volume = VOICE_VOLUME;
        this.voiceAudio = audio;
        let recovered = false;
        const finish = () => {
          if (this.voiceAudio !== audio) return;
          this.voiceAudio = null;
          this.duck(false);
        };
        const recover = () => {
          if (recovered || this.voiceAudio !== audio) return;
          recovered = true;
          this.voiceAudio = null;
          this.duck(false);
          if (fallbackText) this.speak(fallbackText, { duck: true });
        };
        audio.onended = finish;
        audio.onerror = recover;
        const promise = audio.play();
        if (promise && promise.catch) {
          promise.catch(() => {
            if (!this.unlocked) {
              if (this.voiceAudio === audio) this.voiceAudio = null;
              this.duck(false);
              return;
            }
            recover();
          });
        }
        return true;
      } catch (error) {
        this.duck(false);
        return false;
      }
    }

    playVoice(key, fallbackText = '') {
      if (!this.enabled) return false;
      const entry = VOICE[key];
      const text = fallbackText || entry?.text || '';
      if (!entry) return text ? this.speak(text, { duck: true }) : false;
      return this.playVoiceFile(entry.file, text);
    }

    playLessonStep(chapterId, stepIndex, fallbackText = '') {
      return this.playVoiceFile(`assets/audio/voice/lesson-${chapterId}-${stepIndex}.mp3`, fallbackText);
    }

    playLabVoice(chapterId, kind, fallbackText = '') {
      return this.playVoiceFile(`assets/audio/voice/lab-${chapterId}-${kind}.mp3`, fallbackText);
    }

    playRecap(chapterId, fallbackText = '') {
      return this.playVoiceFile(`assets/audio/voice/recap-${chapterId}.mp3`, fallbackText);
    }

    pickSpeechVoice() {
      if (!this.speechVoices.length) this.loadSpeechVoices();
      const voices = this.speechVoices;
      const preferred = ['xiaoxiao', 'xiaoyi', 'yunxi', 'tingting', 'meijia', '普通话', 'chinese'];
      for (const name of preferred) {
        const match = voices.find(voice => (voice.name || '').toLowerCase().includes(name));
        if (match) return match;
      }
      return voices.find(voice => /^zh[-_](CN|Hans)/i.test(voice.lang || ''))
        || voices.find(voice => /^zh/i.test(voice.lang || ''))
        || null;
    }

    normalizeSpeechText(text) {
      return String(text || '')
        .replace(/(\d{1,2}):(\d{2})/g, '$1时$2分')
        .replace(/[（(]\s*[）)]/g, '括号')
        .replace(/……/g, '余')
        .replace(/[×]/g, '乘')
        .replace(/[÷]/g, '除以')
        .replace(/[+]/g, '加')
        .replace(/[−-]/g, '减')
        .replace(/[=]/g, '等于')
        .replace(/[>]/g, '大于')
        .replace(/[<]/g, '小于')
        .replace(/○/g, '圆圈')
        .replace(/□/g, '方框')
        .replace(/[～~]/g, '到')
        .replace(/\s+/g, ' ')
        .trim();
    }

    speak(text, options = {}) {
      if (!this.enabled) return false;
      if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') return false;
      const normalized = this.normalizeSpeechText(text);
      if (!normalized) return false;
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(normalized);
        utter.lang = 'zh-CN';
        utter.rate = options.rate ?? 0.9;
        utter.pitch = options.pitch ?? 1.02;
        utter.volume = 1;
        const voice = this.pickSpeechVoice();
        if (voice) utter.voice = voice;
        if (options.duck !== false) {
          this.duck(true);
          const restore = () => this.duck(false);
          utter.onend = restore;
          utter.onerror = restore;
        }
        window.speechSynthesis.speak(utter);
        return true;
      } catch (error) {
        if (options.duck !== false) this.duck(false);
        return false;
      }
    }
  }

  window.MathIslandAudio = {
    create: () => new AudioDirector(),
    MUSIC,
    SFX,
    VOICE,
    VOICE_TEXT,
    VOICE_REVISION
  };
})();
