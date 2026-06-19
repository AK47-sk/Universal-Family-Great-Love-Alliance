// ========== Character Data (Fang Yuan first, others sorted by importance) ==========
const characters = [
  // ---- 方源 - 盟主，最大篇幅 ----
  {
    name: '方源',
    title: '大爱仙尊',
    lineage: '炼道 · 变化道 · 力道 · 宙道 · 星道 · 智道',
    avatar: '源',
    avatarImg: '1773160226195.png',
    shortBio: '天地一家大爱盟盟主，蛊世界第一魔尊。五百年前世记忆，以春秋蝉重生，步步为营登顶九转。创立大爱盟，以"大爱无疆"之名统御天下蛊修。其真实目的为追求永生，打破宿命蛊之桎梏。精通炼道、变化道、力道、宙道、星道、智道等诸般道脉，堪称万古第一全才。前世遭人围杀陨落，凭借春秋蝉蛊重生至五百年前。重活一世，他以冷静到近乎冷酷的理智谋划一切，从不被情感左右。先后入正道青茅山、魔道黑家、北原各部、东海散修联盟，辗转于正魔之间，最终以"大爱"之名创建天地一家大爱盟，一统蛊世界。表面高举大爱旗帜，实则步步为营追求永生。其最著名的论断是："这世上，哪有什么正邪善恶，不过是立场不同罢了。"',
    fullBio: '方源，号大爱仙尊，天地一家大爱盟创始人兼盟主。前世为蛊世界顶尖强者，遭人围杀陨落，凭借春秋蝉蛊重生至五百年前。重活一世，他以冷静到近乎冷酷的理智谋划一切，从不被情感左右。\n\n他先后入正道青茅山、魔道黑家、北原各部、东海散修联盟，辗转于正魔之间，最终以"大爱"之名创建天地一家大爱盟，一统蛊世界。表面高举大爱旗帜，实则步步为营追求永生。\n\n方源之"大爱"，并非世俗之情爱，而是对一切众生的平等关爱——亦即所有人都是他的棋子，所有资源都是他的阶梯。他坚信：唯有永生，才能验证一切。\n\n其最著名的论断是："这世上，哪有什么正邪善恶，不过是立场不同罢了。"',
    quote: '「天地一家，大爱无疆。」',
    isFangYuan: true
  },
  // ---- 核心战将 - 第二梯队 ----
  {
    name: '战部渡',
    title: '先锋战将',
    lineage: '力道 · 火道',
    avatar: '战',
    shortBio: '大爱盟核心战力之一，方源本体最为倚重的战将。性格豪迈直爽，战力惊人，擅长正面攻坚。以"战"为名，以"渡"为志，愿为盟主大业赴汤蹈火。在多次关键战役中担任先锋，屡立奇功。其战斗风格大开大合，火道杀招威力惊人，深受盟内弟子敬仰。',
    fullBio: '战部渡，方源亲信战将，大爱盟武力担当。其出身北原，自幼好斗，少年时即以一己之力击溃一整个马匪部落而闻名。后被方源收入麾下，成为大爱盟核心成员。\n\n战部渡的战斗风格极其刚猛，以火道蛊虫为核心，配合力道杀招，攻势如火山爆发般不可阻挡。方源曾评价他"一人可抵千军"。\n\n然而战部渡并非只有蛮力。他在方源的熏陶下，逐渐学会了在战斗中以智取胜，成为能独当一面的统帅型人物。对盟主忠心耿耿，从不怀疑方源的任何决策。',
    quote: '「战！战至最后一息！」'
  },
  {
    name: '吴帅',
    title: '方源分身',
    lineage: '奴道 · 智道',
    avatar: '帅',
    shortBio: '方源以吴帅身份炼制的分身，精通奴道与智道。擅长统御异兽、操纵兽潮，是大爱盟的"兵力"担当。性格沉稳大气，有大将之风。其麾下掌控的异兽军团是大爱盟最重要的战略力量之一，在多次大规模战役中起到决定性作用。',
    fullBio: '吴帅，方源的重要分身之一，以奴道与智道闻名。此分身继承了方源的战略头脑，同时拥有驾驭万兽的奴道天赋。\n\n吴帅最大的贡献是建立了大爱盟的异兽军团。从最低阶的荒兽到堪比蛊仙的太古异种，吴帅皆能驯服并编入战斗序列。在北原大会战中，吴帅率领的三万异兽军团一举击溃了敌方的防线，奠定了大爱盟的霸业根基。\n\n他的智道修为让他能够同时操控数千只异兽而游刃有余。盟内弟子私下称他为"万兽之王"，但他本人对此称号不以为意，只专注于完成方源交给他的每一个任务。',
    quote: '「万兽听令，大爱为旗。」'
  },
  {
    name: '气海老祖',
    title: '太上长老',
    lineage: '气道 · 水道',
    avatar: '气',
    shortBio: '大爱盟资格最老的成员之一，专修气道与水道。其修为深不可测，据说已活了数千年。性格慈祥和蔼，像是一位邻家老爷爷，但一旦出手便是排山倒海之势。在盟内德高望重，是少有的能让方源也表现出几分敬意的人物。',
    fullBio: '气海老祖，大爱盟最年长的核心成员。其真实年龄无人知晓，有人说他活了五千年，有人说一万年。他本人对此只是呵呵一笑："记不清了，老啦。"\n\n气海老祖的气道修为已达化境，举手投足间便能调动天地之气为己所用。他的水道修为同样惊人，曾在东海掀起万丈巨浪，将一支敌军舰队瞬间吞没。\n\n尽管实力超群，气海老祖却从不倚老卖老。他对方源的大爱理念有着独特的理解："大爱嘛，就是大家都好好的。你看这天地之气，不也无私地滋养着万物吗？"这番话让方源罕见地沉默了良久。',
    quote: '「天地之气，本就无私，何不效仿？」'
  },
  // ---- 智囊 - 第三梯队 ----
  {
    name: '何春秋',
    title: '春秋道人',
    lineage: '宙道 · 智道',
    avatar: '春',
    shortBio: '大爱盟首席谋士，精通宙道推演与智道谋划。其名"春秋"暗示其对时间的掌控力。性格儒雅温和，实则心机深沉如海，是方源最为倚重的智囊。擅长以春秋蛊衍化未来，推演战局走向。在多次盟内重大决策中，他的建议往往一语中的，极少出错。',
    fullBio: '何春秋，号春秋道人，大爱盟首席谋士。其人出身中洲书香门第，自幼聪颖绝伦，于宙道与智道皆有极深造诣。后因家族被灭，流落江湖，被方源发现并收入大爱盟。\n\n何春秋最擅长以宙道蛊虫衍化未来分支，推演出数十乃至数百种可能结局，从中选择最优解。他的智道修为让他在盟内地位超然，方源对他几乎言听计从。\n\n然而何春秋内心深处始终有一个疑问：方源的大爱，究竟是真实还是伪装？这个疑问他从未问出口，只是默默推演，默默追随。',
    quote: '「春秋流转，唯智慧长存。」'
  },
  {
    name: '梦求真',
    title: '梦真人',
    lineage: '梦道 · 魂道',
    avatar: '梦',
    shortBio: '大爱盟梦道第一人，专修梦道与魂道。能以梦境杀人于无形，亦能通过梦境获取情报。性格飘忽不定，时而清醒时而迷离，仿佛永远活在半梦半醒之间。方源评价他为"最不可测的棋子"，因为在梦境中，连方源也难以完全掌控他。',
    fullBio: '梦求真，号梦真人，大爱盟最神秘的核心成员之一。其人精通梦道，能以梦蛊侵入他人梦境，窃取秘密、制造幻觉、甚至直接在梦中取人性命。\n\n梦求真的身世成谜。有人说他是方源在梦境中召唤出的存在，有人说他本就是蛊世界的异数。他自己对此从不解释，只是微笑着说"人生如梦，何必当真"。\n\n他的魂道修为亦极为深厚，能够将自己的魂魄分裂，同时潜入多个梦境之中。在大爱盟的情报体系中，梦求真扮演着不可替代的角色。然而方源始终对他保持警惕——一个能在梦境中自由来去的人，谁又能保证他不会反过来窥探盟主的梦境呢？',
    quote: '「人生如梦，梦如人生，孰真孰假？」'
  },
  {
    name: '房睇长',
    title: '方源分身',
    lineage: '炼道 · 魂道',
    avatar: '房',
    shortBio: '方源以房睇长身份行走天下的分身之一。此分身专精炼道与魂道，擅长炼制各种高阶蛊虫，是大爱盟的后勤保障核心。性格沉稳内敛，极少说话，却总能在关键时刻炼制出扭转战局的奇蛊。其炼蛊手法独步天下，盟内大半的高阶蛊虫皆出自其手。',
    fullBio: '房睇长，方源以炼道手段炼制出的重要分身。此分身的原型为一位已故的炼道宗师，方源以魂道秘法将其残魂注入新躯，赋予全新的身份与使命。\n\n房睇长性格极为沉默，常年埋头于炼蛊室中，不与人交往。然而他的炼蛊造诣却是大爱盟不可或缺的根基。从一转凡蛊到八转仙蛊，房睇长皆能炼制。他甚至成功复制了方源本体的春秋蝉蛊，虽不及原版，但已足以震动天下。\n\n在盟内，房睇长被称为"沉默的炼蛊师"，无人知晓他的真实身份实为方源分身。',
    quote: '「蛊虫不认主，只认炼蛊人的心。」'
  },
  // ---- 其他成员 - 第四梯队 ----
  {
    name: '李小白',
    title: '白袍剑仙',
    lineage: '剑道 · 金道',
    avatar: '李',
    shortBio: '大爱盟剑道第一人，一袭白袍、三尺青锋，于百万军中取敌将首级如探囊取物。性格孤傲冷峻，唯对方源心服口服。其剑道修为已达"剑即我、我即剑"之境，每一剑出皆蕴含天地杀机。盟内年轻弟子视其为偶像，但他从不收徒，只愿独行。',
    fullBio: '李小白，号白袍剑仙，大爱盟剑道第一人。其出身东海剑修世家，幼年即展现出惊人的剑道天赋。少年时以一剑之力破东海三十六岛，名震天下。后因追求剑道极致，脱离家族，四处挑战强者。\n\n在一次与方源的交手中，李小白生平第一次感到了"无法战胜"的绝望。然而方源并未杀他，而是以一句"你的剑，还缺少大爱"打动了他。李小白从此追随方源，成为大爱盟核心战力。\n\n他的剑道融合了金道杀招，每一剑都如同天劫降临，令人无法抵挡。在盟内，李小白的话极少，但他的剑，从不多说一句废话。',
    quote: '「剑出无悔，人亦无悔。」'
  },
  {
    name: '房',
    title: '方源分身',
    lineage: '力道 · 变化道',
    avatar: '房',
    shortBio: '方源的另一重要分身，以"房"为名行走天下。此分身专精力道与变化道，肉身力量惊人，可变幻万千形态。其存在的主要目的是替本体承担风险，执行最危险的任务。性格坚毅如铁，从不退缩，是方源最可靠的分身之一。',
    fullBio: '房，方源以力道为基础炼制的重要分身。此分身舍弃了复杂的道脉修行，专注于力道与变化道的极致淬炼。其肉身之强悍，堪比八转蛊仙的杀招防御。\n\n房的存在意义就是"挡在方源前面"。无论是面对何等强敌，房永远是第一个冲上去的那个。他以变化道千变万化，可以模拟任何形态，是最佳的诱饵与先锋。\n\n在大爱盟的历次征战中，房多次以自身重伤为代价，为方源本体争取了宝贵的时间。方源虽然从不表露情感，但对这个分身的信任，胜于对任何人的信任。',
    quote: '「我即是房，房即是我。」'
  },
  {
    name: '三位一体',
    title: '方源分身',
    lineage: '炼道 · 魂道 · 宙道',
    avatar: '三',
    shortBio: '方源最为特殊的三个分身，分别继承其炼道、魂道、宙道传承。三位分身各有所长又心意相通，可组成三位一体阵势，战力呈几何级增长。他们是方源分身体系中最精妙的创造，也是大爱盟隐藏的底牌。',
    fullBio: '方源的分身体系是他最伟大的创造之一。其中最为特殊的三个分身，分别承载了他的炼道、魂道、宙道传承。这三个分身各具独立意识，却又心意相通，如同一体三面。\n\n炼道分身负责蛊虫研发，魂道分身负责情报与灵魂战，宙道分身负责未来推演。三者在战斗中可组成三位一体大阵，威力远超三个独立蛊仙的简单相加。\n\n这三个分身的最大秘密在于：他们共同承载了方源的一部分真实记忆。也就是说，即使方源本体陨落，只要这三个分身中任意一个存活，方源就能以另一种方式"复活"。这才是方源留给自己的最后底牌。',
    quote: '「三位一体，生生不息。」'
  }
];

