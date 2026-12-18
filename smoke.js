/* Комплект forschungszulage-festsetzung. Аналитику ставит контейнер Google Tag Manager (СМ-09 «Смоков»):
   код контейнера стоит в каждой странице, smoke.js только кладёт события в dataLayer.
   Форма почты заводится основной сессией (П-84); пока FORM_ID пуст — красная полоса. */
window.SMOKE = {
  KIT: "forschungszulage-festsetzung",
  GTM_ID: "GTM-N2ZVHWW8",  /* контейнер Google Tag Manager этого комплекта; счётчики ставит он */
  FORM_ID: "6ac55c2b49af47e2f45f8ff9"   /* Яндекс.Форма «сообщить о запуске», одно поле; после отправки — переход на экран оплаты с ?sent=1 */
};

/* Движок — общий, грузится страницей следом за этим файлом: https://super-romeo.github.io/smoki-base/v1/smoke-gtm.js (СМ-23). */
