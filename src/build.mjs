// Static site generator for socium-plus.com.ua redesign.
// Usage: node src/build.mjs  → writes the site into ./docs
import { mkdirSync, writeFileSync, rmSync, cpSync, readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, FABRICS, TECHNOLOGIES, FAQ, FLAG_TYPES, FLAG_MOUNTS, FLAG_AUDIENCE, ADVANTAGES } from './data/site.mjs';
import { ctx, esc, u, img, printImg, cropMarks, IMAGES } from './lib/core.mjs';
import { i } from './lib/icons.mjs';
import { page, PRICES } from './lib/layout.mjs';
import * as C from './lib/components.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(root, 'docs');
const ARTICLES = JSON.parse(readFileSync(join(root, 'src/data/articles.json'), 'utf8'));
const pages = [];
rmSync(OUT, { recursive: true, force: true });

function emit(path, def) {
  ctx.path = path;
  ctx.prefix = path ? '../'.repeat(path.split('/').filter(Boolean).length) : '';
  const html = page({ path, ...def(path) });
  const file = path.endsWith('.html') ? join(OUT, path) : join(OUT, path, 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
  if (!path.endsWith('.html')) pages.push(path);
}

const LOCAL_BUSINESS = {
  '@context': 'https://schema.org', '@type': 'LocalBusiness', '@id': SITE.domain + '/#org',
  name: 'Socium Plus', description: 'Принт-салон у Києві: друк на тканині, виготовлення прапорів, термоперенесення.',
  url: SITE.domain + '/', image: SITE.domain + '/img/og.jpg', logo: SITE.domain + '/img/icon-512.png',
  telephone: '+380674094748', email: SITE.email,
  address: { '@type': 'PostalAddress', streetAddress: 'вул. Ушинського, 40, Бізнес-парк «Домініон»', addressLocality: 'Київ', addressCountry: 'UA' },
  sameAs: [SITE.instagram, SITE.facebook],
  makesOffer: { '@type': 'Offer', priceCurrency: 'USD', price: '3.2', itemOffered: { '@type': 'Service', name: 'Широкоформатний сублімаційний друк на синтетичних тканинах, за м²' } },
};

const sec = (cls, inner, attrs = '') => `<section class="section ${cls}"${attrs}><div class="container">${inner}</div></section>`;
const head = (eb, title, lead = '', { tag = 'h2', id = '' } = {}) => `<div class="section-head" data-reveal><div>${C.eyebrow(eb)}<${tag} class="h2"${id ? ` id="${id}"` : ''}>${title}</${tag}></div>${lead ? `<p class="lead">${lead}</p>` : '<span></span>'}</div>`;

/* ======================================================================
   HOME
   ====================================================================== */
emit('', () => ({
  title: 'Друк на тканині в Києві від 1 метра — Socium Plus',
  description: 'Принт-салон Socium Plus: сублімаційний друк на тканині від $3,2 за м², прапори, термоперенесення. Друк від 1 метра, 10 видів тканин, допомога дизайнера. Київ.',
  jsonld: [LOCAL_BUSINESS, C.faqLd()],
  body: `
<section class="hero">
  <div class="container hero__grid">
    <div class="hero-in">
      <p class="hero__kicker"><b>7+</b> років друкуємо на тканині у Києві</p>
      <h1 class="display">Друк на тканині <span class="grad-text">від&nbsp;1&nbsp;метра</span></h1>
      <p class="lead hero__lead">Сублімація, прямий друк, прапори та термоперенесення. Яскраві, чіткі й стійкі зображення — на нашій тканині, від тонкого шифону до меблевої, або на ваших матеріалах.</p>
      <div class="hero__cta">
        <a class="btn btn--lg" href="#calc">Розрахувати вартість ${i('arrow')}</a>
        <a class="btn btn--lg btn--ghost" href="#zayavka">Отримати консультацію</a>
        <span class="hero__msg">або напишіть:
          <a class="icon-btn" href="${SITE.viber}" aria-label="Viber">${i('viber')}</a>
          <a class="icon-btn" href="${SITE.telegram}" target="_blank" rel="noopener" aria-label="Telegram">${i('tg')}</a>
        </span>
      </div>
      <dl class="facts">
        <div><dt>$3,2</dt><dd>мінімальна ціна за м² (сублімація)</dd></div>
        <div><dt>10</dt><dd>видів тканин для друку</dd></div>
        <div><dt>80%</dt><dd>клієнтів стають постійними</dd></div>
        <div><dt>−15%</dt><dd>максимальна знижка за лояльністю</dd></div>
      </dl>
    </div>
    <div class="hero__visual">
      <div class="hero__frame crop">
        ${cropMarks}
        ${printImg('fabric-atlas', { alt: 'Сублімаційний друк на атласі — яскраві чорнила на тканині', sizes: '(max-width:1060px) 90vw, 560px', auto: 'all', eager: true })}
        <div class="hero__tag"><span class="dot"></span> Сублімаційний друк</div>
        <div class="hero__ticket">
          <span class="t-label">Атлас · сублімація</span>
          <span class="t-value">від 1 м</span>
          <span class="t-note">Фотографічна якість друку</span>
          <span class="swatches" aria-hidden="true"><i style="background:#ff2a7e"></i><i style="background:#a650dc"></i><i style="background:#398ffc"></i><i style="background:#16161c"></i></span>
        </div>
      </div>
      <p class="hero__caption">${i('reg', 'reg')} Наведіть на тканину — і вона «надрукується»</p>
    </div>
  </div>
</section>

${C.clientsStrip()}

<section class="section" aria-labelledby="svc-title">
  <div class="container">
    ${head('Послуги', 'Що ми друкуємо', 'Три напрями, у яких ми спеціалізуємось понад 7 років. Від одного метра тканини до великих тиражів.', { id: 'svc-title' })}
    <div class="services">
      <a class="svc svc--main" href="${u('druk-na-tkanyni/')}" data-reveal>
        <div class="svc__media">${img('we-love-print', { alt: 'Сумки з принтом We love print', sizes: '(max-width:960px) 100vw, 700px' })}</div>
        <div class="svc__body">
          <span class="svc__num">01</span>
          <h3 class="svc__title">Друк на тканині</h3>
          <p>Сучасні технології нанесення зображення на тканину: із ними будь-яка річ може стати унікальною. Одяг, текстиль для інтер’єру, декор для сцен і магазинів, брендволи.</p>
          <div class="svc__tags"><span>Сублімація</span><span>Прямий друк</span><span>Шовкографія</span><span>10 видів тканин</span></div>
          <div class="row-gap svc__more" style="justify-content:space-between"><span class="svc__price">від <b>$3,2</b> за м²</span><span class="link-arrow">Детальніше ${i('arrow')}</span></div>
        </div>
      </a>
      <div class="services__side">
        <a class="svc svc--row svc--dark" href="${u('vyhotovlennya-praportsiv/')}" data-reveal style="--d:.08s">
          <div class="svc__media">${C.flagArt()}</div>
          <div class="svc__body">
            <span class="svc__num">02</span>
            <h3 class="svc__title">Виготовлення прапорів</h3>
            <p>Усі види робіт з підготовки і виробництва: від маленьких прапорців до прапорів і флагштоків.</p>
            <div class="svc__tags"><span>Рекламні</span><span>Корпоративні</span><span>Прапорці</span></div>
            <span class="link-arrow svc__more">Детальніше ${i('arrow')}</span>
          </div>
        </a>
        <a class="svc svc--row" href="${u('termoperenesennya/')}" data-reveal style="--d:.16s">
          <div class="svc__media">${img('svc-thermo', { alt: 'Термоперенесення напису на футболку на термопресі', sizes: '(max-width:600px) 100vw, 280px' })}</div>
          <div class="svc__body">
            <span class="svc__num">03</span>
            <h3 class="svc__title">Термо&shy;перенесення</h3>
            <p>Плівка флекс/флок на готовий виріб або крій: напис чи логотип на футболках, худі, уніформі.</p>
            <div class="svc__tags"><span>Флекс</span><span>Флок</span><span>Від 1 шт.</span></div>
            <span class="link-arrow svc__more">Детальніше ${i('arrow')}</span>
          </div>
        </a>
      </div>
    </div>
  </div>
</section>

<section class="section section--paper" aria-labelledby="fab-title">
  <div class="container">
    ${head('Тканини', 'Обирайте тканину — ми надрукуємо', 'Працюємо з великою кількістю тканин — від тонкого шифону до меблевої. Підкажемо, яка підійде саме для вашого виробу.', { id: 'fab-title' })}
    ${C.fabricsGrid()}
    <div class="fabrics-foot">
      <span class="fabrics__hint"><i></i> <span class="t-mouse">Наведіть курсор на тканину, щоб побачити друк</span><span class="t-touch">Гортайте вбік, щоб побачити всі тканини</span></span>
      <div class="row-gap"><span class="muted">Маєте власну тканину? З легкістю надрукуємо і на ній.</span><a class="btn btn--dark" href="#zayavka">Підібрати тканину</a></div>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="price-title">
  <div class="container">
    ${head('Вартість друку', 'Прозорі ціни.<br>Чим більше — тим вигідніше', 'Порахуйте орієнтовну вартість сублімаційного друку прямо зараз — без дзвінків і очікування.', { id: 'price-title' })}
    ${C.pricingBlock()}
  </div>
</section>

<section class="section section--dark" aria-labelledby="adv-title">
  <div class="container">
    ${head('Чому ми', 'Не обирайте між ціною і якістю', 'Головна перевага Socium Plus: для нас ціна і якість — не взаємовиключні поняття.', { id: 'adv-title' })}
    ${C.advantagesBlock()}
  </div>
</section>

<section class="section section--paper" aria-labelledby="steps-title">
  <div class="container">
    ${head('Як ми працюємо', 'Від ідеї до готового виробу', 'Мінімум зусиль з вашого боку: допоможемо з тканиною і макетом на кожному кроці.', { id: 'steps-title' })}
    ${C.stepsBlock()}
  </div>
</section>

<section class="section" aria-labelledby="works-title">
  <div class="container">
    ${head('Портфоліо', 'Наші роботи', 'Нанесені нами зображення завжди яскраві, чіткі та стійкі.', { id: 'works-title' })}
    <div class="works">
      <figure class="work work--tall" data-reveal>${img('work-costume-1', { alt: 'Костюм із друком на тканині — робота Socium Plus', sizes: '(max-width:860px) 100vw, 520px' })}</figure>
      <figure class="work" data-reveal style="--d:.06s">${img('work-costume-2', { alt: 'Костюми з анімалістичним принтом — робота Socium Plus', sizes: '(max-width:520px) 100vw, (max-width:860px) 50vw, 400px' })}</figure>
      <figure class="work" data-reveal style="--d:.12s">${img('we-love-print', { alt: 'Текстильні сумки з друком', sizes: '(max-width:520px) 100vw, (max-width:860px) 50vw, 400px', })}</figure>
      <a class="work work--ig" href="${SITE.instagram}" target="_blank" rel="noopener" data-reveal style="--d:.18s">
        ${i('ig', 'ig')}
        <div><p class="h3">Більше робіт — в Instagram</p><p class="mt-1">@sociumprint</p></div>
        <span class="link-arrow">Перейти ${i('arrow')}</span>
      </a>
      <figure class="work" data-reveal style="--d:.24s">${img('svc-pillow', { alt: 'Подушка з принтом кактусів', sizes: '400px' })}</figure>
    </div>
  </div>
</section>

<section class="section section--paper" aria-labelledby="rev-title">
  <div class="container">
    ${head('Відгуки', 'Що кажуть клієнти', '80% наших клієнтів стали постійними — і ось чому.', { id: 'rev-title' })}
    ${C.reviewsBlock()}
  </div>
</section>

<section class="section" aria-label="Часті запитання"><div class="container">${C.faqBlock()}</div></section>

${C.leadSection()}
`,
}));

/* ======================================================================
   SERVICES HUB
   ====================================================================== */
emit('nashi-posluhy/', (p) => {
  const cr = [['Послуги', p]];
  return {
    title: 'Послуги: друк на тканині, прапори, термоперенесення | Socium Plus',
    description: 'Друк на тканині від 1 метра, виготовлення прапорів і прапорців, термоперенесення логотипів. Найвищі стандарти якості, новітнє обладнання, понад 7 років досвіду. Київ.',
    jsonld: [C.crumbsLd(cr)],
    body: `
<section class="page-hero"><div class="container">
  ${C.crumbs(cr)}
  <div class="page-hero__grid">
    <div class="hero-in">
      ${C.eyebrow('Наші послуги')}
      <h1 class="h1">Найвищі стандарти якості друку</h1>
      <p class="lead">Висококваліфікована команда, новітнє обладнання від лідерів ринку і понад сім років успішного досвіду у сфері друку на тканинах.</p>
      <div class="page-hero__cta"><a class="btn btn--lg" href="#zayavka">Обговорити замовлення ${i('arrow')}</a><a class="btn btn--lg btn--ghost" href="${u(PRICES)}">Ціни</a></div>
    </div>
    <div class="page-hero__media crop">${cropMarks}<div class="ph-img">${img('ink', { alt: 'Фарби бренду Socium Plus', sizes: '(max-width:960px) 90vw, 520px', eager: true })}</div></div>
  </div>
</div></section>

<section class="section section--flush"><div class="container">
  <div class="services">
    <a class="svc svc--main" href="${u('druk-na-tkanyni/')}" data-reveal>
      <div class="svc__media">${img('we-love-print', { alt: 'Друк на тканині', sizes: '(max-width:960px) 100vw, 700px' })}</div>
      <div class="svc__body"><span class="svc__num">01</span><h2 class="svc__title">Друк на тканині</h2>
        <p>Сучасна технологія нанесення зображення на тканину. Друкуємо на 10 видах тканин — або на ваших матеріалах.</p>
        <div class="svc__tags">${FABRICS.map((f) => `<span>${f.name}</span>`).join('')}</div>
        <div class="row-gap svc__more" style="justify-content:space-between"><span class="svc__price">від <b>$3,2</b> за м²</span><span class="link-arrow">Детальніше ${i('arrow')}</span></div>
      </div>
    </a>
    <div class="services__side">
      <a class="svc svc--row svc--dark" href="${u('vyhotovlennya-praportsiv/')}" data-reveal style="--d:.08s">
        <div class="svc__media">${C.flagArt()}</div>
        <div class="svc__body"><span class="svc__num">02</span><h2 class="svc__title">Виготовлення прапорів</h2><p>Друк і виготовлення прапорів — дуже популярна і затребувана послуга сьогодні.</p><span class="link-arrow svc__more">Детальніше ${i('arrow')}</span></div>
      </a>
      <a class="svc svc--row" href="${u('termoperenesennya/')}" data-reveal style="--d:.16s">
        <div class="svc__media">${img('logo-print', { alt: 'Логотип, нанесений методом термоперенесення', sizes: '280px' })}</div>
        <div class="svc__body"><span class="svc__num">03</span><h2 class="svc__title">Термо&shy;перенесення</h2><p>Малюнок друкують на спеціальному папері або плівці, після чого переносять на виріб.</p><span class="link-arrow svc__more">Детальніше ${i('arrow')}</span></div>
      </a>
    </div>
  </div>
</div></section>

<section class="section section--dark"><div class="container">
  ${head('Наші переваги', 'Чому обирають Socium Plus')}
  ${C.advantagesBlock()}
</div></section>

<section class="section section--paper"><div class="container">
  ${head('Як ми працюємо', 'Чотири кроки до результату')}
  ${C.stepsBlock()}
</div></section>

<section class="section"><div class="container">${C.ctaBand()}</div></section>
${C.leadSection()}`,
  };
});

/* ======================================================================
   DRUK NA TKANYNI
   ====================================================================== */
emit('druk-na-tkanyni/', (p) => {
  const cr = [['Послуги', 'nashi-posluhy/'], ['Друк на тканині', p]];
  return {
    title: 'Друк на тканині в Києві від 1 м — сублімація | Socium Plus',
    description: 'Друк на тканині від 1 метра: сублімаційний, прямий (цифровий) друк і шовкографія. Атлас, габардин, оксфорд, шифон, біфлекс, трикотаж, блекаут та інші. Від $3,2 за м².',
    jsonld: [C.crumbsLd(cr), C.faqLd(FAQ.slice(0, 6))],
    body: `
<section class="page-hero"><div class="container">
  ${C.crumbs(cr)}
  <div class="page-hero__grid">
    <div class="hero-in">
      ${C.eyebrow('Послуга')}
      <h1 class="h1">Друк на тканині</h1>
      <p class="lead">Сучасна технологія нанесення зображення на тканину. Підберемо метод і полотно під вашу задачу — від одного метра до великих тиражів.</p>
      <div class="badges">
        <span class="badge">${i('check')} Від 1 метра</span>
        <span class="badge">${i('check')} База готових принтів</span>
        <span class="badge">${i('check')} Консультація з добору тканини</span>
        <span class="badge">${i('check')} Допомога дизайнера</span>
      </div>
      <div class="page-hero__cta"><a class="btn btn--lg" href="#calc">Розрахувати вартість ${i('arrow')}</a><a class="btn btn--lg btn--ghost" href="#tkanyny">Обрати тканину</a></div>
    </div>
    <div class="page-hero__media crop">${cropMarks}${printImg('fabric-trykotazh', { alt: 'Друк на тканині', sizes: '(max-width:960px) 90vw, 520px', auto: 'all', eager: true, variant: 0 })}</div>
  </div>
</div></section>

<section class="section section--paper"><div class="container">
  ${head('Технології', 'Три основні види друку', 'Спосіб нанесення буде особливим для кожного виду матеріалу. У кожної технології — свої переваги.')}
  <div class="tech">${TECHNOLOGIES.map((t, idx) => `<article class="tech__card" data-reveal style="--d:${idx * 0.08}s">
    <span class="tech__best">Найкраще: ${t.best}</span>
    <h3 class="h3">${t.t}</h3><p>${t.d}</p>
    <ul class="ticks">${t.pros.map((x) => `<li>${i('check')}<span>${x}</span></li>`).join('')}</ul>
    <p class="tech__cons"><b>Варто знати:</b> ${t.cons}</p>
  </article>`).join('')}</div>
  <div class="split mt-4" data-reveal>
    <div class="prose"><h2 style="margin-top:0">Як обрати технологію</h2>
      <p>Друк на тканинах зустрічається практично всюди: одяг і взуття, аксесуари, предмети інтер’єру — штори, білизна, скатертини, рушники, фартухи, парасолі і навіть похідні намети.</p>
      <p>Ідеальний варіант можна обрати, якщо врахувати всі аспекти: з якою метою ви хочете нанести малюнок на тканину, як довго плануєте користуватися виробом, наскільки інтенсивним буде вплив навколишнього середовища і як швидко потрібен готовий продукт.</p>
      <p>Якщо залишилися запитання — наші фахівці допоможуть обрати.</p></div>
    <aside class="aside-card"><h3>Не знаєте, що обрати?</h3><p class="muted">Опишіть виріб і умови використання — порадимо технологію і тканину.</p><a class="btn btn--block" href="#zayavka">Отримати консультацію</a><a class="btn btn--ghost btn--block" href="${SITE.viber}">${i('viber')} Написати у Viber</a></aside>
  </div>
</div></section>

<section class="section" id="tkanyny"><div class="container">
  ${head('Тканини', 'Друк на 10 видах тканин', 'Оберіть тканину, щоб дізнатися про її властивості та застосування.')}
  ${C.fabricsGrid({ rail: false })}
</div></section>

<section class="section section--paper"><div class="container">
  ${head('Вартість', 'Ціни на сублімаційний друк', 'Для широкоформатного друку на синтетичних тканинах.')}
  ${C.pricingBlock()}
</div></section>

<section class="section"><div class="container">${C.faqBlock(FAQ.slice(0, 6))}</div></section>
${C.leadSection({ service: 'Друк на тканині' })}`,
  };
});

/* ======================================================================
   FABRIC PAGES
   ====================================================================== */
FABRICS.forEach((f, idx) => {
  emit(f.slug + '/', (p) => {
    const cr = [['Друк на тканині', 'druk-na-tkanyni/'], [`Друк на ${f.loc}`, p]];
    const desc = f.lead.length > 150 ? f.lead.slice(0, f.lead.lastIndexOf(' ', 150)) + '…' : f.lead;
    return {
      title: `Друк на ${f.loc} в Києві від 1 метра — Socium Plus`,
      description: `Друк на ${f.loc} у Києві. ${desc}`.slice(0, 165),
      jsonld: [C.crumbsLd(cr), { '@context': 'https://schema.org', '@type': 'Service', name: `Друк на ${f.loc}`, provider: { '@id': SITE.domain + '/#org' }, areaServed: 'Київ', description: f.lead }],
      body: `
<section class="page-hero"><div class="container">
  ${C.crumbs(cr)}
  <div class="page-hero__grid">
    <div class="hero-in">
      ${C.eyebrow('Тканина · ' + f.name)}
      <h1 class="h1">Друк на ${f.loc}</h1>
      <p class="lead">${f.lead}</p>
      <div class="badges">${f.uses.slice(0, 4).map((x) => `<span class="badge">${i('check')} ${x}</span>`).join('')}</div>
      <div class="page-hero__cta">
        <a class="btn btn--lg" href="#zayavka">Замовити друк ${i('arrow')}</a>
        <a class="btn btn--lg btn--ghost" href="${SITE.viber}">${i('viber')} Viber</a>
      </div>
      <p class="muted small mt-2">Друк від 1 метра · <a class="link-arrow" style="font-size:inherit" href="${u(PRICES)}">Ціни на сублімаційний друк — від $3,2 за м²</a></p>
    </div>
    <div class="page-hero__media crop">${cropMarks}${printImg(f.img, { alt: `Тканина ${f.name.toLowerCase()} для друку`, sizes: '(max-width:960px) 90vw, 520px', auto: 'all', eager: true, variant: idx })}</div>
  </div>
</div></section>

<section class="section section--paper"><div class="container split">
  <div>
    <div class="prose" data-reveal>
      <h2 style="margin-top:0">Про тканину</h2>
      ${f.body.map((x) => `<p>${x}</p>`).join('')}
    </div>
    ${f.variants ? `<h3 class="h3 mt-3" data-reveal>${f.variantsTitle || 'Різновиди'}</h3><ul class="variants">${f.variants.map((v) => { const [a, ...b] = v.split(' — '); return `<li data-reveal><b>${a}</b>${b.join(' — ')}</li>`; }).join('')}</ul>` : ''}
  </div>
  <aside class="aside-card" data-reveal>
    <h3>Чим добрий для друку</h3>
    <ul class="ticks">${f.props.map((x) => `<li>${i('check')}<span>${x}</span></li>`).join('')}</ul>
    <div><p class="small muted" style="margin-bottom:10px">Застосування</p><ul class="uses">${f.uses.map((x) => `<li>${x}</li>`).join('')}</ul></div>
    <a class="btn btn--block" href="#zayavka">Розрахувати замовлення</a>
    <a class="btn btn--ghost btn--block" href="${SITE.phones[0].href}">${i('phone')} ${SITE.phones[0].label}</a>
  </aside>
</div></section>

<section class="section"><div class="container">
  ${head('Інші тканини', 'Можливо, вам підійде', '')}
  ${C.fabricsGrid({ exclude: f.slug })}
</div></section>
${C.leadSection({ title: `Замовте друк на ${f.loc}`, service: 'Друк на тканині' })}`,
    };
  });
});

/* ======================================================================
   FLAGS
   ====================================================================== */
emit('vyhotovlennya-praportsiv/', (p) => {
  const cr = [['Послуги', 'nashi-posluhy/'], ['Виготовлення прапорів', p]];
  return {
    title: 'Виготовлення прапорів у Києві — рекламні й корпоративні | Socium Plus',
    description: 'Друк і виготовлення прапорів у Києві: рекламні, корпоративні, декоративні прапори, прапорці та флагштоки. Сублімаційний друк — яскраво і довговічно.',
    jsonld: [C.crumbsLd(cr)],
    body: `
<section class="page-hero"><div class="container">
  ${C.crumbs(cr)}
  <div class="page-hero__grid">
    <div class="hero-in">
      ${C.eyebrow('Послуга')}
      <h1 class="h1">Виготовлення прапорів</h1>
      <p class="lead">Виконуємо всі види робіт з підготовки і виробництва прапорів. Робимо маленькі прапорці, прапори і навіть флагштоки.</p>
      <div class="badges"><span class="badge">${i('check')} Повнокольоровий друк</span><span class="badge">${i('check')} Двосторонній друк</span><span class="badge">${i('check')} Пошиття і кріплення</span></div>
      <div class="page-hero__cta"><a class="btn btn--lg" href="#zayavka">Замовити прапор ${i('arrow')}</a><a class="btn btn--lg btn--ghost" href="#vydy">Види прапорів</a></div>
    </div>
    <div class="page-hero__media crop">${cropMarks}<div class="ph-img" style="position:relative">${C.flagArt()}</div></div>
  </div>
</div></section>

<section class="section section--paper" id="vydy"><div class="container">
  ${head('Види', 'Які прапори ми виготовляємо', 'Прапор — один з найпростіших і найдоступніших способів підвищити впізнаваність бренду.')}
  <div class="ftypes">${FLAG_TYPES.map((t, idx) => {
    const inner = `<div class="ftype__media">${t.img ? img(t.img, { alt: t.t, sizes: '(max-width:560px) 100vw, 320px' }) : `<div style="position:absolute;inset:0">${C.flagArt()}</div>`}</div><div class="ftype__body"><h3 class="h3">${t.t}</h3><p>${t.d}</p>${t.href ? `<span class="link-arrow">Детальніше ${i('arrow')}</span>` : ''}</div>`;
    return t.href ? `<a class="ftype" href="${u(t.href)}" data-reveal style="--d:${idx * 0.06}s">${inner}</a>` : `<div class="ftype" data-reveal style="--d:${idx * 0.06}s">${inner}</div>`;
  }).join('')}</div>
</div></section>

<section class="section"><div class="container split">
  <div class="prose" data-reveal>
    <h2 style="margin-top:0">Чому прапор — це вигідно</h2>
    <p>Виготовлення прапорів — тема масового виробництва. Звідси головна перевага — простота: як самого логотипа на полотнищі, так і процесу його «народження».</p>
    <p>Зазвичай флажна тканина — це 100% поліестер (його ще називають штучним шовком): недорогий і зручний матеріал з хорошою структурою і невисокою щільністю. Найчастіше його використовують у рекламних цілях — для декорування, виставок або вітрин.</p>
    <p>Надрукований на тканині прапор не має неприємного запаху чорнила, він безпечний для здоров’я людини і навколишнього середовища. Він легко вписується практично в будь-який інтер’єр, а закріпити його можна навіть звичайним степлером.</p>
    <p>Свій неповторний прапор розробили десятки тисяч організацій, партій, рухів і діаспор: прапор — одна з найдієвіших реклам, що привертає увагу широкої аудиторії. Мінімальні витрати — максимальний результат. А якщо через погодні умови прапор став непридатним, його без проблем можна замінити точно таким же новим.</p>
    <h2>Способи друку</h2>
    <p>Основний спосіб нанесення зображення на прапор — сублімаційний термодрук. Під впливом високої температури барвник з рідкого стану переходить у газоподібний і просочує волокна тканини. На виході — чіткий і яскравий малюнок, зносостійкий і довговічний. Такий виріб не потребує особливого догляду.</p>
  </div>
  <aside class="aside-card" data-reveal>
    <h3>Кому підходить</h3>
    <ul class="ticks">${FLAG_AUDIENCE.map((x) => `<li>${i('check')}<span>${x}</span></li>`).join('')}</ul>
    <a class="btn btn--block" href="#zayavka">Розрахувати прапор</a>
  </aside>
</div></section>

<section class="section section--dark"><div class="container">
  ${head('Пошиття', 'Кріплення на вибір', 'Усі прапори підшиваємо по периметру, а кріплення робимо зі шнура або древка.')}
  <ul class="mounts" data-reveal>${FLAG_MOUNTS.map((m, idx) => `<li>${i(['pocket', 'loop', 'hook', 'ring', 'layers'][idx])}${m}</li>`).join('')}</ul>
</div></section>

<section class="section"><div class="container">${C.ctaBand({ title: 'Потрібен прапор з вашим логотипом?', text: 'Надішліть логотип або ескіз — підготуємо макет і розрахуємо вартість.' })}</div></section>
${C.leadSection({ service: 'Виготовлення прапорів', title: 'Замовте прапори' })}`,
  };
});

const FLAG_PAGES = {
  'reklamni-prapory/': {
    name: 'Рекламні прапори', img: 'flags-feather',
    title: 'Рекламні прапори на замовлення у Києві — Socium Plus',
    description: 'Виготовлення рекламних прапорів: вуличні, кімнатні, бізнес-прапори і банери. Двосторонній друк, висота від 150 см до кількох метрів. Socium Plus, Київ.',
    lead: 'Відмінний спосіб розповісти про свій бізнес, не займаючи багато місця. Зручні для подорожей, виставок і заходів просто неба та завжди виготовляються з високоякісних матеріалів.',
    badges: ['Двосторонній друк', 'Від 150 см до кількох метрів', 'Зручні в збиранні'],
    props: ['Ім’я, назва бренду, будь-який малюнок і логотип', 'Двосторонній друк — рекламу видно з обох боків вулиці', 'Конструкція від 150 см до кількох метрів', 'Практичні та зручні в збиранні'],
    uses: ['Промоакції', 'Виставки і ярмарки', 'Презентації продукції', 'Відкриття магазинів', 'Спортивні та розважальні заходи', 'Торгові і виставкові зали'],
    body: [
      'Виготовлення рекламних прапорів — відмінний спосіб розповісти про свій бізнес, не займаючи надто багато місця поруч з вашим робочим місцем. Рекламні прапори Socium Plus також зручні для подорожей, виставок і заходів на відкритому повітрі та завжди виготовляються з високоякісних матеріалів.',
      'Існують різні види рекламних прапорів: зовнішні, кімнатні, бізнес-прапори, банери та інші.',
      'На прапорі можна розмістити ім’я, назву вашого бренду чи бізнесу, будь-який малюнок і логотип. Полотнище рекламного прапора дозволяє зробити двосторонній друк — потенційні клієнти побачать вашу рекламу з будь-якого боку вулиці або дороги.',
      'Від ста п’ятдесяти сантиметрів і до кількох метрів — конструкція рекламних прапорів підлаштовується під будь-яке ваше замовлення, не займаючи багато простору. Такі прапори дуже практичні та зручні в збиранні.',
      'Рекламні прапори широко використовують під час промоакцій, виставок і ярмарків на свіжому повітрі, представлення нової продукції, відкриття фірмових магазинів, проведення спортивних і розважальних заходів. Флажні полотнища з рекламною інформацією застосовують і в приміщеннях: торгових, виставкових залах, приймальнях компаній.',
    ],
  },
  'korporatyvni-prapory/': {
    name: 'Корпоративні прапори', img: 'flags-cluster',
    title: 'Корпоративні прапори з логотипом у Києві — Socium Plus',
    description: 'Корпоративні прапори з повнокольоровим друком на міцному трикотажному поліефірі. Стійкі до ультрафіолету, водонепроникні, під нові або існуючі флагштоки.',
    lead: 'Як і будь-яка корпоративна символіка, корпоративний прапор покликаний зміцнити корпоративний дух. Друкуємо повнокольорові зображення — без обмеження кількох кольорів.',
    badges: ['Повнокольоровий друк', 'Стійкі до УФ', 'Водонепроникні'],
    props: ['Повнокольоровий друк — без обмеження кількості кольорів', 'Міцний трикотажний поліефір', 'Друк стійкий до ультрафіолету, водонепроникний', 'Комплектуються стяжкою і фітингами для швидкого кріплення', 'Під нові або вже наявні флагштоки'],
    uses: ['Офіс і кабінет', 'Фасади та вхідні групи', 'Корпоративні події', 'Виставки'],
    body: [
      'Зазвичай прапор асоціюється з ідентифікацією тієї чи іншої держави. Як і будь-яка корпоративна символіка, корпоративний прапор покликаний зміцнити корпоративний дух. Виготовлення корпоративних прапорів у Києві популярне серед представників великого бізнесу.',
      'Корпоративні прапори можуть бути виконані відповідно до нових або існуючих флагштоків. Немає потреби обмежувати зображення кількома кольорами: ми друкуємо повнокольорові зображення на полотнищі, щоб привернути потрібну увагу і запам’ятатися.',
      'Усі прапори друкуються на міцному трикотажному поліефірі, друк стійкий до ультрафіолетового випромінювання, водонепроникний для використання на відкритому повітрі та зберігає стійкість зображення. А при використанні всередині приміщення прапори зберігають довговічність. Вони комплектуються міцною головною стяжкою і фітингами для швидкого і легкого кріплення до флагштока.',
      'Корпоративні прапори відмінно підходять для логотипа, емблеми та будь-якого іншого малюнка. Вони можуть відповідати формі національних прапорів, добре виглядатимуть у вашому кабінеті і вдало підкреслять корпоративний стиль. Замовивши свій прапор у Socium Plus, ви отримаєте найвищу якість друку, що відповідає вашим вимогам, у найкоротші терміни.',
    ],
  },
};
Object.entries(FLAG_PAGES).forEach(([path, d]) => {
  emit(path, (p) => {
    const cr = [['Прапори', 'vyhotovlennya-praportsiv/'], [d.name, p]];
    return {
      title: d.title, description: d.description, jsonld: [C.crumbsLd(cr)],
      body: `
<section class="page-hero"><div class="container">
  ${C.crumbs(cr)}
  <div class="page-hero__grid">
    <div class="hero-in">
      ${C.eyebrow('Прапори')}
      <h1 class="h1">${d.name}</h1>
      <p class="lead">${d.lead}</p>
      <div class="badges">${d.badges.map((x) => `<span class="badge">${i('check')} ${x}</span>`).join('')}</div>
      <div class="page-hero__cta"><a class="btn btn--lg" href="#zayavka">Замовити ${i('arrow')}</a><a class="btn btn--lg btn--ghost" href="${SITE.viber}">${i('viber')} Viber</a></div>
    </div>
    <div class="page-hero__media crop">${cropMarks}<div class="ph-img" style="background:#fff">${img(d.img, { alt: d.name, sizes: '(max-width:960px) 90vw, 520px', eager: true })}</div></div>
  </div>
</div></section>
<section class="section section--paper"><div class="container split">
  <div class="prose" data-reveal><h2 style="margin-top:0">Детальніше</h2>${d.body.map((x) => `<p>${x}</p>`).join('')}</div>
  <aside class="aside-card" data-reveal>
    <h3>Переваги</h3>
    <ul class="ticks">${d.props.map((x) => `<li>${i('check')}<span>${x}</span></li>`).join('')}</ul>
    <div><p class="small muted" style="margin-bottom:10px">Де використовують</p><ul class="uses">${d.uses.map((x) => `<li>${x}</li>`).join('')}</ul></div>
    <a class="btn btn--block" href="#zayavka">Розрахувати вартість</a>
  </aside>
</div></section>
<section class="section"><div class="container">
  ${head('Прапори', 'Інші види прапорів')}
  <div class="ftypes">${FLAG_TYPES.filter((t) => t.href !== path).map((t, idx) => {
    const inner = `<div class="ftype__media">${t.img ? img(t.img, { alt: t.t, sizes: '320px' }) : `<div style="position:absolute;inset:0">${C.flagArt()}</div>`}</div><div class="ftype__body"><h3 class="h3">${t.t}</h3><p>${t.d}</p>${t.href ? `<span class="link-arrow">Детальніше ${i('arrow')}</span>` : ''}</div>`;
    return t.href ? `<a class="ftype" href="${u(t.href)}" data-reveal>${inner}</a>` : `<div class="ftype" data-reveal>${inner}</div>`;
  }).join('')}<a class="ftype" href="${u('vyhotovlennya-praportsiv/')}" data-reveal><div class="ftype__media" style="background:var(--ink-900)">${i('flag', 'reg')}</div><div class="ftype__body"><h3 class="h3">Усе про прапори</h3><p>Способи друку, кріплення, для кого підходить.</p><span class="link-arrow">Перейти ${i('arrow')}</span></div></a></div>
</div></section>
${C.leadSection({ service: 'Виготовлення прапорів', title: `Замовте ${d.name.toLowerCase()}` })}`,
    };
  });
});

/* ======================================================================
   THERMAL TRANSFER
   ====================================================================== */
emit('termoperenesennya/', (p) => {
  const cr = [['Послуги', 'nashi-posluhy/'], ['Термоперенесення', p]];
  const faq = [
    { q: 'Скільки прань витримує термоперенесення?', a: 'Термоперенесення витримує температуру до 80 °C. За делікатного прання воно гарантовано переживе до 80 прань — малюнок не зітреться і не потріскається.' },
    { q: 'Яка тканина підходить найкраще?', a: 'Ідеальний варіант — бавовняна або лляна тканина з додаванням синтетики не більш як 5%. Чим якісніша тканина, тим довше малюнок протримається на виробі.' },
    { q: 'Скільки кольорів може бути в зображенні?', a: 'Для термодруку дизайн має бути у векторному вигляді і зазвичай містити не більше п’яти кольорів. Флекс не підтримує контрастний друк — в одній композиції максимум три однотонні кольори.' },
    { q: 'Чи вигідно замовляти один виріб?', a: 'Так. Основний плюс технології — бюджетність: вона недорога як для великих тиражів, так і для одиничного примірника, наприклад футболки чи худі в подарунок.' },
  ];
  return {
    title: 'Термоперенесення в Києві: флекс і флок на виробах | Socium Plus',
    description: 'Термоперенесення зображень флекс/флок на готові вироби: логотипи і написи на футболках, худі, уніформі. Бюджетно від 1 шт., витримує до 80 прань.',
    jsonld: [C.crumbsLd(cr), C.faqLd(faq)],
    body: `
<section class="page-hero"><div class="container">
  ${C.crumbs(cr)}
  <div class="page-hero__grid">
    <div class="hero-in">
      ${C.eyebrow('Послуга')}
      <h1 class="h1">Термо&shy;перенесення</h1>
      <p class="lead">Малюнок друкують на спеціальному папері або плівці, а потім переносять на виріб у термопресі. Ідеальний спосіб швидко і недорого отримати якісний напис чи логотип на футболці, худі або уніформі.</p>
      <div class="badges"><span class="badge">${i('check')} Від 1 виробу</span><span class="badge">${i('check')} До 80 прань</span><span class="badge">${i('check')} Готово за 15–20 хв у пресі</span></div>
      <div class="page-hero__cta"><a class="btn btn--lg" href="#zayavka">Нанести логотип ${i('arrow')}</a><a class="btn btn--lg btn--ghost" href="${u('vymohy-do-maketu/')}">Вимоги до макета</a></div>
    </div>
    <div class="page-hero__media crop">${cropMarks}<div class="ph-img">${img('logo-print', { alt: 'Логотипи, нанесені термоперенесенням', sizes: '(max-width:960px) 90vw, 520px', eager: true })}</div></div>
  </div>
</div></section>

<section class="section section--paper"><div class="container">
  ${head('Переваги', 'Чому термоперенесення')}
  <ol class="steps">
    ${[['gift', 'Бюджетність', 'Недорого як для великих тиражів, так і для одиничного виробу — наприклад, футболки в подарунок.'],
      ['shield', 'Неймовірна стійкість', 'Малюнок неможливо відокремити від тканини. За делікатного прання витримує до 80 прань без тріщин.'],
      ['spark', 'Якість і деталізація', 'Відмінна якість малюнка і високий рівень деталізації — практично будь-яке зображення чи фото.'],
      ['clock', 'Швидко', 'Після різання на плотері виріб іде в термопрес — і за 15–20 хвилин яскраве зображення готове.']]
      .map(([ic, t, d], idx) => `<li class="step" data-reveal style="--d:${idx * 0.07}s"><div class="step__top"><span class="step__n">${String(idx + 1).padStart(2, '0')}</span><span class="step__icon">${i(ic)}</span></div><h3 class="h3">${t}</h3><p>${d}</p></li>`).join('')}
  </ol>
</div></section>

<section class="section"><div class="container split">
  <div class="prose" data-reveal>
    <h2 style="margin-top:0">Як це працює</h2>
    <p>Плівка для термоперенесення нагадує вінілову: з одного боку її обробляють термоклеєм, з іншого — наносять малюнок або колір. Вона може бути світловідбивною, блискучою, оксамитовою і навіть флуоресцентною.</p>
    <p>Аплікацію з плівки вирізають на спеціальних плотерах, після чого матеріал із зображенням відправляють у термопрес, де фарба щільно кріпиться до тканини, — і вже через 15–20 хвилин ви отримуєте готове яскраве зображення.</p>
    <p>Довговічність виробу залежить не тільки від роботи фахівців, а й від якості тканини: чим вона вища, тим довше малюнок протримається в цілості.</p>
    <h2>Флекс-друк</h2>
    <p>Один з видів термоперенесення — флекс. Його часто використовують для логотипів на футболках: сувенір, корпоративний презент або персональний подарунок. Флекс — це друк на особливій плівці з яскравим глянцевим блиском: малюнок виглядає так, ніби він гумовий.</p>
    <p>Флекс дуже ефектний, не тріскається під впливом високої температури, не вигорає, не розтягується і не випирається. Спочатку його розробляли для промислових масштабів, і лише відносно недавно технологію почали застосовувати для одиничних виробів.</p>
  </div>
  <aside class="aside-card" data-reveal>
    <h3>Важливо знати</h3>
    <ul class="ticks">
      <li>${i('check')}<span>Дизайн — тільки у <b>векторному</b> вигляді</span></li>
      <li>${i('check')}<span>Зазвичай <b>не більше 5 кольорів</b> у зображенні</span></li>
      <li>${i('check')}<span>Флекс: максимум <b>3 однотонні кольори</b>, без контрастного друку</span></li>
      <li>${i('check')}<span>Витримує до <b>80 °C</b> — краще делікатне прання</span></li>
      <li>${i('check')}<span>Ідеально: бавовна або льон з синтетикою <b>≤ 5%</b></span></li>
    </ul>
    <a class="btn btn--block" href="#zayavka">Розрахувати нанесення</a>
  </aside>
</div></section>

<section class="section section--paper"><div class="container">${C.faqBlock(faq, { title: 'Питання про термоперенесення' })}</div></section>
${C.leadSection({ service: 'Термоперенесення', title: 'Нанесемо ваш логотип' })}`,
  };
});

/* ======================================================================
   PRICES
   ====================================================================== */
emit(PRICES, (p) => {
  const cr = [['Ціни', p]];
  return {
    title: 'Ціни на друк на тканині — сублімація від $3,2 за м² | Socium Plus',
    description: 'Вартість широкоформатного сублімаційного друку на синтетичних тканинах: від $9 до $3,2 за м² залежно від обсягу. Калькулятор, програма лояльності до −15%.',
    jsonld: [C.crumbsLd(cr), C.faqLd(FAQ.slice(0, 4))],
    body: `
<section class="page-hero page-hero--simple"><div class="container">
  ${C.crumbs(cr)}
  <div class="hero-in">
    ${C.eyebrow('Вартість друку')}
    <h1 class="h1">Широкоформатний друк на синтетичних тканинах</h1>
    <p class="lead">Сублімація — найкращий на ринку спосіб нанесення яскравого насиченого зображення на світлі синтетичні тканини. Низькі ціни на друк на тканині в Києві: від $3,2 за м².</p>
  </div>
</div></section>
<section class="section section--flush"><div class="container">${C.pricingBlock()}</div></section>
<section class="section section--paper"><div class="container">${C.faqBlock(FAQ.slice(0, 4), { title: 'Про вартість' })}</div></section>
${C.leadSection({ service: 'Сублімація на синтетиці', title: 'Отримайте точний розрахунок' })}`,
  };
});

/* ======================================================================
   LAYOUT REQUIREMENTS
   ====================================================================== */
emit('vymohy-do-maketu/', (p) => {
  const cr = [['Вимоги до макета', p]];
  return {
    title: 'Вимоги до макета для друку на тканині — Socium Plus',
    description: 'Як підготувати макет для друку на тканині: TIFF у CMYK, насичений чорний C50 M50 Y50 K100, векторні файли AI/EPS/CDR 1:1 для термоперенесення. Дизайнер допоможе.',
    jsonld: [C.crumbsLd(cr)],
    body: `
<section class="page-hero"><div class="container">
  ${C.crumbs(cr)}
  <div class="page-hero__grid">
    <div class="hero-in">
      ${C.eyebrow('Підготовка файлів')}
      <h1 class="h1">Як підготувати макет</h1>
      <p class="lead">Дотримайтесь цих вимог — і друк вийде саме таким, як ви задумали. Не впевнені у файлі? Наш дизайнер завжди готовий допомогти з підготовкою макета.</p>
      <div class="page-hero__cta"><a class="btn btn--lg" href="#zayavka">Надіслати макет на перевірку ${i('arrow')}</a></div>
    </div>
    <div class="page-hero__media"><div class="aside-card" style="position:static">
      <h3>Коротко</h3>
      <div class="formats" aria-label="Формати"><span>TIFF</span><span>CMYK</span><span>AI</span><span>EPS</span><span>CDR</span></div>
      <ul class="ticks"><li>${i('check')}<span>Растр — TIFF у CMYK + JPG-превʼю</span></li><li>${i('check')}<span>Вектор для термоперенесення — масштаб 1:1</span></li><li>${i('check')}<span>Немає файлу? Допоможе дизайнер</span></li></ul>
    </div></div>
  </div>
</div></section>

<section class="section section--paper"><div class="container split--even split">
  <div data-reveal>
    <h2 class="h2" style="font-size:clamp(28px,3vw,40px);margin-bottom:28px">Растрові макети</h2>
    <ol class="spec">
      <li><span>Усі файли надаються в колірній моделі <code>CMYK</code>.</span></li>
      <li><span>Макети приймаються у форматі <code>TIFF</code>.</span></li>
      <li><span>До кожного файлу додається кольорова роздруківка (файл перегляду у форматі <code>JPG</code>) та інформація про реальні розміри зображення.</span></li>
      <li><span>Файли повинні містити зображення без додаткових полів і перепусток.</span></li>
      <li><span>Для насиченого чорного кольору бажано використовувати композит <code>C50 M50 Y50 K100</code>.</span></li>
      <li><span>Для зображень зі спеціальною післядрукарською обробкою (нестандартні підгини, кишені, прорізи тощо) додайте схему обробки або текстовий файл з її детальним описом.</span></li>
    </ol>
  </div>
  <div data-reveal style="--d:.08s">
    <h2 class="h2" style="font-size:clamp(28px,3vw,40px);margin-bottom:28px">Вектор для термоперенесення</h2>
    <ol class="spec">
      <li><span>Файли приймаються у форматах <code>AI</code>, <code>EPS</code>, <code>CDR</code> у масштабі 1:1.</span></li>
      <li><span>Макети під різання флексом повинні бути переведені в криві.</span></li>
      <li><span>Пов’язані (прилінковані) растрові зображення додаються окремим файлом у форматі <code>TIFF</code>, що відповідає вимогам до растрових зображень.</span></li>
      <li><span>Усі контури (Outlines) переведені в об’єкти або мають властивість змінювати товщину пропорційно розмірам зображення (Scale with image).</span></li>
      <li><span>Файли Corel Draw приймаються без растрових ефектів (тіні, світіння тощо).</span></li>
    </ol>
  </div>
</div></section>

<section class="section"><div class="container">${C.ctaBand({ title: 'Немає готового макета?', text: 'Досвідчений графічний дизайнер допоможе створити унікальний принт. Або оберіть готову ідею з нашої бази принтів.', primary: ['Замовити допомогу дизайнера', '#zayavka'] })}</div></section>
${C.leadSection({ title: 'Надішліть макет — перевіримо', text: 'Прикріпіть файл до заявки або надішліть у Viber чи Telegram. Перевіримо відповідність вимогам і розрахуємо вартість.' })}`,
  };
});

/* ======================================================================
   ABOUT
   ====================================================================== */
emit('pro-nas/', (p) => {
  const cr = [['Про нас', p]];
  return {
    title: 'Про принт-салон Socium Plus — понад 7 років друку на тканині',
    description: 'Socium Plus — понад 7 років високоякісного друку на тканині в Києві. Екологічно чисті матеріали, власний імпорт, сучасне обладнання. 80% клієнтів стають постійними.',
    jsonld: [C.crumbsLd(cr), LOCAL_BUSINESS],
    body: `
<section class="page-hero"><div class="container">
  ${C.crumbs(cr)}
  <div class="page-hero__grid">
    <div class="hero-in">
      ${C.eyebrow('Про нас')}
      <h1 class="h1">Ми знаємо про друк на тканині все</h1>
      <p class="lead">Уже понад 7 років Socium Plus надає високоякісні послуги друку на тканині. Наша головна перевага — вам більше не доведеться обирати між ціною і якістю.</p>
      <div class="page-hero__cta"><a class="btn btn--lg" href="#zayavka">Обговорити проєкт ${i('arrow')}</a><a class="btn btn--lg btn--ghost" href="${SITE.instagram}" target="_blank" rel="noopener">${i('ig')} Наш Instagram</a></div>
    </div>
    <div class="page-hero__media crop">${cropMarks}<div class="ph-img" style="aspect-ratio:4/3">${img('we-love-print', { alt: 'Продукція з друком Socium Plus', sizes: '(max-width:960px) 90vw, 520px', eager: true })}</div></div>
  </div>
  <div class="stats mt-4" data-reveal>
    <div><b>7+</b><span>років на ринку друку на тканині</span></div>
    <div><b>80%</b><span>клієнтів стали постійними</span></div>
    <div><b>10</b><span>видів тканин у роботі</span></div>
    <div><b>1 м</b><span>мінімальне замовлення</span></div>
  </div>
</div></section>

<section class="section section--paper"><div class="container split">
  <div class="prose" data-reveal>
    <h2 style="margin-top:0">Що ми робимо</h2>
    <p>Друк сублімацією — найкращий на ринку спосіб нанесення яскравого насиченого зображення. Він підходить для світлих синтетичних тканин. Сучасні технології та якісне обладнання дозволяють Socium Plus отримувати яскраві кольори, що не змінюються під впливом навколишнього середовища. Сублімація — ідеальний варіант для прапорів і текстильних виробів: футболок, суконь, толстовок, кепок і багато іншого.</p>
    <p>Ми використовуємо тільки екологічно чисті, якісні матеріали та пропонуємо широкий асортимент полотна на будь-який смак. З легкістю зробимо друк і на ваших матеріалах. Вироби із сублімаційним друком максимально стійкі до величезної кількості зовнішніх чинників, зокрема ультрафіолету. Вони відмінно підходять і для внутрішнього декору, і для зовнішнього використання, зокрема реклами: вивіски, декор для сцен і магазинів, брендволи і дисплеї.</p>
    <h2>Чому обирають нас</h2>
    <ul>
      <li>Фотографічна якість зображень з високою роздільною здатністю.</li>
      <li>Яскраві й соковиті кольори, стійкі до вицвітання.</li>
      <li>Екологічно безпечний продукт, який не шкодить здоров’ю людини.</li>
      <li>Економія часу: пряме нанесення фарби на тканину скорочує терміни виробництва, бо минає етап друку на папері з подальшим перенесенням.</li>
      <li>Власний імпорт дозволяє знизити вартість продукції.</li>
      <li>Друк на високошвидкісному обладнанні — кваліфіковані фахівці виконають роботу в найкоротші терміни.</li>
    </ul>
    <p>На підсумкову вартість і терміни виготовлення впливають матеріал, розмір, дизайн і готовність макета.</p>
  </div>
  <aside class="aside-card" data-reveal>
    <h3>Наші напрями</h3>
    <ul class="ticks">
      <li>${i('check')}<span><a class="link-arrow" href="${u('druk-na-tkanyni/')}">Друк на тканині</a></span></li>
      <li>${i('check')}<span><a class="link-arrow" href="${u('vyhotovlennya-praportsiv/')}">Виготовлення прапорів</a></span></li>
      <li>${i('check')}<span><a class="link-arrow" href="${u('termoperenesennya/')}">Нанесення логотипів (термоперенесення)</a></span></li>
    </ul>
    <a class="btn btn--block" href="#zayavka">Отримати розрахунок</a>
  </aside>
</div></section>

${C.clientsStrip()}

<section class="section"><div class="container">
  ${head('Відгуки', 'Що кажуть про нас клієнти')}
  ${C.reviewsBlock()}
</div></section>

<section class="section section--dark"><div class="container">
  ${head('Переваги', 'Вісім причин працювати з нами')}
  ${C.advantagesBlock()}
</div></section>
${C.leadSection()}`,
  };
});

/* ======================================================================
   CONTACTS
   ====================================================================== */
emit('kontakty/', (p) => {
  const cr = [['Контакти', p]];
  return {
    title: 'Контакти Socium Plus — Київ, вул. Ушинського, 40',
    description: 'Принт-салон Socium Plus: Київ, вул. Ушинського, 40, Бізнес-парк «Домініон». Телефон +38 (067) 409-47-48, Viber/Telegram, salessociumplus@gmail.com.',
    jsonld: [C.crumbsLd(cr), LOCAL_BUSINESS],
    body: `
<section class="page-hero page-hero--simple"><div class="container">
  ${C.crumbs(cr)}
  <div class="hero-in">
    ${C.eyebrow('Контакти')}
    <h1 class="h1">Ми завжди раді допомогти</h1>
    <p class="lead">Телефонуйте, пишіть у месенджери або залиште заявку — проконсультуємо і розрахуємо вартість замовлення.</p>
  </div>
  <div class="cgrid mt-3">
    <div class="ccard" data-reveal><span class="ci">${i('phone')}</span><small>Телефони</small>${SITE.phones.map((x) => `<a href="${x.href}">${x.label}</a>`).join('')}</div>
    <div class="ccard" data-reveal style="--d:.06s"><span class="ci">${i('chat')}</span><small>Viber / Telegram</small><b>${SITE.messengerPhone}</b><div class="row-gap"><a class="btn btn--sm btn--viber" href="${SITE.viber}">${i('viber')} Viber</a><a class="btn btn--sm btn--telegram" href="${SITE.telegram}" target="_blank" rel="noopener">${i('tg')} Telegram</a></div></div>
    <div class="ccard" data-reveal style="--d:.12s"><span class="ci">${i('mail')}</span><small>Email</small><a href="mailto:${SITE.email}">${SITE.email}</a></div>
    <div class="ccard" data-reveal style="--d:.18s"><span class="ci">${i('pin')}</span><small>Адреса</small><b>${SITE.city}, ${SITE.address}<br>${SITE.addressNote}</b><a class="link-arrow" style="font-size:15px" href="${SITE.mapsLink}" target="_blank" rel="noopener">Прокласти маршрут ${i('arrow')}</a></div>
  </div>
</div></section>
<section class="section section--flush" id="zayavka"><div class="container split--even split">
  <div class="map" data-map="${esc(SITE.mapsEmbed)}" data-reveal>
    <div class="map__facade">
      ${i('pin', 'map__pin')}
      <b>${SITE.address}, ${SITE.addressNote}</b>
      <div class="row"><button class="btn btn--light" type="button" data-map-load>Показати карту</button><a class="btn btn--outline-light" href="${SITE.mapsLink}" target="_blank" rel="noopener">Відкрити в Google Maps</a></div>
    </div>
  </div>
  <div data-reveal style="--d:.08s">${C.leadForm({ id: 'contact', title: 'Задати запитання', sub: 'Відповімо, проконсультуємо і розрахуємо вартість.' })}</div>
</div></section>
<section class="section"><div class="container">${C.faqBlock(FAQ.slice(0, 5))}</div></section>`,
  };
});

/* ======================================================================
   BLOG
   ====================================================================== */
const CATS = { trendy: 'Тренди', tehnologiyi: 'Технології' };
const fmtDate = (d) => d.split('-').reverse().join('.');
const imgKey = (src) => 'blog-' + src.replace(/\.jpg$/, '').replace(/_/g, '-').replace(/\./g, '-').toLowerCase().slice(0, 60);
const firstImg = (a) => { const b = a.blocks.find((x) => x.t === 'img'); return b ? imgKey(b.src) : null; };
const excerpt = (a) => { const b = a.blocks.find((x) => x.t === 'p'); return b ? b.text : a.desc; };
function postCard(a, idx) {
  const k = firstImg(a);
  return `<a class="post-card" href="${u(a.slug + '/')}" data-reveal style="--d:${(idx % 3) * 0.06}s">
    <div class="post-card__media">${k && IMAGES[k] ? img(k, { alt: a.title, sizes: '(max-width:560px) 100vw, 420px' }) : `<div class="post-card__ph">${img('inkdark', { alt: '', sizes: '420px', style: ['', 'transform:scale(1.4) rotate(90deg)', 'transform:scaleX(-1) scale(1.2)', 'transform:rotate(180deg)', 'transform:scale(1.6) rotate(-35deg)'][idx % 5] })}<span>${CATS[a.cat]}</span></div>`}</div>
    <div class="post-card__meta"><span class="cat">${CATS[a.cat]}</span><time datetime="${a.date}">${fmtDate(a.date)}</time></div>
    <h3 class="h3">${a.title}</h3><p>${excerpt(a)}</p>
  </a>`;
}
function blogList(path, cat) {
  emit(path, (p) => {
    const list = ARTICLES.filter((a) => !cat || a.cat === cat);
    const cr = cat ? [['Блог', 'news/'], [CATS[cat], p]] : [['Блог', p]];
    return {
      title: cat ? `${CATS[cat]} — блог Socium Plus` : 'Блог Socium Plus — новини галузі, технології і тренди друку',
      description: cat ? `Статті рубрики «${CATS[cat]}» від принт-салону Socium Plus: друк на тканині, нанесення зображень, матеріали та ідеї для принтів.` : 'Новини галузі і нашої компанії: технології друку на тканині, модні принти, виготовлення вимпелів і сувенірів.',
      jsonld: [C.crumbsLd(cr)],
      body: `
<section class="page-hero page-hero--simple"><div class="container">
  ${C.crumbs(cr)}
  <div class="hero-in">${C.eyebrow('Новини галузі і нашої компанії')}<h1 class="h1">${cat ? CATS[cat] : 'Блог'}</h1></div>
</div></section>
<section class="section section--flush"><div class="container">
  <nav class="filters" aria-label="Рубрики"><a href="${u('news/')}"${!cat ? ' aria-current="page"' : ''}>Усі статті</a>${Object.entries(CATS).map(([k, v]) => `<a href="${u(k + '/')}"${cat === k ? ' aria-current="page"' : ''}>${v}</a>`).join('')}</nav>
  <div class="posts">${list.map(postCard).join('')}</div>
</div></section>
<section class="section"><div class="container">${C.ctaBand()}</div></section>
${C.leadSection()}`,
    };
  });
}
blogList('news/');
blogList('trendy/', 'trendy');
blogList('tehnologiyi/', 'tehnologiyi');

ARTICLES.forEach((a) => {
  emit(a.slug + '/', (p) => {
    const cr = [['Блог', 'news/'], [a.title, p]];
    const blocks = a.blocks.filter((b) => !(b.t === 'p' && /^Переклад:/.test(b.text)));
    const body = blocks.map((b) => {
      if (b.t === 'h') return `<h2>${esc(b.text)}</h2>`;
      if (b.t === 'p') return `<p>${esc(b.text)}</p>`;
      if (b.t === 'ul') return `<ul>${b.items.map((x) => `<li>${esc(x.replace(/;$/, ''))}</li>`).join('')}</ul>`;
      if (b.t === 'img') { const k = imgKey(b.src); return IMAGES[k] ? `<figure>${img(k, { alt: b.alt || a.title, sizes: '(max-width:1000px) 100vw, 760px' })}</figure>` : ''; }
      return '';
    }).join('\n');
    const related = ARTICLES.filter((x) => x.slug !== a.slug).slice(0, 3);
    return {
      title: a.title.length > 52 ? a.title : `${a.title} — блог Socium Plus`,
      description: (a.desc || excerpt(a)).slice(0, 160),
      jsonld: [C.crumbsLd(cr), { '@context': 'https://schema.org', '@type': 'Article', headline: a.title, datePublished: a.date, author: { '@type': 'Organization', name: 'Socium Plus' }, publisher: { '@id': SITE.domain + '/#org' } }],
      body: `
<article>
<section class="page-hero page-hero--simple"><div class="container">
  ${C.crumbs(cr)}
  <div class="article-head hero-in">
    <div class="post-card__meta"><a class="cat" href="${u(a.cat + '/')}">${CATS[a.cat]}</a><time datetime="${a.date}">${fmtDate(a.date)}</time></div>
    <h1 class="h1" style="font-size:clamp(36px,5vw,68px)">${a.title}</h1>
  </div>
</div></section>
<section class="section section--flush"><div class="container article-layout">
  <div class="prose">${body}</div>
  <aside class="aside-card">
    <h3>Потрібен друк на тканині?</h3>
    <p class="muted">Друкуємо від 1 метра на 10 видах тканин. Допоможемо з макетом і тканиною.</p>
    <a class="btn btn--block" href="#zayavka">Розрахувати вартість</a>
    <a class="btn btn--ghost btn--block" href="${u('druk-na-tkanyni/')}">Про друк на тканині</a>
  </aside>
</div></section>
</article>
<section class="section section--paper"><div class="container">
  ${head('Блог', 'Читайте також')}
  <div class="posts">${related.map(postCard).join('')}</div>
</div></section>
${C.leadSection()}`,
    };
  });
});

/* ======================================================================
   404
   ====================================================================== */
// 404.html is served at any URL depth, so it needs absolute links.
// SITE_BASE is the path the site is served from: '/' on the real domain,
// '/<repo>/' on GitHub Pages (set by .github/workflows/static.yml).
const SITE_BASE = ((process.env.SITE_BASE || '/').replace(/\/*$/, '/')).replace(/^\/*/, '/');
emit('404.html', () => {
  ctx.prefix = SITE_BASE;
  return {
    title: 'Сторінку не знайдено — Socium Plus', description: 'Сторінку не знайдено.', noindex: true,
    body: `<section class="section notfound"><div class="container">
      <p class="display grad-text">404</p>
      <h1 class="h2 mt-2">Сторінку не знайдено</h1>
      <p class="lead mt-2">Можливо, її перенесли. Почніть з головної або оберіть послугу.</p>
      <div class="row-gap mt-3" style="justify-content:center"><a class="btn btn--lg" href="${u('')}">На головну</a><a class="btn btn--lg btn--ghost" href="${u('nashi-posluhy/')}">Послуги</a><a class="btn btn--lg btn--ghost" href="${u('kontakty/')}">Контакти</a></div>
    </div></section>${C.leadSection()}`,
  };
});

/* ======================================================================
   Static assets, sitemap, robots
   ====================================================================== */
cpSync(join(root, 'src/static'), OUT, { recursive: true });
const today = new Date().toISOString().slice(0, 10);
writeFileSync(join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `  <url><loc>${SITE.domain}/${p}</loc><lastmod>${today}</lastmod><priority>${p === '' ? '1.0' : p.split('/').length > 2 ? '0.6' : '0.8'}</priority></url>`).join('\n')}\n</urlset>\n`);
writeFileSync(join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE.domain}/sitemap.xml\n`);
writeFileSync(join(OUT, 'site.webmanifest'), JSON.stringify({ name: 'Socium Plus', short_name: 'Socium Plus', icons: [{ src: 'img/icon-512.png', sizes: '512x512', type: 'image/png' }], theme_color: '#16161c', background_color: '#ffffff', display: 'browser' }));
writeFileSync(join(OUT, '.nojekyll'), '');
console.log(`Built ${pages.length} pages → docs/`);