// ========== Quotes ==========
const quotes = [
  { text: '「天地一家，大爱无疆。」', author: '—— 方源' },
  { text: '「这世上，哪有什么正邪善恶，不过是立场不同罢了。」', author: '—— 方源' },
  { text: '「只要能永生，一切都是值得的。」', author: '—— 方源' },
  { text: '「大爱不是爱，是公平——对所有人的公平。」', author: '—— 方源' },
  { text: '「人若阻我，我便杀人；天若阻我，我便逆天。」', author: '—— 方源' },
  { text: '「春秋蝉鸣，五百年前。今生今世，我命由我不由天。」', author: '—— 方源' },
];

// ========== Section Switching ==========
function switchSection(section) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  const target = document.getElementById('section-' + section);
  if (target) {
    target.classList.add('active');
    // Scroll to section top with offset for navbar
    setTimeout(() => {
      const y = target.getBoundingClientRect().top + window.pageYOffset - 70;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }, 50);
  }

  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
  const navLink = document.querySelector(`.nav-links a[data-section="${section}"]`);
  if (navLink) navLink.classList.add('active');

  if (section === 'characters') renderCharacters();
}

// ========== Quote Carousel ==========
let quoteIndex = 0;
let quoteTimer;

function initQuotes() {
  const dotsContainer = document.getElementById('quoteDots');
  dotsContainer.innerHTML = quotes.map((_, i) =>
    `<span class="quote-dot${i === 0 ? ' active' : ''}" onclick="setQuote(${i})"></span>`
  ).join('');
  updateQuote();
  quoteTimer = setInterval(() => {
    quoteIndex = (quoteIndex + 1) % quotes.length;
    updateQuote();
  }, 5000);
}

