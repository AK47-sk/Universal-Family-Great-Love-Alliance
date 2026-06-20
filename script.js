// ========== Supabase Init ==========
const SUPABASE_URL = 'https://aknughdjwgrakcmzzeaa.supabase.co';
const SUPABASE_KEY = 'sb_publishable_LI2hAlddsmeuaYjP1Fvn_A_WSaUVfdl';
let supabaseClient = null;

function getSupabase() {
  if (!supabaseClient) {
    supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
  }
  return supabaseClient;
}

// ========== Fang Yuan - Solo ==========
const fangYuan = {
  name: '古月方源',
  title: '大爱仙尊',
  lineage: '炼道 · 变化道 · 力道 · 宙道 · 星道 · 智道',
  avatar: '源',
  avatarImg: '1773160226195.png',
  shortBio: '天地一家大爱盟盟主，蛊界第十一位尊者。本是地球华夏学子，意外穿越蛊界，历经两世沧桑，终将大爱贯彻天地。第一世，他血道成仙、创立血翼魔教，于天意影响下炼出春秋蝉，逆光阴长河回到五百年前，纵身亡爱心仍不悔。第二世，他以丙等资质崛起于青茅山，救家族、闯天下、护真阳、成仙僵、脱桎梏，终成蛊界第一美男子柳贯一。他带领四域众生攻上天庭、摧毁宿命蛊，打破亿万年命运枷锁，还自由于天下苍生。五次蝉鸣终成尊，创立天地一家大爱盟，广纳天下英才，无任何种族限制，给予天下人以庇护。在黑暗的蛊界中，他是绝望中那一抹不灭的希望。',
  fullBio: '都说蛊界黑暗，却出现了那么一个人将大爱贯彻天地，拯救万民于水火之中。他的一生，便是蛊界最壮丽的史诗。\n\n【第一世：穿越与陨落】\n本是地球华夏学子，意外穿越到蛊界。从小与弟弟相依为命，无奈展露早智获得家族青睐，却在开窍大典上一落千丈，被一朝升天的弟弟赶出青茅山。而后白凝冰自爆毁了整个青茅山，他恰巧逃过一劫，跟随胡子大叔走商队，编草鞋卖钩子勉强为生。而后被迫去东海挖黑油，或许上天怜爱，在此遇到了一生挚爱谢晗沫，并与其琴乐和鸣，在鲛人族大放异彩。但之后却被迫分开，侥幸血道成仙，创立血翼魔教，入驻中州，与其他蛊仙围攻狐仙福地，干掉了凤金煌。之后在天意影响下炼制出了春秋蝉，逆光阴长河回到五百年前，使天下万民也随之复活。纵身亡爱心仍不悔。\n\n【第二世：崛起之路】\n新的一世，他步步为营。面对沈翠美人计，他巍然不动；面对方正五块半原石，他愣了一下午。而之后开窍大典上，他以丙等资质力败甲等方正，成为了全族的希望，并炼制出了小熊饼干给药乐。之后古月一代复活，他以血颅蛊拯救了全族，击败了古月一代，带领全族共生甲等资质。之后带白凝冰闯荡天下，先是送百家兄弟姐妹骨肉团圆，然后在百家众人的感谢中坐无足鸟潇洒离去。\n\n而后又满足了张柱叔的梦想，送他去 cos 独角兽，并助商心慈重回商家，成为商家少主。而后化名小兽王，参与三王山大战，并在此大放异彩，实现了地灵霸龟的愿望，也赢得了风天语的爱慕。当众练成定仙游，并顺手收下狐仙福地，让小狐仙终于有了主人。\n\n之后远赴北原送葛瑶与她爱慕的常山阴相见，并于王庭之争中大放异彩，保护八十八角真阳楼，牺牲自己成为了仙僵。之后参与两次义天山大战，得幽魂魔尊赏识，打赏至尊仙胎蛊给他，才终于脱离仙僵之身，成就蛊界第一美男子柳贯一。而后又马不停蹄地参与逆流河之战，以坚持感动在场众人，成为逆流河之主。\n\n【摧毁宿命：为众生争自由】\n为了打破众生枷锁，还天下命运于众生，他带领四域蛊仙进攻天庭，欲摧毁宿命却惨遭失败，被龙公一拳打爆。而后春秋蝉复活，他励精图治，坚持不懈努力提升自己，终于再次带领众人攻上天庭，并成功摧毁宿命，成为众人绝望中的那一抹希望。\n\n【封魔窟之战与成尊】\n而后又参与封魔窟大战，在双尊攻势下步步败退，得乐土仙友相助，突破天道封锁，晋升九转。五次蝉鸣终成尊，成为数百万年来蛊界第十一位尊者。在这一刻，他再也不是任人摆布的棋子，而真正开始执宰五域，布局众生了。\n\n【大爱无疆：创立大爱盟】\n为了实现心中之大爱，他创立了天地一家大爱盟，广招天下英雄入盟，没有任何种族限制，并继续对抗天庭，给予天下人以庇护。在大爱的路上一往无前……\n\n方源的一生，是抗争的一生，是奉献的一生。他以凡人之躯逆天改命，以丙等之资登顶九转。他证明了：出身不能决定命运，资质不能束缚灵魂。只要心怀大爱，人人皆可成仙成尊。',
  quote: '「天地一家，大爱无疆。五次蝉鸣终成尊，纵身亡爱心仍不悔。」'
};

