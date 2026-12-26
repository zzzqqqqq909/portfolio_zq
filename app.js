const projects = {
  redland: {
    title: 'Red Land 2.0', role: 'AIGC 视觉生成\n提案视觉支持',
    summary: '依据完整活动方案，拆解庆生、寻宝、巡游等场景，生成用于提案讨论的视觉示意图。',
    preview: './assets/work/redland-map.jpg', year: '2026',
    media: [
      ['./assets/work/redland-entry.jpg', '一周年庆生会｜将超大 RED LAND 主题蛋糕放入复兴岛露天活动现场。'],
      ['./assets/work/redland-map.jpg', 'RED LAND 清明上河图｜用连续长卷容纳四大区域、参展 IP 与游园动线。'],
      ['./assets/work/redland-call.jpg', '心愿突击直播｜以电话动作、存档薯与像素元素说明直播邀请机制。'],
      ['./assets/work/library/redland-07.png', '上海全城寻宝计划｜将规则整理为可顺着路线阅读的城市任务地图。'],
      ['./assets/work/library/redland-08.png', '跨 IP 大巡游｜测试大型集结与主花车两类构图。'],
      ['./assets/work/library/redland-09.png', '薯友试炼场｜把电竞比赛、漫展角色与户外现场放进同一场景。']
    ]
  },
  wonder: {
    title: '抖音美好奇妙夜', role: 'AIGC 视觉生成\n晚会概念支持',
    summary: '围绕舞台演出、机器人乐队与后台互动体验，将方案中的演出高光转成可讨论的概念画面。',
    preview: './assets/work/wonder-stage.jpg', year: '2026',
    media: [
      ['./assets/work/wonder-stage.jpg', '王力宏与机器人乐队｜从一人清唱到人机合奏的舞台变化。'],
      ['./assets/work/wonder-ui.jpg', '豆包 AI 音乐点评区｜把实时评分界面放进真实晚会后台环境。'],
      ['./assets/work/library/wonder-01.png', '舞台概念测试。'],
      ['./assets/work/library/wonder-06.png', '艺人、机器人与舞台纵深关系测试。']
    ]
  },
  vproject: {
    title: 'V-Project', role: 'AIGC 视觉生成\n传播创意示意',
    summary: '为女性向男团养成游戏制作传播创意示意图，让街头采访、粉丝互动与日常直播等玩法能够被团队直接看见。',
    preview: './assets/work/library/vproject-07.png', year: '2026',
    media: [
      ['./assets/work/library/vproject-07.png', '街头采访｜用路人视角呈现成员 MV 的线下讨论场景。'],
      ['./assets/work/library/vproject-06.png', '日常直播｜模拟成员与粉丝实时互动的直播画面。'],
      ['./assets/work/library/vproject-10.png', '逆应援饮品券｜把创意转为可持有的线下物料示意。'],
      ['./assets/work/library/vproject-01.png', '视频来电｜模拟成员向用户发起通话的互动入口。']
    ]
  },
  horse: {
    title: '马年贺岁短片', role: 'AI 视频制作\n媒体内容编导',
    summary: '为长沙交通广播制作竖屏马年贺岁短片。',
    preview: './assets/work/broadcast.jpg', year: '2026', video: './assets/work/videos/horse-preview.mp4', sound: false,
    media: [['video:./assets/work/videos/horse-preview.mp4', '循环片段｜按照许愿、变化、反应三个节点组织镜头，控制人物位置与动作方向。'], ['./assets/work/broadcast.jpg', '竖屏传播画面。']]
  },
  shanxia: {
    title: '山下有松广告短片', role: 'AI 广告短片\n课程创作',
    summary: '以追逐、入画与产品展示为核心，完成一支现代中式气质的 AI 广告短片。',
    preview: './assets/work/shanxia-scene.png', year: '2026', video: './assets/work/videos/shanxia-preview.mp4', sound: true,
    media: [['video:./assets/work/videos/shanxia-preview.mp4', '短片预览｜通过关键帧控制人物比例、动作方向与空间关系。'], ['./assets/work/shanxia-scene.png', '现代中式的视觉边界｜竹影、石板路、白墙与低饱和色彩。'], ['./assets/work/shanxia-product.png', '产品展示｜让包袋在人物动作和空间转换中自然出现。']]
  },
  flova: {
    title: 'Flova AI', role: '整合营销执行\n达人合作推进',
    summary: '参与整合营销项目执行，负责传播文案、KOC / NPC 内容协同与达人对接，让合作内容按节奏落地。',
    preview: './assets/work/flova.png', year: '2026',
    media: []
  },
  waic: {
    title: 'WAIC 调研报告', role: '行业资料梳理\n调研报告',
    summary: '研究 WAIC 2026 的展会结构与传播方式，结合平台样本提出后续项目的内容启示。',
    preview: './assets/work/evidence/waic-feishu-platforms.png', year: '2026', media: []
  },
  proposal: {
    title: '创意提案视觉化', role: 'AIGC 视觉生成\n提案概念预演',
    summary: '把创意团队的场景、机制与传播想法转化为可讨论的视觉示意。包含 Red Land 2.0、抖音美好奇妙夜与 V-Project。',
    preview: './assets/work/redland-map.jpg', year: '2026', media: []
  },
  yimu: {
    title: '一目科技', role: '品牌内容策划\nIP 与官号规划',
    summary: '围绕“一手”IP 与品牌官号，参与内容方向、视觉物料与栏目形式的策划。',
    preview: './assets/work/evidence/yimu-outline.png', year: '2025', media: []
  },
  chuangjia: {
    title: '创家班', role: '新媒体运营\n内容与物料制作',
    summary: '负责小红书笔记选题、内容制作与主页风格统一。',
    preview: './assets/work/materials/chuangjia/之后.PNG', year: '2024—2025', media: []
  },
  design: {
    title: '视觉设计作品', role: '海报与物料设计\n内容视觉支持',
    summary: '设计活动海报、结业证书、公众号封面与成绩喜报。',
    preview: './assets/work/materials/design/汇报演出宣传海报.png', year: '2024—2025', media: []
  }
};