function updateQuote() {
  const q = quotes[quoteIndex];
  document.getElementById('quoteText').style.opacity = '0';
  setTimeout(() => {
    document.getElementById('quoteText').textContent = q.text;
    document.getElementById('quoteAuthor').textContent = q.author;
    document.getElementById('quoteText').style.opacity = '1';
  }, 200);

  document.querySelectorAll('.quote-dot').forEach((d, i) => {
    d.classList.toggle('active', i === quoteIndex);
  });
}

function setQuote(i) {
  quoteIndex = i;
  updateQuote();
  clearInterval(quoteTimer);
  quoteTimer = setInterval(() => {
    quoteIndex = (quoteIndex + 1) % quotes.length;
    updateQuote();
  }, 5000);
}

// ========== Characters Grid ==========
function renderCharacters() {
  const grid = document.getElementById('charactersGrid');
  if (grid.children.length > 0) return;

  grid.innerHTML = characters.map((c, i) => {
    const isFY = c.isFangYuan;
    const cardClass = isFY ? 'character-card card-fangyuan' : 'character-card';
    const avatarContent = c.avatarImg
      ? `<img src="${c.avatarImg}" alt="${c.name}" class="char-avatar-img">`
      : c.avatar;
    const avatarClass = c.avatarImg ? 'char-avatar has-img' : 'char-avatar';
    return `
      <div class="${cardClass}" onclick="openCharModal(${i})">
        <div class="char-header">
          <div class="${avatarClass}">${avatarContent}</div>
          <div class="char-info">
            <div class="char-name">${c.name}</div>
            <div class="char-title">${c.title}</div>
            <div class="char-lineage">${c.lineage}</div>
          </div>
        </div>
        <div class="char-bio">${c.shortBio}</div>
        <div class="char-quote">${c.quote}</div>
      </div>
    `;
  }).join('');
}