// ========== Fang Yuan's Avatars / Incarnations ==========
const fangYuanAvatars = [
  {
    name: '何春秋',
    title: '春秋道人',
    lineage: '宙道',
    avatar: '春',
    shortBio: '方源原肉身，通过影宗分魂之法炼成分身。执掌春秋蝉，能逆转时间（如宿命大战），是方源最早期的分身之一。曾因耗尽道痕沦为"黑奴"。',
    fullBio: '何春秋，八转宙道蛊仙，方源原肉身，通过影宗分魂之法炼成分身。\n\n职责：保护本体、催使春秋蝉、辅助建设至尊洞天。\n\n特点：执掌春秋蝉，能逆转时间（如宿命大战），是方源最早期的分身之一。曾因耗尽道痕沦为"黑奴"。',
    quote: '「春秋蝉鸣，逆转光阴。」'
  },
  {
    name: '气海老祖',
    title: '太上长老',
    lineage: '气道',
    avatar: '气',
    shortBio: '天庭气功果所化，亚仙尊战力，分身中战力第一。拥有30万气道道痕，曾被方源放弃以引发元始复活的惊天爆炸，摧毁天庭核心区域。',
    fullBio: '气海老祖，八转气道蛊仙，天庭气功果所化，亚仙尊战力，分身中战力第一。\n\n成就：拥有30万气道道痕，曾被方源放弃以引发元始复活的惊天爆炸，摧毁天庭核心区域。\n\n特点：纯数值流战力，无特殊机制，是方源最"硬核"的底牌。',
    quote: '「纯以力破万法。」'
  },
  {
    name: '战部渡',
    title: '先锋战将',
    lineage: '变化道',
    avatar: '战',
    shortBio: '兽灾洞天土著，被方源魂穿，掌控"自由残缺变"杀招。使用杀招后瞬间达亚仙尊级别，疯魔窟之战中为保护本体战死，后复活。',
    fullBio: '战部渡，八转变化道蛊仙，兽灾洞天土著，被方源魂穿，掌控"自由残缺变"杀招。\n\n战力：使用杀招后瞬间达亚仙尊级别，疯魔窟之战中为保护本体战死，后复活。\n\n特点：热血好战，参团率100%，是蛊界第一"热血少年"。',
    quote: '「战！战至最后一息！」'
  },
  {
    name: '吴帅',
    title: '大爱盟副盟主',
    lineage: '奴道',
    avatar: '帅',
    shortBio: '龙人分身，新龙人之祖，精修军团蚁奴役术。执掌八转仙蛊屋"龙宫"，奴役荒兽孽龙帝，战力巅峰时可抗衡亚仙尊。',
    fullBio: '吴帅，八转奴道蛊仙，龙人分身，新龙人之祖，精修军团蚁奴役术。\n\n经历：曾被如梦令洗脑，后化解夺舍并继承龙宫仙蛊，执掌八转仙蛊屋"龙宫"。\n\n特点：奴役荒兽孽龙帝，战力巅峰时可抗衡亚仙尊，但上限较低，被戏称"玩蚂蚁"。',
    quote: '「万兽听令，大爱为旗。」'
  },
  {
    name: '梦求真',
    title: '梦真人',
    lineage: '梦道',
    avatar: '梦',
    shortBio: '五域两天第一位梦道蛊仙，完美"纯梦求真体"。拥有三千万人魂底蕴，擅长解梦、造梦，能洞察战场局势。',
    fullBio: '梦求真，六转梦道蛊仙，五域两天第一位梦道蛊仙，完美"纯梦求真体"。\n\n能力：拥有三千万人魂底蕴，擅长解梦、造梦，能洞察战场局势。\n\n特点：粉色长发，性格柔弱，被称为"国界第一小南凉"。',
    quote: '「人生如梦，梦如人生。」'
  },
  {
    name: '房睇长',
    title: '丐帮帮主',
    lineage: '智道',
    avatar: '房',
    shortBio: '原为方家二长老，被方源夺舍后成为智道分身。天庭一战中被元莲仙尊封印，仅存意志寄于五转乞丐蛊，创立丐帮。',
    fullBio: '房睇长，八转智道蛊仙，原为方家二长老，被方源夺舍后成为智道分身。\n\n现状：天庭一战中被元莲仙尊封印，仅存意志寄于五转乞丐蛊，创立丐帮。\n\n特点：智道大宗师，意志坚韧，是方源最"励志"的分身。',
    quote: '「身虽乞丐，心向大爱。」'
  },
  {
    name: '李小白',
    title: '白袍剑仙',
    lineage: '信道',
    avatar: '李',
    shortBio: '华文洞天土著，被方源分魂占据肉身。借华文洞天转投天庭，后在繁星精算阵之战中被方源俘虏，带回至尊仙窍。',
    fullBio: '李小白，六转信道蛊仙，华文洞天土著，被方源分魂占据肉身。\n\n经历：借华文洞天转投天庭，后在繁星精算阵之战中被方源俘虏，带回至尊仙窍。\n\n特点：信道蛊仙，擅长"洁身自好"，是方源分身中最"享福"的一位（入赘苏府）。',
    quote: '「洁身自好，信守不渝。」'
  }
];