const groups = [
  { index: '01.', label: 'AIGC applications', ids: ['proposal','horse','shanxia'] },
  { index: '02.', label: 'Marketing planning', ids: ['flova','waic','yimu'] },
  { index: '03.', label: 'New media operations', ids: ['chuangjia'] },
  { index: '04.', label: 'Visual design', ids: ['design'] }
];

const app = document.querySelector('#app');
const sharedNav = document.querySelector('#shared-nav');
const sharedNavLinks = [...sharedNav.querySelectorAll('[data-shared-nav]')];
const contactPanel = document.querySelector('#contact-panel');
const contactSheet = contactPanel.querySelector('.contact-panel__sheet');
const contactClose = contactPanel.querySelector('.contact-panel__close');
let contactTrigger = null;
let homeMotionCleanup = null;
let designPreviewTimer = null;
let workMediaCleanup = null;

function positionContact(trigger) {
  if (!trigger || window.innerWidth <= 620) {
    contactSheet.style.removeProperty('--contact-left');
    contactSheet.style.removeProperty('--contact-top');
    return;
  }
  const rect = trigger.getBoundingClientRect();
  const cardWidth = Math.min(420, window.innerWidth * .86);
  const cardHeight = Math.min(440, window.innerHeight * .72);
  const margin = 20;
  const left = Math.min(Math.max(margin, rect.left), window.innerWidth - cardWidth - margin);
  const preferredTop = rect.bottom + 14;
  const top = preferredTop + cardHeight <= window.innerHeight - margin
    ? preferredTop
    : Math.max(margin, rect.top - cardHeight - 14);
  contactSheet.style.setProperty('--contact-left', `${left}px`);
  contactSheet.style.setProperty('--contact-top', `${top}px`);
}

function openContact(trigger) {
  contactTrigger = trigger || null;
  positionContact(contactTrigger);
  document.querySelectorAll('[data-open-contact]').forEach(el => el.setAttribute('aria-expanded', String(el === contactTrigger)));
  contactPanel.classList.add('is-open');
  contactPanel.setAttribute('aria-hidden','false');
  app.inert = true;
  document.body.classList.add('is-locked');
  requestAnimationFrame(() => contactClose.focus({ preventScroll: true }));
}

function closeContact() {
  contactPanel.classList.remove('is-open');
  contactPanel.setAttribute('aria-hidden','true');
  app.inert = false;
  document.body.classList.remove('is-locked');
  document.querySelectorAll('[data-open-contact]').forEach(el => el.setAttribute('aria-expanded', 'false'));
  if (contactTrigger?.isConnected) contactTrigger.focus({ preventScroll: true });
}
document.addEventListener('click', (event) => {
  const trigger = event.target.closest('[data-open-contact]');
  if (trigger) openContact(trigger);
  if (event.target.closest('[data-close-contact]')) closeContact();
});
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeContact(); });
window.addEventListener('resize', () => {
  if (contactPanel.classList.contains('is-open')) positionContact(contactTrigger);
});

function contactMark(modifier = '') {
  return `<button class="contact-mark ${modifier}" data-open-contact type="button" aria-label="打开联系方式" aria-haspopup="dialog" aria-controls="contact-panel" aria-expanded="false">
    <svg viewBox="0 0 112 62" role="img" aria-label="ZQ">
      <defs>
        <linearGradient id="zq-pencil-ink" x1="0" y1="0" x2="1" y2=".72">
          <stop offset="0" stop-color="currentColor" stop-opacity=".34" />
          <stop offset=".12" stop-color="currentColor" stop-opacity=".92" />
          <stop offset=".39" stop-color="currentColor" stop-opacity=".48" />
          <stop offset=".66" stop-color="currentColor" stop-opacity=".96" />
          <stop offset=".83" stop-color="currentColor" stop-opacity=".58" />
          <stop offset="1" stop-color="currentColor" stop-opacity=".27" />
        </linearGradient>
        <filter id="zq-pencil-edge" x="-14%" y="-24%" width="132%" height="152%">
          <feTurbulence type="fractalNoise" baseFrequency=".12 .82" numOctaves="1" seed="19" result="grain" />
          <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 2.65 -1.08" result="dry" />
          <feComposite in="SourceGraphic" in2="dry" operator="in" result="broken" />
          <feDisplacementMap in="broken" in2="grain" scale=".8" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      <g class="contact-mark__understroke" aria-hidden="true">
        <path d="M8 17C25 13 44 11 63 11C51 23 35 38 19 49C35 47 51 43 68 39" />
        <path d="M83 15C72 14 65 22 65 32C65 42 73 48 83 47C94 46 100 38 99 28C98 19 91 15 83 15Z" />
        <path class="contact-mark__tail" d="M88 41C95 46 101 51 106 56" />
      </g>
      <g class="contact-mark__pencil">
        <path d="M8 17C25 13 44 11 63 11C51 23 35 38 19 49C35 47 51 43 68 39" />
        <path d="M83 15C72 14 65 22 65 32C65 42 73 48 83 47C94 46 100 38 99 28C98 19 91 15 83 15Z" />
        <path class="contact-mark__tail" d="M88 41C95 46 101 51 106 56" />
      </g>
      <g class="contact-mark__graphite" aria-hidden="true">
        <path d="M8 17C25 13 44 11 63 11C51 23 35 38 19 49C35 47 51 43 68 39" />
        <path d="M83 15C72 14 65 22 65 32C65 42 73 48 83 47C94 46 100 38 99 28C98 19 91 15 83 15Z" />
        <path class="contact-mark__tail" d="M88 41C95 46 101 51 106 56" />
      </g>
    </svg>
    <span class="contact-mark__hint" aria-hidden="true">CONTACT</span>
  </button>`;
}

