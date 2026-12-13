// コードシー ソーシャルギフト特集(スイーツ中心)
(function () {
  'use strict';

  var ITEM_BASE = 'https://item.rakuten.co.jp/patie/';
  var GIFT_QUERY = '/?gift=social'; // ソーシャルギフト購入への導線
  var IMG_BASE = 'https://thumbnail.image.rakuten.co.jp/@0_mall/patie/cabinet/';
  var IMG_SIZE = '?_ex=500x500';
  var CAMPAIGN_END = new Date('2027-01-06T09:59:00+09:00');

  // 掲載商品はいずれも isSocialGift:true を確認済み(2026/12/13)。godiva-044 は未対応のため掲載しない
  // from:true = 個数違い・タイプ違いがあり、最安の価格を「〜」で表示
  var SWEETS = {
    band1: [
      { id: 'rodycafe-003-b', img: 'name/rodyc07_s1.jpg', note: 'コーヒーも一緒に', name: 'Rody カフェタイムセット クッキー＆ドリップコーヒー', price: 1306 },
      { id: 'try-00003', img: 'food/sweets/cutesl11_s1b.jpg', note: 'いろんな味を少しずつ', name: '中島大祥堂 ひととえ キュートセレクション', price: 1549 },
      { id: 'aomushi-001', img: 'food/sweets/aomushi-001_s1.jpg', note: 'お子さんのいるお家に', name: 'はらぺこあおむし おやつアソート', price: 1630 },
      { id: 'pound_cake_001', img: 'etc_products5/sbpc2_s1a.jpg', note: 'コーヒー好きの方に', name: 'スターバックスコーヒー＆パウンドケーキ', price: 1980 }
    ],
    band2: [
      { id: 'igtd-010', img: 'etc_products6/igtda12_s1b.jpg', note: 'アーモンド香る', name: '井桁堂 ダックワーズ ガトーセレクション 12個', price: 2160 },
      { id: 'food-931', img: 'food/sweets5/food-931_s1.jpg', note: 'だれもが知る定番', name: 'ユーハイム バームクーヘン', price: 2170 },
      { id: 'ad-sweets-5291', img: 'food/sweets3/mrnn14_s1.jpg', note: 'しっとり焦がしキャラメル', name: '森の庭 焦がしキャラメルのバーム 12個', price: 2527 },
      { id: 'igtd-011', img: 'etc_products6/igtda16_s1b.jpg', note: 'アーモンド香る', name: '井桁堂 ダックワーズ ガトーセレクション 16個', price: 2660 },
      { id: 'igtd-003', img: 'food/sweets/igtsf14_s1b.jpg', note: '食べやすいスティック', name: '井桁堂 スティックケーキギフト 12個', price: 2660 },
      { id: 'food-138', img: 'food/sweets4/food-138_s1.jpg', note: '和菓子好きの方に', name: '河内駿河屋 京鶴ようかん 4本', price: 2680 },
      { id: 'pound_cake_002', img: 'etc_products5/sbpc3_s1a.jpg', note: 'コーヒー好きの方に', name: 'スターバックスコーヒー＆パウンドケーキ 計3個', price: 2680 },
      { id: 'food-01611', img: 'food/sweets7/food-01611_s1.jpg', note: '冷やして食べる', name: 'ひととえ 3層デザートプリンパフェ', price: 2680, from: true },
      { id: 'ad-sweets-5292', img: 'food/sweets3/mrnn17_s1.jpg', note: 'しっとり焦がしキャラメル', name: '森の庭 焦がしキャラメルのバーム 15個', price: 2700 },
      { id: 'aomushi-003', img: 'food/sweets/aomushi-003_s1.jpg', note: 'お子さんのいるお家に', name: 'はらぺこあおむし おやつアソート 大', price: 2710 },
      { id: 'food-047-b', img: 'food/sweets7/food-047-b_s1.jpg', note: '丹波の栗と黒豆', name: '中島大祥堂 丹波焼菓子詰合せ', price: 2818, from: true },
      { id: 'the-002-b', img: 'food/sweets2/the-002_s1.jpg', note: '濃厚キャラメル＋チョコ', name: 'ザ・スウィーツ キャラメルサンドクッキー 14個', price: 2880 },
      { id: 'food-01399', img: 'food/sweets6/food-01399_s1.jpg', note: 'みなさんで食べてね', name: 'ロシアケーキ 詰め合わせ', price: 2970, from: true }
    ],
    band3: [
      { id: 'kjra-007-b', img: 'etc_products5/ricef20_s1b.jpg', note: '甘いものが苦手な方に', name: '京寿楽庵 ライスフィールド ベイクド アンド フライド', price: 3142 },
      { id: 'try-00004', img: 'food/sweets/cutesl36_s1b.jpg', note: '大人数の職場に', name: '中島大祥堂 ひととえ キュートセレクション 36個', price: 3240 },
      { id: 'ad-sweets-5293', img: 'food/sweets3/mrnn20_s1.jpg', note: 'しっとり焦がしキャラメル', name: '森の庭 焦がしキャラメルのバーム 18個', price: 3240 },
      { id: 'hurrys-001', img: 'food/sweets/hr30_s1b.jpg', note: 'タルトも入った', name: 'ハリーズレシピ タルト・焼き菓子セット', price: 3240 },
      { id: 'danke-3000', img: 'food/sweets3/sf28_s1b.jpg', note: 'たっぷり28個', name: 'ひととえ スイーツファクトリー', price: 3240 },
      { id: 'the-003', img: 'food/sweets2/the-003_s1.jpg', note: '濃厚キャラメル＋チョコ', name: 'ザ・スウィーツ キャラメルサンドクッキー 20個', price: 3240 },
      { id: 'marutaka-379', img: 'food/food4/marutaka-379_s1.jpg', note: '柑橘の大福を食べ比べ', name: '一福百果 柑橘大福食べ比べセット', price: 3240 },
      { id: 'pound_cake_003', img: 'etc_products5/sbpc4_s1a.jpg', note: 'コーヒー好きの方に', name: 'スターバックスコーヒー＆パウンドケーキ 2本', price: 3290 },
      { id: 'food-734', img: 'food/food3/food-734_s1.jpg', note: 'お酒のおともにも', name: '法善寺あられ 海鮮あられミックス', price: 3400 },
      { id: 'goods-01879', img: 'food/sweets6/goods-01879_s1.jpg', note: 'バッグもついてくる', name: 'DEAN & DELUCA クーラーバッグとチョコサンドクッキー', price: 3680 },
      { id: 'food-819', img: 'food/sweets4/food-819_s1.jpg', note: 'ひんやり和スイーツ', name: 'なないろキッチン 北海道冷やしぜんざい 6本', price: 3996 }
    ],
    band4: [
      { id: 'food-01271', img: 'food/sweets6/food-01271_s1.jpg', note: 'とっておきのアイス', name: 'DEAN & DELUCA プレミアムアイスクリーム', price: 5940 },
      { id: 'ad-sweets-5400', img: 'food/sweets6/ad-sweets-5400_s1.jpg', note: '特別なお祝いに', name: 'ピエール・エルメ・パリ マカロン 15個', price: 7290 }
    ]
  };

  // カタログギフト(1万円以下)
  var CATALOG = [
    { id: 'cat-jill-002', img: 'catalog001/jill/jill33_s1b.jpg', note: 'コスメ好きの方に', name: 'JILLSTUART カード型カタログギフト', price: 4290 },
    { id: 'cat-dnd-003', img: 'catalog001/dad/cat-dnd-003_s1all.jpg', note: 'グルメな方に', name: 'DEAN & DELUCA カタログギフト', price: 4400, from: true },
    { id: 'catalog-selection_eo', img: 'products_page/catalog/premium/catalog5800.jpg', note: '楽天ランキング1位', name: 'コードシー プレミアムカタログギフト', price: 4660 },
    { id: 'cat-anacard-002', img: 'catalog001/freshselection/cat-anac-002_s1.jpg', note: '全国のおいしいものから', name: "ANA's FRESH SELECTION カード型カタログギフト", price: 5500 }
  ];

  // カタログ＋お菓子のセット(贈りやすい価格のもの)
  var SETS = [
    { id: 'cat-sweets-set-005', img: 'product/codec/cat-sweets-set-005.jpg', note: '和菓子好きの方に', name: 'カタログギフト＋銀座千疋屋ようかん', price: 4280 },
    { id: 'code-sset-001', img: 'product/codec/sset_s1a_2800.jpg', note: 'カタログ2,900円コース', name: 'カタログBOX＋バウムクーヘン', price: 5000 },
    { id: 'code-sset-005', img: 'product/codec/sset_s1a_4800.jpg', note: 'カタログ4,900円コース', name: 'カタログBOX＋バウムクーヘン', price: 6000 },
    { id: 'code-sset-006', img: 'product/codec/sset_s1a_5800.jpg', note: 'カタログ5,900円コース', name: 'カタログBOX＋バウムクーヘン', price: 7000 }
  ];

  // 新築祝いの家電・雑貨
  var HOME = [
    { id: 'goods-01603', img: '0000/default/s1/goods-01603_s1.jpg', note: 'トフィー', name: 'トースターミニ', price: 5500 },
    { id: 'goods-109', img: '0000/default/s1/goods-109_s1.jpg', note: 'トフィー', name: 'ハーフホットサンドメーカー', price: 4400, from: true },
    { id: 'goods-01655', img: '0000/default/s1/goods-01655_s1.jpg', note: 'トフィー', name: 'エアフライヤー ミニ 1.2L', price: 6600 },
    { id: 'goods-01837', img: '0000/default/s1/goods-01837_s1.jpg', note: 'トフィー', name: 'オートスープブレンダー', price: 9900 },
    { id: 'tower-046', img: '0000/ymj/ys1/tower-046_s01.jpg', note: '山崎実業 tower', name: 'ブレッドケース 選べる6タイプ', price: 5390, from: true },
    { id: 'ymj-00185', img: '0514/ymj/ys1/3840_s01.jpg', note: '山崎実業 tower', name: 'シンク下 伸縮鍋蓋＆フライパンスタンド', price: 3960 },
    { id: 'ymj-00281', img: '0000/ymj/ys1/4496_s01.jpg', note: '山崎実業 tower', name: '冷蔵庫横マグネット収納ポケット 3段', price: 2750 },
    { id: 'cat-tower-005', img: 'catalog001/webcat/cat-tower-005_s1.jpg', note: '山崎実業 tower', name: 'tower カード型カタログギフト', price: 5280 },
    { id: 'goods-01498', img: '0000/default/s1/goods-01498_s1.jpg', note: 'コレール', name: 'フライパン 20cm', price: 9900 },
    { id: 'goods-01500', img: '0000/default/s1/goods-01500_s1.jpg', note: 'コレール', name: 'フライパン 26cm', price: 13200 }
  ];

  // FVで入れ替える英字と日本語
  var WORDS = [
    { en: 'THANKS', ja: '昨日はごちそうさまでした' },
    { en: 'BIRTHDAY', ja: 'お誕生日おめでとう' },
    { en: 'CONGRATS', ja: 'ご結婚おめでとう' }
  ];
  var WORD_MS = 2600;

  // シーンのスマホ内で流す会話(img は商品画像のパス)
  var CHATS = [
    { to: 'みさき', say: '昨日はごちそうさまでした！<br>ほんの気持ちです', img: 'food/sweets2/the-002_s1.jpg', reply: 'えー！うれしい、ありがとう' },
    { to: 'けんた', say: 'お誕生日おめでとう！<br>コーヒーと一緒にどうぞ', img: 'etc_products5/sbpc2_s1a.jpg', reply: 'スタバのやつ！最高' },
    { to: '佐藤さん', say: 'ご結婚おめでとうございます！<br>おふたりでどうぞ', img: 'food/sweets6/ad-sweets-5400_s1.jpg', reply: 'ありがとう！ふたりでいただくね' }
  ];
  var TIMING = { typing: 900, gift: 900, reply: 1100, hold: 2800 };

  var DAY_MS = 86400000;
  var HOUR_MS = 3600000;
  var MINUTE_MS = 60000;
  var SECOND_MS = 1000;

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js');

  function yen(n) { return n.toLocaleString('ja-JP'); }

  function escapeHtml(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function card(item) {
    var a = document.createElement('a');
    a.className = 'card reveal';
    a.href = ITEM_BASE + item.id + GIFT_QUERY;
    a.innerHTML =
      '<div class="card__img"><img src="' + IMG_BASE + item.img + IMG_SIZE + '" alt="' + escapeHtml(item.name) + '" width="500" height="500" loading="lazy"></div>' +
      '<p class="card__note">' + escapeHtml(item.note) + '</p>' +
      '<p class="card__name">' + escapeHtml(item.name) + '</p>' +
      '<p class="card__price"><b class="en">' + yen(item.price) + '</b>円' + (item.from ? '〜' : '') + '</p>';
    return a;
  }

  function render(id, items) {
    var grid = document.getElementById(id);
    if (!grid) return;
    var frag = document.createDocumentFragment();
    items.forEach(function (item) { frag.appendChild(card(item)); });
    grid.appendChild(frag);
  }

  // FV: 一番上の英字を入れ替える
  function startWords() {
    var en = document.getElementById('fvWord');
    var ja = document.getElementById('fvSay');
    if (!en || !ja || reduceMotion) return;
    var index = 0;
    setInterval(function () {
      index = (index + 1) % WORDS.length;
      en.classList.add('out');
      ja.classList.add('out');
      setTimeout(function () {
        en.textContent = WORDS[index].en;
        ja.textContent = '「' + WORDS[index].ja + '」';
        en.classList.remove('out');
        ja.classList.remove('out');
      }, 350);
    }, WORD_MS);
  }

  function el(tag, cls, html) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (html) node.innerHTML = html;
    return node;
  }

  function giftBubble(c) {
    return el('div', 'msg-gift',
      '<img src="' + IMG_BASE + c.img + '?_ex=360x360" alt="">' +
      '<p>ギフトが届きました</p><span>ギフトを受け取る</span>');
  }

  // スマホ: ひとこと→ギフト→返信 を3つのシーンで繰り返す
  function startChat() {
    var chat = document.getElementById('chat');
    var name = document.getElementById('chatName');
    if (!chat || !name) return;
    var index = 0;

    if (reduceMotion) {
      chat.appendChild(el('div', 'msg msg-me', CHATS[0].say));
      chat.appendChild(giftBubble(CHATS[0]));
      chat.appendChild(el('div', 'msg msg-you', CHATS[0].reply));
      return;
    }

    function play() {
      var c = CHATS[index];
      index = (index + 1) % CHATS.length;
      chat.innerHTML = '';
      name.textContent = c.to;
      var typing = el('div', 'typing', '<i></i><i></i><i></i>');
      chat.appendChild(typing);
      setTimeout(function () {
        chat.removeChild(typing);
        chat.appendChild(el('div', 'msg msg-me', c.say));
      }, TIMING.typing);
      setTimeout(function () { chat.appendChild(giftBubble(c)); }, TIMING.typing + TIMING.gift);
      setTimeout(function () { chat.appendChild(el('div', 'msg msg-you', c.reply)); },
        TIMING.typing + TIMING.gift + TIMING.reply);
      setTimeout(play, TIMING.typing + TIMING.gift + TIMING.reply + TIMING.hold);
    }
    play();
  }

  // スマホの両脇に紙吹雪を降らせる(スマホの後ろの真ん中は空ける)
  var CONFETTI_COLORS = ['#e0587f', '#ffc2d1', '#f4ebdd', '#c23f66', '#e8c9a0'];
  var CONFETTI_COUNT = 26;
  function startConfetti() {
    var talk = document.getElementById('talk');
    if (!talk || reduceMotion) return;
    var box = el('div', 'confetti');
    box.setAttribute('aria-hidden', 'true');
    for (var i = 0; i < CONFETTI_COUNT; i++) {
      var side = i % 2 === 0 ? Math.random() * 28 : 72 + Math.random() * 28; // 左右の端28%ずつ
      var w = 6 + Math.random() * 7;
      var piece = el('i', Math.random() < 0.3 ? 'c' : '');
      piece.style.left = side + '%';
      piece.style.width = w + 'px';
      piece.style.height = (piece.className ? w : w * 0.45) + 'px';
      piece.style.background = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
      piece.style.setProperty('--dx', (Math.random() * 60 - 30) + 'px');
      piece.style.setProperty('--rot', (360 + Math.random() * 540) + 'deg');
      piece.style.animationDuration = (5 + Math.random() * 4) + 's';
      piece.style.animationDelay = (-Math.random() * 9) + 's';
      box.appendChild(piece);
    }
    talk.insertBefore(box, talk.firstChild);
  }

  // 目玉: ポインターの方を見る
  function startEyes() {
    var pupils = document.querySelectorAll('.eye i');
    if (!pupils.length || reduceMotion) return;
    var MAX = 0.22; // 目の大きさに対する黒目の移動量
    window.addEventListener('pointermove', function (e) {
      pupils.forEach(function (p) {
        var r = p.parentNode.getBoundingClientRect();
        var dx = e.clientX - (r.left + r.width / 2);
        var dy = e.clientY - (r.top + r.height / 2);
        var len = Math.sqrt(dx * dx + dy * dy) || 1;
        var k = Math.min(1, len / 300);
        p.style.transform = 'translate(' + (dx / len * k * MAX * r.width) + 'px,' + (dy / len * k * MAX * r.height) + 'px)';
      });
    }, { passive: true });
  }

  function pad(n) { return (n < 10 ? '0' : '') + n; }

  function countdownHtml(remain) {
    var days = Math.floor(remain / DAY_MS);
    var hours = Math.floor((remain % DAY_MS) / HOUR_MS);
    var minutes = Math.floor((remain % HOUR_MS) / MINUTE_MS);
    var seconds = Math.floor((remain % MINUTE_MS) / SECOND_MS);
    return '<span class="cd-label">終了まで</span>' +
      (days > 0 ? '<b>' + days + '</b>日' : '') +
      '<b>' + pad(hours) + '</b>時間<b>' + pad(minutes) + '</b>分<b>' + pad(seconds) + '</b>秒';
  }

  function startCountdown() {
    var nodes = document.querySelectorAll('[data-cd]');
    var timer;
    function tick() {
      var remain = CAMPAIGN_END - new Date();
      if (remain <= 0) {
        nodes.forEach(function (n) { n.innerHTML = ''; });
        clearInterval(timer);
        return;
      }
      var html = countdownHtml(remain);
      nodes.forEach(function (n) { n.innerHTML = html; });
    }
    tick();
    timer = setInterval(tick, SECOND_MS);
  }

  function startReveal() {
    var nodes = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      nodes.forEach(function (n) { n.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        io.unobserve(e.target);
      });
    }, { threshold: 0.12 });
    nodes.forEach(function (n) { io.observe(n); });
  }

  // 価格帯メニュー: いま見ている価格帯に印をつける
  function startBandNav() {
    var links = document.querySelectorAll('[data-band]');
    if (!links.length || !('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (l) { l.classList.toggle('is-on', l.getAttribute('data-band') === e.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['band1', 'band2', 'band3', 'band4'].forEach(function (id) {
      var sec = document.getElementById(id);
      if (sec) io.observe(sec);
    });
  }

  function startFloatCta() {
    var cta = document.getElementById('floatCta');
    var fv = document.querySelector('.fv');
    var foot = document.querySelector('.foot');
    if (!cta || !fv || !foot) return;
    function update() {
      var pastFv = window.scrollY > fv.offsetTop + fv.offsetHeight * 0.6;
      var atFoot = foot.getBoundingClientRect().top < window.innerHeight;
      cta.classList.toggle('show', pastFv && !atFoot);
    }
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  render('gridBand1', SWEETS.band1);
  render('gridBand2', SWEETS.band2);
  render('gridBand3', SWEETS.band3);
  render('gridBand4', SWEETS.band4);
  render('gridCatalog', CATALOG);
  render('gridSets', SETS);
  render('gridHome', HOME);
  startWords();
  startChat();
  startConfetti();
  startEyes();
  startCountdown();
  startReveal();
  startBandNav();
  startFloatCta();
})();
