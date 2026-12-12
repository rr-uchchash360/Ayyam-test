/* Ayyam Site v1.1.0
   Changed: Releases download text, all-versions strings, new install steps. */
window.I18N = {
en: {
  nav_preview: 'Live preview', nav_features: 'Features', nav_install: 'Install', nav_docs: 'Docs', nav_faq: 'FAQ',
  hero_kicker: 'Scriptable widget for iOS',
  hero_title: 'Prayer times, fasting and the Hijri calendar. One widget.',
  hero_sub: 'Ayyam is a single-file Scriptable widget: live prayer waqt, forbidden times, Sehri and Iftar, Hijri date with moon sighting, a year heatmap and weather. Calculated on your device.',
  cta_download: 'Download for Scriptable', cta_preview: 'Try the live preview', cta_copy: 'Copy script', copied: 'Copied',
  pv_title: 'Live preview', pv_sub: 'This is your actual ayyam.js running in the browser. Nothing is mocked. Tap the widget to run it the way iOS does when you tap it.',
  nav_versions: 'Versions', vr_title: 'All versions', vr_sub: 'Every release from GitHub with its own version history. Download any version.', vr_latest: 'Latest', vr_pre: 'Pre-release', vr_none: 'No releases published yet.', vr_err: 'Could not load releases from GitHub right now.', vr_norepo: 'Repository not detected. Open this site from its GitHub Pages address.', vr_empty: 'No notes for this version.', vr_src: 'Source (zip)', vr_loading: 'Loading...',
  c_size: 'Widget size', c_small: 'Small', c_medium: 'Medium', c_large: 'Large',
  c_wlang: 'Widget language', c_wtheme: 'Widget theme', c_auto: 'Auto', c_dark: 'Dark', c_light: 'Light',
  c_cd: 'Bangla countdown', c_live: 'Live', c_time: 'Static', c_device: 'Device', c_param: 'Widget parameter',
  c_param_hint: 'Same as the Scriptable parameter field, e.g. hanafi, fast, ds+2, #E5484D', c_apply: 'Apply',
  c_geo: 'Use my location', c_geo_hint: 'Off: the default location from ayyam.js is used. On: the browser asks for permission; coordinates stay in your browser and go only to Open-Meteo and OpenStreetMap.',
  c_reset: 'Reset preview data',
  st_ver: 'Running', st_run: 'Last run', st_next: 'Next refresh', st_err: 'Script error', st_missing: 'ayyam.js could not be loaded. Place your ayyam.js next to index.html in the repository.',
  st_note: 'An accent-coloured * on the widget is the widget\'s own data-health mark (stale location, weather or unannounced Hijri month).',
  ft_title: 'What the widget does', ft_sub: 'Everything below is implemented in ayyam.js and visible in the preview.',
  in_title: 'Installation', in_sub: 'Five steps, about two minutes. Requires iOS 15 or later; older versions are not tested.',
  dc_title: 'Documentation', dc_params: 'Widget parameters', dc_params_sub: 'Comma separated, any order. Example: bn, dark, hanafi',
  dc_cfg: 'Configuration', dc_cfg_sub: 'Edit the CONFIG block at the top of ayyam.js. Main options:', dc_tap: 'Tap action',
  dc_tap_t: 'In the widget settings choose When Interacting: Run Script. The tap action in CONFIG decides what opens: large, table (timetable and status), widget or small. On the 29th of a Hijri month with no confirmed start, tapping first asks whether the moon was sighted and stores your answer.',
  dc_hijri: 'Hijri months', dc_hijri_t: 'Priority: months you confirmed (stored on the device) , then hijriStarts, then hijriPlanned (shifted by confirmations), then the tabular calendar. A * in the footer means the current month is not announced yet.',
  dc_upd: 'Updating', dc_upd_t: 'Install the new .scriptable file from Releases the same way as the first time; it replaces the old script of the same name. The versions list and the download button on this site update automatically from GitHub Releases.',
  dc_cache: 'Caching and privacy', dc_cache_t: 'Location, weather and place name are cached on the device and refreshed every 15 minutes by default. Weather comes from Open-Meteo with rounded coordinates. The update check asks GitHub once a day and never downloads anything.',
  fq_title: 'FAQ',
  tb_param: 'Parameter', tb_effect: 'Effect', tb_option: 'Option', tb_default: 'Default',
  ft_legal: 'Ayyam is open source. Prayer times are calculated; confirm with your local authority for worship decisions.', ft_src: 'Source on GitHub', ft_top: 'Back to top'
},
bn: {
  nav_preview: 'লাইভ প্রিভিউ', nav_features: 'ফিচার', nav_install: 'ইনস্টল', nav_docs: 'ডকুমেন্টেশন', nav_faq: 'প্রশ্নোত্তর',
  hero_kicker: 'iOS-এর জন্য Scriptable উইজেট',
  hero_title: 'নামাজের সময়, রোজা ও হিজরি তারিখ। একটাই উইজেট।',
  hero_sub: 'Ayyam একটি একক-ফাইলের Scriptable উইজেট: লাইভ ওয়াক্ত, নিষিদ্ধ সময়, সেহরি ও ইফতার, চাঁদ দেখাসহ হিজরি তারিখ, বছরের হিটম্যাপ এবং আবহাওয়া। সব হিসাব আপনার ডিভাইসেই।',
  cta_download: 'Scriptable-এর জন্য ডাউনলোড', cta_preview: 'লাইভ প্রিভিউ দেখুন', cta_copy: 'স্ক্রিপ্ট কপি', copied: 'কপি হয়েছে',
  pv_title: 'লাইভ প্রিভিউ', pv_sub: 'এটি ব্রাউজারে চলা আপনার আসল ayyam.js। কিছুই নকল নয়। উইজেটে ট্যাপ করলে iOS-এ ট্যাপের মতোই স্ক্রিপ্ট চলবে।',
  nav_versions: 'ভার্সন', vr_title: 'সব ভার্সন', vr_sub: 'GitHub-এর প্রতিটি রিলিজ, নিজস্ব ভার্সন হিস্টোরিসহ। যেকোনো ভার্সন ডাউনলোড করা যায়।', vr_latest: 'সর্বশেষ', vr_pre: 'প্রি-রিলিজ', vr_none: 'এখনো কোনো রিলিজ প্রকাশ হয়নি।', vr_err: 'এই মুহূর্তে GitHub থেকে রিলিজ লোড করা যায়নি।', vr_norepo: 'রিপোজিটরি শনাক্ত করা যায়নি। সাইটটি এর GitHub Pages ঠিকানা থেকে খুলুন।', vr_empty: 'এই ভার্সনের জন্য কোনো নোট নেই।', vr_src: 'সোর্স (zip)', vr_loading: 'লোড হচ্ছে...',
  c_size: 'উইজেটের সাইজ', c_small: 'ছোট', c_medium: 'মাঝারি', c_large: 'বড়',
  c_wlang: 'উইজেটের ভাষা', c_wtheme: 'উইজেটের থিম', c_auto: 'অটো', c_dark: 'ডার্ক', c_light: 'লাইট',
  c_cd: 'বাংলা কাউন্টডাউন', c_live: 'লাইভ', c_time: 'স্থির', c_device: 'ডিভাইস', c_param: 'উইজেট প্যারামিটার',
  c_param_hint: 'Scriptable-এর প্যারামিটার ঘরের মতোই, যেমন hanafi, fast, ds+2, #E5484D', c_apply: 'প্রয়োগ',
  c_geo: 'আমার লোকেশন ব্যবহার', c_geo_hint: 'বন্ধ থাকলে ayyam.js-এর ডিফল্ট লোকেশন ব্যবহৃত হয়। চালু করলে ব্রাউজার অনুমতি চাইবে; স্থানাঙ্ক আপনার ব্রাউজারেই থাকে, শুধু Open-Meteo ও OpenStreetMap-এ যায়।',
  c_reset: 'প্রিভিউ ডেটা রিসেট',
  st_ver: 'চলছে', st_run: 'শেষ রান', st_next: 'পরবর্তী রিফ্রেশ', st_err: 'স্ক্রিপ্টে ত্রুটি', st_missing: 'ayyam.js লোড করা যায়নি। রিপোজিটরিতে index.html-এর পাশে আপনার ayyam.js রাখুন।',
  st_note: 'উইজেটে অ্যাকসেন্ট রঙের * হলো উইজেটেরই ডেটা-স্বাস্থ্য চিহ্ন (পুরোনো লোকেশন, আবহাওয়া বা অঘোষিত হিজরি মাস)।',
  ft_title: 'উইজেট যা করে', ft_sub: 'নিচের সবকিছু ayyam.js-এ বাস্তবে আছে এবং প্রিভিউতে দেখা যায়।',
  in_title: 'ইনস্টলেশন', in_sub: 'পাঁচ ধাপ, প্রায় দুই মিনিট। iOS ১৫ বা তার পরের ভার্সন লাগবে; এর নিচে পরীক্ষা করা হয়নি।',
  dc_title: 'ডকুমেন্টেশন', dc_params: 'উইজেট প্যারামিটার', dc_params_sub: 'কমা দিয়ে আলাদা, যেকোনো ক্রমে। উদাহরণ: bn, dark, hanafi',
  dc_cfg: 'কনফিগারেশন', dc_cfg_sub: 'ayyam.js-এর শুরুর CONFIG অংশ বদলান। প্রধান অপশন:', dc_tap: 'ট্যাপ অ্যাকশন',
  dc_tap_t: 'উইজেট সেটিংসে When Interacting: Run Script বাছুন। CONFIG-এর tapAction ঠিক করে কী খুলবে: large, table (সময়সূচি ও স্ট্যাটাস), widget বা small। হিজরি মাসের ২৯ তারিখে শুরু নিশ্চিত না থাকলে ট্যাপ করলে প্রথমে চাঁদ দেখা গেছে কি না জিজ্ঞেস করে, উত্তর সংরক্ষণ করে।',
  dc_hijri: 'হিজরি মাস', dc_hijri_t: 'অগ্রাধিকার: আপনার নিশ্চিত করা মাস (ডিভাইসে সংরক্ষিত), তারপর hijriStarts, তারপর hijriPlanned (নিশ্চিতকরণ অনুযায়ী সরানো), শেষে ট্যাবুলার ক্যালেন্ডার। ফুটারে * মানে চলতি মাস এখনো ঘোষিত নয়।',
  dc_upd: 'আপডেট', dc_upd_t: 'Releases থেকে নতুন .scriptable ফাইল প্রথমবারের মতোই ইনস্টল করুন; একই নামের পুরোনো স্ক্রিপ্ট বদলে যাবে। এই সাইটের ভার্সন তালিকা ও ডাউনলোড বাটন GitHub Releases থেকে নিজে থেকেই আপডেট হয়।',
  dc_cache: 'ক্যাশ ও প্রাইভেসি', dc_cache_t: 'লোকেশন, আবহাওয়া ও জায়গার নাম ডিভাইসে ক্যাশ হয় এবং ডিফল্টে প্রতি ১৫ মিনিটে রিফ্রেশ হয়। আবহাওয়া আসে Open-Meteo থেকে, গোলাকৃত স্থানাঙ্কে। আপডেট চেক দিনে একবার GitHub-কে জিজ্ঞেস করে, কিছু ডাউনলোড করে না।',
  fq_title: 'প্রশ্নোত্তর',
  tb_param: 'প্যারামিটার', tb_effect: 'প্রভাব', tb_option: 'অপশন', tb_default: 'ডিফল্ট',
  ft_legal: 'Ayyam ওপেন সোর্স। নামাজের সময় গণনা করা; ইবাদতের সিদ্ধান্তে স্থানীয় কর্তৃপক্ষের সময়সূচির সঙ্গে মিলিয়ে নিন।', ft_src: 'GitHub-এ সোর্স', ft_top: 'উপরে যান'
}};
window.DATA = {
features: {
  en: [
    ['Live waqt and countdown', 'Current prayer period with a ticking timer, a 24-hour bar and a progress pill. Forbidden times warn you 15 minutes ahead.'],
    ['Calculated on device', 'Sun position maths with Fajr and Isha at 18 degrees, Standard or Hanafi Asr, per-prayer offsets and a configurable Isha end.'],
    ['Sehri and Iftar', 'Countdowns on fasting days: Ramadan, Monday and Thursday, Ayyam al-Bid, Arafah, Ashura, with district offsets.'],
    ['Hijri with moon sighting', 'Confirmed, planned or tabular month starts. On the 29th the widget asks whether the moon was sighted.'],
    ['Nafl times', 'Ishraq, Chasht, Awwabin and Tahajjud windows, with forbidden times kept separate.'],
    ['Special days', 'Countdowns to Ramadan, both Eids, Shab-e-Barat, Shab-e-Meraj, Arafah and Ashura, plus odd-night marks in the last ten nights.'],
    ['Year heatmap', 'Every day of the year, today filling as the day passes, Ramadan in green, weekends and special days marked.'],
    ['Weather, place, moon', 'Temperature and daily range from Open-Meteo, reverse-geocoded place name, and the moon phase with illumination.'],
    ['Bangla and English', 'Full UI in both languages with Bangla digits, light and dark themes, three widget sizes.']
  ],
  bn: [
    ['লাইভ ওয়াক্ত ও কাউন্টডাউন', 'চলতি ওয়াক্ত, চলমান টাইমার, ২৪ ঘণ্টার বার ও প্রগ্রেস পিল। নিষিদ্ধ সময়ের ১৫ মিনিট আগে সতর্কতা।'],
    ['ডিভাইসেই হিসাব', 'সূর্যের অবস্থান থেকে গণনা: ফজর ও এশা ১৮ ডিগ্রি, স্ট্যান্ডার্ড বা হানাফি আসর, ওয়াক্ত অনুযায়ী সমন্বয় ও এশার শেষ সময় নির্ধারণ।'],
    ['সেহরি ও ইফতার', 'রোজার দিনে কাউন্টডাউন: রমজান, সোম ও বৃহস্পতিবার, আইয়ামে বীজ, আরাফা, আশুরা; জেলা অনুযায়ী সমন্বয়সহ।'],
    ['চাঁদ দেখাসহ হিজরি', 'নিশ্চিত, পরিকল্পিত বা ট্যাবুলার মাসের শুরু। ২৯ তারিখে উইজেট জিজ্ঞেস করে চাঁদ দেখা গেছে কি না।'],
    ['নফল সময়', 'ইশরাক, চাশত, আওয়াবিন ও তাহাজ্জুদ, নিষিদ্ধ সময় আলাদা রেখে।'],
    ['বিশেষ দিন', 'রমজান, দুই ঈদ, শবে বরাত, শবে মেরাজ, আরাফা ও আশুরার কাউন্টডাউন; শেষ দশকের বেজোড় রাতের চিহ্ন।'],
    ['বছরের হিটম্যাপ', 'বছরের প্রতিটি দিন, আজকের ঘর দিন গড়ানোর সঙ্গে ভরে ওঠে; রমজান সবুজ, সপ্তাহান্ত ও বিশেষ দিন চিহ্নিত।'],
    ['আবহাওয়া, জায়গা, চাঁদ', 'Open-Meteo থেকে তাপমাত্রা ও দিনের সীমা, জায়গার নাম এবং চাঁদের কলা ও আলোর শতাংশ।'],
    ['বাংলা ও ইংরেজি', 'দুই ভাষায় সম্পূর্ণ UI, বাংলা অঙ্ক, লাইট ও ডার্ক থিম, তিনটি উইজেট সাইজ।']
  ]},
steps: {
  en: [
    ['Install Scriptable', 'Get Scriptable from the App Store. iOS 15 or later is required.'],
    ['Download the file', 'In Safari, press Download for Scriptable on this page and save the .scriptable file. Older versions are in the Versions section.'],
    ['Add it to Scriptable', 'Open the downloaded file, tap Share and choose Scriptable. The script is added directly, no copy and paste needed.'],
    ['Add the widget', 'Long-press the Home Screen, tap +, choose Scriptable and a size. Edit the widget: Script = Ayyam, When Interacting = Run Script, Parameter = optional (for example bn, dark).'],
    ['Allow location', 'Settings, Privacy and Security, Location Services, Scriptable: set Always and turn on Precise Location.']
  ],
  bn: [
    ['Scriptable ইনস্টল করুন', 'App Store থেকে Scriptable নিন। iOS ১৫ বা তার পরের ভার্সন লাগবে।'],
    ['ফাইল ডাউনলোড করুন', 'Safari-তে এই পেজের Scriptable-এর জন্য ডাউনলোড বাটন চেপে .scriptable ফাইলটি সেভ করুন। পুরোনো ভার্সন পাবেন ভার্সন সেকশনে।'],
    ['Scriptable-এ যোগ করুন', 'ডাউনলোড করা ফাইল খুলে Share চাপুন এবং Scriptable বাছুন। স্ক্রিপ্ট সরাসরি যোগ হবে, কপি-পেস্ট লাগবে না।'],
    ['উইজেট যোগ করুন', 'হোম স্ক্রিনে লং-প্রেস করে + চাপুন, Scriptable ও সাইজ বাছুন। উইজেট এডিটে: Script = Ayyam, When Interacting = Run Script, Parameter = ঐচ্ছিক (যেমন bn, dark)।'],
    ['লোকেশন অনুমতি', 'Settings, Privacy and Security, Location Services, Scriptable: Always দিন এবং Precise Location চালু করুন।']
  ]},
params: [
  ['en | bn', 'Language', 'ভাষা'],
  ['live | time', 'Bangla countdown: ticking timers or static end times', 'বাংলা কাউন্টডাউন: চলমান টাইমার বা স্থির শেষ সময়'],
  ['hanafi | standard', 'Asr method', 'আসরের পদ্ধতি'],
  ['auto | dark | light', 'Theme', 'থিম'],
  ['fast', 'Treat every day as a fasting day (shows Sehri and Iftar)', 'প্রতিটি দিনকে রোজার দিন ধরে (সেহরি ও ইফতার দেখায়)'],
  ['#RRGGBB', 'Accent colour', 'অ্যাকসেন্ট রং'],
  ['c | f', 'Temperature unit', 'তাপমাত্রার একক'],
  ['-1 | 0 | 1', 'Hijri day offset for tabular months (one digit)', 'ট্যাবুলার মাসের জন্য হিজরি দিনের সমন্বয় (এক অঙ্ক)'],
  ['ds+N, di+N', 'District offset in minutes for Sehri and Iftar', 'সেহরি ও ইফতারের জেলা-ভিত্তিক সমন্বয় (মিনিট)'],
  ['isha0.5', 'Isha ends at this share of the night (0.3 to 0.667)', 'রাতের এই অংশে এশা শেষ (০.৩ থেকে ০.৬৬৭)']
],
config: [
  ['language, banglaDigits', 'en or bn, Bangla digits on or off', 'en বা bn, বাংলা অঙ্ক চালু বা বন্ধ'],
  ['asr, theme, bnCountdown', 'standard or hanafi, auto, dark or light, live or time', 'standard বা hanafi, auto, dark বা light, live বা time'],
  ['tapAction', 'large, table, widget or small', 'large, table, widget বা small'],
  ['accent, warnColor, alertColor', 'Colours of the widget', 'উইজেটের রং'],
  ['adj, forbidden, warnMinutes', 'Per-prayer offsets, forbidden windows, warning lead time', 'ওয়াক্তভিত্তিক সমন্বয়, নিষিদ্ধ সময়ের পরিসর, সতর্কতার সময়'],
  ['nafl, naflTimes', 'Which nafl windows to show and how they are timed', 'কোন নফল সময় দেখাবে ও কীভাবে হিসাব হবে'],
  ['fasting, reminder, events', 'Which fasts, reminders and countdowns are active', 'কোন রোজা, রিমাইন্ডার ও কাউন্টডাউন সক্রিয়'],
  ['hijriStarts, hijriPlanned, hijriOffset', 'Month starts and offset', 'মাসের শুরু ও সমন্বয়'],
  ['ifb', 'District Sehri and Iftar minutes', 'সেহরি ও ইফতারের জেলা-ভিত্তিক মিনিট'],
  ['defaultLocation', 'Used when location is unavailable', 'লোকেশন না পেলে ব্যবহৃত'],
  ['refreshMin, locationAccuracy, locationMoveKm', 'Refresh interval and location behaviour', 'রিফ্রেশের ব্যবধান ও লোকেশন আচরণ']
],
faq: {
  en: [
    ['What does the * on the widget mean?', 'Data health. It appears next to the place if the location is stale or unavailable, next to the temperature if weather is stale or missing, and in the footer if the current Hijri month start is not announced yet.'],
    ['Why does the preview show the default location?', 'The browser preview cannot read your iPhone. Turn on Use my location to use this device\'s location. On iOS the widget uses your real location through Scriptable.'],
    ['Are the times official?', 'They are calculated from sun position with the settings in ayyam.js. Compare with your local authority and use the offsets (adj, ds, di) to match it.'],
    ['Does it work offline?', 'Prayer times, Hijri and the heatmap are computed locally. Weather and place name use the last cached values until a refresh succeeds.'],
    ['How often does the widget refresh?', 'Timers and the clock tick live. The rest is rebuilt when iOS allows, at least about once a minute when it can, so exact refresh depends on iOS.'],
    ['What data leaves my device?', 'Rounded coordinates to Open-Meteo for weather, Apple geocoding for the place name on iOS, and one GitHub request a day for the update check if enabled. No analytics.'],
    ['How do I update?', 'Download the new .scriptable file from Releases and add it through the Share sheet. The widget shows an arrow in the footer when a newer GitHub release exists (updateRepo must point to this repository).'],
    ['Does this website differ from the real widget?', 'It runs your ayyam.js through a Scriptable API emulation. Fonts and symbols are close approximations of iOS, and iOS decides real refresh timing.']
  ],
  bn: [
    ['উইজেটের * চিহ্ন কী বোঝায়?', 'ডেটার অবস্থা। লোকেশন পুরোনো বা না পেলে জায়গার পাশে, আবহাওয়া পুরোনো বা না থাকলে তাপমাত্রার পাশে এবং চলতি হিজরি মাসের শুরু ঘোষিত না হলে ফুটারে দেখায়।'],
    ['প্রিভিউতে ডিফল্ট লোকেশন কেন?', 'ব্রাউজার প্রিভিউ আপনার আইফোন পড়তে পারে না। আমার লোকেশন ব্যবহার চালু করলে এই ডিভাইসের লোকেশন ব্যবহৃত হবে। iOS-এ উইজেট Scriptable-এর মাধ্যমে আসল লোকেশন নেয়।'],
    ['সময়গুলো কি সরকারি?', 'ayyam.js-এর সেটিংস অনুযায়ী সূর্যের অবস্থান থেকে গণনা করা। স্থানীয় কর্তৃপক্ষের সঙ্গে মিলিয়ে নিন এবং মেলাতে সমন্বয় (adj, ds, di) ব্যবহার করুন।'],
    ['অফলাইনে চলে?', 'নামাজের সময়, হিজরি ও হিটম্যাপ ডিভাইসেই গণনা হয়। আবহাওয়া ও জায়গার নাম নতুন রিফ্রেশ না হওয়া পর্যন্ত শেষ ক্যাশ ব্যবহার করে।'],
    ['উইজেট কত ঘনঘন রিফ্রেশ হয়?', 'ঘড়ি ও টাইমার লাইভ চলে। বাকিটা iOS অনুমতি দিলে পুনর্গঠিত হয়, সুযোগ পেলে মিনিটে একবারের কাছাকাছি; তাই সঠিক সময় iOS ঠিক করে।'],
    ['কোন ডেটা ডিভাইস ছাড়ে?', 'আবহাওয়ার জন্য গোলাকৃত স্থানাঙ্ক Open-Meteo-তে, iOS-এ জায়গার নামের জন্য Apple জিওকোডিং, এবং চালু থাকলে আপডেট চেকে দিনে একটি GitHub অনুরোধ। কোনো অ্যানালিটিক্স নেই।'],
    ['আপডেট করব কীভাবে?', 'Releases থেকে নতুন .scriptable ফাইল নামিয়ে Share শিট দিয়ে যোগ করুন। নতুন GitHub রিলিজ থাকলে ফুটারে তীর দেখায় (updateRepo এই রিপোজিটরিকে নির্দেশ করতে হবে)।'],
    ['এই ওয়েবসাইট কি আসল উইজেট থেকে আলাদা?', 'এটি Scriptable API ইমুলেশনের মাধ্যমে আপনার ayyam.js চালায়। ফন্ট ও সিম্বল iOS-এর কাছাকাছি অনুকরণ, আর আসল রিফ্রেশের সময় iOS ঠিক করে।']
  ]}
};
