// ============================================================
//  YouTube ページの内容(上から順に表示されます)
//  ・新しい動画は、自動で足されます(数時間おきに、YouTubeの更新情報を見ています)
//  ・すでにある動画の title / comment は、手で直してかまいません(自動では上書きされません)
//  ・表示したくない動画は、{ } ごと消してください(新しい動画のうち、更新情報に残っているあいだは
//    また自動で足されることがあります)
//  ・url には、YouTubeの動画ページのURLをそのまま貼る(サムネイルは、ここから自動で取ります)
// ============================================================
const youtubeChannel = "https://www.youtube.com/@n_kento_official/videos";

const youtubeData = [
  {
    "date": "2026/12/20",
    "title": "中島健人『超☆HENSHIN』ファンコール動画☆",
    "comment": "12/16(水)発売4thシングル『超☆HENSHIN』ファンコール講座を開催！\n\n■「超☆HENSHIN」配信中\nhttps://KentoNakajima.lnk.to/CHOUHENSHIN\n\n■「超☆HENSHIN」Music Video\nhttps://youtu.be/7qiOPfB_kCM\n\nN's Performers\nKoji\nShiryu\nSolomon\nYastaka\n\n■「クリスマスChu」配信中\nhttps://KentoNakajima.lnk.to/ChristmasChu\n\n■「クリスマスChu」Song Clip\nhttps://youtu.be/mDJNIP6h6jw\n\n【中島健人公式HP】\nhttps://www.nakajimakento.com/\n【中島健人公式Instagram】https://www.instagram.com/kento.nakajima_313\n【中島健人公式X】https://x.com/KENTO_Team_N\n【中島健人 Official YouTube】　https://www.youtube.com/@n_kento_official\n【中島健人公式TikTok】　https://www.tiktok.com/@kento_nakajima313\n\n#中島健人 #超HENSHIN",
    "url": "https://www.youtube.com/watch?v=3LUzUZqLrvM"
  },
  {
    "date": "2026/12/20",
    "title": "#中島健人 最新曲「超⭐HENSHIN」MV公開中⭐ぜひご覧ください˚₊·—̳͟͞͞❤️‍🔥⟢🪐 #超HENSHIN",
    "comment": "",
    "url": "https://www.youtube.com/watch?v=s8BPjA7kH58"
  },
  {
    "date": "2026/12/20",
    "title": "#KEYTOLIT #岩﨑大昇 さんと #超HENSHIN 💫💫#中島健人 @key_to_lit_official",
    "comment": "",
    "url": "https://www.youtube.com/watch?v=rSA8qZ1XSLQ"
  },
  {
    "date": "2026/12/18",
    "title": "#中島健人 最新曲「超⭐HENSHIN」MV公開中⭐ぜひご覧ください˚₊·—̳͟͞͞❤️‍🔥⟢🪐 #超HENSHIN",
    "comment": "",
    "url": "https://www.youtube.com/watch?v=Yu3sEpgBp0s"
  },
  {
    "date": "2026/12/18",
    "title": "#中島健人 「#最初はキュン」🔔🎄❤️ #CDTVライブライブ",
    "comment": "",
    "url": "https://www.youtube.com/watch?v=ywVhUKuB_aA"
  },
  {
    "date": "2026/12/17",
    "title": "#BOYNEXTDOOR #JEAHYUN さんと#超HENSHIN 🤍🖤  @boynextdoor_official",
    "comment": "",
    "url": "https://www.youtube.com/watch?v=e5Oj4o8Xe4M"
  },
  {
    "date": "2026/12/15",
    "title": "#中島健人 最新曲「超⭐HENSHIN」MV公開中⭐ぜひご覧ください˚₊·—̳͟͞͞❤️‍🔥⟢🪐 #超HENSHIN",
    "comment": "",
    "url": "https://www.youtube.com/watch?v=AMzo7hm7NB8"
  },
  {
    "date": "2026/12/12",
    "title": "#中島健人 最新曲「超⭐HENSHIN」MV公開中⭐ぜひご覧ください˚₊·—̳͟͞͞❤️‍🔥⟢🪐 #超HENSHIN",
    "comment": "",
    "url": "https://www.youtube.com/watch?v=l_1ccAsW7Kk"
  },
  {
    "date": "2026/12/12",
    "title": "#クリスマスChu 先行配信スタート❄️♡｡༝ぜひこの冬何度でもお聴きください🤍 #中島健人",
    "comment": "",
    "url": "https://www.youtube.com/watch?v=Bvz8ux7DksE"
  },
  {
    "date": "2026/12/11",
    "title": "#中島健人 最新曲「超⭐HENSHIN」MV公開中⭐ぜひご覧ください˚₊·—̳͟͞͞❤️‍🔥⟢🪐 #超HENSHIN",
    "comment": "",
    "url": "https://www.youtube.com/watch?v=TxgAcRfqr-0"
  },
  {
    "date": "2026/12/11",
    "title": "中島健人『超☆HENSHIN』超☆Dance Performance Video",
    "comment": "中島健人『超☆HENSHIN』超☆Dance Performance Videoを公開！\n\n■「超☆HENSHIN」配信中\nhttps://KentoNakajima.lnk.to/CHOUHENSHIN\n\n■「超☆HENSHIN」Music Video\nhttps://youtu.be/7qiOPfB_kCM\n\n■「クリスマスChu」配信中\nhttps://KentoNakajima.lnk.to/ChristmasChu\n\n■「クリスマスChu」Song Clip\nhttps://youtu.be/mDJNIP6h6jw\n\n■4thシングル「超☆HENSHIN」\n発売日：2026年12月16日(水)\nhttps://kentonakajima.lnk.to/CHO_HENSHIN_PKG\nケンティーが愛のヒーローに超変身！\n無限大のアイドルパワーで、明日を生きる元気と勇気を届けます！\n愛と勇気で宇宙を照らす、予測不能のハイテンション・ポップチューン、ぜひお楽しみに！\n\n【商品概要】\n■初回限定盤A［BD／DVD］\n価格：￥2,750(tax in)\n品番：SECN52-53/54-55\n\nTrack List –\n1. 超☆HENSHIN\n（作詞：Nana Moroboshi (SUPA LOVE) / Kento Nakajima 作曲：Nana Moroboshi (SUPA LOVE) 編曲：Nana Moroboshi (SUPA LOVE) / Takuma Sogi (SUPA LOVE) / Takuya Watanabe\n2. クリスマスChu\n（作詞・作曲：Kento Nakajima 編曲：Nobuhiro Tahara）\n3. 逆恍\n（作詞 ・作曲：Sean Oshima 編曲：Takuya Watanabe）\n \nBD／DVD -\n・「超☆HEN…",
    "url": "https://www.youtube.com/watch?v=eBizKxj6VmA"
  },
  {
    "date": "2026/12/10",
    "title": "#中島健人 最新曲「超⭐HENSHIN」MV公開中⭐ぜひご覧ください˚₊·—̳͟͞͞❤️‍🔥⟢🪐 #超HENSHIN",
    "comment": "",
    "url": "https://www.youtube.com/watch?v=UTqH1T9DqKc"
  },
  {
    "date": "2026/12/10",
    "title": "#中島健人 最新曲「超⭐HENSHIN」MV公開中⭐ぜひご覧ください˚₊·—̳͟͞͞❤️‍🔥⟢🪐 #超HENSHIN",
    "comment": "",
    "url": "https://www.youtube.com/watch?v=j7S-LM3ZCrI"
  },
  {
    "date": "2026/12/09",
    "title": "#クリスマスChu 先行配信スタート❄️♡｡༝ぜひこの冬何度でもお聴きください🤍#中島健人",
    "comment": "",
    "url": "https://www.youtube.com/watch?v=EzD1wIJwmtw"
  },
  {
    "date": "2026/12/06",
    "title": "中島健人 4thシングル『超☆HENSHIN』Music Teaser",
    "comment": "12/16(水)発売の4thシングル「超☆HENSHIN」全曲を先行して一部公開！\n\n■「超☆HENSHIN」配信中\nhttps://KentoNakajima.lnk.to/CHOUHENSHIN\n\n■「超☆HENSHIN」Music Video\nhttps://youtu.be/7qiOPfB_kCM\n\n■4thシングル「超☆HENSHIN」\n発売日：2026年12月16日(水)\nhttps://kentonakajima.lnk.to/CHO_HENSHIN_PKG\nケンティーが愛のヒーローに超変身！\n無限大のアイドルパワーで、明日を生きる元気と勇気を届けます！\n愛と勇気で宇宙を照らす、予測不能のハイテンション・ポップチューン、ぜひお楽しみに！\n\n【商品概要】\n■初回限定盤A［BD／DVD］\n価格：￥2,750(tax in)\n品番：SECN52-53/54-55\n\nTrack List –\n1. 超☆HENSHIN\n（作詞：Nana Moroboshi (SUPA LOVE) / Kento Nakajima 作曲：Nana Moroboshi (SUPA LOVE) 編曲：Nana Moroboshi (SUPA LOVE) / Takuma Sogi (SUPA LOVE) / Takuya Watanabe\n2. クリスマスChu\n（作詞・作曲：Kento Nakajima 編曲：Nobuhiro Tahara）\n3. 逆恍\n（作詞 ・作曲：Sean Oshima 編曲：Takuya Watanabe）\n \nBD／DVD -\n・「超☆HENSHIN」MUSIC VIDEO\n・「超☆HENSHIN」MUSIC VIDEO MAKING SCENE\n※BDとDVDの内容は同一となります。\n \n封入特典物 –\n・Photo Book 32P\n・三方背ケース付\n・Nカ…",
    "url": "https://www.youtube.com/watch?v=83goOuWCtV8"
  },
  {
    "date": "2026/12/05",
    "title": "#クリスマスChu 先行配信スタート❄️♡｡༝ぜひこの冬何度でもお聴きください🤍#中島健人",
    "comment": "",
    "url": "https://www.youtube.com/watch?v=IHxfGuU8yBs"
  },
  {
    "date": "2026/12/04",
    "title": "中島健人「クリスマスChu」-Song Clip-",
    "comment": "4thシングル『超☆HENSHIN』カップリング曲「クリスマスChu」の先行配信を記念してSong Clipを公開しました！\n\n中島健人自身が作詞作曲を務めた\nきらめく冬の街をまっすぐな恋心で甘く彩る、とびきりのロマンティックラブソングです！\n\nぜひ何度もお楽しみください！\n\n■「クリスマスChu」配信\nhttps://KentoNakajima.lnk.to/ChristmasChu\n\n■「超☆HENSHIN」配信\nhttps://KentoNakajima.lnk.to/CHOUHENSHIN\n\n■「超☆HENSHIN」Music Video\nhttps://youtu.be/7qiOPfB_kCM\n\n【商品概要】\n■初回限定盤A［BD／DVD］\n価格：￥2,750(tax in)\n品番：SECN52-53/54-55\n\nTrack List –\n1. 超☆HENSHIN\n（作詞：Nana Moroboshi (SUPA LOVE) / Kento Nakajima 作曲：Nana Moroboshi (SUPA LOVE) 編曲：Nana Moroboshi (SUPA LOVE) / Takuma Sogi (SUPA LOVE) / Takuya Watanabe\n2. クリスマスChu\n（作詞・作曲：Kento Nakajima 編曲：Nobuhiro Tahara）\n3. 逆恍\n（作詞 ・作曲：Sean Oshima 編曲：Takuya Watanabe）\n \nBD／DVD -\n・「超☆HENSHIN」MUSIC VIDEO\n・「超☆HENSHIN」MUSIC VIDEO MAKING SCENE\n※BDとDVDの内容は同一となります。\n \n封入特典物 –\n・Photo Book 32P\n・三方背ケース付\n・Nカード1種\n・特典応募用シリアルナンバー\n \n■初…",
    "url": "https://www.youtube.com/watch?v=mDJNIP6h6jw"
  },
  {
    "date": "2026/12/03",
    "title": "#なにわ男子 #西畑大吾 さんと #超HENSHIN ❤️‍🔥#中島健人",
    "comment": "",
    "url": "https://www.youtube.com/watch?v=dM7NKAvTuF8"
  },
  {
    "date": "2026/11/25",
    "title": "ヒーローケンティー(アイドライダー星)のお仕事setlog☆ #中島健人 #超HENSHIN",
    "comment": "",
    "url": "https://www.youtube.com/watch?v=5iZwzVOv2v4"
  },
  {
    "date": "2026/11/22",
    "title": "#中島健人 最新曲「超⭐HENSHIN」MV公開中⭐ぜひご覧ください˚₊·—̳͟͞͞❤️‍🔥⟢🪐 #超HENSHIN",
    "comment": "",
    "url": "https://www.youtube.com/watch?v=uKvF-bg_LeI"
  },
  {
    "date": "2026/11/22",
    "title": "#中島健人 最新曲「超⭐HENSHIN」MV公開中⭐ぜひご覧ください˚₊·—̳͟͞͞❤️‍🔥⟢🪐 #超HENSHIN",
    "comment": "",
    "url": "https://www.youtube.com/watch?v=HTz-bRecdQU"
  },
  {
    "date": "2026/11/21",
    "title": "#中島健人 最新曲「超⭐HENSHIN」MV公開中⭐ぜひご覧ください˚₊·—̳͟͞͞❤️‍🔥⟢🪐 #超HENSHIN",
    "comment": "",
    "url": "https://www.youtube.com/watch?v=6p0JmMFfrhE"
  },
  {
    "date": "2026/11/21",
    "title": "#中島健人 最新曲「超⭐HENSHIN」MV公開中⭐ぜひご覧ください˚₊·—̳͟͞͞❤️‍🔥⟢🪐 #超HENSHIN",
    "comment": "",
    "url": "https://www.youtube.com/watch?v=A7VK1ZBh44I"
  },
  {
    "date": "2026/11/16",
    "title": "#中島健人 4thシングル「超☆HENSHIN」超☆ケンティー降臨編（15秒 Ver）",
    "comment": "",
    "url": "https://www.youtube.com/watch?v=gBeazGrjwSg"
  },
  {
    "date": "2026/11/16",
    "title": "中島健人4thシングル「超☆HENSHIN」超☆ケンティー降臨編（15秒 Ver）",
    "comment": "中島健人4thシングル「超☆HENSHIN」超☆ケンティー降臨編（15秒 Ver）を公開！\n\n■最新曲「超☆HENSHIN」配信\nhttps://kentonakajima.lnk.to/CHOUHENSHIN\n\n■「超☆HENSHIN」Music Video\nhttps://youtu.be/7qiOPfB_kCM\n\n■4thシングル「超☆HENSHIN」\n発売日：2026年12月16日(水)\nhttps://kentonakajima.lnk.to/CHO_HENSHIN_PKG\n\nケンティーが愛のヒーローに超変身！\n無限大のアイドルパワーで、明日を生きる元気と勇気を届けます！\n愛と勇気で宇宙を照らす、予測不能のハイテンション・ポップチューン、ぜひお楽しみに！\n\n【商品概要】\n■初回限定盤A［BD／DVD］\n価格：￥2,750(tax in)\n品番：SECN52-53/54-55\n\n- Track List –\n1. 超☆HENSHIN\n（作詞：Nana Moroboshi (SUPA LOVE) / Kento Nakajima 作曲：Nana Moroboshi (SUPA LOVE) 編曲：Nana Moroboshi (SUPA LOVE) / Takuma Sogi (SUPA LOVE) / Takuya Watanabe\n2. クリスマスChu\n（作詞・作曲：Kento Nakajima 編曲：Nobuhiro Tahara）\n3. 逆恍\n（作詞 ・作曲：Sean Oshima 編曲：Takuya Watanabe）\n \n- BD／DVD -\n・「超☆HENSHIN」MUSIC VIDEO\n・「超☆HENSHIN」MUSIC VIDEO MAKING SCENE\n※BDとDVDの内容は同一となります。\n \n- 封入特典物 –\n・Photo Book 32P…",
    "url": "https://www.youtube.com/watch?v=kmSBUuD90FE"
  },
  {
    "date": "2026/11/16",
    "title": "中島健人4thシングル「超☆HENSHIN」超☆ケンティー降臨編（30秒 Ver）",
    "comment": "中島健人4thシングル「超☆HENSHIN」超☆ケンティー降臨編（30秒 Ver）を公開！\n\n■最新曲「超☆HENSHIN」配信\nhttps://kentonakajima.lnk.to/CHOUHENSHIN\n\n■「超☆HENSHIN」Music Video\nhttps://youtu.be/7qiOPfB_kCM\n\n■4thシングル「超☆HENSHIN」\n発売日：2026年12月16日(水)\nhttps://kentonakajima.lnk.to/CHO_HENSHIN_PKG\n\nケンティーが愛のヒーローに超変身！\n無限大のアイドルパワーで、明日を生きる元気と勇気を届けます！\n愛と勇気で宇宙を照らす、予測不能のハイテンション・ポップチューン、ぜひお楽しみに！\n\n【商品概要】\n■初回限定盤A［BD／DVD］\n価格：￥2,750(tax in)\n品番：SECN52-53/54-55\n\n- Track List –\n1. 超☆HENSHIN\n（作詞：Nana Moroboshi (SUPA LOVE) / Kento Nakajima 作曲：Nana Moroboshi (SUPA LOVE) 編曲：Nana Moroboshi (SUPA LOVE) / Takuma Sogi (SUPA LOVE) / Takuya Watanabe\n2. クリスマスChu\n（作詞・作曲：Kento Nakajima 編曲：Nobuhiro Tahara）\n3. 逆恍\n（作詞 ・作曲：Sean Oshima 編曲：Takuya Watanabe）\n \n- BD／DVD -\n・「超☆HENSHIN」MUSIC VIDEO\n・「超☆HENSHIN」MUSIC VIDEO MAKING SCENE\n※BDとDVDの内容は同一となります。\n \n- 封入特典物 –\n・Photo Book 32P…",
    "url": "https://www.youtube.com/watch?v=uvIqqMiLa4U"
  },
  {
    "date": "2026/11/16",
    "title": "#中島健人 4thシングル「超☆HENSHIN」超☆ケンティー降臨編（30秒 Ver）",
    "comment": "",
    "url": "https://www.youtube.com/watch?v=omxKbtlQW20"
  },
  {
    "date": "2026/11/13",
    "title": "4thシングル表題曲「超☆HENSHIN」Music Video公開中˚₊·—̳͟͞❤️‍🔥⟢🪐",
    "comment": "",
    "url": "https://www.youtube.com/watch?v=09qb1fVfVj0"
  },
  {
    "date": "2026/11/13",
    "title": "#中島健人「超☆HENSHIN」Music Video公開中❤️‍🔥　ぜひ何度でもご覧ください！🪐 #超HENSHIN",
    "comment": "",
    "url": "https://www.youtube.com/watch?v=xL_-fIebSM0"
  },
  {
    "date": "2026/11/13",
    "title": "#中島健人「超☆HENSHIN」Music Video公開中˚₊·—̳͟͞❤️‍🔥⟢ #超HENSHIN",
    "comment": "",
    "url": "https://www.youtube.com/watch?v=UqODPY3JOkc"
  },
  {
    "date": "2026/11/12",
    "title": "中島健人「超☆HENSHIN」Music Video",
    "comment": "中島健人4thシングル「超☆HENSHIN」のMusic Videoを公開˚₊·—̳͟͞❤️‍🔥⟢\n\nケンティーが愛のヒーローに超変身！\n無限大のアイドルパワーで、明日を生きる元気と勇気を届けます！\n愛と勇気で宇宙を照らす、予測不能のハイテンション・ポップチューン、ぜひお楽しみに！\n\n■最新曲「超☆HENSHIN」配信\nKentoNakajima.lnk.to/CHOUHENSHIN\n\n■4thシングル「超☆HENSHIN」\n発売日：2026年12月16日(水)\nhttps://kentonakajima.lnk.to/CHO_HENSHIN_PKG\n\nLyrics：Nana Moroboshi (SUPA LOVE) / Kento Nakajima\nMusic：Nana Moroboshi (SUPA LOVE)\nArrangement：Nana Moroboshi (SUPA LOVE) / Takuma Sogi (SUPA LOVE) / Takuya Watanabe\n\nChoreographer : Macoto(RHT.)\nChoreographer Management : NEiGHBOR FLOW\nDancer : KOSEI/RYOSUKE/Ryona/YURIA\n\nDirector : Yichuan Wang (maxila)\n\nDirector of Photography : Kohta Kimura\n1st Camera Assistant : Ikeo Rintaro\n2nd Camera Assistant : Kitada Shi\nGrip：Naoki Tanigawa / Yuto Tamura / Haruna Eto\nLighting Director : Sota Sugiyama\nLighting Assistant : …",
    "url": "https://www.youtube.com/watch?v=7qiOPfB_kCM"
  },
  {
    "date": "2026/11/01",
    "title": "#中島健人 4th Single「超☆HENSHIN」 11.13(Fri)先行配信決定!!収録内容も公開!!#超HENSHIN",
    "comment": "",
    "url": "https://www.youtube.com/watch?v=Rn_C9gqvm7E"
  },
  {
    "date": "2026/10/29",
    "title": "耳を澄ましてソウルの脈動を聞いてみた",
    "comment": "撮影協力：韓国観光公社\nhttps://japanese.visitkorea.or.kr/svc/contents/contentsView.do?menuSn=654&vcontsId=1591332\n\n\n台北、バンコク、そしてソウルへ。\nアジアツアーの最終日。\n\nU:nity のみんな、本当にありがとう\n\n------------------------------------\n\n■4thシングル「超☆HENSHIN」\n発売日：2026年12月1日(水)\nhttps://kentonakajima.lnk.to/CHO_HENSHIN_PKG\n\n■中島健人 Live Blu-ray & DVD\n『\"IDOL1ST 中島健人\" LIVE TOUR 2026 』\n発売日：2027年1月20日(水)\nhttps://kentonakajima.lnk.to/IDOL1ST_KentoNakajima_LIVETOUR2026_PKG\n\n------------------------------------\n\n【中島健人公式HP】\nhttps://www.nakajimakento.com/\n【中島健人公式Instagram】https://www.instagram.com/kento.nakajima_313\n【中島健人公式X】https://x.com/KENTO_Team_N\n【中島健人 Official YouTube】　https://www.youtube.com/@n_kento_official\n【中島健人公式TikTok】　https://www.tiktok.com/@kento_nakajima313",
    "url": "https://www.youtube.com/watch?v=ahnzkY-aYsk"
  },
  {
    "date": "2026/10/27",
    "title": "#中島健人 4th Single「超☆HENSHIN」2026.12.16 (Wed) Release!! #超HENSHIN",
    "comment": "",
    "url": "https://www.youtube.com/watch?v=QxfMPqkPIH0"
  },
  {
    "date": "2026/10/26",
    "title": "「最初はキュン！」KENTO with SB19 🌟#SB19 #SUMMERSONIC #中島健人 #最初はキュン",
    "comment": "",
    "url": "https://www.youtube.com/watch?v=Zp8n6oNTz-I"
  },
  {
    "date": "2026/10/14",
    "title": "【#中島健人】📢 ASIA TOURソウル公演 見逃し配信は10/16(金)まで‼️ 初披露した #Frequency を一部お届け🖤",
    "comment": "ASIA密着ドキュメントも絶賛配信中🎥\nhttps://hulu.jp/static/idol1st-kenty-asia-tour-2026/streaming/index.html\n\n#中島健人\n#KentoNakajima",
    "url": "https://www.youtube.com/watch?v=xXl3Wp7GKBw"
  },
  {
    "date": "2026/10/12",
    "title": "Kento Nakajima – Seoul Recap | IDOL1ST Asia Tour 2026 #KentoNakajima #中島健人 #Kenty",
    "comment": "",
    "url": "https://www.youtube.com/watch?v=sAVN3z-5NNE"
  },
  {
    "date": "2026/10/11",
    "title": "中島健人「Frequency」Dance Practice Video",
    "comment": "中島健人アジアツアー「\"\"IDOL1ST KENTY\"\" ASIA TOUR 2026」で初披露した「Frequency」のDance Practiceをソウルで撮影！\n\n「\"\"IDOL1ST KENTY\"\" ASIA TOUR 2026」の見逃しは10/16(金)までHuluにて配信！\nドキュメント番組も配信中！\nhttps://www.hulu.jp/static/idol1st-kenty-asia-tour-2026/streaming/index.html\n\n■中島健人 2nd アルバム『IDOL1ST』\nNO1アイドルとしてのプライドとともに人生を歩んできた中島健人が、\nアイドルを様々な視点から解釈した最上級の楽曲集を届けます。\n中島健人が送る至高のアイドルエンタテインメント作品、ぜひお楽しみに！\nhttps://kentonakajima.lnk.to/IDOL1STSpecialEdition\n\n■3rdシングル「鬼事 / Fiction Love」\nソロ初の両A面シングルとなる3rdシングル「鬼事 / Fiction Love」をリリース。 \n「鬼事」はTVアニメ「逃げ上手の若君」第二期オープニングテーマソング、\n「Fiction Love」は中島健人主演映画「ラブ≠コメディ」の主題歌となっています！\nぜひお楽しみください！\nhttps://kentonakajima.lnk.to/ONIGOTO_FictionLove_SE\n\n【中島健人公式HP】\nhttps://www.nakajimakento.com/\n【中島健人公式Instagram】https://www.instagram.com/kento.nakajima_313\n【中島健人公式X】https://x.com/KENTO_Team_N\n【中島健人 Official YouTube】　ht…",
    "url": "https://www.youtube.com/watch?v=KKvFlZ1PGEw"
  },
  {
    "date": "2026/10/10",
    "title": "「#Frequency」from 2nd Album『IDOL1ST』in Seoul🔊✧˚₊‧#中島健人 #KentoNakajima #Kenty",
    "comment": "",
    "url": "https://www.youtube.com/watch?v=VqZzHmpv4IE"
  },
  {
    "date": "2026/10/10",
    "title": "【#中島健人】ASIA TOURソウル公演が本日よりHuluにて配信スタート🎥 3000年前の魂を受け継ぎし #IDOL1ST の召喚を見逃すな🔥",
    "comment": "ASIA密着ドキュメントも、エピソード2話まで配信中☀\nhttps://hulu.jp/static/idol1st-kenty-asia-tour-2026/streaming/index.html\n\n#中島健人\n#KentoNakajima",
    "url": "https://www.youtube.com/watch?v=FtwhjxB4wpU"
  },
  {
    "date": "2026/10/09",
    "title": "#中島健人 #最初はキュン in Taipei🏮 #KentoNakajima #Kenty",
    "comment": "",
    "url": "https://www.youtube.com/watch?v=dyC6Ti5lW9k"
  },
  {
    "date": "2026/10/07",
    "title": "【#中島健人】ASIATOUR ソウル公演が10/10(土)よりHuluにて見逃し配信決定!!📢 #本音と建前 #KentoNakajima",
    "comment": "大歓声を浴びた新衣装でのパフォーマンスを一部お届け！\nASIAドキュメント番組も配信中🎥\n\nhttps://www.hulu.jp/static/idol1st-kenty-asia-tour-2026/streaming/index.html",
    "url": "https://www.youtube.com/watch?v=ThdPQcvVaOU"
  },
  {
    "date": "2026/10/07",
    "title": "【爆食】アジアツアー台北の夜",
    "comment": "U:nityとの出会いも美味しいご飯との巡り合わせも良い思い出。\n\nありがとうU:nity Taipei",
    "url": "https://youtu.be/B0a4H1DuHLs?si=rANybXcyerMmQWJX"
  },
  {
    "date": "2026/10/06",
    "title": "#中島健人 初のアジアツアーが無事終了しました✨ これからも世界へ #Kenty の音楽ををお届けしていきます🎁! #KentoNakajima #IDOL1ST #最初はキュン",
    "comment": "",
    "url": "https://www.youtube.com/watch?v=xrmUCuQgK1A"
  },
  {
    "date": "2026/10/04",
    "title": "#中島健人「#鬼事」Music Videoが1000万回再生を突破👹༺ˎˊ-",
    "comment": "Memory Photos を公開💐\n\nみなさんたくさんご視聴いただきありがとうございます‼\n引き続きお楽しみください！\n\n#KentoNakajima\n#逃げ上手の若君",
    "url": "https://www.youtube.com/watch?v=NvLXBXad-Gs"
  },
  {
    "date": "2026/09/15",
    "title": "【襲来⁉︎】漢江バスキング",
    "comment": "ソウル・漢江に集まってくれたU:nityと過ごした時間\n\nU:nity Seoul ありがとう。\n\n10月3. 4日オリンピックホールで",
    "url": "https://youtu.be/0sXtQ5iq-CM?si=W4eqr4fV_NrEnZTw"
  },
  {
    "date": "2026/09/13",
    "title": "Kento Nakajima – Bangkok Recap | IDOL1ST Asia Tour 2026",
    "comment": "",
    "url": "https://www.youtube.com/watch?v=rN_vYnSNYg4"
  },
  {
    "date": "2026/09/12",
    "title": "#中島健人 #鬼事 in Bangkok🐘🌟#ONIGOTO #KentoNakajima",
    "comment": "",
    "url": "https://www.youtube.com/watch?v=7gV7Rs18JKo"
  },
  {
    "date": "2026/09/10",
    "title": "ケンティーの魔法🪄#中島健人 #KentoNakajima #Kenty",
    "comment": "",
    "url": "https://www.youtube.com/watch?v=7eu_PE-tN8w"
  },
  {
    "date": "2026/09/09",
    "title": "「#Frequency」from 2nd Album『IDOL1ST』in Bangkok🔊✧˚₊‧#中島健人 #KentoNakajima #Kenty",
    "comment": "",
    "url": "https://www.youtube.com/watch?v=e9nDvKBFQg4"
  },
  {
    "date": "2026/09/08",
    "title": "【K-POPの友達】同じ誕生日のボムギュと韓国で遊んだ",
    "comment": "いやぁ、好きだね。\nボムギュ。\nなんか似てるのよ。空気感が。\n多分同い年だったら、ライバルだったかも。笑\nそれくらいかっこいい。\nそれくらい好き。\nこの想いはCan't Stopで最初はキュンだよね。\n\n韓国にバスキング行った帰りに\n一緒に遊びました。\nHYBE大きかったです。たのしい\n\n今度は、僕の家にくるみたいです。ボムギュヤ",
    "url": "https://youtu.be/a6cSGxEdewQ?si=qOW3J1MCR4CsXyeO"
  },
  {
    "date": "2026/09/04",
    "title": "バンコクで薔薇500本配った。",
    "comment": "バンコクで薔薇500本配りました。\n\nバスキングも。みてね。",
    "url": "https://youtu.be/gLGGXh2L684?si=0gEac8o3x8rI8_9g"
  },
  {
    "date": "2026/08/28",
    "title": "バンコクで楽しい一夜を過ごしてみた",
    "comment": "アジアツアーのプロモーションでバンコクに行きました。\n仕事の合間の短い時間でも楽しかった。\n素敵です。\n\n古い友人にお土産も買いました。\n新しい友人にも出会いました。\nバンコク　ありがとう",
    "url": "https://youtu.be/5OJ8bxqGyYA?si=umAHdvly_rEFuq38"
  }
];