function updateSharedNav(route) {
  const state = route === 'experience' ? 'experience' : route === 'work' || route === 'project' ? 'work' : 'home';
  sharedNav.className = `shared-nav shared-nav--${state}`;
  const third = sharedNavLinks[2];
  if (route === 'work') {
    third.textContent = 'Back';
    third.href = '#experience';
    third.dataset.sharedNav = 'back';
  } else if (route === 'project') {
    third.textContent = 'Back';
    third.href = '#work';
    third.dataset.sharedNav = 'back';
  } else {
    third.textContent = 'Work';
    third.href = '#work';
    third.dataset.sharedNav = 'work';
  }
  sharedNavLinks.forEach(link => {
    const key = link.dataset.sharedNav;
    link.classList.toggle('is-active', key === route);
    link.classList.toggle('is-back', key === 'back');
  });
}

const wordmarkLayouts = {
  desktop: {
    viewBox: '0 0 1422 220',
    glyphs: [
      ['p', 0, 0], ['o', 172, 0], ['r', 348, 0], ['t', 522, 0],
      ['f', 698, 0], ['o', 851, 0], ['l', 1027, 0], ['i', 1129, 0], ['o', 1236, 0]
    ]
  },
  mobile: {
    viewBox: '0 0 760 455',
    glyphs: [
      ['p', 0, 0], ['o', 178, 0], ['r', 366, 0], ['t', 558, 0],
      ['f', 0, 232], ['o', 150, 232], ['l', 339, 232], ['i', 486, 232], ['o', 574, 232]
    ]
  }
};

function wordmarkSvg(layoutName) {
  const layout = wordmarkLayouts[layoutName];
  const glyphs = layout.glyphs.map(([name, x, y], index) =>
    `<g class="home-glyph" data-glyph="${index}"><use href="#home-glyph-${name}" transform="translate(${x} ${y})" /></g>`
  ).join('');
  return `<svg class="home-wordmark__${layoutName}" viewBox="${layout.viewBox}">${glyphs}</svg>`;
}

function homeTemplate() {
  return `<section class="page home-hero route-enter" id="home-page">
    <svg class="home-glyph-defs" aria-hidden="true">
      <defs>
        <g id="home-glyph-p"><path d="M16 207V18H94C139 18 161 38 161 74S138 131 94 131H16"/></g>
        <g id="home-glyph-o"><path d="M91 15C145 15 173 52 173 110S145 205 91 205 9 168 9 110 37 15 91 15Z"/></g>
        <g id="home-glyph-r"><path d="M15 207V18H99C138 18 160 38 160 73S138 126 99 126H15M94 126L163 207"/></g>
        <g id="home-glyph-t"><path d="M4 18H171M87 18V207"/></g>
        <g id="home-glyph-f"><path d="M18 207V18H158M18 108H134"/></g>
        <g id="home-glyph-l"><path d="M19 11V200H157"/></g>
        <g id="home-glyph-i"><path d="M82 11V207"/></g>

      </defs>
    </svg>

    ${contactMark('home-mark')}

    <h1 class="visually-hidden">Portfolio</h1>
    <div class="home-wordmark home-wordmark--ink" aria-hidden="true">
      ${wordmarkSvg('desktop')}
      ${wordmarkSvg('mobile')}
    </div>

    <div class="home-blue-plane" aria-hidden="true">
      <div class="home-wordmark home-wordmark--paper">
        ${wordmarkSvg('desktop')}
        ${wordmarkSvg('mobile')}
      </div>
    </div>
    <img class="home-portrait" src="./assets/profile-cutout.png" alt="邹琦的黑白肖像" />

    <div class="home-copy">
      <p class="home-name">邹琦</p>
      <p class="home-intro">湖南师范大学戏剧影视文学专业，2028 届本科生。<br />目前正在寻找实习机会。</p>
      <a class="home-work-link" href="#work"><span>VIEW SELECTED WORK</span><span aria-hidden="true">↘</span></a>
    </div>
  </section>`;
}

function experienceTemplate() {
  return `<section class="page experience-page route-enter">
    ${contactMark('experience-mark')}
    <div class="experience-grid">
      <aside class="experience-aside">
        <div><h2>AVAILABLE</h2><p>一周内到岗</p></div>
        <div><h2>LOCATION</h2><p>现居长沙，可接受异地工作</p></div>
        <div><h2>EDUCATION</h2><p>湖南师范大学 · 2028届<br>戏剧影视文学</p></div>
      </aside>
      <div class="experience-rule" aria-hidden="true"></div>
      <div class="experience-list">
        <article class="experience-item"><div><h2>上海种星公司</h2><p class="experience-role">项目执行 / 策划实习生</p><p class="experience-date">2026.07—2026.08</p></div><p class="experience-summary">整合营销提案、AIGC 视觉示意与达人合作执行。<br>Flova AI · 34 位达人完成发布<br>RED LAND、V-Project · 提案视觉生成</p></article>
        <article class="experience-item"><div><h2>长沙广播电视台</h2><p class="experience-role">AIGC 媒体编导</p><p class="experience-date">2025.12—2026.02</p></div><p class="experience-summary">参与选题、脚本、分镜、生成与成片发布。<br>最高 1800+ 赞 / 2600+ 评论 / 1600+ 收藏</p></article>
        <article class="experience-item"><div><h2>创家班文化有限公司</h2><p class="experience-role">新媒体运营</p><p class="experience-date">2024.07—2025.12</p></div><p class="experience-summary">负责抖音与小红书内容运营。<br>单篇 5500+ 浏览 / 300+ 赞 / 200+ 收藏</p></article>
      </div>
    </div>
    <button class="scroll-cue" data-go="work" aria-label="查看作品"></button>
  </section>`;
}