// ========== Quotes ==========
const quotes = [
  { text: '「天地一家，大爱无疆。」', author: '—— 古月方源' },
  { text: '「我命由我不由天，宿命已碎，众生自由。」', author: '—— 古月方源' },
  { text: '「大爱不是占有，是给予每个人选择自己命运的权利。」', author: '—— 古月方源' },
  { text: '「天下众生，不分正邪，不论出身，皆可入我大爱盟。」', author: '—— 古月方源' },
  { text: '「五次蝉鸣终成尊，纵身亡爱心仍不悔。」', author: '—— 古月方源' },
  { text: '「春秋蝉鸣，五百年前。今生今世，我为众生开自由之门。」', author: '—— 古月方源' },
];

// ========== Section Switching ==========
function switchSection(section) {
  // Hide all sections
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  // Hide fangyuan page
  const fyPage = document.getElementById('section-fangyuan');
  if (fyPage) fyPage.classList.remove('active');

  const target = document.getElementById('section-' + section);
  if (target) {
    target.classList.add('active');
    setTimeout(() => {
      const y = target.getBoundingClientRect().top + window.pageYOffset - 70;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }, 50);
  }

  // Update nav active
  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
  const navLink = document.querySelector(`.nav-links a[data-section="${section}"]`);
  if (navLink) navLink.classList.add('active');

  if (section === 'avatars') renderAvatars();
}

// ========== Fang Yuan Page ==========
function showFangYuan() {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  const fyPage = document.getElementById('section-fangyuan');
  if (fyPage) fyPage.classList.add('active');
  // Remove active from all nav links
  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
  // Scroll to top
  setTimeout(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, 50);
}

// ========== Quote Carousel ==========
let quoteIndex = 0;
let quoteTimer;

