/**
 * 日和食室｜Hiyori Brunch & Coffee
 * 菜單資料庫與分類定義
 */

window.HIYORI_CATEGORIES = [
  { id: "all", label: "全部餐點" },
  { id: "brunch", label: "早午餐盤" },
  { id: "dessert", label: "手作甜點" },
  { id: "coffee", label: "義式咖啡" },
  { id: "tea", label: "茶飲" }
];

window.HIYORI_TAG_META = {
  signature: { label: "★ 招牌推薦", className: "badge--signature" },
  vegetarian: { label: "🌿 蛋奶素", className: "badge--vegetarian" },
  decaf: { label: "🌙 無咖啡因", className: "badge--decaf" }
};

window.HIYORI_MENU = [
  {
    id: "smoked-salmon-sourdough",
    name: "煙燻鮭魚酪梨酸種開放吐司",
    category: "brunch",
    categoryLabel: "早午餐盤",
    price: 360,
    image: "./assets/images/menu-sourdough.jpg",
    tags: ["signature"],
    featuredToday: true,
    todayTag: "MORNING SIGNATURE",
    shortDesc: "48 小時發酵魯邦酸種麵包，鋪上綿密酪梨泥、冷燻挪威鮭魚與半熟放牧水波蛋。",
    story: "每天清晨現烤出爐的天然酸種麵包，外緣酥脆帶微酸麥香。抹上檸檬海鹽調味的哈斯酪梨泥，疊放油脂細緻的冷燻鮭魚與 63 度低溫水波蛋，最後撒上烘烤黑芝麻與鮮採微型蘿蔔苗，清爽卻極具飽足感。",
    ingredients: "天然酸種麵包、挪威冷燻鮭魚、哈斯酪梨、苗栗放牧蛋、有機芝麻葉、黑芝麻",
    allergens: "含麩質穀物、魚類、蛋類",
    pairing: "搭配「西西里微氣泡檸檬濃縮」可突顯鮭魚鮮甜與柑橘香氣。"
  },
  {
    id: "herb-chicken-plate",
    name: "香草嫩煎雞腿溫野菜早午餐",
    category: "brunch",
    categoryLabel: "早午餐盤",
    price: 380,
    image: "./assets/images/menu-chicken.jpg",
    tags: ["signature"],
    featuredToday: false,
    shortDesc: "迷迭香與百里香醃漬去骨雞腿排，佐金黃烤小馬鈴薯、季節時蔬與糖心蛋。",
    story: "嚴選台灣本土去骨雞腿肉，以新鮮迷迭香、百里香與冷壓橄欖油低溫醃製 12 小時後乾煎至表皮金黃酥脆。搭配爐烤迷你馬鈴薯、甜椒與小農溫野菜，附兩片烤鄉村麵包，是份量最扎實的午間首選。",
    ingredients: "去骨雞腿排、紅皮小馬鈴薯、彩椒、櫻桃蘿蔔、放牧糖心蛋、鄉村麵包",
    allergens: "含麩質穀物、蛋類",
    pairing: "適合搭配「冰燕麥奶經典拿鐵」，溫潤乳香中和香草氣息。"
  },
  {
    id: "avocado-egg-sourdough",
    name: "晨光酪梨水波蛋烤番茄酸種盤",
    category: "brunch",
    categoryLabel: "早午餐盤",
    price: 320,
    image: "./assets/images/hero-brunch.jpg",
    tags: ["vegetarian"],
    featuredToday: false,
    shortDesc: "橄欖油慢烤玉女小番茄、切片熟成酪梨與雙份水波蛋，呈現純粹原味早晨。",
    story: "專為喜愛蔬食與輕盈口感的旅人設計。將小農玉女番茄以蒜香百里香慢烤濃縮甜度，搭配熟度恰好的酪梨切片與兩顆絲滑水波蛋，淋上初榨橄欖油與現磨黑胡椒，每一口都是陽光的味道。",
    ingredients: "魯邦酸種麵包、熟成酪梨、放牧水波蛋、爐烤小番茄、綜合生菜、初榨橄欖油",
    allergens: "含麩質穀物、蛋類",
    pairing: "推薦搭配「京都宇治小山園抹茶歐蕾」，清爽又有儀式感。"
  },
  {
    id: "fig-brioche-toast",
    name: "焦糖無花果布里歐法式吐司",
    category: "dessert",
    categoryLabel: "手作甜點",
    price: 290,
    image: "./assets/images/menu-toast.jpg",
    tags: ["signature", "vegetarian"],
    featuredToday: false,
    shortDesc: "厚切奶油布里歐浸泡香草蛋奶液香煎，佐新鮮無花果、馬斯卡彭奶霜與開心果碎。",
    story: "將含奶油量極高的手作布里歐厚切 4 公分，浸泡香草莢蛋奶液一整晚後以奶油慢火煎至焦糖微脆。出餐時放上新鮮無花果、草莓、輕盈馬斯卡彭鮮奶油與加拿大楓糖漿，甜而不膩。",
    ingredients: "手作布里歐、新鮮無花果、草莓、馬斯卡彭起司、西西里開心果、純楓糖漿",
    allergens: "含麩質穀物、蛋類、乳製品、堅果類",
    pairing: "建議搭配無糖「京都宇治小山園抹茶歐蕾」或黑咖啡平衡甜度。"
  },
  {
    id: "showa-caramel-pudding",
    name: "昭和經典香草焦糖布丁",
    category: "dessert",
    categoryLabel: "手作甜點",
    price: 170,
    image: "./assets/images/menu-pudding.jpg",
    tags: ["signature", "vegetarian", "decaf"],
    featuredToday: true,
    todayTag: "HOUSE DESSERT",
    shortDesc: "紮實滑順的昭和派硬布丁口感，苦甜琥珀焦糖搭配輕打鮮奶油與酒漬櫻桃。",
    story: "依循老派喫茶店配方，以大量蛋黃與馬達加斯加香草籽低溫水浴蒸烤，呈現湯匙切下時微微彈潤、入口即化的綿密質地。底層手工熬煮的微苦焦糖醬是整份甜點的靈魂。",
    ingredients: "放牧蛋黃、鮮乳、馬達加斯加香草莢、手作焦糖、動物性鮮奶油、糖漬櫻桃",
    allergens: "含蛋類、乳製品",
    pairing: "無咖啡因且大人小孩都喜愛，搭配熱花草茶就是完美的午後點心。"
  },
  {
    id: "iced-oat-latte",
    name: "冰燕麥奶經典拿鐵",
    category: "coffee",
    categoryLabel: "義式咖啡",
    price: 185,
    image: "./assets/images/menu-coffee.jpg",
    tags: ["signature", "vegetarian"],
    featuredToday: true,
    todayTag: "ROASTER'S PICK",
    shortDesc: "自家淺中焙日曬配方濃縮，融合瑞典咖啡師燕麥奶，呈現太妃糖與烤杏仁餘韻。",
    story: "使用日和自烘配方豆（衣索比亞日曬 × 巴西水洗），中前段帶有輕快花果香，與綿密滑順的燕麥奶交織出自然穀物甜感。無乳糖配方，適合想喝拿鐵又希望口感更輕透的早晨。",
    ingredients: "自家烘焙義式濃縮、瑞典燕麥奶、過濾純水冰塊",
    allergens: "含麩質穀物（燕麥）",
    pairing: "全天候百搭款，配酸種吐司或可頌都合拍。"
  },
  {
    id: "sicilian-espresso-tonic",
    name: "西西里微氣泡檸檬濃縮",
    category: "coffee",
    categoryLabel: "義式咖啡",
    price: 190,
    image: "./assets/images/menu-sicilian.jpg",
    tags: ["vegetarian"],
    featuredToday: false,
    shortDesc: "屏東鮮榨青檸檬汁、通寧氣泡水與雙份濃縮咖啡的清爽分層，綴以迷迭香提味。",
    story: "將新鮮手榨屏東有籽檸檬汁與低糖通寧水輕緩注入冰杯，再由上方緩慢倒入雙份配方濃縮咖啡。入口先感受到柑橘氣泡的沁涼刺感，隨後浮現淺中焙咖啡的紅茶感與焦糖甜韻。",
    ingredients: "雙份義式濃縮、屏東青檸檬、微甜通寧水、新鮮迷迭香",
    allergens: "無常見主要過敏原",
    pairing: "非常適合搭配「煙燻鮭魚酪梨酸種開放吐司」解膩。"
  },
  {
    id: "decaf-oat-hot-latte",
    name: "低因黑糖燕麥熱拿鐵",
    category: "coffee",
    categoryLabel: "義式咖啡",
    price: 190,
    image: "./assets/images/menu-decaf-latte.svg",
    tags: ["vegetarian", "decaf"],
    featuredToday: false,
    shortDesc: "哥倫比亞甘蔗低因處理法濃縮咖啡，加上溫熱燕麥奶泡與手炒台灣黑糖粉。",
    story: "採用天然甘蔗乙酸乙酯（EA）水洗低因處理豆，保留 97% 以上的焦糖與核果風味，同時去除絕大多數咖啡因，即使下午造訪或對咖啡因敏感也能安心享用濃郁拿鐵。",
    ingredients: "哥倫比亞低因濃縮、熱燕麥奶、台灣手炒黑糖",
    allergens: "含麩質穀物（燕麥）",
    pairing: "午後閱讀時光推薦，搭配「昭和經典香草焦糖布丁」剛剛好。"
  },
  {
    id: "uji-matcha-latte",
    name: "京都宇治小山園抹茶歐蕾",
    category: "tea",
    categoryLabel: "茶飲",
    price: 200,
    image: "./assets/images/menu-tea.jpg",
    tags: ["signature", "vegetarian"],
    featuredToday: false,
    shortDesc: "現場茶筅手刷宇治丸久小山園「若竹」抹茶粉，融合鮮乳呈現濃郁茶香與細緻奶泡。",
    story: "堅持每杯現點現刷，以 75 度溫水將小山園抹茶粉擊拂出細密泡沫，再緩緩倒入鮮乳或燕麥奶（可免費更換）。無額外加糖，完整呈現宇治抹茶獨特的海苔鮮味與回甘茶韻。",
    ingredients: "宇治丸久小山園抹茶粉、小農鮮乳（可換燕麥奶）",
    allergens: "含乳製品（更換燕麥奶則含燕麥）",
    pairing: "推薦搭配「焦糖無花果布里歐法式吐司」。"
  },
  {
    id: "chamomile-honey-tea",
    name: "蜂蜜洋甘菊舒緩花草茶（熱壺）",
    category: "tea",
    categoryLabel: "茶飲",
    price: 175,
    image: "./assets/images/menu-chamomile.svg",
    tags: ["vegetarian", "decaf"],
    featuredToday: false,
    shortDesc: "德國整朵乾燥洋甘菊搭配新竹龍眼花蜜，可回沖熱水，帶來溫柔蘋果清香。",
    story: "完全零咖啡因的純天然花草茶。精選完整乾燥洋甘菊花冠，泡開後散發近似新鮮青蘋果的甜柔草本香氣，隨壺附上一小盅龍眼蜜可依喜好自行調甜，適合想徹底放鬆的週末午前。",
    ingredients: "整朵乾燥洋甘菊、檸檬馬鞭草、新竹龍眼蜂蜜",
    allergens: "含蜂蜜（一歲以下嬰兒不建議食用）",
    pairing: "單飲或配「晨光酪梨水波蛋烤番茄酸種盤」都很舒心。"
  }
];
