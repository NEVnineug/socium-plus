/*
 * Налаштування форм заявок.
 * formEndpoint — URL, на який відправляються заявки (POST, multipart/form-data).
 * Підійде будь-який обробник форм: Formspree, Getform, власний PHP-скрипт, CRM-вебхук,
 * Telegram-бот через серверний проксі тощо. Поля: name, phone, service, area, contact, message, file, page.
 * Якщо endpoint порожній — заявка формується як лист на email (через поштовий клієнт відвідувача).
 */
window.SP_CONFIG = window.SP_CONFIG || {};
window.SP_CONFIG.formEndpoint = window.SP_CONFIG.formEndpoint || '';
