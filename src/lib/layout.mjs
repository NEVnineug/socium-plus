import { SITE, FABRICS } from '../data/site.mjs';
import { esc, u, ctx } from './core.mjs';
import { sprite, i } from './icons.mjs';

export const PRICES = 'shyrokoformatnyj-druk-na-syntetychnyh-tkanynah-sublimacziya/';
const MAIN_PHONE = SITE.phones[0];

export const NAV = [
  { label: 'Послуги', href: 'nashi-posluhy/', mega: true },
  { label: 'Ціни', href: PRICES },
  { label: 'Вимоги до макета', href: 'vymohy-do-maketu/' },
  { label: 'Про нас', href: 'pro-nas/' },
  { label: 'Блог', href: 'news/' },
  { label: 'Контакти', href: 'kontakty/' },
];

const isCurrent = (href) => ctx.path === href || (href !== '' && ctx.path.startsWith(href) && href !== 'nashi-posluhy/');

function mega() {
  return `<div class="mega" id="mega-services">
    <div class="mega__col">
      <a class="mega__title" href="${u('druk-na-tkanyni/')}">Друк на тканині ${i('arrow')}</a>
      <p class="mega__desc">Сублімація, прямий друк і шовкографія — від 1 метра</p>
      <div class="mega__links">${FABRICS.map((f) => `<a href="${u(f.slug + '/')}">${f.name}</a>`).join('')}</div>
    </div>
    <div class="mega__col mega__col--stack">
      <div>
        <a class="mega__title" href="${u('vyhotovlennya-praportsiv/')}">Виготовлення прапорів ${i('arrow')}</a>
        <p class="mega__desc">Рекламні, корпоративні, декоративні прапори та прапорці</p>
        <div class="mega__links"><a href="${u('reklamni-prapory/')}">Рекламні</a><a href="${u('korporatyvni-prapory/')}">Корпоративні</a></div>
      </div>
      <div>
        <a class="mega__title" href="${u('termoperenesennya/')}">Термоперенесення ${i('arrow')}</a>
        <p class="mega__desc">Логотипи та написи плівкою флекс/флок на готових виробах</p>
      </div>
      <a class="link-arrow" href="${u('nashi-posluhy/')}">Усі послуги ${i('arrow')}</a>
    </div>
    <div class="mega__col mega__promo">
      <div>
        <p class="eyebrow">Сублімація</p>
        <p class="price-tag">від $3,2</p>
        <p class="muted small">за м² при замовленні від 300 м². Друк — від 1 метра.</p>
      </div>
      <a class="btn btn--sm" href="${u(PRICES)}#calc">Розрахувати вартість</a>
    </div>
  </div>`;
}

