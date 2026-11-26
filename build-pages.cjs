const fs = require('fs');
const vm = require('vm');
const { renderHeader } = require('./navigation.cjs');
const { renderFooter } = require('./footer.cjs');
const { renderProfile } = require('./profile-content.cjs');
const { applyPageEdits } = require('./site-text.cjs');

const app = fs.readFileSync('dist/app.js', 'utf8');
const sectors = vm.runInNewContext(
  app.slice(0, app.indexOf("document.getElementById('sector-list')")) + ';sectors'
);
const slugs = ['mining', 'logistics', 'trade', 'energy', 'textiles', 'real-estate', 'agriculture'];
const shortTitles = [
  'تجهیزات صنایع معدنی',
  'حمل‌ونقل و لجستیک',
  'صادرات و واردات',
  'نفت، گاز و پتروشیمی',
  'نساجی و منسوجات',
  'عمران و سرمایه‌گذاری ملکی',
  'کشاورزی و کشت و صنعت'
];
const headlines = [
  'تجهیزات متناسب با نیاز عملیاتی معادن.',
  'جابه‌جایی قابل اتکا در مسیرهای بین‌المللی.',
  'پیوند تولیدکننده، تأمین‌کننده و بازار.',
  'عرضه انرژی و مواد پتروشیمی به بازارهای هدف.',
  'تأمین منسوجات با نگاه توسعه بازار.',
  'ساخت و سرمایه‌گذاری با ارزش افزوده پایدار.',
  'از کشت تا فرآوری؛ زنجیره ارزش کشاورزی.'
];
const intros = [
  'از تأمین ماشین‌آلات تا تجهیزات فرآوری، مسیر همکاری را بر اساس مشخصات فنی پروژه و ظرفیت عملیاتی معدن تعریف می‌کنیم.',
  'مسیر، شیوه حمل و زمان‌بندی را با نوع محموله هماهنگ می‌کنیم تا جریان تأمین پیوسته و قابل پیش‌بینی بماند.',
  'نیاز بازار را به تأمین واقعی وصل می‌کنیم؛ از شناسایی فرصت تا شکل‌گیری همکاری تجاری پایدار.',
  'عرضه فرآورده‌های انرژی و پتروشیمی را با تقاضای بازار هدف هم‌راستا می‌کنیم.',
  'تأمین پارچه و مواد اولیه را بر اساس کیفیت مورد نیاز و برنامه زمانی مشتری پیش می‌بریم.',
  'فرصت‌های عمرانی و ملکی را با مدل مشارکت مناسب و نگاه بلندمدت ارزش‌آفرینی می‌کنیم.',
  'از توسعه کشت تا فرآوری و عرضه، زنجیره ارزش کشاورزی را یکپارچه پیش می‌بریم.'
];
const features = [
  [
    ['ماشین‌آلات معادن', 'تأمین ماشین‌آلات متناسب با نیازهای فنی و عملیاتی معادن.'],
    ['خردایش و دانه‌بندی', 'تأمین خطوط خردایش، سنگ‌شکن، ماسه‌ساز و سرند.'],
    ['فرآوری و انتقال مواد', 'تجهیزات فرآوری مواد معدنی و نوار نقاله برای واحدهای صنعتی.']
  ],
  [
    ['حمل چندوجهی', 'حمل جاده‌ای، دریایی، هوایی و ریلی متناسب با نیاز محموله.'],
    ['ترانزیت و فورواردینگ', 'تسهیل جابه‌جایی محموله‌های صنعتی و تجاری میان بازارها.'],
    ['مدیریت زنجیره تأمین', 'تمرکز بر بهینه‌سازی مسیرها و پیوستگی جریان تأمین.']
  ],
  [
    ['صادرات و واردات', 'تجارت کالا و توسعه ارتباطات در بازارهای منطقه‌ای و جهانی.'],
    ['تأمین صنعتی', 'تأمین مواد اولیه و محصولات مورد نیاز صنایع.'],
    ['توسعه بازار', 'شناسایی بازارهای هدف و پیوند تولیدکنندگان، تأمین‌کنندگان و خریداران.']
  ],
  [
    ['فرآورده‌های نفتی و گاز', 'تأمین و تجارت فرآورده‌های نفتی و گاز.'],
    ['محصولات پتروشیمی', 'تجارت محصولات پتروشیمی و مواد اولیه صنایع انرژی.'],
    ['پیوند عرضه و تقاضا', 'توسعه همکاری‌های تجاری میان عرضه‌کنندگان و بازارهای مصرف.']
  ],
  [
    ['پارچه و منسوجات', 'تأمین و تجارت انواع پارچه و منسوجات.'],
    ['مواد اولیه نساجی', 'تأمین مواد اولیه متناسب با نیاز مشتریان تجاری.'],
    ['دکوراسیون و مبلمان', 'تجارت ملزومات دکوراسیون داخلی و صنعت مبلمان با نگاه توسعه بازار.']
  ],
  [
    ['توسعه و ساخت', 'توسعه پروژه‌های عمرانی و ساختمانی و مشارکت در ساخت.'],
    ['سرمایه‌گذاری ملکی', 'شناسایی فرصت‌های اقتصادی برای ایجاد ارزش افزوده پایدار.'],
    ['مدیریت املاک', 'خریدوفروش و مدیریت املاک و مستغلات.']
  ],
  [
    ['زراعت، باغداری و کشت و صنعت', 'سرمایه‌گذاری، توسعه و مشارکت در طرح‌های زراعی، باغی و واحدهای تولیدی.'],
    ['فرآوری و بسته‌بندی', 'توسعه صنایع تبدیلی و تکمیلی و فرآوری محصولات کشاورزی و غذایی.'],
    ['زنجیره تأمین و عرضه', 'توسعه عرضه داخلی و بین‌المللی با هدف بهره‌وری منابع و افزایش ارزش افزوده.']
  ]
];
const questions = [
  ['نوع ماده معدنی و ظرفیت مورد نیاز', 'تجهیزات یا بخش‌های مورد نیاز خط', 'مشخصات فنی و محل اجرای پروژه'],
  ['مبدأ و مقصد محموله', 'نوع کالا، وزن و ابعاد', 'زمان‌بندی و شیوه حمل مورد نظر'],
  ['نوع کالا و مشخصات آن', 'حجم تأمین و بازار هدف', 'زمان‌بندی و الزامات تجاری'],
  ['نوع محصول و مشخصات مورد نیاز', 'حجم و برنامه تأمین', 'مبدأ، مقصد و شرایط همکاری'],
  ['نوع پارچه، منسوجات یا مواد اولیه', 'مشخصات کیفی و مقدار مورد نیاز', 'کاربرد محصول و زمان‌بندی تأمین'],
  ['موقعیت و نوع ملک یا پروژه', 'مرحله فعلی و ابعاد پروژه', 'مدل مشارکت یا سرمایه‌گذاری مورد نظر'],
  ['نوع طرح و موقعیت اجرای آن', 'منابع و ظرفیت تولید یا فرآوری', 'مدل سرمایه‌گذاری یا مشارکت مورد نظر']
];

