import { SITE, PRICE_TIERS, LOYALTY, ADVANTAGES, REVIEWS, CLIENTS, FABRICS, FAQ } from '../data/site.mjs';
import { esc, u, img, printImg, cropMarks } from './core.mjs';
import { i } from './icons.mjs';
import { PRICES } from './layout.mjs';

export const eyebrow = (t) => `<p class="eyebrow">${t}</p>`;

export function crumbs(items) {
  // items: [[label, href], ...] last = current
  const all = [['Головна', ''], ...items];
  return `<nav aria-label="Навігаційний ланцюжок"><ol class="crumbs">${all.map(([l, h], idx) => idx === all.length - 1
    ? `<li><span aria-current="page">${esc(l)}</span></li>`
    : `<li><a href="${u(h)}">${esc(l)}</a></li>`).join('')}</ol></nav>`;
}
export function crumbsLd(items) {
  const all = [['Головна', ''], ...items];
  return { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: all.map(([l, h], idx) => ({ '@type': 'ListItem', position: idx + 1, name: l, item: SITE.domain + '/' + h })) };
}

export const SERVICES_OPTIONS = ['Друк на тканині', 'Сублімація на синтетиці', 'Виготовлення прапорів', 'Термоперенесення', 'Консультація'];

export function leadForm({ id = 'lead', service = '', title = 'Розрахуємо вартість вашого замовлення', sub = 'Залиште контакти та кілька слів про задачу — менеджер уточнить деталі й назве точну ціну.' } = {}) {
  return `<div class="form-card" id="${id}-card">
  <h3 class="h3 form-card__title">${title}</h3>
  <p class="form-card__sub">${sub}</p>
  <form class="form" data-lead="${id}" action="#" method="post" enctype="multipart/form-data">
    <div class="field"><label for="${id}-name">Ваше ім’я</label><input class="input" id="${id}-name" name="name" autocomplete="name" placeholder="Як до вас звертатися" required><span class="field__error">Вкажіть, будь ласка, ім’я</span></div>
    <div class="field"><label for="${id}-phone">Телефон</label><input class="input" id="${id}-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+38 (0__) ___-__-__" required><span class="field__error">Перевірте номер телефону</span></div>
    <div class="field field--wide"><label for="${id}-service">Що потрібно</label><select class="select" id="${id}-service" name="service">${SERVICES_OPTIONS.map((s) => `<option${s === service ? ' selected' : ''}>${s}</option>`).join('')}</select></div>
    <div class="field field--narrow"><label for="${id}-area">Метраж, м²</label><input class="input" id="${id}-area" name="area" type="number" min="1" step="any" inputmode="decimal" placeholder="Напр. 10"></div>
    <div class="field full"><span class="label" id="${id}-contact-l">Як зручніше зв’язатися?</span>
      <div class="chips" role="radiogroup" aria-labelledby="${id}-contact-l">
        <label class="chip"><input type="radio" name="contact" value="Дзвінок" checked><span>${i('phone')} Дзвінок</span></label>
        <label class="chip"><input type="radio" name="contact" value="Viber"><span>${i('viber')} Viber</span></label>
        <label class="chip"><input type="radio" name="contact" value="Telegram"><span>${i('tg')} Telegram</span></label>
      </div>
    </div>
    <div class="field full"><label for="${id}-msg">Коментар <span class="opt">(необов’язково)</span></label><textarea class="textarea" id="${id}-msg" name="message" rows="3" placeholder="Тканина, розміри, кількість, терміни…"></textarea></div>
    <div class="field full"><span class="label">Макет або референс <span class="opt">(необов’язково)</span></span>
      <label class="file">${i('upload')}<span class="file__text"><b>Прикріпіть файл</b> або перетягніть сюди<br>TIFF, JPG, PDF, AI, EPS, CDR — до 25 МБ</span><input type="file" name="file" accept=".tif,.tiff,.jpg,.jpeg,.png,.pdf,.ai,.eps,.cdr,.psd,.svg"></label>
    </div>
    <input type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px">
    <div class="form__submit full">
      <button class="btn btn--lg btn--block" type="submit">Отримати розрахунок ${i('arrow')}</button>
      <p class="form__legal">Натискаючи кнопку, ви погоджуєтесь на обробку контактних даних для зв’язку щодо замовлення.</p>
    </div>
  </form>
  <div class="form-success" role="status" aria-live="polite">
    <svg class="ok" aria-hidden="true"><use href="#i-checkc"/></svg>
    <h3 class="h3">Дякуємо! Заявку отримано</h3>
    <p>Менеджер зв’яжеться з вами, щоб уточнити деталі. Якщо хочете швидше — напишіть нам у месенджер і надішліть макет.</p>
    <div class="msg-row">
      <a class="btn btn--viber" href="${SITE.viber}">${i('viber')} Viber</a>
      <a class="btn btn--telegram" href="${SITE.telegram}" target="_blank" rel="noopener">${i('tg')} Telegram</a>
    </div>
  </div>
</div>`;
}