function workTemplate() {
  return `<section class="page work-page route-enter">
    <header class="work-head"><h1>Selected projects</h1><p class="work-head__count">08</p><p class="work-head__total">/08</p>${contactMark('work-mark')}</header>
    <div class="work-content">
      <div class="work-menu">${groups.map((group, i) => `<section class="work-group">
        <button class="work-group__button" type="button" aria-controls="work-group-${i}" aria-expanded="true"><span>${group.index}</span><span>${group.label}</span></button>
        <div class="work-group__items" id="work-group-${i}"><div>${group.ids.map(id => `<button class="project-link" type="button" data-project="${id}"><span>${projects[id].title}</span><span class="project-link__arrow" aria-hidden="true">↗</span></button>`).join('')}</div></div>
      </section>`).join('')}</div>
      <div class="work-preview-column"><div class="work-index" id="work-index" aria-label="作品索引"><div class="work-index__top"><span>SELECTED WORK</span><span>01—04 / 08</span></div><strong>Index<span class="work-index__dot">.</span></strong><div class="work-index__list">${groups.map(group => `<div><span>${group.index}</span><span>${group.label}</span><span>${String(group.ids.length).padStart(2,'0')}</span></div>`).join('')}</div><p>选择左侧项目，查看预览。</p></div><button class="work-preview" id="work-preview" type="button" hidden><span class="work-preview__media"></span></button><div class="work-preview__caption" id="preview-caption" hidden><span id="preview-name"></span><span>HOVER TO PREVIEW · CLICK TO OPEN ↗</span></div></div>
    </div>
  </section>`;
}

function previewMarkup(id) {
  const p = projects[id];
  if (id === 'proposal') return `<span class="preview-mosaic preview-mosaic--proposal"><img src="${projects.redland.preview}" alt="Red Land 2.0 提案视觉"><img src="${projects.wonder.preview}" alt="美好奇妙夜舞台视觉"><img src="${projects.vproject.preview}" alt="V-Project 传播创意"></span>`;
  if (id === 'chuangjia') return `<span class="preview-mosaic preview-mosaic--account"><span class="preview-mosaic__title">账号内容变化</span><span><small>2025.06</small><img src="./assets/work/materials/chuangjia/之前.PNG" alt="2025 年 6 月的账号内容样本"></span><span><small>2025.12</small><img src="./assets/work/materials/chuangjia/之后.PNG" alt="2025 年 12 月的账号内容样本"></span></span>`;
  if (id === 'design') return `<span class="preview-design"><img data-design-image src="./assets/work/materials/design/汇报演出宣传海报.png" alt="汇报演出宣传海报"><span>VISUAL DESIGN <i>01 / 03</i></span></span>`;
  if (id === 'flova') return `<span class="preview-cover preview-cover--flova"><img src="./assets/work/flova.png" alt="Flova 项目视觉"><span class="preview-cover__text"><small>INTEGRATED CAMPAIGN / 2026</small><strong>Flova AI</strong><em>执行 · 内容协同 · 达人合作</em></span></span>`;
  if (id === 'waic') return `<span class="preview-cover preview-cover--waic"><span class="preview-cover__meta">RESEARCH / 2026 <b>WAIC</b></span><strong>WAIC<span>调研报告</span></strong><span class="preview-cover__rule"></span><span class="preview-cover__foot">展会结构　/　传播观察　/　项目启示 <b>↗</b></span></span>`;
  if (id === 'yimu') return `<span class="preview-cover preview-cover--yimu"><span class="preview-cover__meta">BRAND / SOCIAL PLANNING <b>01</b></span><strong>一手<span>一目科技</span></strong><span class="preview-cover__rule"></span><span class="preview-cover__foot">让视触觉技术进入可被理解的日常 <b>↗</b></span></span>`;
  if (p.video) return `<video src="${p.video}" autoplay muted loop playsinline preload="metadata" aria-label="${p.title} 视频预览"></video>`;
  return `<img src="${p.preview}" alt="${p.title} 项目预览">`;
}

function mediaFigure(source, caption, extraClass = '') {
  const isVideo = source.startsWith('video:');
  const visual = isVideo
    ? `<div class="media-frame video-shell"><video src="${source.slice(6)}" autoplay muted loop playsinline preload="metadata"></video>${source.includes('shanxia') ? '<button class="sound-toggle" type="button">SOUND OFF</button>' : ''}</div>`
    : `<button class="media-frame media-frame--zoom" type="button" data-zoom="${source}" aria-label="放大查看：${caption}"><img src="${source}" alt="${caption}" loading="lazy"></button>`;
  return `<figure class="media-block ${extraClass}">${visual}<figcaption>${caption}</figcaption></figure>`;
}