fs.mkdirSync('dist/sectors', { recursive: true });

function renderSector(s, i, base = '../') {
  const slug = slugs[i];
  const isRoot = base === '';
  const sectorPath = isRoot ? 'sectors/' : '';
  const activities = isRoot ? 'activities' : 'sectors';
  const heroImage = isRoot ? 'translog-hero-1672x941.jpg' : slug + '.webp';
  const title = {
    logistics: 'حمل‌ونقل بین‌المللی، لجستیک و مدیریت زنجیره تأمین',
    agriculture: 'کشاورزی، کشت و صنعت'
  }[slugs[i]] || s[2];
  const lead = slug === 'agriculture'
    ? 'سرمایه‌گذاری در زراعت و باغداری، فرآوری و عرضه محصولات کشاورزی.'
    : s[4];
  const profile = renderProfile(slug, base, activities);
  const next = (i + 1) % 7;
  const trust = features[i].map((f) => `<span>${f[0]}</span>`).join('');
  const services = features[i]
    .map(
      (f, j) =>
        `<article><b>۰${j + 1}</b><h3>${f[0]}</h3><p>${f[1]}</p></article>`
    )
    .join('');
  const qs = questions[i]
    .map((q, j) => `<li><span>۰${j + 1}</span>${q}</li>`)
    .join('');
  const related = sectors
    .map((t, j) => {
      if (j === i) return '';
      const label = shortTitles[j];
      return `<a href="${sectorPath}${slugs[j]}.html"><span class="thumb"><img src="${base}assets/${slugs[j]}.webp" alt="${label}" width="840" height="472" loading="lazy" decoding="async"></span><strong>${label}</strong></a>`;
    })
    .join('');

  const html = `<!doctype html>
<html lang="fa" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#021329">
<meta name="description" content="${s[4]}">
<title>${title} | گروه بین‌المللی فرا</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${base}hero-size.css">
<link rel="stylesheet" href="${base}sector.css?v=5">
<link rel="stylesheet" href="${base}navigation.css?v=1">
<link rel="stylesheet" href="${base}footer.css?v=1">
<link rel="stylesheet" href="${base}profile.css?v=${slugs[i] === 'mining' ? 2 : 1}">
<link rel="icon" type="image/png" sizes="32x32" href="${base}assets/favicon-32.png">
<link rel="icon" href="${base}favicon.ico">
<link rel="apple-touch-icon" href="${base}assets/favicon-180.png">
</head>
<body>
${renderHeader(base, isRoot ? 'logistics-home' : slug)}

<main>
  <section class="sector-hero" aria-label="${title}">
    <div class="sector-hero-media" role="img" aria-label="${shortTitles[i]}"><div class="sector-hero-photo" style="background-image:url('${base}assets/${heroImage}')"></div></div>
    <div class="sector-hero-inner">
      <div class="breadcrumb">
        <a href="${base}index.html">صفحه اصلی</a><span>/</span>
        <a href="${base}index.html#${activities}">حوزه‌های فعالیت</a><span>/</span>
        <span>${s[0]}</span>
      </div>
      <div class="sector-kicker">
        <span>حوزه تخصصی ${s[0]}</span>
        <span dir="ltr">${s[3]}</span>
      </div>
      <h1>${title}</h1>
      <p class="lead">${lead}</p>
      <div class="hero-actions">
        <a class="button" href="#start">آغاز گفت‌وگوی همکاری <span>↙</span></a>
        <a class="button-ghost" href="#${profile ? 'profile' : 'services'}">معرفی و شرح فعالیت‌ها</a>
      </div>
      <div class="trust-row">${trust}</div>
    </div>
  </section>

  ${profile || `<section class="section sector-intro">
    <div class="copy">
      <div class="section-label"><span>نگاه عملیاتی</span><span dir="ltr">HOW WE WORK</span></div>
      <h2>${headlines[i]}</h2>
      <p>${intros[i]}</p>
    </div>
    <figure class="intro-figure">
      <img src="${base}assets/${slugs[i]}.webp" alt="${shortTitles[i]}" width="1200" height="900" loading="lazy" decoding="async">
      <figcaption class="intro-caption">${shortTitles[i]} · گروه بین‌المللی فرا</figcaption>
    </figure>
  </section>

  <section class="section sector-services" id="services">
    <div class="head">
      <div class="section-label"><span>دامنه فعالیت</span><span dir="ltr">SCOPE OF ACTIVITIES</span></div>
      <h2>خدمات این حوزه، <em>متناسب با نیاز شما.</em></h2>
      <p>سه محور اصلی فعالیت در این بخش؛ برای تعریف دقیق‌تر همکاری، از بخش شروع گفت‌وگو استفاده کنید.</p>
    </div>
    <div class="service-grid">${services}</div>
  </section>`}

  <section class="section sector-start" id="start">
    <div class="copy">
      <div class="section-label">شروع همکاری</div>
      <h2>از شناخت نیاز، تا تعریف <em>مسیر همکاری.</em></h2>
      <p>برای شروع گفت‌وگو در این حوزه، اطلاعات زیر به روشن‌تر شدن نیاز شما کمک می‌کند.</p>
    </div>
    <ol>${qs}</ol>
  </section>

  <section class="section sector-related"${isRoot ? ' id="sectors"' : ''}>
    <div class="section-label">دیگر حوزه‌های فعالیت فرا</div>
    <div class="related-grid">${related}</div>
    <a class="detail-next" href="${sectorPath}${slugs[next]}.html">حوزه بعدی: ${sectors[next][2]} ←</a>
  </section>
</main>

${renderFooter(base)}
<script src="${base}navigation.js" defer></script>
</body>
</html>`;

  return applyPageEdits(html, slug);
}

sectors.forEach((sector, i) => {
  const slug = slugs[i];
  fs.writeFileSync(`dist/sectors/${slug}.html`, renderSector(sector, i));
  if (slug === 'logistics') {
    fs.writeFileSync('dist/logistics.html', renderSector(sector, i, ''));
  }
});

console.log('Generated 7 sector pages (Maersk-inspired).');

if (fs.existsSync(__dirname + '/prepare-online-admin.cjs')) require('./prepare-online-admin.cjs');
