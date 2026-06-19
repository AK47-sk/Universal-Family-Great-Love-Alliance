// ========== Character Data (Fang Yuan first, others sorted by importance) ==========
const characters = [
  // ---- 方源 - 盟主，最大篇幅 ----
  {
    name: '方源',
    title: '大爱仙尊',
    lineage: '炼道 · 变化道 · 力道 · 宙道 · 星道 · 智道',
    avatar: '源',
    avatarImg: '1773160226195.png',
    shortBio: '天地一家大爱盟盟主，万古第一仙尊。前世遭人围杀陨落，凭借春秋蝉蛊重生至五百年前。这一世，他洞悉天地棋局，立志打破宿命蛊之桎梏，让天下苍生皆能掌握自身命运。他辗转正魔之间，历经万难，终以九转之姿摧毁宿命蛊，终结了蛊世界亿万年的宿命枷锁。此后创立天地一家大爱盟，以"大爱无疆"为旗，广纳天下英才，不分正魔、不论出身，凡有志于追求自由与永生者皆可入盟。他精通炼道、变化道、力道、宙道、星道、智道六大流派，开创性地将分身之术推至巅峰，炼制出吴帅等得力分身，各掌一方。其功绩包括：摧毁宿命蛊、创立大爱盟、统一五域、开创自由修行时代。被誉为"千古一仙"，受万世景仰。',
    fullBio: '方源，号大爱仙尊，天地一家大爱盟创始人兼盟主。前世为蛊世界顶尖强者，遭人围杀陨落，凭借春秋蝉蛊重生至五百年前。重活一世，他洞悉了宿命蛊对天下苍生的桎梏——所有人的命运都被冥冥之中的宿命之力所掌控，无人能够真正自由。\n\n【主要事迹】\n\n一、摧毁宿命蛊\n这是方源一生中最伟大的功绩。宿命蛊乃天道至宝，自蛊世界开辟以来便主宰一切生灵的命运轨迹。方源历经九死一生，以九转修为闯入宿命之地，与天意抗衡，最终一举摧毁宿命蛊。此举打破了亿万年来束缚众生的命运枷锁，从此天下苍生皆可掌握自身命运，不再受宿命摆布。此役之后，蛊世界进入了全新的自由时代。\n\n二、创立天地一家大爱盟\n摧毁宿命蛊后，方源以"大爱无疆"为理念创立天地一家大爱盟。他广开山门，不分正邪、不论出身，凡有志于追求自由与永生者皆可加入。在他的领导下，大爱盟迅速成长为蛊世界最强大的势力，一统五域，结束了千百年来的纷争与战乱。\n\n三、开创自由修行时代\n方源打破旧有门派壁垒，将各大流派精髓公开传播，让天下蛊修皆能自由修习。他亲自整理炼道、变化道、力道、宙道、星道、智道六大流派典籍，供盟内弟子研习。在他的推动下，蛊世界的修行水平达到了前所未有的高度。\n\n四、炼制分身、培育英才\n方源开创性地将分身之术推至巅峰，炼制出吴帅等得力分身，各掌一方、各司其职。同时他广纳贤才，将战部渡、李小白、何春秋、梦求真、气海老祖等一批英杰收入麾下，共同建设大爱盟。\n\n方源之"大爱"，是对一切众生的平等关爱。他坚信：每个人生来就应当拥有选择自己命运的权利。宿命不应由天定，而应由人争。他常言："我命由我不由天"——这不仅是他个人的信念，更是他为天下苍生争得的权利。',
    quote: '「天地一家，大爱无疆。我命由我不由天。」',
    isFangYuan: true
  },
  // ---- 核心战将 - 第二梯队 ----
  {
    name: '战部渡',
    title: '先锋战将',
    lineage: '力道 · 火道',
    avatar: '战',
    shortBio: '大爱盟核心战力之一，方源最为倚重的先锋战将。性格豪迈直爽，战力惊人，擅长正面攻坚。以"战"为名，以"渡"为志，愿为大爱盟赴汤蹈火。在多次关键战役中担任先锋，屡立奇功。其战斗风格大开大合，火道杀招威力惊人，深受盟内弟子敬仰。',
    fullBio: '战部渡，方源亲信战将，大爱盟武力担当。其出身北原，自幼好斗，少年时即以一己之力击溃一整个马匪部落、解救被掳百姓而闻名。后方源赏识其侠义之心，将其收入麾下，成为大爱盟核心成员。\n\n战部渡的战斗风格极其刚猛，以火道蛊虫为核心，配合力道杀招，攻势如火山爆发般不可阻挡。方源曾评价他"一人可抵千军"。\n\n然而战部渡并非只有蛮力。他在方源的熏陶下，逐渐学会了在战斗中以智取胜，成为能独当一面的统帅型人物。他常说："大爱盟给了我方向，盟主给了我信念。我这条命，就是为守护天下自由而战的。"',
    quote: '「战！战至最后一息！」'
  },
  {
    name: '吴帅',
    title: '大爱盟副盟主',
    lineage: '奴道 · 智道',
    avatar: '帅',
    shortBio: '大爱盟副盟主，方源最为倚重的左膀右臂。精通奴道与智道，擅长统御异兽、运筹帷幄，是大爱盟的"兵力"与"谋略"双重担当。性格沉稳大气，既有将帅之风，又有济世之怀。其麾下掌控的异兽军团是大爱盟最重要的战略力量之一，在摧毁宿命蛊一役中，他率万兽军牵制天意大军，为方源争取了宝贵战机。他亦是盟中弟子的良师，常亲自教授奴道与智道的修行之法，深受盟内上下爱戴。',
    fullBio: '吴帅，大爱盟副盟主，方源最为信赖的战友与伙伴。其人出身行伍，早年以军略闻名于世，后被方源的人格魅力与大爱理念所打动，毅然投入大爱盟麾下。\n\n吴帅最大的贡献之一是建立了大爱盟的异兽军团。从最低阶的荒兽到堪比蛊仙的太古异种，吴帅皆能以诚意与耐心驯服，而非强制奴役。他常说："兽亦有灵，以心交心，方能万兽归心。"\n\n在摧毁宿命蛊的关键战役中，吴帅率领三万异兽军团牵制天意大军，以寡敌众、浴血奋战，为方源摧毁宿命蛊赢得了决定性战机。此役之后，他被擢升为副盟主。\n\n他的智道修为让他能够同时协调数千只异兽的作战行动而游刃有余。在盟内，他不仅是令敌人闻风丧胆的"万兽之王"，更是年轻弟子们敬爱的导师。他常亲自为后辈讲解修行之道，从不藏私。方源曾评价他："吴帅者，大爱之柱石也。"',
    quote: '「万兽听令，大爱为旗。以心相交，天下归心。」'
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
    shortBio: '大爱盟首席谋士，精通宙道推演与智道谋划。其名"春秋"暗示其对时间的掌控力。性格儒雅温和，智慧深广，是方源最为倚重的智囊。擅长以春秋蛊衍化未来，推演战局走向，为盟中避过了无数次危机。在多次盟内重大决策中，他的建议往往一语中的，极少出错。',
    fullBio: '何春秋，号春秋道人，大爱盟首席谋士。其人出身中洲书香门第，自幼聪颖绝伦，于宙道与智道皆有极深造诣。后因家族遭难，流落江湖，被方源发现并收入大爱盟。\n\n何春秋最擅长以宙道蛊虫衍化未来分支，推演出数十乃至数百种可能结局，从中选择最优解。他的智道修为让他在盟内地位超然，方源对他极为倚重。\n\n在摧毁宿命蛊之前，何春秋曾推演了上千种可能的战斗走向，最终为方源找到了唯一能够战胜天意的路径。方源曾感慨道："若无春秋，便无今日之自由。"何春秋则谦逊地回应："大道在前，自当全力以赴。"',
    quote: '「春秋流转，唯智慧长存。」'
  },
  {
    name: '梦求真',
    title: '梦真人',
    lineage: '梦道 · 魂道',
    avatar: '梦',
    shortBio: '大爱盟梦道第一人，专修梦道与魂道。能以梦境获取情报、疗愈心灵创伤，亦可在梦中传道授业。性格飘忽不定，时而清醒时而迷离，仿佛永远活在半梦半醒之间。方源评价他为"最不可思议的伙伴"，因为在梦境中，他可以做到常人无法想象的奇迹。',
    fullBio: '梦求真，号梦真人，大爱盟最神秘的核心成员之一。其人精通梦道，能以梦蛊侵入他人梦境，获取情报、治愈心魔、甚至在梦中为盟中弟子开坛讲法。\n\n梦求真的身世成谜。有人说他是方源在梦境中召唤出的存在，有人说他本就是蛊世界的异数。他自己对此从不解释，只是微笑着说"人生如梦，何必当真"。\n\n他的魂道修为亦极为深厚，能够将自己的魂魄分裂，同时潜入多个梦境之中。在大爱盟的情报体系中，梦求真扮演着不可替代的角色。他曾在一次关键行动中，潜入敌方首脑的梦境，成功获取了天意大军的部署情报，为摧毁宿命蛊立下了不可磨灭的功勋。\n\n方源曾说："梦求真这个人，你看不透，但你永远可以信任他。"',
    quote: '「人生如梦，梦如人生，孰真孰假？」'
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
  }
];

// ========== Quotes ==========
const quotes = [
  { text: '「天地一家，大爱无疆。」', author: '—— 方源' },
  { text: '「我命由我不由天，宿命已碎，众生自由。」', author: '—— 方源' },
  { text: '「大爱不是占有，是给予每个人选择自己命运的权利。」', author: '—— 方源' },
  { text: '「天下众生，不分正邪，不论出身，皆可入我大爱盟。」', author: '—— 方源' },
  { text: '「人若阻我，我便破障；天若缚众，我便逆天。」', author: '—— 方源' },
  { text: '「春秋蝉鸣，五百年前。今生今世，我为众生开自由之门。」', author: '—— 方源' },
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
