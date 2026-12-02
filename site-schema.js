// ★ここに書き足すだけで、管理画面の入力欄が増えます。
// 閲覧側(index.html)には、対応する data-bind="key" などを付けた要素を置いてください。
// type: text | textarea | color | checkbox | select    g: 管理画面の見出し(グループの最初の項目にだけ付ける)
export const DOC_PATH = ["site", "main"]; // Firestoreのコレクション/ドキュメント

const SCENES = [
  ["1", "シーン1: 背景画像 + 中央の文字"],
  ["2", "シーン2: 中央の別の文字(太字/斜体)"],
  ["3", "シーン3: 見出し+説明(1ページ目)"],
  ["4", "シーン4: 見出し+説明(2ページ目)"],
  ["5", "シーン5: 見出し+説明(3ページ目)"],
  ["6", "シーン6: サイト埋め込み + リンク"],
  ["7", "シーン7: 見出し + 説明 + 移動ボタン"],
];

export const FIELDS = [
  { g: "いま表示するシーン", key: "scene", label: "表示中のシーン", type: "select", options: SCENES, default: "1" },

  { g: "全体", key: "title",    label: "タブに出るサイト名", type: "text",     default: "ひつじのおうち" },
  { key: "accent",   label: "テーマカラー(ボタン・リンク)", type: "color",    default: "#7cb98b" },
  { key: "noticeOn", label: "上部のお知らせを表示",         type: "checkbox", default: false },
  { key: "notice",   label: "お知らせ文",                   type: "text",     default: "" },

  { g: "シーン1", key: "s1Bg",     label: "背景画像のURL(例: images/bg.jpg)", type: "text", default: "" },
  { key: "s1Text",   label: "中央の文字",   type: "textarea", default: "ようこそ" },
  { key: "s1Bold",   label: "太字",         type: "checkbox", default: true },
  { key: "s1Italic", label: "斜体",         type: "checkbox", default: false },

  { g: "シーン2", key: "s2Bg",     label: "背景画像のURL(空欄ならシーン1と同じ)", type: "text", default: "" },
  { key: "s2Text",   label: "中央の文字",   type: "textarea", default: "もうすぐ始まります" },
  { key: "s2Bold",   label: "太字",         type: "checkbox", default: false },
  { key: "s2Italic", label: "斜体",         type: "checkbox", default: false },

  { g: "シーン3: 見出し+説明(1ページ目)", key: "s3Title1", label: "大見出し", type: "text",     default: "見出し1" },
  { key: "s3Desc1",  label: "小さい説明",   type: "textarea", default: "ここに説明が入ります。" },
  { g: "シーン4: 見出し+説明(2ページ目)", key: "s3Title2", label: "大見出し", type: "text",     default: "見出し2" },
  { key: "s3Desc2",  label: "小さい説明",   type: "textarea", default: "ここに説明が入ります。" },
  { g: "シーン5: 見出し+説明(3ページ目)", key: "s3Title3", label: "大見出し", type: "text",     default: "見出し3" },
  { key: "s3Desc3",  label: "小さい説明",   type: "textarea", default: "ここに説明が入ります。" },

  { g: "シーン6: サイト埋め込み", key: "s4Embed",    label: "埋め込むサイトのURL(YouTubeも可)", type: "text", default: "" },
  { key: "s4LinkText", label: "下のリンクの文字", type: "text", default: "このサイトを開く ↗" },

  { g: "シーン7: 移動ボタン", key: "s5Title",  label: "大見出し",       type: "text",     default: "おしらせ" },
  { key: "s5Desc",   label: "説明",           type: "textarea", default: "ここに説明が入ります。" },
  { key: "s5BtnText",label: "ボタンの文字",   type: "text",     default: "サイトに移動" },
  { key: "s5BtnUrl", label: "ボタンの移動先URL", type: "text",  default: "" },
];
