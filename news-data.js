// ============================================================
//  Newsの記録(新しい順に自動で並びます)
//   ・公式サイト(https://www.nakajimakento.com/news/)のNewsを、記録として残すデータです
//   ・書くのは「日付」「種類」「タイトル」「リンク先」だけ。本文や画像は写しません
//   ・新しいNewsは、{ } を1つコピーして、いちばん上に足します
//     (前の { } のうしろに「,」を付ける。いちばん最後のうしろには付けない)
//   ・タイトルの中に「"」を使うときは、「\"」のように、前に「\」を付けます
//   ・トップページには新しい3件が出て、すべての記録は news.html で見られます
// ============================================================
const newsData = [
  { "date": "2026/12/23", "category": "Media", "title": "ブルガリ ホテル 東京「トンボラ」特別映像 本編公開（Instagram）", "url": "https://www.sankei.com/pressrelease/prtimes/JIBJO7HFXRPUBH3F6QZX2QHYDE/" },
  { "date": "2026/12/23", "category": "Release", "title": "2027年新プロジェクト「KENTY LIPS by KENTY FRAGRANCE」始動発表（詳細は2027年夏頃まで）", "url": "https://www.sanspo.com/article/20261223-X4RZP2OHBVPSDJTSZQKHEYVUPU/" },
  { "date": "2026/12/21", "category": "Media", "title": "メディア情報更新（MYOJO 2月号）", "url": "https://www.nakajimakento.com/news/" },
  { "date": "2026/12/17", "category": "Media", "title": "メディア情報更新（CUT 1月号）", "url": "https://www.sonymusic.co.jp/artist/KentoNakajima/info/589454" },
  { "date": "2026/12/17", "category": "Media", "title": "メディア情報更新（Eye-Ai+ Vol.22）", "url": "https://www.nakajimakento.com/news/" },
  { "date": "2026/12/15", "category": "Media", "title": "ViVi国宝級イケメンランキング ADULT部門1位・殿堂入り", "url": "https://mdpr.jp/news/detail/4894369" },
  { "date": "2026/12/14", "category": "Release", "title": "主演映画「ラブ≠コメディ」2027年2月10日 Blu-ray/DVD発売決定", "url": "https://www.nakajimakento.com/news/" },
  { "date": "2026/12/14", "category": "Event", "title": "4th Single『超☆HENSHIN』発売記念 タワーレコード アーティストフォトポスター期間限定掲出決定", "url": "https://www.nakajimakento.com/news/detail/?id=589270" },
  { "date": "2026/12/08", "category": "Release", "title": "KENTY FRAGRANCE 第4弾〈冬〉12月24日発売決定・POP UP開催", "url": "https://www.okinawatimes.co.jp/articles/-/1983704" },
  { "date": "2026/12/08", "category": "Goods", "title": "ファミクラストア新商品「Holiday Greeting Collection 2026-2027」販売決定", "url": "https://www.nakajimakento.com/news/" },
  { "date": "2026/12/08", "category": "Goods", "title": "新写真 12月16日より販売決定", "url": "https://www.nakajimakento.com/news/" },
  { "date": "2026/12/03", "category": "Release", "title": "「クリスマスChu」12月4日先行配信決定", "url": "https://www.billboard-japan.com/d_news/detail/168045/2" },
  { "date": "2026/12/01", "category": "Event", "title": "COUNTDOWN CONCERT 2026-2027 会員チケット情報", "url": "https://www.nakajimakento.com/news/" },
  { "date": "2026/11/29", "category": "Event", "title": "COUNTDOWN CONCERT 2026-2027 公演スケジュール決定", "url": "https://www.nakajimakento.com/news/" },
  { "date": "2026/11/01", "category": "Release", "title": "最新曲「超☆HENSHIN」先行配信11/13決定・シングル収録内容公開", "url": "https://www.nakajimakento.com/news/detail/?id=588171" },
  { "date": "2026/10/30", "category": "Release", "title": "SB19「GENTO with Kento Nakajima」配信スタート", "url": "https://www.sonymusic.co.jp/artist/SB19/info/588122" },
  { "date": "2026/10/19", "category": "Release", "title": "中島健人 Live Blu-ray & DVD『\"IDOL1ST 中島健人\" LIVE TOUR 2026』1/20(水)発売決定！", "url": "https://www.nakajimakento.com/news/" },
  { "date": "2026/10/19", "category": "Release", "title": "中島健人 4thシングル「超☆HENSHIN」12/16(水)発売決定！", "url": "https://www.nakajimakento.com/news/" },
  { "date": "2026/09/25", "category": "Media", "title": "メディア情報更新（ON VOICE Vol.5）", "url": "https://www.nakajimakento.com/news/" }
];