export function leadSection({ title = 'Обговорімо ваше замовлення', text = 'Розкажіть, що потрібно надрукувати. Допоможемо обрати тканину, підготувати макет і розрахуємо вартість.', service = '' } = {}) {
  return `<section class="section section--dark" id="zayavka" aria-labelledby="zayavka-title">
  <div class="container lead-block">
    <div class="lead-block__info" data-reveal>
      ${eyebrow('Заявка на розрахунок')}
      <h2 class="h2" id="zayavka-title">${title}</h2>
      <p class="lead">${text}</p>
      <ul class="contact-list">
        <li><span class="ci">${i('phone')}</span><span><small>Телефон</small><a href="${SITE.phones[0].href}">${SITE.phones[0].label}</a></span></li>
        <li><span class="ci">${i('chat')}</span><span><small>Viber / Telegram</small><b>${SITE.messengerPhone}</b></span></li>
        <li><span class="ci">${i('mail')}</span><span><small>Email</small><a href="mailto:${SITE.email}">${SITE.email}</a></span></li>
        <li><span class="ci">${i('pin')}</span><span><small>Адреса</small><b>${SITE.address}, ${SITE.addressNote}</b></span></li>
      </ul>
      <div class="msg-row">
        <a class="btn btn--viber" href="${SITE.viber}">${i('viber')} Написати у Viber</a>
        <a class="btn btn--telegram" href="${SITE.telegram}" target="_blank" rel="noopener">${i('tg')} Telegram</a>
      </div>
    </div>
    <div data-reveal style="--d:.1s">${leadForm({ id: 'lead', service })}</div>
  </div>
</section>`;
}

export function ctaBand({ title = 'Є запитання? Ми з радістю відповімо', text = 'Підкажемо тканину і технологію під вашу задачу та розрахуємо вартість.', primary = ['Залишити заявку', '#zayavka'] } = {}) {
  return `<div class="cta-band" data-reveal>
    <div><h2 class="h2">${title}</h2><p class="lead">${text}</p></div>
    <div class="cta-band__actions">
      <a class="btn btn--lg btn--light" href="${u(primary[1])}">${primary[0]} ${i('arrow')}</a>
      <a class="btn btn--lg btn--outline-light" href="${SITE.phones[0].href}">${i('phone')} ${SITE.phones[0].label}</a>
    </div>
  </div>`;
}

export function fabricsGrid({ rail = true, exclude = '', sizes = '(max-width:600px) 62vw, (max-width:860px) 31vw, (max-width:1100px) 23vw, 250px' } = {}) {
  let list = FABRICS;
  if (exclude) { const k = FABRICS.findIndex((f) => f.slug === exclude); list = [1, 2, 3, 4, 5].map((d) => FABRICS[(k + d) % FABRICS.length]); }
  return `<ul class="fabrics${rail ? ' fabrics--rail' : ''}">${list.map((f, idx) => `<li class="fabric" data-reveal style="--d:${(idx % 5) * 0.06}s">
      <a href="${u(f.slug + '/')}" class="fabric__link" aria-label="Друк на ${f.loc}">
        ${printImg(f.img, { alt: `Тканина ${f.name.toLowerCase()}`, sizes, variant: idx, auto: idx === 0 ? 'all' : 'touch' })}
      </a>
      <a class="fabric__name" href="${u(f.slug + '/')}"><b>${f.name}</b>${i('arrow')}</a>
      <p class="fabric__short">${f.short}</p>
    </li>`).join('')}</ul>`;
}

const money = (v) => '$' + String(v).replace('.', ',');