export function header() {
  return `<a class="skip-link" href="#main">Перейти до змісту</a>
<div class="topbar"><div class="container">
  <div class="topbar__left">
    <span>${i('pin')} ${SITE.city}, ${SITE.address}, ${SITE.addressNote}</span>
    <a href="mailto:${SITE.email}"><span>${i('mail')} ${SITE.email}</span></a>
  </div>
  <div class="topbar__right">
    <a href="${SITE.phones[1].href}">${SITE.phones[1].label}</a>
    <a href="${SITE.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${i('ig')}</a>
    <a href="${SITE.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${i('fb')}</a>
  </div>
</div></div>
<header class="header">
  <div class="container header__inner">
    <a class="logo" href="${u('')}" aria-label="Socium Plus — на головну">
      <img src="${u('img/logo-96.webp')}" srcset="${u('img/logo-96.webp')} 1x, ${u('img/logo-192.webp')} 2x" width="108" height="96" alt="Socium Plus">
      <span class="logo__text">Принт-салон<br>друк на тканині</span>
    </a>
    <nav class="nav" aria-label="Головне меню">
      <ul class="nav__list">
        ${NAV.map((n) => n.mega
          ? `<li class="nav__item nav__item--mega"><button class="nav__link" type="button" aria-expanded="false" aria-controls="mega-services">${n.label} ${i('chev')}</button>${mega()}</li>`
          : `<li class="nav__item"><a class="nav__link" href="${u(n.href)}"${isCurrent(n.href) ? ' aria-current="page"' : ''}>${n.label}</a></li>`).join('')}
      </ul>
    </nav>
    <div class="header__actions">
      <div class="header__phone"><a href="${MAIN_PHONE.href}">${MAIN_PHONE.label}</a><span>Дзвоніть або пишіть</span></div>
      <div class="header__msg">
        <a class="icon-btn" href="${SITE.viber}" aria-label="Написати у Viber">${i('viber')}</a>
        <a class="icon-btn" href="${SITE.telegram}" target="_blank" rel="noopener" aria-label="Написати у Telegram">${i('tg')}</a>
      </div>
      <a class="btn btn--sm header__cta" href="#zayavka">Прорахувати замовлення</a>
      <a class="icon-btn header-call" href="${MAIN_PHONE.href}" aria-label="Подзвонити ${MAIN_PHONE.label}">${i('phone')}</a>
      <button class="burger" type="button" aria-label="Відкрити меню" aria-expanded="false" aria-controls="drawer"><span></span></button>
    </div>
  </div>
</header>
<div class="drawer" id="drawer" aria-hidden="true" inert>
  <div class="drawer__backdrop" data-close-drawer></div>
  <div class="drawer__panel" role="dialog" aria-modal="true" aria-label="Меню">
    <div class="drawer__head">
      <img src="${u('img/logo-96.webp')}" width="108" height="96" alt="Socium Plus">
      <button class="drawer__close" type="button" data-close-drawer aria-label="Закрити меню">${i('close')}</button>
    </div>
    <div class="drawer__body">
      <nav class="drawer__nav" aria-label="Мобільне меню">
        <a href="${u('')}">Головна</a>
        <details>
          <summary>Друк на тканині ${i('chev')}</summary>
          <div class="drawer__sub"><a class="is-parent" href="${u('druk-na-tkanyni/')}">Усе про друк на тканині</a>${FABRICS.map((f) => `<a href="${u(f.slug + '/')}">${f.name}</a>`).join('')}</div>
        </details>
        <details>
          <summary>Прапори ${i('chev')}</summary>
          <div class="drawer__sub"><a class="is-parent" href="${u('vyhotovlennya-praportsiv/')}">Виготовлення прапорів</a><a href="${u('reklamni-prapory/')}">Рекламні прапори</a><a href="${u('korporatyvni-prapory/')}">Корпоративні прапори</a></div>
        </details>
        <a href="${u('termoperenesennya/')}">Термоперенесення</a>
        ${NAV.filter((n) => !n.mega).map((n) => `<a href="${u(n.href)}">${n.label}</a>`).join('')}
      </nav>
    </div>
    <div class="drawer__foot">
      <a class="btn btn--block" href="#zayavka" data-close-drawer>Прорахувати замовлення</a>
      <a class="btn btn--dark btn--block" href="${MAIN_PHONE.href}">${i('phone')} ${MAIN_PHONE.label}</a>
      <div class="row">
        <a class="btn btn--viber" href="${SITE.viber}">${i('viber')} Viber</a>
        <a class="btn btn--telegram" href="${SITE.telegram}" target="_blank" rel="noopener">${i('tg')} Telegram</a>
      </div>
    </div>
  </div>
</div>`;
}

