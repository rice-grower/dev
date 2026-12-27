'use strict';

// Mac版F案の固定標本。file:// の手帳からも通常の script で読み込める。
// 一作の記録は共有する。選択中の行、仮の採取数、保存結果は各手帳の側で持つ。
const notebookSamples = (() => {
  const traits = [
    ['sweet', '甘み', '食味'], ['umami', '旨み', '食味'], ['aroma', '香り', '食味'],
    ['sticky', '粘り', '食味'], ['firm', '硬さ', '食味'], ['loose', 'ほぐれやすさ', '食味'],
    ['size', '粒の大きさ', '米粒特性'], ['shape', '形状', '米粒特性'],
    ['strength', '強度', '米粒特性'], ['gloss', '艶', '米粒特性'],
    ['yield', '収量', '生産性', '単位'], ['speed', '生育速度', '生育特性', '週']
  ].map(([id, name, category, unit = '']) => ({id, name, category, unit}));

  const standard = {
    山霞: {sweet:75, umami:75, aroma:65, sticky:75, firm:50, loose:55,
      size:55, shape:40, strength:60, gloss:70, yield:35, speed:0},
    初恋: {sweet:50, umami:65, aroma:75, sticky:70, firm:45, loose:60,
      size:60, shape:50, strength:65, gloss:80, yield:30, speed:0}
  };

  // 発現度と伝達率は整数％。grade は認定元の格。id は並べ替えても変えない。
  function factor(id, trait, sign, origin, expression, transmission, grade = null) {
    return {id, trait, sign, origin, expression, transmission, grade,
      kind: grade ? '黄金' : '通常'};
  }
  const firstFactors = [
    factor('y-sweet', 'sweet', 1, '山霞', 90, 90),
    factor('y-sticky', 'sticky', 1, '山霞', 85, 85),
    factor('y-shape', 'shape', -1, '山霞', 70, 65),
    factor('y-aroma', 'aroma', -1, '山霞', 60, 70)
  ];

  // 第13回。通常因子だけでも食味六軸がすべて重なる二作。
  const ordinary = [
    factor('sweet-y1', 'sweet', 1, '山霞', 98, 24),
    factor('sweet-k', 'sweet', 1, '風待', 86, 64),
    factor('sweet-s', 'sweet', 1, '笹舟', 66, 92),
    factor('sweet-t', 'sweet', -1, '月白', 94, 84),
    factor('sweet-a', 'sweet', -1, '玉響', 84, 38),
    factor('sweet-d', 'sweet', -1, '大地', 72, 56),
    factor('umami-s', 'umami', 1, '笹舟', 80, 82),
    factor('umami-k', 'umami', -1, '風待', 20, 68),
    factor('aroma-k', 'aroma', 1, '風待', 96, 42),
    factor('aroma-t', 'aroma', -1, '月白', 36, 76),
    factor('sticky-y', 'sticky', 1, '山霞', 96, 78),
    factor('sticky-t', 'sticky', 1, '月白', 64, 44),
    factor('sticky-s', 'sticky', -1, '笹舟', 80, 32),
    factor('firm-t', 'firm', -1, '月白', 60, 80),
    factor('size-a', 'size', 1, '玉響', 90, 72),
    factor('shape-k', 'shape', 1, '風待', 80, 30),
    factor('shape-t', 'shape', -1, '月白', 40, 88),
    factor('strength-d', 'strength', 1, '大地', 96, 54),
    factor('gloss-s', 'gloss', -1, '笹舟', 66, 64),
    factor('yield-d', 'yield', 1, '大地', 96, 80),
    factor('yield-a', 'yield', 1, '玉響', 80, 32),
    factor('speed-s', 'speed', 1, '笹舟', 82, 72)
  ];
  const last = [
    factor('umami-s', 'umami', 1, '笹舟', 60, 46),
    factor('aroma-k', 'aroma', 1, '風待', 60, 48),
    factor('sticky-y', 'sticky', 1, '山霞', 80, 92),
    factor('firm-d', 'firm', 1, '大地', 32, 78),
    factor('firm-t', 'firm', -1, '月白', 92, 64),
    factor('loose-s', 'loose', 1, '笹舟', 72, 86),
    factor('loose-y', 'loose', -1, '山霞', 72, 38),
    factor('size-k', 'size', -1, '風待', 40, 54),
    factor('strength-d', 'strength', 1, '大地', 76, 80),
    factor('gloss-a', 'gloss', 1, '玉響', 60, 42),
    factor('yield-d', 'yield', 1, '大地', 68, 84),
    factor('speed-d', 'speed', -1, '大地', 80, 46)
  ];

  // 第9・10回の将来例。通常の二作を上書きしない。
  const withoutSweet = ordinary.filter(f => f.trait !== 'sweet');
  function withGrades(rows, grades) {
    return rows.map(f => grades[f.id] ? {...f, kind:'黄金', grade:grades[f.id]} : f);
  }
  const ripe = [
    factor('sweet-y1', 'sweet', 1, '山霞', 16, 84, '稲華'),
    factor('sweet-y2', 'sweet', 1, '山霞', 10, 62),
    factor('sweet-k', 'sweet', 1, '風待', 86, 64),
    factor('sweet-s', 'sweet', 1, '笹舟', 66, 92),
    factor('sweet-d', 'sweet', 1, '大地', 44, 36, '白輝'),
    factor('sweet-t', 'sweet', -1, '月白', 94, 84, '白銀'),
    factor('sweet-a', 'sweet', -1, '玉響', 84, 38),
    factor('sweet-s-minus', 'sweet', -1, '笹舟', 25, 56),
    ...withGrades(withoutSweet, {'aroma-t':'白輝', 'sticky-y':'白銀', 'strength-d':'稲華', 'yield-d':'白銀'})
  ];
  const previous = withGrades(last, {'umami-s':'稲華', 'size-k':'白銀', 'yield-d':'白輝'});

  // 01・04〜07で一つの計測結果を共有。既存見本の仮係数のみ。千分の一単位で集計する。
  // 同じ方向・由来はこの標本では最大二個。表示順が変わっても効果が大きい方を先に数える。
  function measure(trait, base, factors) {
    const rows = factors.filter(f => f.trait === trait.id);
    const weight = f => f.expression * (f.grade ? 15 : 10);
    const contributions = rows.map(f => {
      const second = rows.some(g => g.origin === f.origin && g.sign === f.sign && weight(g) > weight(f));
      return {...f, effect: f.sign * weight(f) * (second ? 8 : 10) / 10};
    });
    const sum = sign => contributions.reduce((n,f) => n + (f.sign === sign ? f.effect : 0), 0);
    const plus = sum(1), minus = sum(-1), net = plus + minus;
    const state = !rows.length ? '因子なし' : !plus && !minus ? '保有・未発現' :
      !net ? '正負が相殺' : net > 0 ? '＋方向に発現' : '−方向に発現';
    // 食味・米粒は表示の最終桁で最近接偶数丸め。山霞の粘り79.25 → 79.2。
    const raw = base * 1000 + net * 5;
    const tenths = Math.floor(raw / 100);
    const tie = raw % 100 === 50;
    const score = trait.unit
      ? base + Math.sign(net) * Math.round(Math.abs(net) * (trait.id === 'yield' ? 3 : 1) / 1000)
      : (tie ? tenths + tenths % 2 : Math.round(raw / 100)) / 10;
    return {base, score, state, count:rows.length, factors:contributions.map(f => ({...f, effect:f.effect/1000})),
      plus:plus/1000, minus:minus/1000, net:net/1000};
  }
  function crop(id, variety, factors, info = {}) {
    const base = standard[variety ?? '初恋'];
    const readings = Object.fromEntries(traits.map(t => [t.id, measure(t, base[t.id], factors)]));
    return {id, variety, readings, ...info};
  }

  const introduction = {
    id:'intro', name:'山霞', generation:1, stage:'導入時', units:1, stars:1,
    values:standard.山霞, factors:firstFactors
  };
  const parents = {
    autumn: {id:'autumn', name:'秋の雫', generation:11, stage:'収穫時',
      values:{sweet:53, umami:68, aroma:72, sticky:74, firm:43, loose:63, size:62, shape:50, strength:68, gloss:75}},
    dew: {id:'dew', name:'白露', generation:10, stage:'収穫時'}
  };
  const first = crop('first', '山霞', firstFactors, {
    name:null, generation:2, brand:null, rank:null, stars:1, favorite:null,
    note:'甘みと粘りが増し、香りは少し控えめです。',
    method:'自殖', primary:introduction, donor:null, year:1,
    theories:[], special:[], previous:null
  });
  const rich = crop('rich', '初恋', ripe, {
    name:'初霜', generation:12, brand:'稲光こまちの初恋', rank:'稲華', stars:4, favorite:'aroma',
    note:'ひと口目は、ほのかな甘み。あとから、香りが追いかけてきます。',
    method:'交配', primary:parents.autumn, donor:parents.dew, year:22,
    theories:['名族の矜持','盟約の契り'], special:['相剋相生','破調の美','和衷協同','不偏不党'],
    pact:{message:'いつ交わされたとも知れぬ約束が、果たされた。', trait:'aroma'},
    history:[
      {year:3, event:'ブランド設立'}, {year:10, week:33, event:'品種確立権獲得'},
      {year:11, week:33, event:'品種確立'}, {year:21, week:33, event:'稲華認定'}
    ],
    previous:crop('rich-last', '初恋', previous, {year:21})
  });

  // 固定例はどちらも中生。作期の一般則や実際の保存処理は扱わない。
  for (const item of [first, rich]) {
    const weeks = 20 - item.readings.speed.score;
    item.field = '第一圃場';
    item.season = '中生';
    item.timing = {plant:13, harvest:33, weeks, window:[13 + weeks, 18 + weeks]};
    item.collection = {max:Math.ceil(item.readings.yield.score / 10), deadline:{year:item.year + 1, week:16},
      status:'未採取', initial:1, saved:0};
  }

  // 04〜07だけの無名の比較標本。初恋と同じ標準値を借りる。初霜の履歴に差し込まない。
  const latent = [factor('sweet-y1', 'sweet', 1, '山霞', 0, 100), ...last];
  const comparisons = {
    basic: crop('basic', null, ordinary, {previous:crop('basic-last', null, last)}),
    latent: crop('latent', null, ordinary, {previous:crop('latent-last', null, latent)}),
    zero: crop('zero', null, withoutSweet, {previous:crop('zero-last', null, latent)})
  };

  // 06の一粒から08の記録へ。現在の一作とその両親は01・02と同じ参照。
  // 各行に「子に渡した親」とその相方を明記し、同祖の手掛かりと実際の伝達を分ける。
  const moon = {id:'moon', name:'月の宴', generation:8};
  const dusk = {id:'dusk', name:'夕凪', generation:9};
  const mist = {id:'mist', name:'朝霧', generation:7};
  const spring = {id:'spring', name:'春の音', generation:6};
  const viaAutumn = [
    [rich.primary, '基幹親', rich.donor],
    [moon, '提供親', {id:'evening', name:'宵待ち', generation:10}],
    [mist, '基幹親', {id:'koharu', name:'小春', generation:5}]
  ];
  const viaDew = [
    [rich.donor, '提供親', rich.primary],
    [dusk, '基幹親', mist],
    [spring, '提供親', {id:'chiaki', name:'千秋', generation:8}]
  ];
  function trace(id, branch, history) {
    const f = rich.readings.sweet.factors.find(row => row.id === id);
    return [{record:rich, factor:f}, ...branch.map(([record, role, partner], i) => {
      const [expression, transmission] = history[i];
      const grade = i === 0 ? f.grade : null;
      return {record, role, partner, factor:factor(id, f.trait, f.sign, f.origin, expression, transmission, grade),
        promotedAtCollection: i === 1 ? f.grade : null};
    })];
  }
  const richTrails = {
    'sweet-y1':trace('sweet-y1', viaAutumn, [[8,88],[0,92],[6,89]]),
    'sweet-y2':trace('sweet-y2', viaDew, [[19,68],[26,76],[21,72]]),
    'sweet-d':trace('sweet-d', viaAutumn, [[40,40],[36,48],[32,50]]),
    'sweet-t':trace('sweet-t', viaDew, [[91,78],[88,80],[80,76]])
  };
  const firstTrails = Object.fromEntries(firstFactors.map(f => [f.id, [
    {record:first, factor:first.readings[f.trait].factors.find(row => row.id === f.id)},
    {record:introduction, role:'自殖', partner:null, factor:f}
  ]]));
  // いずれの経路からも同一の朝霧を指す。印を切り替えても伝達経路には触れない。
  const hints = {
    rich: {'名族の矜持':[rich.primary, moon, mist, rich.donor], '盟約の契り':[rich.primary, rich.donor]},
    autumn: {'血脈の躍動':[moon, viaAutumn[1][2]]},
    dew: {'血脈の躍動':[dusk, mist]},
    moon: {'邂逅の導き':[mist, viaAutumn[2][2]]},
    dusk: {'邂逅の導き':[spring, viaDew[2][2]]}
  };

  // 差は画面に出す二値から。記録自体や該当項目がなければゼロで埋めない。
  function difference(item, trait, reference = 'standard') {
    const row = item.readings[trait];
    const base = {standard:row.base, previous:item.previous?.readings[trait].score,
      primary:item.primary?.values?.[trait], donor:item.donor?.values?.[trait]}[reference];
    return base == null ? null : Math.round((row.score - base) * 10) / 10;
  }
  const trails = {first:firstTrails, rich:richTrails};
  function freeze(value) {
    if (value && typeof value === 'object' && !Object.isFrozen(value)) {
      Object.freeze(value);
      Object.values(value).forEach(freeze);
    }
    return value;
  }
  return freeze({traits, first, rich, comparisons, trails, hints, difference});
})();

if (typeof module !== 'undefined') module.exports = notebookSamples;