export function pricingBlock({ id = 'calc', withLoyalty = true } = {}) {
  return `<div class="pricing" id="${id}">
    <div class="calc" data-calc data-reveal>
      <div class="calc__head">
        <div><h3 class="h3">Калькулятор вартості</h3><p class="small" style="margin-top:6px">Широкоформатний сублімаційний друк на синтетичних тканинах</p></div>
        <span class="calc__badge">від 1 м²</span>
      </div>
      <div class="calc__label"><label for="${id}-qty">Площа друку</label><span>м²</span></div>
      <div class="calc__qty">
        <button type="button" data-calc-step="-1" aria-label="Зменшити площу">−</button>
        <div class="field-num"><input id="${id}-qty" type="number" min="1" max="10000" step="any" inputmode="decimal" value="10" data-calc-input><span class="unit">м²</span></div>
        <button type="button" data-calc-step="1" aria-label="Збільшити площу">+</button>
      </div>
      <input class="range" type="range" min="0" max="500" value="71" step="1" data-calc-range aria-label="Площа друку, повзунок">
      <div class="calc__scale" aria-hidden="true"><span style="left:0">1 м²</span><span style="left:10%">5</span><span style="left:44.7%">100</span><span style="left:77.5%">300</span><span style="left:100%">500+ м²</span></div>
      <div class="calc__result" aria-live="polite">
        <div><span>Ціна за м²</span><b data-calc-price>$6</b></div>
        <div class="total"><span>Орієнтовно разом</span><b data-calc-total>$60</b></div>
      </div>
      <p class="calc__hint">${i('spark')}<span data-calc-hint></span></p>
      <div class="calc__foot">
        <a class="btn btn--lg btn--block" href="#zayavka" data-calc-cta>Отримати точний розрахунок ${i('arrow')}</a>
        <p class="calc__note">Ціни в доларах США. Остаточна вартість залежить від матеріалу, розміру, дизайну та готовності макета.</p>
      </div>
    </div>
    <div class="tiers" data-reveal style="--d:.08s">
      <h3 class="h3">Ціна залежить від метражу</h3>
      <p class="muted small">Що більше замовлення — то нижча ціна за квадратний метр.</p>
      <table class="tiers__table">
        <thead><tr><th scope="col">Обсяг замовлення</th><th scope="col">Ціна за м²</th></tr></thead>
        <tbody>${PRICE_TIERS.map((t, idx) => `<tr data-tier-row="${idx}"><td>${t.label}</td><td>${money(t.price)}</td></tr>`).join('')}</tbody>
      </table>
      <div class="perk">${i('gift')}<span><b>Від 5 м</b> — будь-яке стокове фото для друку завантажуємо безкоштовно.</span></div>
      <div class="perk">${i('palette')}<span>Немає макета? Допоможе досвідчений графічний дизайнер або <b>база готових принтів</b>.</span></div>
    </div>
  </div>
  ${withLoyalty ? loyaltyBlock() : ''}`;
}

export function loyaltyBlock() {
  return `<div class="loyalty" data-reveal>
    <div>
      ${eyebrow('Програма лояльності')}
      <h3 class="h2" style="font-size:clamp(30px,3.4vw,46px)">Знижка росте разом з вами — до 15%</h3>
      <p class="muted mt-1">Метраж усіх ваших замовлень за весь час підсумовується, і ви отримуєте персональну знижку.</p>
    </div>
    <ol class="loyalty__steps" aria-label="Знижки за накопиченим метражем">${LOYALTY.map((l) => `<li><div class="loyalty__bar">−${l.pct}%</div><span>від ${l.from} м</span></li>`).join('')}</ol>
  </div>`;
}

export function advantagesBlock() {
  return `<ul class="adv">${ADVANTAGES.map((a, idx) => `<li data-reveal style="--d:${(idx % 4) * 0.07}s"><div class="adv__n">${String(idx + 1).padStart(2, '0')}</div><h3 class="h3">${a.t}</h3><p>${a.d}</p></li>`).join('')}</ul>`;
}

export function stepsBlock() {
  const steps = [
    ['chat', 'Заявка і консультація', 'Розкажіть, що і на чому друкуємо. Проконсультуємо з добору якісної тканини під вашу задачу.', null],
    ['pen', 'Макет', 'Надішліть готовий файл або доручіть його дизайнеру. Можна обрати принт із бази готових ідей.', ['Вимоги до макета', 'vymohy-do-maketu/']],
    ['printer', 'Друк', 'Друкуємо на найновішому професійному обладнанні — фотографічна якість і висока стійкість.', ['Технології друку', 'druk-na-tkanyni/']],
    ['box', 'Готовий виріб', 'Отримуєте яскраве, чітке і стійке зображення. Метраж зараховується до програми лояльності.', null],
  ];
  return `<ol class="steps">${steps.map(([ic, t, d, l], idx) => `<li class="step" data-reveal style="--d:${idx * 0.08}s">
    <div class="step__top"><span class="step__n">Крок ${String(idx + 1).padStart(2, '0')}</span><span class="step__icon">${i(ic)}</span></div>
    <h3 class="h3">${t}</h3><p>${d}</p>${l ? `<a class="link-arrow" href="${u(l[1])}">${l[0]} ${i('arrow')}</a>` : ''}
  </li>`).join('')}</ol>`;
}

