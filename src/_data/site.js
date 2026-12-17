// Настройки сайта. Хост и вид размещения можно переопределить переменными
// окружения в Vercel: SITE_HOST (например chtosinternetom.com) и SITE_WHERE (vc или dm).
const host = process.env.SITE_HOST || "chtosinternetom.vercel.app";
export default {
  name: "Что с интернетом",
  logo: "что·с·интернетом",
  tagline: "Почему не открывается, тормозит или недоступно — и что с этим делать",
  host,
  url: `https://${host}`,
  campaign: "chtosinternetom",   // utm_campaign = имя проекта на Vercel
  code: "internet",                // код сайта в метке sat_<код>_<где>_<страница>
  where: process.env.SITE_WHERE || "vc",
  lang: "ru",
  partner: {
    name: "Mamba VPN",
    bot: "@mamba_vpn_bot",
    support: "@mambavpnsupport",
    trialText: "3 дня за 10 ₽",
    price: "249 ₽ в месяц",
  },
};