export function footer() {
  return `<footer class="footer">
  <div class="container">
    <div class="footer__top">
      <div class="footer__brand">
        <img src="${u('img/logo-192.webp')}" width="216" height="192" alt="Socium Plus" loading="lazy">
        <p>Принт-салон у Києві. Понад 7 років друкуємо на тканині: сублімація, прапори, термоперенесення — від 1 метра.</p>
        <div class="footer__social">
          <a href="${SITE.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${i('ig')}</a>
          <a href="${SITE.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${i('fb')}</a>
          <a href="${SITE.viber}" aria-label="Viber">${i('viber')}</a>
          <a href="${SITE.telegram}" target="_blank" rel="noopener" aria-label="Telegram">${i('tg')}</a>
        </div>
      </div>
      <div>
        <h3>Послуги</h3>
        <ul>
          <li><a href="${u('druk-na-tkanyni/')}">Друк на тканині</a></li>
          <li><a href="${u('vyhotovlennya-praportsiv/')}">Виготовлення прапорів</a></li>
          <li><a href="${u('reklamni-prapory/')}">Рекламні прапори</a></li>
          <li><a href="${u('korporatyvni-prapory/')}">Корпоративні прапори</a></li>
          <li><a href="${u('termoperenesennya/')}">Термоперенесення</a></li>
          <li><a href="${u(PRICES)}">Ціни</a></li>
        </ul>
      </div>
      <div>
        <h3>Компанія</h3>
        <ul>
          <li><a href="${u('pro-nas/')}">Про нас</a></li>
          <li><a href="${u('vymohy-do-maketu/')}">Вимоги до макета</a></li>
          <li><a href="${u('news/')}">Блог</a></li>
          <li><a href="${u('kontakty/')}">Контакти</a></li>
        </ul>
      </div>
      <div class="footer__contacts">
        <h3>Контакти</h3>
        <ul>
          ${SITE.phones.map((p) => `<li><a href="${p.href}">${p.label}</a></li>`).join('')}
          <li><a href="mailto:${SITE.email}">${SITE.email}</a></li>
          <li>${SITE.city}, ${SITE.address},<br>${SITE.addressNote}</li>
        </ul>
      </div>
    </div>
    <div class="footer__bottom">
      <span>© <span data-year>2026</span> Socium Plus. Друк на тканині у Києві.</span>
      <a href="#main">Нагору ↑</a>
    </div>
    <div class="footer__giant" aria-hidden="true">Socium Plus</div>
  </div>
</footer>
<nav class="actionbar" aria-label="Швидкий зв’язок">
  <a href="${MAIN_PHONE.href}">${i('phone')}Дзвінок</a>
  <a class="is-viber" href="${SITE.viber}">${i('viber')}Viber</a>
  <a class="is-tg" href="${SITE.telegram}" target="_blank" rel="noopener">${i('tg')}Telegram</a>
  <a class="is-primary" href="#zayavka">Заявка</a>
</nav>`;
}

export function page({ path, title, description, body, jsonld = [], ogImage = 'og.jpg', noindex = false }) {
  const canonical = SITE.domain + '/' + path;
  const ld = jsonld.map((j) => `<script type="application/ld+json">${JSON.stringify(j)}</script>`).join('\n');
  return `<!DOCTYPE html>
<html lang="uk">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${canonical}">`}
<meta name="theme-color" content="#16161c">
<meta property="og:type" content="website">
<meta property="og:locale" content="uk_UA">
<meta property="og:site_name" content="Socium Plus">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${SITE.domain}/img/${ogImage}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${u('favicon.ico')}" sizes="any">
<link rel="icon" type="image/png" href="${u('img/favicon-32.png')}" sizes="32x32">
<link rel="apple-touch-icon" href="${u('img/apple-touch-icon.png')}">
<link rel="manifest" href="${u('site.webmanifest')}">
<link rel="preload" href="${u('fonts/oswald-cyrillic.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${u('fonts/onest-cyrillic.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${u('fonts/fonts.css')}">
<link rel="stylesheet" href="${u('css/main.css')}?v=${BUILD}">
${ld}
</head>
<body>
${sprite()}
${header()}
<main id="main">
${body}
</main>
${footer()}
<script>window.SP_CONFIG={formEndpoint:"",email:"${SITE.email}"};</script>
<script src="${u('js/config.js')}?v=${BUILD}"></script>
<script src="${u('js/main.js')}?v=${BUILD}" defer></script>
</body>
</html>`;
}
export const BUILD = Date.now().toString(36);