function projectGallery(id, project) {
  if (id === 'proposal') {
    return `<div class="proposal-intro">三个项目分别从活动空间、晚会舞台和粉丝互动切入。选择项目查看完整提案视觉。</div><div class="proposal-grid">${['redland','wonder','vproject'].map(key => `<a class="proposal-card" href="#project/${key}"><img src="${projects[key].preview}" alt="${projects[key].title} 预览" loading="lazy"><span>${projects[key].title} <b>↗</b></span><small>${projects[key].role.replace(/\n/g, ' · ')}</small></a>`).join('')}</div>`;
  }
  if (id === 'flova') {
    const root = './assets/work/evidence';
    return `<div class="case-section"><p class="case-eyebrow">01 / SCHEDULE</p><h2>执行时间表</h2><p>按平台排列策划、达人确认、内容审核和发布节点，让不同人的工作落在同一条时间线上。</p><div class="evidence-snapshot evidence-snapshot--timeline">${mediaFigure(`${root}/flova-timeline.png`,'原执行表节选')}</div></div>
      <div class="case-section"><p class="case-eyebrow">02 / CONTENT PLAN</p><h2>内容规划表</h2><p>把平台、内容方向、创作者类型和交付状态放进同一张表，便于核对每条内容由谁制作、何时发布。</p><div class="evidence-snapshot evidence-snapshot--plan">${mediaFigure(`${root}/flova-content-plan.png`,'原内容规划表节选 · 显示栏目与行列结构')}</div></div>
      <div class="case-section"><p class="case-eyebrow">03 / CREATOR BRIEF</p><h2>创作者 Brief</h2><p>将项目背景、创作要求、产品信息与发布规范集中到一份文档，减少创作者反复询问和团队重复解释。</p><div class="brief-structure"><span>BRIEF STRUCTURE</span><ol><li>项目背景</li><li>创作需求</li><li>产品定位与信息点</li><li>发布平台与时间</li><li>内容注意事项</li></ol><small>依据原工作文档整理，页面遮住了顶部协作者信息。</small></div><div class="brief-overview"><img src="${root}/flova-brief-overview.png" alt="创作者 Brief 原文档的结构节选" loading="lazy"><span class="brief-overview__mask" aria-hidden="true"></span></div><p class="case-note">原文档结构节选 · 上方为整体。</p><div class="brief-focus" role="img" aria-label="原 Brief 中创作需求栏目的局部放大"></div><p class="case-note">创作需求栏目 · 原文档局部放大。</p></div>`;
  }
  if (id === 'waic') {
    const root = './assets/work/evidence';
    return `<div class="case-section"><p class="case-eyebrow">01 / REPORT INDEX</p><h2>报告目录</h2><p>飞书原文档从展会概况进入传播观察，最后收束为趋势与后续项目启示。这里按原目录转排，便于快速浏览。</p><div class="waic-toc"><div><b>01</b><span>展会基础概况</span><small>基础信息 / 票务 / 八年变迁 / 四馆分工 / 产业生态</small></div><div><b>02</b><span>读懂 WAIC</span><small>政策方向 / 产业阶段 / 大会角色</small></div><div><b>03</b><span>传播观察</span><small>官方动作 / 大众化转译方式</small></div><div><b>04</b><span>传播趋势</span><small>技术如何被看见、理解与分享</small></div><div><b>05</b><span>对后续项目的启示</span><small>从传播目标到可执行的内容设计</small></div></div><details class="source-disclosure"><summary>查看飞书原目录截图 <span aria-hidden="true">↗</span></summary><div class="waic-source-index">${mediaFigure(`${root}/waic-feishu-index-1.png`,'飞书文档原目录 · 前半部分')}${mediaFigure(`${root}/waic-feishu-index-2.png`,'飞书文档原目录 · 后半部分')}</div></details></div>
      <div class="case-section"><p class="case-eyebrow">02 / OBSERVATIONS</p><h2>传播观察</h2><p>以平台页面和现场内容为样本，比较官方阵地的内容分工，以及外围创作者如何把技术转译成普通人愿意观看的故事。</p><div class="waic-observation"><span>01 / 官方阵地</span><strong>从行业内宣走向跨平台传播</strong><p>抖音扩大曝光，小红书承接逛展决策与体验分享，B 站沉淀专业内容。</p>${mediaFigure(`${root}/waic-feishu-platforms.png`,'飞书报告节选 · 三平台专题阵地与分析')}</div><div class="waic-observation"><span>02 / 大众化转译</span><strong>萌物比参数更容易成为入口</strong><p>可爱的外形、反差体验和可拍摄的互动，让技术内容更容易进入大众话题。</p>${mediaFigure(`${root}/waic-feishu-robots.png`,'飞书报告节选 · 机器人与大众内容样本')}</div><div class="waic-observation"><span>03 / 身份叙事</span><strong>从“看展”转向“我能参与什么”</strong><p>求职、创业和参会成长故事，为普通观众提供参与展会的具体理由。</p>${mediaFigure(`${root}/waic-feishu-identity.png`,'飞书报告节选 · 参会者身份故事与归纳')}</div></div>
      <div class="case-section"><p class="case-eyebrow">03 / TAKEAWAYS</p><h2>传播趋势与项目启示</h2><p>报告最后把观察落到传播设计：明确目标，找到内容入口，再让兴趣转化为理解、信任和行动。</p><div class="waic-takeaways"><div><b>01</b><span>让人看见</span><small>用可感知的动作、角色或真实人物进入大众视野。</small></div><div><b>02</b><span>让人看懂</span><small>从使用场景与问题出发，降低技术理解门槛。</small></div><div><b>03</b><span>让人行动</span><small>让互动有值得分享的结果，并与品牌和产品关联。</small></div></div>${mediaFigure(`${root}/waic-feishu-conclusion.png`,'飞书报告节选 · 传播趋势与后续项目启示')}</div>`;
  }
  if (id === 'yimu') {
    const episodes = [
      ['公司缺人手，所以招了我', '面试时，老板关掉外部视觉。一手靠指腹里的触觉图像通过了测试。'],
      ['我的工程师爸爸', '工程师爸爸翻开一手的成长记录，里面全是结构图、测试结果和产线数据。'],
      ['老员工想跑路？被实习手识破', '大扫除时，一手察觉奖杯正在悄悄滑动，赶在它掉下去之前扶稳了它。'],
      ['摸出十三幺，重生之我是雀王', '公司团建，一手靠牌面上细微的凹凸和纹理，从一堆麻将里摸出了十三幺。'],
      ['握紧是执念，松弛才是分寸', '软的捏变形，滑的又抓不住。一手开始练习给不同的物品用不同的力。'],
      ['过往所有阅历，撑不起下一次相逢', '工程师爸爸不断换上陌生材料。一手得重新摸一遍，判断软硬、粗糙度和弹性。'],
      ['纵世事冷暖更迭，本心不曾偏移半分', '轮岗到低温环境，一手要在温度变化后，依然像常温下一样准确地判断和抓取。'],
      ['我给老板量体温，他红温了', '老板递来一支细小易碎的透明体温计。一手靠指腹感知压力，调整握姿，稳稳递回去。'],
      ['转正附加题，我跟这堆拼豆拼了！', '转正考核加了一场拼豆大赛。一手要把毫米大小的塑料颗粒一颗颗拼成作品。'],
      ['转正前一周，我找出一个内鬼', '一批样件看起来一模一样。一手逐个按压，靠受力和形变的差异找出装配异常的那一个。'],
      ['实习最后一天，收到一封只有手能读的信', '一手沿着纸上的微小凸点和纹理一路摸过去，读出了自己的转正通知。']
    ];
    const stages = {0: '第一个月 · 入职', 4: '第二个月 · 成长', 7: '第三个月 · 转正'};
    const outline = episodes.map(([title, synopsis], i) => `
      ${stages[i] ? `<h3>${stages[i]}</h3>` : ''}
      <article><span>EP ${String(i+1).padStart(2,'0')}</span>
        <div><h4>${title}</h4><p>${synopsis}</p></div>
      </article>`).join('');
    return `<div class="case-section"><p class="case-eyebrow">01 / CONTENT FRAMEWORK</p><h2>一目科技社媒策划</h2><p>原策划文档从角色设定、栏目规划延伸到分集内容和平台运营。下方保留真实目录结构。</p>${mediaFigure('./assets/work/evidence/yimu-outline.png','一目科技社媒策划目录 · 原文档节选')}</div><div class="case-section"><p class="case-eyebrow">02 / STRATEGY</p><h2>官号内容策略</h2><p>视触觉传感器不容易直接被看见。方案用技术演示建立可信度，再让“一手”的工作日常把抽象能力带入具体情境。</p><div class="yimu-strategy"><div><span>TECH / 给行业看</span><strong>技术演示</strong><p>实验、原始数据与真实任务，说明触觉能力如何工作。</p></div><div><span>STORY / 给大众看</span><strong>一手的日常</strong><p>让机器人实习生在职场情境里遇到需要触觉解决的问题。</p></div><div class="yimu-strategy__result"><span>ONE ACCOUNT / 两条内容线</span><strong>一目科技官号</strong><p>专业内容支撑信任；角色剧情降低理解门槛。两者共用同一个世界观。</p></div></div></div>
      <section class="case-section yimu-episodes">
        <p class="case-eyebrow">03 / EPISODE OUTLINE</p>
        <h2>《一手的触觉迭代日志》</h2>
        <p>一只刚离开实验室的机器手，入职一目科技。它有 90 天时间争取转正。</p>
        <div class="episode-list">${outline}</div>
      </section>
      <section class="case-section yimu-feedback">
        <h2>被客户认可</h2>
        <img src="./assets/work/evidence/yimu-feedback.png" loading="lazy" width="920" height="267" alt="项目群反馈，客户选中了一手 IP 规划。">
      </section>`;
  }
  if (id === 'chuangjia') {
    const root = './assets/work/materials/chuangjia';
    const posts = ['IMG_3272.jpg','IMG_3273.jpg','IMG_3271.jpg','IMG_3274.jpg','IMG_3275.PNG','IMG_3277.jpg','IMG_3276.jpg'];
    const eye = '<svg aria-hidden="true" viewBox="0 0 24 16" width="16" height="12" fill="currentColor"><path fill-rule="evenodd" d="M0 8Q12 -8 24 8Q12 24 0 8M16 8a4 4 0 1 1-8 0a4 4 0 1 1 8 0"/></svg>';
    const readings = [['之前','2025.06','28 / 49'],['之后','2025.12','198 / 385']];
    const profiles = [3288,3285];
    return `<section class="case-section">
        <p class="case-eyebrow">01 / ACCOUNT CHANGE</p>
        <h2>账号内容变化</h2><p>接手账号后，数据有显著提升。</p>
        <div class="comparison-grid">${readings.map(([file, date, count]) => `
          <div>${mediaFigure(`${root}/${file}.PNG`, date, 'comparison-item')}
            <p class="comparison-metric">阅读量 ${eye} ${count}</p>
          </div>`).join('')}
        </div>
      </section>
      <section class="case-section">
        <p class="case-eyebrow">02 / POSTS</p><h2>代表性笔记</h2>
        <div class="material-grid material-grid--posts">${posts.map((name,i)=>mediaFigure(`${root}/posts/${name}`,`创家班笔记 ${String(i+1).padStart(2,'0')}`)).join('')}</div>
      </section>
      <section class="case-section">
        <p class="case-eyebrow">03 / PROFILE</p><h2>统一账号主页风格</h2>
        <div class="comparison-grid profile-pair">${profiles.map((n,i)=>mediaFigure(`${root}/visual/IMG_${n}.PNG`, i ? '统一后' : '统一前')).join('')}</div>
      </section>`;
  }
  if (id === 'design') {
    const root = './assets/work/materials/design';
    const sets = [
      ['活动宣传', [['汇报演出宣传海报.png','汇报演出海报'], ['招生会场易拉宝设计.png','招生会场易拉宝']]],
      ['结业证书', [['奖状设计（正面）.png','正面'], ['奖状设计（背面）.png','背面']]],
      ['公众号封面', ['留名','年华正好','站在光里说话','裂变之间'].map((title,i)=>[`公众号封面${i+1}.png`,title])],
      ['成绩喜报', [1,2,3,4].map(i=>[`成绩喜报${i}.${i===2?'jpg':'png'}`,`成绩喜报 0${i}`])],
      ['视频号直播海报', [1,2,3].map(i=>[`视频号直播宣传海报${i}.png`,`直播海报 0${i}`])]
    ];
    return `<div class="case-section design-gallery">
      <p class="case-eyebrow">SELECTED DESIGN</p><h2>视觉设计作品</h2>
      ${sets.map(([title,files])=>`<section class="design-set">
        <h3>${title}</h3>
        <div class="material-grid material-grid--design${files.length===3?' design-trio':''}">
          ${files.map(([file,caption])=>mediaFigure(`${root}/${file}`,caption)).join('')}
        </div>
      </section>`).join('')}
    </div>`;
  }
  return project.media.map(m => mediaFigure(m[0], m[1])).join('');
}