function initQuotes() {
  const dotsContainer = document.getElementById('quoteDots');
  if (!dotsContainer) return;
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
  const textEl = document.getElementById('quoteText');
  const authorEl = document.getElementById('quoteAuthor');
  if (!textEl || !authorEl) return;
  textEl.style.opacity = '0';
  setTimeout(() => {
    textEl.textContent = q.text;
    authorEl.textContent = q.author;
    textEl.style.opacity = '1';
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

// ========== Avatars Grid ==========
function renderAvatars() {
  const grid = document.getElementById('avatarsGrid');
  if (!grid || grid.children.length > 0) return;

  grid.innerHTML = fangYuanAvatars.map((c, i) => `
    <div class="avatar-card" onclick="openAvatarModal(${i})">
      <div class="char-header">
        <div class="char-avatar">${c.avatar}</div>
        <div class="char-info">
          <div class="char-name">${c.name}</div>
          <div class="char-title">${c.title}</div>
          <div class="char-lineage">${c.lineage}</div>
        </div>
      </div>
      <div class="char-bio">${c.shortBio}</div>
      <div class="char-quote">${c.quote}</div>
    </div>
  `).join('');
}

function openAvatarModal(i) {
  const c = fangYuanAvatars[i];
  document.getElementById('modalName').textContent = c.name + ' · ' + c.title;
  document.getElementById('modalMeta').textContent = '道脉：' + c.lineage;
  document.getElementById('modalBio').innerHTML = c.fullBio.replace(/\n/g, '<br>');
  document.getElementById('charModal').classList.add('show');
}

// ========== Fang Yuan Modal ==========
function openFangYuanModal() {
  document.getElementById('modalName').textContent = fangYuan.name + ' · ' + fangYuan.title;
  document.getElementById('modalMeta').textContent = '道脉：' + fangYuan.lineage;
  document.getElementById('modalBio').innerHTML = fangYuan.fullBio.replace(/\n/g, '<br>');
  document.getElementById('charModal').classList.add('show');
}

function closeCharModal() {
  document.getElementById('charModal').classList.remove('show');
}

// ========== Register ==========
async function handleRegister(e) {
  e.preventDefault();

  const form = e.target;
  const inputs = form.querySelectorAll('input');
  const selects = form.querySelectorAll('select');
  const name = inputs[0].value.trim();
  const region = selects[0].value;
  const realm = selects[1].value;
  const gu = inputs[1].value.trim();
  const oath = form.querySelector('textarea').value.trim();
  const password = inputs[2].value.trim();

  if (!name || !region || !realm || !gu || !password) {
    alert('请完整填写入盟申请表。');
    return;
  }

  const forbiddenNames = [
    '方源', '古月方源', '大爱仙尊', '炼天魔尊',
    '战部渡', '吴帅', '气海老祖', '何春秋', '梦求真', '房睇长', '李小白',
    '白凝冰', '凤金煌', '谢晗沫', '沈翠', '方正', '药乐',
    '古月一代', '张柱叔', '商心慈', '小兽王', '地灵霸龟', '葛瑶', '常山阴',
    '柳贯一', '幽魂魔尊', '龙公', '乐土仙尊',
    '巨阳仙尊', '星宿仙尊', '狂蛮魔尊', '红莲魔尊', '元始仙尊', '盗天魔尊', '元莲仙尊'
  ];
  if (forbiddenNames.includes(name)) {
    alert('该道号已被大爱盟供奉，不可注册');
    return;
  }

  if (password.length < 6) {
    alert('密码至少 6 位。');
    return;
  }

  const points = Math.floor(Math.random() * 9000) + 1000;

  try {
    const { error } = await getSupabase()
      .from('registrations')
      .insert([{
        name: name,
        region: region,
        realm: realm,
        oath: oath,
        password: password,
        points: points
      }]);

    if (error) {
      console.error('入盟注册失败:', error);
      if (error.message && error.message.includes('duplicate key value violates unique constraint')) {
        alert('该道号已存在。');
      } else {
        alert('入盟注册失败，请稍后再试。');
      }
      return;
    }

    document.getElementById('successPoints').textContent = points;
    document.getElementById('successModal').classList.add('show');

    // 注册成功自动登录
    loginUser(name);

    // 刷新首页计数器
    loadMemberCount();
  } catch (err) {
    console.error('入盟注册出错:', err);
    alert('入盟注册出错，请稍后再试。');
  }
}

function closeSuccessModal() {
  document.getElementById('successModal').classList.remove('show');
  document.getElementById('registerForm').reset();
}

// ========== Auth State ==========
let currentUser = null;

function loginUser(name) {
  currentUser = name;
  localStorage.setItem('daai_user', name);
  updateNavAuth();
}

function logoutUser() {
  currentUser = null;
  localStorage.removeItem('daai_user');
  updateNavAuth();
}

function updateNavAuth() {
  const authEl = document.getElementById('navAuth');
  if (!authEl) return;
  if (currentUser) {
    authEl.innerHTML = `
      <span class="nav-welcome">欢迎，${currentUser}</span>
      <button class="nav-logout-btn" onclick="logoutUser()">退出</button>
    `;
  } else {
    authEl.innerHTML = '<button class="nav-login-btn" onclick="openLoginModal()">登录</button>';
  }
}

// ========== Login ==========
async function handleLogin(e) {
  e.preventDefault();

  const name = document.getElementById('loginName').value.trim();
  const password = document.getElementById('loginPassword').value.trim();

  if (!name || !password) {
    showLoginError('请输入道号和密码。');
    return;
  }

  try {
    const { data, error } = await getSupabase()
      .from('registrations')
      .select('name, password')
      .eq('name', name)
      .limit(1);

    if (error) {
      showLoginError('登录失败，请稍后再试。');
      return;
    }

    if (!data || data.length === 0) {
      showLoginError('道号不存在，请先注册。');
      return;
    }

    if (data[0].password !== password) {
      showLoginError('密码错误，请重试。');
      return;
    }

    loginUser(name);
    closeLoginModal();
  } catch (err) {
    console.error('登录出错:', err);
    showLoginError('登录出错，请稍后再试。');
  }
}

function showLoginError(msg) {
  const el = document.getElementById('loginError');
  if (el) {
    el.textContent = msg;
    el.style.display = 'block';
  }
}

function openLoginModal() {
  document.getElementById('loginError').style.display = 'none';
  document.getElementById('loginForm').reset();
  document.getElementById('loginModal').classList.add('show');
}

function closeLoginModal() {
  document.getElementById('loginModal').classList.remove('show');
}

// ========== Modal Click Outside ==========
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('charModal').addEventListener('click', function(e) {
    if (e.target === this) closeCharModal();
  });
  document.getElementById('poemModal').addEventListener('click', function(e) {
    if (e.target === this) closePoemModal();
  });
  document.getElementById('successModal').addEventListener('click', function(e) {
    if (e.target === this) closeSuccessModal();
  });
  document.getElementById('loginModal').addEventListener('click', function(e) {
    if (e.target === this) closeLoginModal();
  });
});

// ========== Keyboard ==========
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    closeCharModal();
    closePoemModal();
    closeSuccessModal();
    closeLoginModal();
  }
});

