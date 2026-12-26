/*
  RELEASE DATA
  特設サイトの「RELEASED INFORMATION」に表示する更新情報を管理するファイル。

  ▼ 基本ルール
  - 公開前の画像・本文・CTAなどは、public GitHubに事前アップしない。
  - 公開前は published: false にして、安全な予告情報だけ入れておく。
  - 公開日にサムネイル・本文・CTAなどを入力して、
    最後に published: true に変更する。
  - v4.4では、このデータをもとに
    3列×2段の公開済みカードが自動生成される。
*/

window.CYNS_RELEASES = [

  // =========================================================
  // 01｜2026.12.18
  // X ACCOUNT & SITE OPEN
  // =========================================================
  {
    // この更新情報だけが持つ固有ID。
    // URLの #x-account-open などにも使用されるため、
    // 一度公開したら基本的に変更しない。
    id: "x-account-open",

    // 管理用の通し番号。
    // 現在のカードUIでは主に管理用として使用。
    number: "01",

    // ユーザーに表示する公開日。
    // モーダルやOPEN ALL一覧などで表示される。
    dateLabel: "2026.12.18",

    // 並び順を決めるための日付。
    // 必ず YYYY-MM-DD 形式で入力する。
    // 新しい情報ほど先に表示される。
    sortDate: "2026-12-18",

    // 更新情報の名称。
    // OPEN ALL一覧の見出しなどで使用される。
    name: "X ACCOUNT & SITE OPEN",

    // 更新内容を簡潔に表す補足文。
    // 現状は主に管理・将来拡張用。
    teaser: "CUSTOM YOUR NARUSASU X & 特設サイト OPEN",

    // トップの3×2カードで使用する正方形サムネイル画像。
    // assets/releases/ 内に画像をアップして、そのパスを書く。
    thumbnail: "./assets/releases/icon_CYNS2027.png",

    // サムネイル画像の代替テキスト。
    // 画像が見えない環境やスクリーンリーダー向け。
    // 画面上には通常表示されない。
    thumbnailAlt: "CUSTOM YOUR NARUSASU Xアカウント・特設サイトOPEN",

    // true にすると、古い情報になっても
    // トップの最初の3×2カード内に残しやすくなる。
    // 通常の更新情報は false でOK。
    pinned: false,

    // pinned: true の情報が複数ある場合の優先順位。
    // 数字が小さいものから優先表示。
    // pinned: false の場合は 0 でOK。
    pinOrder: 0,

    // 公開状態。
    // false = 非表示 / 未公開
    // true  = 公開済み
    // 公開日に最後にここを true に変更する。
    published: true,

    // 情報の種類。
    // 通常のお知らせは "information"。
    // 特殊な機能を持つ更新を作る場合のみ別typeを使用。
    type: "information",

    // ↓↓↓ ここから「カードをクリックした後のモーダル」の内容 ↓↓↓

    // モーダルの大見出し。
    title: "企画X & 特設サイト OPEN",

    // モーダル本文内に表示する画像。
    // 不要な場合は "" のままでOK。
    // トップカードのthumbnailとは別管理。
    image: "",

    // モーダル内画像の代替テキスト。
    // imageを使わない場合は "" でOK。
    imageAlt: "",

    // モーダル内画像の下に表示するキャプション。
    // 不要な場合は "" でOK。
    imageCaption: "",

    // モーダル本文。
    // "文章" を1つ追加するごとに1段落として表示される。
    body: [
      "2027年7月18日（日）東京ビッグサイトにて開催される、赤ブーブー通信社主催 ナルト×サスケオンリー「ほうき星が尾を引けば」内の有志企画、「CUSTOM YOUR NARUSASU」の特設サイト・企画用Xアカウントをオープンしました！",
      "本サイトと企画用Xにて最新情報を随時お知らせしていきますので、一緒に楽しんでもらえたら嬉しいです🍥🍅"
    ],

    // モーダル最下部の黄色いCTAボタンに表示する文字。
    // CTA不要の場合は ""。
    ctaText: "企画用Xを見る",

    // CTAボタンのリンク先URL。
    // ctaTextとctaUrlの両方が入っている場合のみボタン表示。
    ctaUrl: "https://x.com/CUSTOM_YOUR_NS",

    // 翻訳（日本語は上記。未入力の項目は日本語を表示）
    translations: {
      "en": {
        "name": "X & Website Open",
        "title": "Project X & Website Launch",
        "teaser": "X & Website Open",
        "thumbnailAlt": "Project X & Website Launch",
        "body": [
          "The project website and X account for CUSTOM YOUR NARUSASU are now open! This volunteer-led fan project is part of the Naruto × Sasuke-only event “ほうき星が尾を引けば” (Hōkiboshi ga O o Hikeba), organized by Akaboo and held at Tokyo Big Sight on Sunday, July 18, 2027.",
          "We’ll keep sharing the latest information on this website and our project X account. We hope you’ll have fun with us! 🍥🍅"
        ],
        "ctaText": "Visit our project X"
      },
      "es": {
        "name": "¡X y web abiertos!",
        "title": "¡Web y X del proyecto abiertos!",
        "teaser": "¡X y web abiertos!",
        "thumbnailAlt": "¡Web y X del proyecto abiertos!",
        "body": [
          "¡Ya están disponibles la web y la cuenta de X de CUSTOM YOUR NARUSASU! Es un proyecto de fans organizado por voluntarios dentro del evento exclusivo de Naruto × Sasuke «ほうき星が尾を引けば» (Hōkiboshi ga O o Hikeba), organizado por Akaboo, que tendrá lugar el domingo 18 de julio de 2027 en Tokyo Big Sight.",
          "Compartiremos todas las novedades en esta web y en la cuenta de X del proyecto. ¡Esperamos que lo disfrutes con nosotros! 🍥🍅"
        ],
        "ctaText": "Ver la cuenta de X"
      },
      "pt-BR": {
        "name": "Site e X no ar!",
        "title": "Site e X do projeto no ar!",
        "teaser": "Site e X no ar!",
        "thumbnailAlt": "Site e X do projeto no ar!",
        "body": [
          "O site e a conta do X de CUSTOM YOUR NARUSASU já estão no ar! É um projeto de fãs organizado por voluntários dentro do evento exclusivo de Naruto × Sasuke “ほうき星が尾を引けば” (Hōkiboshi ga O o Hikeba), organizado pela Akaboo, que acontecerá no domingo, 18 de julho de 2027, no Tokyo Big Sight.",
          "Vamos compartilhar as novidades neste site e na conta do X do projeto. Esperamos que você se divirta com a gente! 🍥🍅"
        ],
        "ctaText": "Visitar o X do projeto"
      },
      "zh-CN": {
        "name": "企划网站＆X上线",
        "title": "企划网站＆X正式上线！",
        "teaser": "企划网站＆X上线",
        "thumbnailAlt": "企划网站＆X正式上线！",
        "body": [
          "CUSTOM YOUR NARUSASU 的企划网站及 X 账号正式上线啦！本企划是赤ブーブー通信社（Akaboo）主办的鸣人×佐助 Only 同人展「ほうき星が尾を引けば」内的志愿者企划，活动将于2027年7月18日（周日）在东京国际展示场（Tokyo Big Sight）举行。",
          "最新资讯将陆续在本网站及企划 X 账号发布，希望大家和我们一起尽情享受！🍥🍅"
        ],
        "ctaText": "查看企划 X 账号"
      },
      "ko": {
        "name": "기획 사이트 & X 오픈",
        "title": "기획 사이트 & X 오픈!",
        "teaser": "기획 사이트 & X 오픈",
        "thumbnailAlt": "기획 사이트 & X 오픈!",
        "body": [
          "CUSTOM YOUR NARUSASU의 기획 사이트와 X 계정이 오픈했습니다! 본 기획은 2027년 7월 18일(일) 도쿄 빅사이트에서 개최되는 아카부(Akaboo) 주최 나루토×사스케 온리전 「ほうき星が尾を引けば」 내의 자발적인 팬 기획입니다.",
          "최신 소식은 이 사이트와 기획 X 계정을 통해 계속 안내해 드릴 예정이니 함께 즐겨 주세요! 🍥🍅"
        ],
        "ctaText": "기획 X 보기"
      },
      "th": {
        "name": "เปิดเว็บไซต์และ X แล้ว",
        "title": "เปิดเว็บไซต์และ X ของโปรเจกต์แล้ว!",
        "teaser": "เปิดเว็บไซต์และ X แล้ว",
        "thumbnailAlt": "เปิดเว็บไซต์และ X ของโปรเจกต์แล้ว!",
        "body": [
          "เว็บไซต์และบัญชี X ของโปรเจกต์ CUSTOM YOUR NARUSASU เปิดแล้ว! โปรเจกต์นี้จัดโดยอาสาสมัครภายในงานเฉพาะคู่ Naruto × Sasuke “ほうき星が尾を引けば” (Hōkiboshi ga O o Hikeba) ซึ่งจัดโดย Akaboo ณ Tokyo Big Sight ในวันอาทิตย์ที่ 18 กรกฎาคม 2027",
          "เราจะทยอยประกาศข่าวสารล่าสุดผ่านเว็บไซต์นี้และบัญชี X ของโปรเจกต์ หวังว่าทุกคนจะมาสนุกด้วยกันนะ! 🍥🍅"
        ],
        "ctaText": "ดูบัญชี X ของโปรเจกต์"
      }
    }
  },


  // =========================================================
  // 02｜2026.12.21
  // ANTHOLOGY TEASER
  // =========================================================
  {
    // 固有ID。
    // 公開後は基本的に変更しない。
    id: "anthology-teaser",

    // 管理用通し番号。
    number: "02",

    // 表示用の公開日。
    dateLabel: "2026.12.21",

    // 並び順用の日付。
    // YYYY-MM-DD形式。
    sortDate: "2026-12-21",

    // OPEN ALL一覧などで使用する名称。
    name: "ナルサスアンソロジー2027 制作決定！",

    // 更新内容の簡潔な補足。
    teaser: "『そのあと、ふたりで。』TEASER",

    // トップカード用の正方形サムネイル画像。
    // 公開時にassets/releases/へ画像をアップして入力。
    thumbnail: "./assets/releases/アンソロジー告知-1.png",

    // サムネイルの代替テキスト。
    thumbnailAlt: "",

    // トップ1ページ目に固定したい場合のみ true。
    pinned: false,

    // PIN情報同士の表示優先順位。
    // pinned:falseなら0でOK。
    pinOrder: 0,

    // false = 非表示
    // true = 公開済み
    // 公開日にtrueへ変更。
    published: true,

    // 通常のお知らせ。
    type: "information",

    // ↓↓↓ ここから公開後モーダル ↓↓↓

    // モーダル大見出し。
    // 公開時に入力。
    title: "アンソロジー制作決定！",

    // モーダル内画像。
    // 不要なら空欄。
    image: "./assets/releases/アンソロジー告知-1.png",

    // モーダル内画像の代替テキスト。
    imageAlt: "",

    // モーダル内画像キャプション。
    imageCaption: "",

    // モーダル本文。
    // 文章を配列形式で追加する。
    body: [
      "NARUTO × SASUKE ANTHOLOGY 2027『そのあと、ふたりで。』の制作が決定しました！",
"2027年春、詳細公開予定🍥🍅"],

    // モーダル下部CTAの文字。
    // 不要なら空欄。
    ctaText: "企画用Xを見る",

    // CTAリンク先。
    // 不要なら空欄。
    ctaUrl: "https://x.com/CUSTOM_YOUR_NS",

    // 翻訳（日本語は上記。未入力の項目は日本語を表示）
    translations: {
      "en": {
        "name": "NaruSasu Anthology 2027",
        "title": "Anthology confirmed!",
        "teaser": "Anthology confirmed!",
        "thumbnailAlt": "Anthology confirmed!",
        "imageAlt": "Anthology confirmed!",
        "body": [
          "The production of NARUTO × SASUKE ANTHOLOGY 2027 “そのあと、ふたりで。” has been confirmed!",
          "More details in spring 2027 🍥🍅"
        ],
        "ctaText": "Visit our project X"
      },
      "es": {
        "name": "Antología NaruSasu 2027",
        "title": "¡Antología confirmada!",
        "teaser": "¡Antología confirmada!",
        "thumbnailAlt": "¡Antología confirmada!",
        "imageAlt": "¡Antología confirmada!",
        "body": [
          "¡Se ha confirmado la producción de NARUTO × SASUKE ANTHOLOGY 2027 «そのあと、ふたりで。»!",
          "Más detalles en la primavera de 2027 🍥🍅"
        ],
        "ctaText": "Ver la cuenta de X"
      },
      "pt-BR": {
        "name": "Antologia NaruSasu 2027",
        "title": "Antologia confirmada!",
        "teaser": "Antologia confirmada!",
        "thumbnailAlt": "Antologia confirmada!",
        "imageAlt": "Antologia confirmada!",
        "body": [
          "A produção de NARUTO × SASUKE ANTHOLOGY 2027 “そのあと、ふたりで。” está confirmada!",
          "Mais detalhes na primavera de 2027 (no Japão) 🍥🍅"
        ],
        "ctaText": "Visitar o X do projeto"
      },
      "zh-CN": {
        "name": "鸣佐合志2027 制作决定！",
        "title": "合志制作决定！",
        "teaser": "合志制作决定！",
        "thumbnailAlt": "合志制作决定！",
        "imageAlt": "合志制作决定！",
        "body": [
          "NARUTO × SASUKE ANTHOLOGY 2027《そのあと、ふたりで。》确定制作啦！",
          "预计于2027年春季公开详情 🍥🍅"
        ],
        "ctaText": "查看企划 X 账号"
      },
      "ko": {
        "name": "나루사스 앤솔로지 2027",
        "title": "앤솔로지 제작 확정!",
        "teaser": "앤솔로지 제작 확정!",
        "thumbnailAlt": "앤솔로지 제작 확정!",
        "imageAlt": "앤솔로지 제작 확정!",
        "body": [
          "NARUTO × SASUKE ANTHOLOGY 2027 『そのあと、ふたりで。』의 제작이 확정되었습니다!",
          "2027년 봄 상세 정보 공개 예정 🍥🍅"
        ],
        "ctaText": "기획 X 보기"
      },
      "th": {
        "name": "หนังสือรวมผลงาน NaruSasu 2027",
        "title": "ยืนยันการจัดทำหนังสือรวมผลงาน!",
        "teaser": "ยืนยันการจัดทำหนังสือรวมผลงาน!",
        "thumbnailAlt": "ยืนยันการจัดทำหนังสือรวมผลงาน!",
        "imageAlt": "ยืนยันการจัดทำหนังสือรวมผลงาน!",
        "body": [
          "ยืนยันการจัดทำ NARUTO × SASUKE ANTHOLOGY 2027 “そのあと、ふたりで。” แล้ว!",
          "เตรียมประกาศรายละเอียดในฤดูใบไม้ผลิปี 2027 (ญี่ปุ่น) 🍥🍅"
        ],
        "ctaText": "ดูบัญชี X ของโปรเจกต์"
      }
    }
  },


  // =========================================================
  // 03｜2026.12.24
  // NARUSASU PROMPT GACHA
  // =========================================================
  {
    // 固有ID。
    // URLのハッシュリンクにも使用される。
    id: "prompt-gacha",

    // 管理用通し番号。
    number: "03",

    // ユーザー表示用公開日。
    dateLabel: "2026.12.24",

    // 並び順用日付。
    // YYYY-MM-DD形式。
    sortDate: "2026-12-24",

    // OPEN ALL一覧などで使用する名称。
    name: "NARUSASU お題ガチャ OPEN",

    // 更新内容の簡潔な補足。
    teaser: "NARUSASU お題ガチャ OPEN",

    // トップカード用正方形サムネイル。
    // 公開日にassets/releases/内の画像パスを入力。
    thumbnail: "./assets/releases/20261224_prompt-gacha.png",

    // サムネイルの代替テキスト。
    thumbnailAlt: "NARUSASU お題ガチャ",

    // トップ1ページ目に固定する場合 true。
    // お題ガチャを長期間トップに残したい場合はtrueにしてもOK。
    pinned: false,

    // PIN情報の優先順位。
    // pinned:falseなら0。
    pinOrder: 0,

    // false = 非表示
    // true = 公開済み
    // 12/24公開時にtrueへ変更。
    published: true,

    // 通常のお知らせ。
    type: "information",

    // ↓↓↓ ここから公開後モーダル ↓↓↓

    // モーダルの大見出し。
    // 例："NARUSASU PROMPT GACHA"
    title: "NARUSASU お題ガチャ OPEN！",

    // モーダル内画像。
    // 不要なら空欄。
    image: "",

    // モーダル内画像の代替テキスト。
    imageAlt: "",

    // モーダル内画像キャプション。
    imageCaption: "",

    // モーダル本文。
    body: [
  "𝑴𝒆𝒓𝒓𝒚 𝑿𝒎𝒂𝒔 𝑵𝒂𝒓𝒖𝑺𝒂𝒔𝒖 𝑳𝒐𝒗𝒆𝒓𝒔 🎄✨",
  "【NARUSASU お題ガチャ】オープンしました！",
  "好きなお題が出るまで、何度でも回せます✨",
  "漫画・小説・イラスト・コスプレ・萌え語りなど、好きなかたちで自由に遊んでください❣️"
],

    // モーダル下部CTAボタン文字。
    // 例："お題ガチャをまわす"
    ctaText: "お題ガチャをまわす",

    // CTAリンク先。
    // お題ガチャは /gacha/ へのリンクを設定する想定。
    // 例："./gacha/"
    ctaUrl: "https://cyns2027.github.io/custom-your-narusasu/gacha/",

    // 翻訳（日本語は上記。未入力の項目は日本語を表示）
    translations: {
      "en": {
        "name": "NaruSasu Prompt Gacha",
        "title": "NARUSASU Prompt Gacha is open!",
        "teaser": "NARUSASU Prompt Gacha is open!",
        "thumbnailAlt": "NaruSasu Prompt Gacha",
        "body": [
          "𝑴𝒆𝒓𝒓𝒚 𝑿𝒎𝒂𝒔 𝑵𝒂𝒓𝒖𝑺𝒂𝒔𝒖 𝑳𝒐𝒗𝒆𝒓𝒔 🎄✨",
          "The NARUSASU Prompt Gacha is now open!",
          "Spin as many times as you like until you find a prompt you love ✨",
          "Comics, fanfiction, illustrations, cosplay, fandom chatter and more — have fun your way! ❣️"
        ],
        "ctaText": "Spin the gacha"
      },
      "es": {
        "name": "Gacha de ideas NaruSasu",
        "title": "¡Gacha de ideas NARUSASU abierto!",
        "teaser": "¡Gacha de ideas NARUSASU abierto!",
        "thumbnailAlt": "Gacha de ideas NaruSasu",
        "body": [
          "𝑴𝒆𝒓𝒓𝒚 𝑿𝒎𝒂𝒔 𝑵𝒂𝒓𝒖𝑺𝒂𝒔𝒖 𝑳𝒐𝒗𝒆𝒓𝒔 🎄✨",
          "¡Ya está disponible el gacha de ideas NARUSASU!",
          "Gira tantas veces como quieras hasta encontrar una idea que te guste ✨",
          "Cómics, fanfics, ilustraciones, cosplay, charlas de fans y más. ¡Diviértete a tu manera! ❣️"
        ],
        "ctaText": "Girar el gacha"
      },
      "pt-BR": {
        "name": "Gacha de ideias NaruSasu",
        "title": "Gacha de ideias NARUSASU no ar!",
        "teaser": "Gacha de ideias NARUSASU no ar!",
        "thumbnailAlt": "Gacha de ideias NaruSasu",
        "body": [
          "𝑴𝒆𝒓𝒓𝒚 𝑿𝒎𝒂𝒔 𝑵𝒂𝒓𝒖𝑺𝒂𝒔𝒖 𝑳𝒐𝒗𝒆𝒓𝒔 🎄✨",
          "O gacha de ideias NARUSASU já está no ar!",
          "Gire quantas vezes quiser até encontrar uma ideia de que goste ✨",
          "Quadrinhos, fanfics, ilustrações, cosplay, conversas de fãs e muito mais. Divirta-se do seu jeito! ❣️"
        ],
        "ctaText": "Girar o gacha"
      },
      "zh-CN": {
        "name": "鸣佐主题扭蛋上线",
        "title": "NARUSASU 主题扭蛋上线！",
        "teaser": "NARUSASU 主题扭蛋上线！",
        "thumbnailAlt": "鸣佐主题扭蛋上线",
        "body": [
          "𝑴𝒆𝒓𝒓𝒚 𝑿𝒎𝒂𝒔 𝑵𝒂𝒓𝒖𝑺𝒂𝒔𝒖 𝑳𝒐𝒗𝒆𝒓𝒔 🎄✨",
          "【NARUSASU 主题扭蛋】正式上线啦！",
          "可以无限次抽取，直到抽到喜欢的主题 ✨",
          "漫画、小说、插画、Cosplay、分享萌点等，都可以自由发挥！❣️"
        ],
        "ctaText": "转动扭蛋"
      },
      "ko": {
        "name": "나루사스 소재 가챠 오픈",
        "title": "NARUSASU 소재 가챠 오픈!",
        "teaser": "NARUSASU 소재 가챠 오픈!",
        "thumbnailAlt": "나루사스 소재 가챠 오픈",
        "body": [
          "𝑴𝒆𝒓𝒓𝒚 𝑿𝒎𝒂𝒔 𝑵𝒂𝒓𝒖𝑺𝒂𝒔𝒖 𝑳𝒐𝒗𝒆𝒓𝒔 🎄✨",
          "【NARUSASU 소재 가챠】가 오픈했습니다!",
          "마음에 드는 소재가 나올 때까지 몇 번이든 돌릴 수 있어요 ✨",
          "만화, 소설, 일러스트, 코스프레, 덕질 이야기 등 자유롭게 즐겨 주세요! ❣️"
        ],
        "ctaText": "가챠 돌리기"
      },
      "th": {
        "name": "กาชาสุ่มโจทย์ NaruSasu",
        "title": "เปิดกาชาสุ่มโจทย์ NARUSASU แล้ว!",
        "teaser": "เปิดกาชาสุ่มโจทย์ NARUSASU แล้ว!",
        "thumbnailAlt": "กาชาสุ่มโจทย์ NaruSasu",
        "body": [
          "𝑴𝒆𝒓𝒓𝒚 𝑿𝒎𝒂𝒔 𝑵𝒂𝒓𝒖𝑺𝒂𝒔𝒖 𝑳𝒐𝒗𝒆𝒓𝒔 🎄✨",
          "【NARUSASU กาชาสุ่มโจทย์】เปิดให้เล่นแล้ว!",
          "สุ่มได้เรื่อย ๆ จนกว่าจะเจอโจทย์ที่ถูกใจ ✨",
          "ไม่ว่าจะเป็นการ์ตูน แฟนฟิก ภาพวาด คอสเพลย์ หรือพูดคุยหวีดคู่ชิป ก็สนุกกันได้ตามใจเลย! ❣️"
        ],
        "ctaText": "หมุนกาชา"
      }
    }
  }

];


