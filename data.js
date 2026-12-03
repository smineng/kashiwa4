/**
 * 店舗情報・予約URL・仮メニュー・写真設定
 * 料金はモック用サンプルです。本番公開前に必ず差し替えてください。
 */
const stores={
 takada:{name:'高田馬場',full:'かしわ 高田馬場店',station:'高田馬場駅 徒歩5分',area:'高田馬場',address:'東京都新宿区高田馬場2-14-27 高橋ビル1F',hours:'月〜金 11:30〜14:00 / 17:00〜24:00\n土・祝 17:00〜24:00',closed:'日曜日',phone:'080-7012-8142',site:'https://kashiwa-takadanobaba.com/',reserve:'https://yoyaku.tabelog.com/yoyaku/net_booking_form/index?rcd=13254672',catch:'高田馬場で、\n心ほどける一杯を。',teaser:'カウンターの距離感と、出汁の香り。駅近で気取らず立ち寄れる、ほっとする一軒。',feature:'木の温もりが心地よい、カウンターとテーブル席。',course:'名物とり天、おでん、季節の逸品を楽しむご宴会。お仕事帰りにも、仲間との集まりにも。',type:'カウンター・テーブル席'},
 yoyogi:{name:'代々木',full:'かしわ 代々木店',station:'代々木駅 徒歩3分',area:'代々木',address:'東京都渋谷区千駄ヶ谷5-19-1 アベリア千駄ヶ谷101',hours:'月〜金 11:30〜13:30 / 17:00〜23:30\n土・祝 15:00〜22:30',closed:'日曜日',phone:'050-5448-4350',site:'https://kashiwa-yoyogi.com/',reserve:'https://yoyaku.tabelog.com/yoyaku/net_booking_form/index?rcd=13261314',catch:'いつもの代々木に、\nちょっといい夜を。',teaser:'ふらっと一杯から、ゆっくり語り合う夜まで。半個室も備えた和の居酒屋。',feature:'仕事帰りにも、会食にも。ゆったり過ごせる半個室。',course:'名物とり天とおでんを軸にした、気取らないご宴会。半個室のご相談もどうぞ。',type:'カウンター・テーブル・半個室'},
 shinjuku:{name:'西新宿',full:'かしわ 西新宿店',station:'新宿駅南口 徒歩2分',area:'西新宿',address:'東京都新宿区西新宿1-18-5 中沖ビル1F',hours:'平日 11:30〜13:30 / 17:00〜23:30\n土日祝 14:00〜21:30',closed:'不定休',phone:'050-5448-4351',site:'https://kashiwa-shinjuku.com/',reserve:'https://yoyaku.tabelog.com/yoyaku/net_booking_form/index?rcd=13290053',catch:'新宿の真ん中に、\n寄り道したくなる暖簾。',teaser:'賑やかな街で、出汁の香りに迎えられる。30席の気負わない居酒屋。',feature:'少人数から宴会まで。話もお酒も弾む開放的な店内。',course:'お仕事帰りの一杯から大人数のご宴会まで。こだわりのとり天とおでんを囲んで。',type:'カウンター・テーブル／約30席'},
 hamamatsu:{name:'浜松町',full:'かしわ 浜松町店',station:'浜松町駅 徒歩5分',area:'浜松町',address:'東京都港区芝浦1-1-1 BLUE FRONT SHIBAURA TOWER S 2F',hours:'月〜金 11:00〜15:00 / 17:00〜22:00\n土・祝 11:00〜14:00 / 17:00〜21:00',closed:'日曜日',phone:'050-5795-0582',site:'https://kashiwa-hamamatsucho.com/',reserve:'https://yoyaku.tabelog.com/yoyaku/net_booking_form/index?rcd=13313579',catch:'浜松町の街角に、\nあたたかな一席を。',teaser:'仕事帰りの一杯にも、仲間と囲む宴会にも。半個室を備えた、くつろぎの空間。',feature:'カウンター・テーブル・半個室。大人数の貸切相談にも。',course:'名物料理を一度に味わえるご宴会。飲み放題付きコースもご用意しています。',type:'カウンター・テーブル・半個室／貸切相談可'}
};
const menus={food:[['名物 とり天（2個）','480'],['かしわのおでん盛り合わせ','890'],['季節野菜の天ぷら','680'],['出汁巻き玉子','620'],['とり皮ポン酢','500'],['本日のおすすめ一品','780']],drink:[['店主厳選 日本酒（グラス）','650'],['生ビール','630'],['レモンサワー','550'],['ハイボール','550'],['芋焼酎','600'],['ソフトドリンク','380']],lunch:[['かしわ天ぷら定食','980'],['とり天定食','1,080'],['天ぷら盛り合わせ定食','1,180'],['おでん出汁の定食','1,000']]};
const modes=[['a','A・和モダン'],['b','B・夜の酒場'],['c','C・街の食堂']];
const names=[['group','株式会社かしわ'],['takada','高田馬場'],['yoyogi','代々木'],['shinjuku','西新宿'],['hamamatsu','浜松町']];

// 写真の差し替え（例）:
// '高田馬場店 外観写真': 'assets/images/takada-exterior.jpg',
// 画像ファイルを置き、下記 photos の該当ラベルにパスを追加してください。
const photos = {
  // 'メインビジュアル／料理と店内': 'assets/images/main-visual.jpg',
  // '高田馬場店 外観写真': 'assets/images/takada-exterior.jpg',
};

window.KASHIWA_DATA = {stores, menus, modes, names, photos};
