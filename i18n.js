/* CYNS v4.5 — seven-language UI. Shared preference with the prompt gacha. */
(() => {
  const UI = {
  "ja": {
    "tagline": "好きなナルサスを、好きなかたちで、好きなだけ！",
    "turn": "ハンドルをまわす",
    "again": "もう一度まわす",
    "released": "RELEASED INFORMATION",
    "openAll": "OPEN ALL",
    "all": "ALL INFORMATION",
    "about": "ABOUT",
    "contact": "ABOUT / CONTACT",
    "soon": "INFORMATION COMING SOON",
    "empty": "まだ公開済みの情報はありません。",
    "close": "閉じる",
    "machineLabel": "情報ガチャ",
    "pages": "リリース一覧のページ",
    "page": "{n}ページ目",
    "pin": "固定表示",
    "information": "INFORMATION",
    "footer1": "本企画は個人による非公式ファン企画です。",
    "footer2": "原作者・出版社・その他公式関係各社とは一切関係ありません。"
  },
  "en": {
    "tagline": "Enjoy NaruSasu your way, as much as you like!",
    "turn": "Turn the handle",
    "again": "Spin again",
    "released": "RELEASED INFORMATION",
    "openAll": "OPEN ALL",
    "all": "ALL INFORMATION",
    "about": "ABOUT",
    "contact": "ABOUT / CONTACT",
    "soon": "INFORMATION COMING SOON",
    "empty": "No announcements have been released yet.",
    "close": "Close",
    "machineLabel": "Information gacha",
    "pages": "Announcement pages",
    "page": "Page {n}",
    "pin": "Pinned",
    "information": "INFORMATION",
    "footer1": "This is an independent, unofficial fan project.",
    "footer2": "It is not affiliated with the original creator, publishers or any official parties."
  },
  "es": {
    "tagline": "¡Disfruta de NaruSasu a tu manera y tanto como quieras!",
    "turn": "Girar la manivela",
    "again": "Volver a girar",
    "released": "NOVEDADES",
    "openAll": "VER TODO",
    "all": "TODAS LAS NOVEDADES",
    "about": "ACERCA DEL PROYECTO",
    "contact": "INFORMACIÓN / CONTACTO",
    "soon": "PRÓXIMAMENTE",
    "empty": "Aún no hay novedades publicadas.",
    "close": "Cerrar",
    "machineLabel": "Gacha de novedades",
    "pages": "Páginas de novedades",
    "page": "Página {n}",
    "pin": "Fijado",
    "information": "INFORMACIÓN",
    "footer1": "Este es un proyecto de fans independiente y no oficial.",
    "footer2": "No está afiliado al autor original, las editoriales ni ninguna entidad oficial."
  },
  "pt-BR": {
    "tagline": "Curta NaruSasu do seu jeito, o quanto quiser!",
    "turn": "Girar a manivela",
    "again": "Girar novamente",
    "released": "NOVIDADES",
    "openAll": "VER TUDO",
    "all": "TODAS AS NOVIDADES",
    "about": "SOBRE O PROJETO",
    "contact": "SOBRE / CONTATO",
    "soon": "EM BREVE",
    "empty": "Ainda não há novidades publicadas.",
    "close": "Fechar",
    "machineLabel": "Gacha de novidades",
    "pages": "Páginas de novidades",
    "page": "Página {n}",
    "pin": "Fixado",
    "information": "INFORMAÇÕES",
    "footer1": "Este é um projeto de fãs independente e não oficial.",
    "footer2": "Não possui vínculo com o autor original, as editoras ou quaisquer entidades oficiais."
  },
  "zh-CN": {
    "tagline": "喜欢的鸣佐，以喜欢的方式，尽情享受！",
    "turn": "转动扭蛋手柄",
    "again": "再转一次",
    "released": "已发布资讯",
    "openAll": "查看全部",
    "all": "全部资讯",
    "about": "关于企划",
    "contact": "关于 / 联系方式",
    "soon": "资讯即将公开",
    "empty": "暂无已发布的资讯。",
    "close": "关闭",
    "machineLabel": "资讯扭蛋",
    "pages": "资讯列表页码",
    "page": "第 {n} 页",
    "pin": "置顶",
    "information": "资讯",
    "footer1": "本企划为个人发起的非官方同人企划。",
    "footer2": "与原作者、出版社及其他官方相关机构均无任何关联。"
  },
  "ko": {
    "tagline": "좋아하는 나루사스를, 원하는 방식으로, 마음껏!",
    "turn": "손잡이 돌리기",
    "again": "한 번 더 돌리기",
    "released": "공개 정보",
    "openAll": "전체 보기",
    "all": "전체 정보",
    "about": "기획 소개",
    "contact": "기획 소개 / 문의",
    "soon": "정보 공개 예정",
    "empty": "아직 공개된 정보가 없습니다.",
    "close": "닫기",
    "machineLabel": "정보 가챠",
    "pages": "정보 목록 페이지",
    "page": "{n}페이지",
    "pin": "고정",
    "information": "정보",
    "footer1": "본 기획은 개인이 진행하는 비공식 팬 기획입니다.",
    "footer2": "원작자, 출판사 및 기타 공식 관계사와는 일절 관계가 없습니다."
  },
  "th": {
    "tagline": "สนุกกับนารุซาสึในแบบที่ชอบได้เต็มที่!",
    "turn": "หมุนมือจับ",
    "again": "หมุนอีกครั้ง",
    "released": "ข่าวสารที่เผยแพร่แล้ว",
    "openAll": "ดูทั้งหมด",
    "all": "ข่าวสารทั้งหมด",
    "about": "เกี่ยวกับโปรเจกต์",
    "contact": "เกี่ยวกับ / ติดต่อ",
    "soon": "เตรียมพบกับข่าวสารเร็ว ๆ นี้",
    "empty": "ยังไม่มีข่าวสารที่เผยแพร่",
    "close": "ปิด",
    "machineLabel": "กาชาข่าวสาร",
    "pages": "หน้ารายการข่าวสาร",
    "page": "หน้า {n}",
    "pin": "ปักหมุด",
    "information": "ข่าวสาร",
    "footer1": "โปรเจกต์นี้เป็นแฟนโปรเจกต์ไม่เป็นทางการที่จัดโดยบุคคลทั่วไป",
    "footer2": "ไม่มีความเกี่ยวข้องกับผู้สร้างต้นฉบับ สำนักพิมพ์ หรือหน่วยงานทางการใด ๆ"
  }
};
  const LANGS = Object.keys(UI);
  const STORAGE_KEY = 'cyns-prompt-gacha-language-v1';
  const releaseFields = ['name','teaser','title','body','ctaText','thumbnailAlt','imageAlt','imageCaption'];
  function supportedLanguage(value){
    const code = String(value || '').toLowerCase();
    if (code.startsWith('zh')) return 'zh-CN';
    if (code.startsWith('pt')) return 'pt-BR';
    const base = code.split('-')[0];
    return LANGS.includes(base) ? base : null;
  }
  function initialLanguage(){
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (LANGS.includes(saved)) return saved;
    } catch (_) {}
    for (const candidate of (navigator.languages || [navigator.language])){
      const supported = supportedLanguage(candidate);
      if (supported) return supported;
    }
    return 'en';
  }
  let lang = initialLanguage();
  function setLanguage(value, save=true){
    if (!LANGS.includes(value)) return false;
    lang = value;
    document.documentElement.lang = lang;
    if (save) {
      try { localStorage.setItem(STORAGE_KEY, lang); } catch (_) {}
    }
    return true;
  }
  function text(key) { return UI[lang][key] ?? UI.ja[key]; }
  function localizedValue(value) {
    return value !== null && value !== undefined && value !== '' &&
      (!Array.isArray(value) || value.length > 0);
  }
  function release(r){
    if (!r || lang === 'ja') return r;
    const translated = r.translations?.[lang] || {};
    const result = {...r};
    for (const field of releaseFields) {
      if (localizedValue(translated[field])) result[field] = translated[field];
    }
    return result;
  }
  function about(a){
    if (lang === 'ja') return a;
    const translated = a.translations?.[lang] || {};
    const result = {...a};
    for (const field of ['title','intro','notes']) {
      if (localizedValue(translated[field])) result[field] = translated[field];
    }
    if (Array.isArray(a.credits)) {
      result.credits = a.credits.map(item => ({
        ...item,
        label: translated.creditLabels?.[item.label] || item.label
      }));
    }
    return result;
  }
  setLanguage(lang, false);
  window.CYNS_I18N = { get language(){ return lang; }, setLanguage, text, release, about, STORAGE_KEY };
})();