// ========== Poems ==========
const fangYuanPoems = [
  {
    title: '逆天行',
    content: `千古地仙随风逝，昔日三王归青冢。

阳莽憾陨谁无败？卷土重来再称王。

天河一挂淘龙鱼，逆天独行顾八荒。

今日暂且展翼去，明朝登仙笞凤凰！`
  },
  {
    title: '炼天歌',
    content: `早岁已知世事艰，仍许飞鸿荡云间。

一路寒风身如絮，命海沉浮客独行。

千磨万击心铸铁，殚精竭虑铸一剑。

今朝剑指叠云处，炼蛊炼人还炼天！`
  }
];

function openPoemModal(index) {
  const poem = fangYuanPoems[index];
  document.getElementById('poemModalTitle').textContent = '古月方源 · ' + poem.title;
  document.getElementById('poemModalBody').innerHTML = poem.content.replace(/\n\n/g, '<br><br>').replace(/\n/g, '<br>');
  document.getElementById('poemModal').classList.add('show');
}

function closePoemModal() {
  document.getElementById('poemModal').classList.remove('show');
}

// ========== Init ==========
async function loadMemberCount() {
  try {
    const { count, error } = await getSupabase()
      .from('registrations')
      .select('*', { count: 'exact', head: true });

    if (error) {
      console.error('加载成员数量失败:', error);
      return;
    }

    const el = document.getElementById('memberCount');
    if (el) {
      el.textContent = `已有 ${count ?? 0} 位道友入盟`;
    }
  } catch (err) {
    console.error('加载成员数量出错:', err);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  // 恢复登录状态
  const savedUser = localStorage.getItem('daai_user');
  if (savedUser) {
    currentUser = savedUser;
  }
  updateNavAuth();

  initQuotes();
  loadMemberCount();

  // Render Fang Yuan bio into his solo page
  const bioEl = document.getElementById('fyBioFull');
  if (bioEl) {
    bioEl.innerHTML = fangYuan.fullBio.replace(/\n/g, '<br>');
  }
});
