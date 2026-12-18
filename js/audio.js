(function () {
  'use strict';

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
    welcome: '欢迎来到星芽数学岛！我是你的探险伙伴，一起出发吧！',
    'intro-warmup': '每日热身开始啦。放松一点，慢慢算。',
    'intro-practice': '口算碰碰车出发！不着急，准确最重要。',
    'intro-review': '错题小怪兽来啦。我们一起把卡住的地方再看一遍。',
    'intro-classify': '欢迎来到彩虹分类屋。先选好分类标准，再把图形一个一个分清楚。',
    'intro-mult16': '泡泡海湾到了。数一数，有几个几？乘法就是几个相同加数相加。',
    'intro-div16': '欢迎来到云朵集市。把物品平均分一分，除法就藏在里面。',
    'intro-guide': '欢迎来到方向罗盘岛。记住，地图上北下南，左西右东。',
    'intro-length': '这里是量量峡谷。先统一长度单位，再用直尺量一量。',
    'intro-bodyruler': '身体尺子谷到了。伸出小手量一拃，张开手臂量一庹，再迈开步子走一走。',
    'intro-mult79': '欢迎来到口诀星河。同一句口诀，既能帮我们算乘法，也能帮我们算除法。',
    'intro-reviewA': '欢迎来到联结星球。把学过的知识连成一张网，你会记得更牢。',
    'intro-time': '时钟小镇到了。看清时针和分针，也别忘了小小的秒针。',
    'intro-remainder': '欢迎来到余数码头。平均分完以后，剩下的数，就是余数。',
    'intro-ratio': '欢迎来到倍数花园。先找到一份，再看看另一个量有这样的几份。',
    'intro-placevalue': '千数星河到了。数位对齐，一颗上珠表示五，一颗下珠表示一。',
    'intro-addsubBig': '这里是运算工厂。相同数位对齐，从个位算起，记得进位和退位。',
    'intro-comic': '欢迎来到数学连环画馆。从故事里找信息，提问题，再讲给大家听。',
    'intro-reviewB': '总复习航站到了。把时间、数、分一分和算一算，都连起来用一用。',
    'praise-0': '答对啦，思路真清楚！',
    'praise-1': '太棒了，这一步很稳！',
    'praise-2': '漂亮！你把题目看懂了。',
    'praise-3': '星星亮起来了！',
    'praise-4': '就是这样，继续保持！',
    'praise-5': '答对啦，你越来越会思考了！',
    'retry-0': '差一点点，再想一想。',
    'retry-1': '没关系，看看提示，再试一次。',
    'retry-2': '别着急，你可以的。',
    solution: '没关系，看懂这一步，就是往前迈了一大步。',
    'result-3': '太棒了，你把这座知识岛点亮啦！',
    'result-2': '真不错，你的思考很稳，再练一次会更棒。',
    'result-1': '完成就是进步，我们继续向前！'
  };

  const VOICE = Object.fromEntries(
    Object.entries(VOICE_TEXT).map(([key, text]) => [key, { file: `assets/audio/voice/${key}.mp3`, text }])
  );

  class AudioDirector {
    constructor() {
      this.enabled = true;
      this.unlocked = false;
      this.currentMusic = null;
      this.voiceDucked = false;
      this.music = new Audio();
      this.music.loop = true;
      this.music.preload = 'auto';
      this.music.volume = 0;
      this.voiceAudio = null;
      this.fadeTimer = null;
      this.speechVoices = [];
      this.loadSpeechVoices();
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
        this.music.pause();
        this.clearFade();
        this.music.volume = 0;
      } else if (this.unlocked && this.currentMusic) {
        this.playMusic(this.currentMusic, true);
      }
    }

    unlock() {
      if (this.unlocked) return;
      this.unlocked = true;
      if (this.enabled && this.currentMusic) this.playMusic(this.currentMusic, true);
    }

    clearFade() {
      if (this.fadeTimer) {
        window.clearInterval(this.fadeTimer);
        this.fadeTimer = null;
      }
    }

    fadeTo(target, duration = 500) {
      this.clearFade();
      const start = this.music.volume;
      const steps = Math.max(1, Math.round(duration / 40));
      let step = 0;
      this.fadeTimer = window.setInterval(() => {
        step += 1;
        const progress = Math.min(1, step / steps);
        this.music.volume = Math.max(0, Math.min(1, start + (target - start) * progress));
        if (progress >= 1) this.clearFade();
      }, 40);
    }

    playMusic(id, force = false) {
      const nextId = id && MUSIC[id] ? id : 'home';
      this.currentMusic = nextId;
      if (!this.enabled) return;
      const url = MUSIC[nextId];
      const target = this.voiceDucked ? 0.10 : 0.18;
      if (this.music.src && this.music.src.endsWith(`/${nextId}.mp3`)) {
        if (!this.music.paused) {
          if (force) this.fadeTo(target, 450);
          return;
        }
        const retry = this.music.play();
        if (retry && retry.catch) retry.catch(() => { this.unlocked = false; });
        this.fadeTo(target, 650);
        return;
      }
      this.clearFade();
      this.music.pause();
      this.music.src = url;
      this.music.loop = true;
      this.music.currentTime = 0;
      this.music.volume = 0;
      const promise = this.music.play();
      if (promise && promise.catch) promise.catch(() => { this.unlocked = false; });
      this.fadeTo(target, 700);
    }

    stopMusic() {
      this.clearFade();
      this.music.pause();
      this.music.volume = 0;
    }

    duck(on) {
      if (this.voiceDucked === on) return;
      this.voiceDucked = on;
      if (this.enabled && this.music && !this.music.paused) {
        this.fadeTo(on ? 0.10 : 0.18, on ? 220 : 520);
      }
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

    stopVoice() {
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
      this.duck(false);
    }

    playVoice(key, fallbackText = '') {
      if (!this.enabled) return false;
      const entry = VOICE[key];
      this.stopVoice();
      const text = fallbackText || entry?.text || '';
      this.duck(true);
      if (entry) {
        try {
          const audio = new Audio(entry.file);
          audio.preload = 'auto';
          audio.volume = 0.96;
          this.voiceAudio = audio;
          let recovered = false;
          const recover = () => {
            if (recovered) return;
            recovered = true;
            this.voiceAudio = null;
            this.duck(false);
            if (text) this.speak(text, { duck: true });
          };
          audio.onended = () => {
            this.voiceAudio = null;
            this.duck(false);
          };
          audio.onerror = recover;
          const promise = audio.play();
          if (promise && promise.catch) {
            promise.catch(() => {
              if (!this.unlocked) {
                this.voiceAudio = null;
                this.duck(false);
                return;
              }
              recover();
            });
          }
          return true;
        } catch (error) {
          this.duck(false);
        }
      }
      return text ? this.speak(text, { duck: true }) : false;
    }

    pickSpeechVoice() {
      if (!this.speechVoices.length) this.loadSpeechVoices();
      const voices = this.speechVoices;
      const preferred = ['tingting', 'xiaoxiao', 'yunxi', 'meijia', '普通话', 'chinese'];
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
        .replace(/（\s*）/g, '括号')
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
        utter.rate = options.rate ?? 0.88;
        utter.pitch = options.pitch ?? 1.04;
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
    VOICE_TEXT
  };
})();