/*
  =========================================================
  v4.4 RELEASE CARD FIELDS — 項目一覧
  =========================================================

  id:
    各情報の固有ID。
    hash URLにも使うため、公開後は原則変更しない。

  number:
    管理用通し番号。
    "01", "02", "03" のように入力。

  dateLabel:
    ユーザーに表示する日付。
    例：
    "2026.12.24"

  sortDate:
    カードの並び順を決めるための日付。
    必ず YYYY-MM-DD 形式。
    例：
    "2026-12-24"

  name:
    更新情報の名称。
    OPEN ALL一覧などで表示される。

  teaser:
    更新情報の簡潔な説明。
    現状は主に管理・補足用途。

  thumbnail:
    トップの3×2カードで使用する正方形サムネイル。
    例：
    "./assets/releases/20261224_prompt-gacha.jpg"

  thumbnailAlt:
    thumbnail画像の代替テキスト。
    視覚的には通常表示されない。

  pinned:
    true / false

    true:
      公開から時間が経過しても
      トップ1ページ目に残したい重要情報。

    false:
      通常の時系列更新。

  pinOrder:
    PIN情報同士の優先順位。

    例：
    アンソロ         pinOrder: 1
    CUSTOM BOOK      pinOrder: 2
    会場ガチャ        pinOrder: 3

    数字が小さいほど優先。

  published:
    false:
      未公開。
      画面には表示されない。

    true:
      公開済み。
      クリック可能。

  type:
    通常情報は
    "information"

    特殊機能を持たせる場合のみ別typeを使用。

  title:
    カードをクリックした後の
    モーダル大見出し。

  image:
    モーダル内に表示する画像。
    不要なら ""。

    ※thumbnailとは別。
    thumbnail = トップカード
    image     = モーダル本文内

  imageAlt:
    モーダル内画像の代替テキスト。

  imageCaption:
    モーダル画像下部の補足キャプション。

  body:
    モーダル本文。

    基本形：
    body: [
      "1段落目",
      "2段落目"
    ]

  ctaText:
    モーダル最下部の黄色いCTAボタン文字。

    例：
    "企画用Xを見る"
    "お題ガチャをまわす"
    "アンソロ詳細を見る"

  ctaUrl:
    CTAのリンク先。

    例：
    "https://x.com/..."
    "./gacha/"
    "./anthology/"

    ctaText または ctaUrl が空欄の場合、
    CTAボタンは表示されない。


  =========================================================
  FIRST PANEL PRIORITY
  トップの3列×2段＝6カードの表示優先順位
  =========================================================

  1. pinned:true の公開済み情報（pinOrder順、先頭3件を優先）
  2. 最新の公開済み情報
  3. 4件目以降のPIN
  4. その他の公開済み情報を新しい順

  ※同じ情報が複数条件に当てはまっても、
    重複カードは自動的に除外される。


  =========================================================
  公開日の基本作業
  =========================================================

  1. 正方形サムネイルを
     assets/releases/
     にアップロード

  2. thumbnail に画像パスを入力

  3. thumbnailAlt を入力

  4. title / body を入力

  5. 必要なら image / imageAlt / imageCaption を入力

  6. 必要なら ctaText / ctaUrl を入力

  7. 最後に
     published: false
     ↓
     published: true
     に変更

  8. Commit changes

  9. 本番サイトで
     ・カードがOPENになったか
     ・新しいカードの並び順が正しいか
     ・モーダルが開くか
     ・CTAが正しく遷移するか
     を確認


  =========================================================
  注意
  =========================================================

  公開前の本文・画像・CTAなど、
  解禁前に見られたくない情報は
  public GitHubへ事前アップロードしない。

  published:false にしていても、
  GitHub上のソースコード自体は閲覧可能。

  公開前は安全な
  dateLabel / name / teaser 等だけ入れておき、
  本文や画像は公開時に追加する。
*/

/*
  v4.5｜7言語の更新方法
  日本語の項目は今までと同じ。translations は任意。
  各言語の name / title / body / ctaText 等を追加するだけ。
  ID、日付、画像、リンクURL、PIN、published は全言語共通。
  未入力の言語・項目は日本語にフォールバックする。
  例：ctaUrl: "./gacha/",
      translations: {
        en: { name: "New information", title: "New information",
              body: ["English announcement."], ctaText: "Read more" },
        es: { name: "Novedades", title: "Novedades",
              body: ["Información en español."], ctaText: "Ver más" }
      }
  その他の言語コード： "pt-BR", "zh-CN", ko, th
  未解禁の翻訳も公開リポジトリにアップしないこと。
  bodyの各段落間のカンマ、最後の ] / }、引用符を確認する。
*/