function projectTemplate(id) {
  const p = projects[id] || projects.redland;
  return `<article class="page project-page route-enter">
    <aside class="project-copy"><h1 class="project-title">${p.title}</h1><div class="project-info">
      <section><h2>Role</h2><p>${p.role.replace(/\n/g,'<br>')}</p></section>
      <section><h2>Summary</h2><p>${p.summary}</p></section>
      <section><h2>Year</h2><p>${p.year}</p></section>
    </div></aside>
    <div class="project-gallery">${projectGallery(id, p)}</div><dialog class="image-dialog" aria-label="作品大图"><button class="image-dialog__close" type="button" aria-label="关闭大图">×</button><img alt=""><p></p></dialog>
  </article>`;
}

function render() {
  const hash = location.hash.replace(/^#/, '') || 'home';
  const [route, id] = hash.split('/');
  if (homeMotionCleanup) {
    homeMotionCleanup();
    homeMotionCleanup = null;
  }
  clearInterval(designPreviewTimer);
  designPreviewTimer = null;
  if (workMediaCleanup) { workMediaCleanup(); workMediaCleanup = null; }
  portfolioMotion.navigate(sharedNav, () => updateSharedNav(route));
  if (route === 'home') app.innerHTML = homeTemplate();
  else if (route === 'experience') app.innerHTML = experienceTemplate();
  else if (route === 'work') app.innerHTML = workTemplate();
  else if (route === 'project') app.innerHTML = projectTemplate(id);
  else app.innerHTML = homeTemplate();
  window.scrollTo({ top: 0, behavior: 'auto' });
  bindPageInteractions();
  const home = app.querySelector('#home-page');
  if (home) {
    const stopPrint = setupPortrait(home);
    const stopLetters = setupHomeWordmarkInteraction();
    homeMotionCleanup = () => {
      stopPrint();
      stopLetters?.();
    };
  }
  portfolioMotion.arrive(app);
  app.focus({ preventScroll: true });
}

function setPreview(id) {
  const p = projects[id];
  const preview = document.querySelector('#work-preview');
  const name = document.querySelector('#preview-name');
  if (!preview || !p) return;
  if (preview.dataset.project !== id) {
    clearInterval(designPreviewTimer);
    designPreviewTimer = null;
    const index = groups.flatMap(group => group.ids).indexOf(id) + 1;
    portfolioMotion.roll(document.querySelector('.work-head__count'), 0, String(index).padStart(2,'0'));
    preview.dataset.project = id;
    preview.setAttribute('aria-label', `打开${p.title}详情`);
    preview.querySelector('.work-preview__media').innerHTML = previewMarkup(id);
    portfolioMotion.preview(preview);
  }
  preview.hidden = false;
  document.querySelector('#work-index').hidden = true;
  document.querySelector('#preview-caption').hidden = false;
  name.textContent = p.title;
  document.querySelectorAll('.project-link').forEach(el => el.classList.toggle('is-active', el.dataset.project === id));
}

function setupHomeWordmarkInteraction() {
  const home = document.querySelector('#home-page');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (!home || reduced || !canHover) return null;

  const allGlyphs = [...home.querySelectorAll('.home-glyph')];
  const inkGlyphs = [...home.querySelectorAll('.home-wordmark--ink .home-glyph')];
  const byIndex = Array.from({ length: 9 }, (_, index) => allGlyphs.filter(el => Number(el.dataset.glyph) === index));
  const state = Array.from({ length: 9 }, () => ({ x: 0, y: 0, r: 0 }));
  let boxes = [];
  let pointerX = -9999;
  let pointerY = -9999;
  let pointerInside = false;
  let frame = 0;
  let previous = performance.now();

  const measure = () => {
    boxes = Array.from({ length: 9 }, (_, index) => {
      const visible = inkGlyphs
        .filter(el => Number(el.dataset.glyph) === index)
        .map(el => el.getBoundingClientRect())
        .find(rect => rect.width > 2 && rect.height > 2);
      return visible || null;
    });
  };

  const onPointerMove = (event) => {
    pointerInside = true;
    pointerX = event.clientX;
    pointerY = event.clientY;
  };
  const onPointerLeave = () => { pointerInside = false; };

  const tick = (now) => {
    const dt = Math.min(.04, Math.max(.001, (now - previous) / 1000));
    previous = now;
    state.forEach((value, index) => {
      const rect = boxes[index];
      let tx = 0;
      let ty = 0;
      let tr = 0;
      let force = 0;
      if (pointerInside && rect) {
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = cx - pointerX;
        const dy = cy - pointerY;
        const distance = Math.hypot(dx, dy) || 1;
        const radius = Math.max(96, Math.min(162, rect.width * 1.28));
        force = Math.pow(Math.max(0, 1 - distance / radius), 1.42);
        const shift = Math.max(8.5, Math.min(15.5, rect.width * .1));
        const tremor = Math.sin(now * .052 + index * 1.83) * force * .9;
        tx = dx / distance * force * shift + tremor;
        ty = dy / distance * force * shift * .72 + Math.cos(now * .047 + index) * force * .55;
        tr = (dx < 0 ? 1 : -1) * force * 1.25 + tremor * .16;
      }
      const k = force > .001 ? 20 : 7.2;
      const follow = 1 - Math.exp(-k * dt);
      value.x += (tx - value.x) * follow;
      value.y += (ty - value.y) * follow;
      value.r += (tr - value.r) * follow;
      byIndex[index].forEach(el => {
        el.style.setProperty('--glyph-x', `${value.x.toFixed(2)}px`);
        el.style.setProperty('--glyph-y', `${value.y.toFixed(2)}px`);
        el.style.setProperty('--glyph-r', `${value.r.toFixed(2)}deg`);
      });
    });
    frame = requestAnimationFrame(tick);
  };

  measure();
  home.addEventListener('pointermove', onPointerMove, { passive: true });
  home.addEventListener('pointerleave', onPointerLeave);
  window.addEventListener('resize', measure, { passive: true });
  frame = requestAnimationFrame(tick);

  return () => {
    cancelAnimationFrame(frame);
    home.removeEventListener('pointermove', onPointerMove);
    home.removeEventListener('pointerleave', onPointerLeave);
    window.removeEventListener('resize', measure);
  };
}

function bindPageInteractions() {
  document.querySelectorAll('[data-go]').forEach(button => button.addEventListener('click', () => { location.hash = button.dataset.go; }));
  const workGroups = [...document.querySelectorAll('.work-group')];
  const mobileWork = window.matchMedia('(max-width: 620px)');
  const syncWorkGroups = () => workGroups.forEach(group => {
    const open = !mobileWork.matches || group.classList.contains('is-open');
    group.querySelector('.work-group__button').setAttribute('aria-expanded', String(open));
    group.querySelector('.work-group__items').inert = !open;
  });
  syncWorkGroups();
  if (workGroups.length) mobileWork.addEventListener('change', syncWorkGroups);
  if (workGroups.length) workMediaCleanup = () => mobileWork.removeEventListener('change', syncWorkGroups);
  workGroups.forEach(group => {
    const button = group.querySelector('.work-group__button');
    button.addEventListener('click', () => {
      if (!mobileWork.matches) {
        group.querySelector('.project-link')?.focus();
        return;
      }
      const opening = !group.classList.contains('is-open');
      workGroups.forEach(el => el.classList.remove('is-open'));
      if (opening) group.classList.add('is-open');
      syncWorkGroups();
    });
    button.addEventListener('pointerenter', () => group.classList.add('is-hovered'));
    group.addEventListener('pointerleave', () => group.classList.remove('is-hovered'));
  });
  document.querySelectorAll('.project-link').forEach(button => {
    button.addEventListener('mouseenter', () => setPreview(button.dataset.project));
    button.addEventListener('focus', () => setPreview(button.dataset.project));
    button.addEventListener('click', () => { location.hash = `project/${button.dataset.project}`; });
  });
  document.querySelector('#work-preview')?.addEventListener('click', event => {
    const id = event.currentTarget.dataset.project;
    if (id) location.hash = `project/${id}`;
  });
  const workPreview = document.querySelector('#work-preview');
  workPreview?.addEventListener('pointerenter', () => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || workPreview.dataset.project !== 'design' || designPreviewTimer) return;
    const slides = [
      ['./assets/work/materials/design/汇报演出宣传海报.png', '汇报演出宣传海报'],
      ['./assets/work/materials/design/公众号封面1.png', '公众号封面'],
      ['./assets/work/materials/design/成绩喜报1.png', '成绩喜报']
    ];
    let index = 0;
    designPreviewTimer = setInterval(() => {
      if (workPreview.dataset.project !== 'design') return;
      index = (index + 1) % slides.length;
      const img = workPreview.querySelector('[data-design-image]');
      const count = workPreview.querySelector('.preview-design i');
      if (img) { img.src = slides[index][0]; img.alt = slides[index][1]; portfolioMotion.preview(workPreview); }
      if (count) count.textContent = `${String(index + 1).padStart(2,'0')} / 03`;
    }, 1600);
  });
  workPreview?.addEventListener('pointerleave', () => { clearInterval(designPreviewTimer); designPreviewTimer = null; });
  document.querySelectorAll('.sound-toggle').forEach(button => button.addEventListener('click', () => {
    const video = button.parentElement.querySelector('video');
    video.muted = !video.muted;
    button.textContent = video.muted ? 'SOUND OFF' : 'SOUND ON';
  }));
  const dialog = document.querySelector('.image-dialog');
  if (dialog) {
    const image = dialog.querySelector('img');
    const caption = dialog.querySelector('p');
    document.querySelectorAll('[data-zoom]').forEach(button => button.addEventListener('click', () => {
      image.src = button.dataset.zoom;
      image.alt = button.getAttribute('aria-label').replace('放大查看：', '');
      caption.textContent = image.alt;
      dialog.showModal();
    }));
    dialog.querySelector('.image-dialog__close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  }
}

window.addEventListener('hashchange', render);
render();
