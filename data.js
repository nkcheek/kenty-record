// ============================================================
//  毎週の追加のしかた
//   1. 文字起こしを「メモ帳」に貼り付け、txt フォルダに
//      「放送日.txt」（例: 20261010.txt）で保存する（文字コードは UTF-8）
//   2. 音声ファイルを audio フォルダに入れる（例: 20261010.mp3）
//   3. 下のリストの最後の } のうしろに「,」を付け、
//      その下に、次のひな形をコピーして貼り、中身を書き換える
//
//   ---- ひな形（ここから）----
//   {
//     "id": "ep80",
//     "date": "2026/10/10",
//     "episode": "第80回",
//     "title": "中島健人のエヌトワ",
//     "audio": "audio/20261010.mp3",
//     "transcript": "txt/20261010.txt",
//     "image": "images/20261010.jpg",   ← 省略可。省略すると images/放送日.jpg(例: images/20261010.jpg)を使う
//     "links": [
//       { "title": "公式Xポスト", "url": "ここにURL" }
//     ],
//     "terms": []
//   }
//   ---- ひな形（ここまで）----
//
//   ※ 回と回の間は「,」で区切る。いちばん最後の } のうしろには付けない。
//   ※ 「 " 」や「,」は半角で書く。
// ============================================================

const radioData = [
  {
    "id": "ep76",
    "date": "2026/09/12",
    "episode": "第76回",
    "title": "中島健人のエヌトワ",
    "audio": "audio/20260912.mp3",
    "transcript": "txt/20260912.txt",
    "links": [
      {
        "title": "公式Xポスト",
        "url": "https://x.com/ntowa78MHz/status/2098703160995160331?s=20"
      }
    ],
    "terms": []
  },
  {
    "id": "ep77",
    "date": "2026/09/19",
    "episode": "第77回",
    "title": "中島健人のエヌトワ",
    "audio": "audio/20260919.mp3",
    "transcript": "txt/20260919.txt",
    "links": [
      {
        "title": "公式Xポスト",
        "url": "https://x.com/ntowa78MHz/status/2101239875949203502?s=20"
      }
    ],
    "terms": []
  },
  {
    "id": "ep78",
    "date": "2026/09/26",
    "episode": "第78回",
    "title": "中島健人のエヌトワ",
    "audio": "audio/20260926.mp3",
    "transcript": "txt/20260926.txt",
    "links": [
      {
        "title": "公式Xポスト",
        "url": "https://x.com/ntowa78MHz/status/2103776591264551074?s=20"
      }
    ],
    "terms": []
  },
  {
    "id": "ep79",
    "date": "2026/10/03",
    "episode": "第79回",
    "title": "中島健人のエヌトワ",
    "audio": "audio/20261003.mp3",
    "transcript": "txt/20261003.txt",
    "links": [
      {
        "title": "公式Xポスト",
        "url": "https://x.com/ntowa78MHz/status/2106313306483109998?s=20"
      }
    ],
    "terms": []
  },
  {
    "id": "ep80",
    "date": "2026/10/10",
    "episode": "第80回",
    "title": "中島健人のエヌトワ",
    "audio": "audio/20261010.mp3",
    "transcript": "txt/20261010.txt",
    "image": "images/20261010.jpg", 
    "links": [
      {
        "title": "公式Xポスト",
        "url": "https://x.com/ntowa78MHz/status/2108851928197423557?s=20" 
        }
        ],
        "terms": []
  },
  {
    "id": "ep81",
    "date": "2026/10/17",
    "episode": "第81回",
    "title": "中島健人のエヌトワ",
    "links": [
      {
        "title": "公式で聴く（Apple Podcast）",
        "url": "https://podcasts.apple.com/jp/podcast/bayfm78-%E4%BA%AC%E6%88%90%E9%9B%BB%E9%89%84-presents-%E4%B8%AD%E5%B3%B6%E5%81%A5%E4%BA%BA%E3%81%AE%E3%82%A8%E3%83%8C%E3%83%88%E3%83%AF/id1893807048"
      }
    ],
    "terms": []
  },
  {
    "id": "ep82",
    "date": "2026/10/24",
    "episode": "第82回",
    "title": "中島健人のエヌトワ",
    "links": [
      {
        "title": "公式で聴く（Apple Podcast）",
        "url": "https://podcasts.apple.com/jp/podcast/bayfm78-%E4%BA%AC%E6%88%90%E9%9B%BB%E9%89%84-presents-%E4%B8%AD%E5%B3%B6%E5%81%A5%E4%BA%BA%E3%81%AE%E3%82%A8%E3%83%8C%E3%83%88%E3%83%AF/id1893807048"
      }
    ],
    "terms": []
  },
  {
    "id": "ep83",
    "date": "2026/10/31",
    "episode": "第83回",
    "title": "中島健人のエヌトワ",
    "links": [
      {
        "title": "公式で聴く（Apple Podcast）",
        "url": "https://podcasts.apple.com/jp/podcast/bayfm78-%E4%BA%AC%E6%88%90%E9%9B%BB%E9%89%84-presents-%E4%B8%AD%E5%B3%B6%E5%81%A5%E4%BA%BA%E3%81%AE%E3%82%A8%E3%83%8C%E3%83%88%E3%83%AF/id1893807048"
      }
    ],
    "terms": []
  },
  {
    "id": "ep84",
    "date": "2026/11/07",
    "episode": "第84回",
    "title": "中島健人のエヌトワ",
    "links": [
      {
        "title": "公式で聴く（Apple Podcast）",
        "url": "https://podcasts.apple.com/jp/podcast/bayfm78-%E4%BA%AC%E6%88%90%E9%9B%BB%E9%89%84-presents-%E4%B8%AD%E5%B3%B6%E5%81%A5%E4%BA%BA%E3%81%AE%E3%82%A8%E3%83%8C%E3%83%88%E3%83%AF/id1893807048"
      }
    ],
    "terms": []
  },
  {
    "id": "ep85",
    "date": "2026/11/14",
    "episode": "第85回",
    "title": "中島健人のエヌトワ",
    "links": [
      {
        "title": "公式で聴く（Apple Podcast）",
        "url": "https://podcasts.apple.com/jp/podcast/bayfm78-%E4%BA%AC%E6%88%90%E9%9B%BB%E9%89%84-presents-%E4%B8%AD%E5%B3%B6%E5%81%A5%E4%BA%BA%E3%81%AE%E3%82%A8%E3%83%8C%E3%83%88%E3%83%AF/id1893807048"
      }
    ],
    "terms": []
  },
  {
    "id": "ep86",
    "date": "2026/11/21",
    "episode": "第86回",
    "title": "中島健人のエヌトワ",
    "links": [
      {
        "title": "公式で聴く（Apple Podcast）",
        "url": "https://podcasts.apple.com/jp/podcast/bayfm78-%E4%BA%AC%E6%88%90%E9%9B%BB%E9%89%84-presents-%E4%B8%AD%E5%B3%B6%E5%81%A5%E4%BA%BA%E3%81%AE%E3%82%A8%E3%83%8C%E3%83%88%E3%83%AF/id1893807048"
      }
    ],
    "terms": []
  },
  {
    "id": "ep87",
    "date": "2026/11/28",
    "episode": "第87回",
    "title": "中島健人のエヌトワ",
    "links": [
      {
        "title": "公式で聴く（Apple Podcast）",
        "url": "https://podcasts.apple.com/jp/podcast/bayfm78-%E4%BA%AC%E6%88%90%E9%9B%BB%E9%89%84-presents-%E4%B8%AD%E5%B3%B6%E5%81%A5%E4%BA%BA%E3%81%AE%E3%82%A8%E3%83%8C%E3%83%88%E3%83%AF/id1893807048"
      }
    ],
    "terms": []
  },
  {
    "id": "ep88",
    "date": "2026/12/05",
    "episode": "第88回",
    "title": "中島健人のエヌトワ",
    "links": [
      {
        "title": "公式で聴く（Apple Podcast）",
        "url": "https://podcasts.apple.com/jp/podcast/2026%E5%B9%B412%E6%9C%885%E6%97%A5-%E5%9C%9F-%E4%BA%AC%E6%88%90%E9%9B%BB%E9%89%84-presents-%E4%B8%AD%E5%B3%B6%E5%81%A5%E4%BA%BA%E3%81%AE%E3%82%A8%E3%83%8C%E3%83%88%E3%83%AF/id1893807048?i=1000807173429"
      }
    ],
    "terms": []
  }
];