export function reviewsBlock() {
  return `<div data-rail>
    <div class="reviews" data-rail-track>${REVIEWS.map((r, idx) => `<figure class="review" data-reveal style="--d:${idx * 0.08}s">
      ${i('quote', 'review__quote')}
      <blockquote><p>${r.text}</p></blockquote>
      <figcaption><span class="review__ava" aria-hidden="true">${r.name[0]}</span><span><span class="review__name">${r.name}</span><br><span class="review__topic">${r.topic}</span></span></figcaption>
    </figure>`).join('')}</div>
    <div class="rail-nav mt-2"><button class="icon-btn" data-rail-dir="-1" aria-label="Попередній відгук" style="transform:rotate(180deg)">${i('arrow')}</button><button class="icon-btn" data-rail-dir="1" aria-label="Наступний відгук">${i('arrow')}</button></div>
  </div>`;
}

export function clientsStrip() {
  return `<section class="clients" aria-label="Наші клієнти"><div class="container clients__inner">
    <p class="clients__label"><b>Нам довіряють</b>80% клієнтів стають постійними</p>
    <ul class="clients__logos">${CLIENTS.map((c) => `<li>${c.svg ? `<img src="${u('img/' + c.svg)}" alt="${c.name}" width="211" height="88" loading="lazy">` : img(c.img, { alt: c.name, sizes: '170px' })}</li>`).join('')}</ul>
  </div></section>`;
}

export function faqBlock(items = FAQ, { title = 'Часті запитання', text = 'Не знайшли відповіді? Напишіть або зателефонуйте — підкажемо.' } = {}) {
  return `<div class="faq-wrap">
    <div class="faq-wrap__aside" data-reveal>
      ${eyebrow('FAQ')}
      <h2 class="h2">${title}</h2>
      <p class="lead mt-2">${text}</p>
      <div class="row-gap mt-3"><a class="btn" href="#zayavka">Поставити запитання</a><a class="btn btn--ghost" href="${SITE.telegram}" target="_blank" rel="noopener">${i('tg')} Telegram</a></div>
    </div>
    <div class="faq" data-reveal style="--d:.08s">${items.map((f, idx) => `<details${idx === 0 ? ' open' : ''}><summary>${f.q}<span class="faq__icon" aria-hidden="true"></span></summary><div class="faq__a"><p>${f.a.replace('«Вимоги до макета»', `<a href="${u('vymohy-do-maketu/')}">«Вимоги до макета»</a>`)}</p></div></details>`).join('')}</div>
  </div>`;
}
export const faqLd = (items = FAQ) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) });

export function flagArt() {
  // Brand-coloured feather flags illustration (replaces third-party-branded stock photos)
  return `<div class="flag-art" aria-hidden="true"><svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="fg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff2a7e"/><stop offset="1" stop-color="#a650dc"/></linearGradient>
      <linearGradient id="fg2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a650dc"/><stop offset="1" stop-color="#398ffc"/></linearGradient>
      <linearGradient id="fg3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#d9d9e3"/></linearGradient>
    </defs>
    <g stroke="#8e8e97" stroke-width="3"><line x1="110" y1="40" x2="110" y2="290"/><line x1="200" y1="20" x2="200" y2="290"/><line x1="290" y1="50" x2="290" y2="290"/></g>
    <path d="M110 40c40 6 62 30 60 80-2 44-20 82-60 120z" fill="url(#fg1)"/>
    <path d="M200 20c44 4 70 34 68 92-2 50-24 92-68 132z" fill="url(#fg3)"/>
    <path d="M290 50c38 6 58 28 56 74-2 40-18 74-56 108z" fill="url(#fg2)"/>
    <g fill="#16161c" opacity=".9"><circle cx="226" cy="110" r="16" fill="none" stroke="#16161c" stroke-width="3"/><path d="M226 88v44M204 110h44" stroke="#16161c" stroke-width="3"/></g>
    <g stroke="#55555f" stroke-width="3"><path d="M96 290h28M186 290h28M276 290h28"/></g>
  </svg></div>`;
}