function openCharModal(i) {
  const c = characters[i];
  document.getElementById('modalName').textContent = c.name + ' · ' + c.title;
  document.getElementById('modalMeta').textContent = '道脉：' + c.lineage;
  document.getElementById('modalBio').innerHTML = c.fullBio.replace(/\n/g, '<br>');
  document.getElementById('charModal').classList.add('show');
}

function closeCharModal() {
  document.getElementById('charModal').classList.remove('show');
}

// ========== Register ==========
function handleRegister(e) {
  e.preventDefault();

  const form = e.target;
  const name = form.querySelector('input').value.trim();
  const region = form.querySelector('select').value;
  const realm = form.querySelectorAll('select')[1].value;
  const gu = form.querySelectorAll('input')[1].value.trim();
  const oath = form.querySelector('textarea').value.trim();

  if (!name || !region || !realm || !gu || !oath) {
    alert('请完整填写入盟申请表。');
    return;
  }
  if (oath.length < 15) {
    alert('入盟誓言至少 15 字。');
    return;
  }

  const points = Math.floor(Math.random() * 9000) + 1000;
  document.getElementById('successPoints').textContent = points;
  document.getElementById('successModal').classList.add('show');
}

function closeSuccessModal() {
  document.getElementById('successModal').classList.remove('show');
  document.getElementById('registerForm').reset();
}

// ========== Modal Click Outside ==========
document.getElementById('charModal').addEventListener('click', function(e) {
  if (e.target === this) closeCharModal();
});
document.getElementById('successModal').addEventListener('click', function(e) {
  if (e.target === this) closeSuccessModal();
});

// ========== Keyboard ==========
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    closeCharModal();
    closeSuccessModal();
  }
});

// ========== Init ==========
initQuotes();
