import { HeritageItem, CultureSpot, Shop, Product, Activity, Banner, UGCPost, User, MemberPlan, PaidService, QuickEntry } from './types';

// ========== 模拟用户 ==========
export const mockUser: User = {
  id: 'u1',
  username: '国风雅士',
  avatar: '/images/avatars/user1.jpg',
  email: 'test@yiyunji.com',
  role: 'user',
  memberTier: 'none',
  createdAt: '2025-01-15',
};

export const mockMember: User = {
  id: 'u2',
  username: '非遗研学君',
  avatar: '/images/avatars/user2.jpg',
  email: 'member@yiyunji.com',
  role: 'member',
  memberTier: 'yearly',
  memberExpireAt: '2027-01-01',
  createdAt: '2024-06-01',
};

export const mockAdmin: User = {
  id: 'u3',
  username: '遗韵集运营',
  avatar: '/images/avatars/admin.jpg',
  email: 'admin@yiyunji.com',
  role: 'admin',
  memberTier: 'yearly',
  memberExpireAt: '2028-01-01',
  createdAt: '2024-01-01',
};

// ========== 轮播图 ==========
export const mockBanners: Banner[] = [
  { id: 'b1', image: '/images/banners/banner1.jpg', title: '探寻千年非遗之美', subtitle: '传承匠心，守护华夏文明的活态记忆', link: '/heritage', isActive: true },
  { id: 'b2', image: '/images/banners/banner2.jpg', title: '非遗文旅路线推荐', subtitle: '走进古镇工坊，亲手触摸历史的温度', link: '/map', isActive: true },
  { id: 'b3', image: '/images/banners/banner3.jpg', title: '匠人文创好物', subtitle: '每一件手作，都承载着匠心与故事', link: '/shop', isActive: true },
];

// ========== 快捷入口 ==========
export const quickEntries: QuickEntry[] = [
  { icon: 'book-open', title: '非遗百科', description: '了解千年技艺的前世今生', link: '/heritage' },
  { icon: 'map', title: '文旅路线', description: '发现身边的非遗体验地', link: '/map' },
  { icon: 'store', title: '匠人商城', description: '收藏一份有温度的手作', link: '/shop' },
  { icon: 'bot', title: 'AI问答', description: '智能解答非遗文化问题', link: '/ai-assistant' },
];

// ========== 非遗词条 ==========
export const mockHeritageItems: HeritageItem[] = [
  {
    id: 'h1', name: '景德镇手工制瓷技艺', level: '国家级', category: '传统技艺', region: '江西省景德镇市',
    coverImage: '/images/heritage/ceramic1.jpg',
    images: ['/images/heritage/ceramic1.jpg', '/images/heritage/ceramic2.jpg', '/images/heritage/ceramic3.jpg'],
    summary: '景德镇瓷器"白如玉，明如镜，薄如纸，声如磬"，千年窑火不断，是世界陶瓷文明的瑰宝。',
    description: '景德镇手工制瓷技艺历史悠久，始于汉代，兴于唐宋，盛于明清。其工艺体系包括拉坯、利坯、晒坯、施釉、烧窑等七十二道工序，每一道都凝聚着匠人的智慧与心血。2006年被列入第一批国家级非物质文化遗产名录。',
    originHistory: '景德镇制瓷历史可追溯至汉代（约公元1世纪），时称"新平冶陶"。宋代景德元年（1004年），真宗皇帝命烧制御瓷，底书"景德年制"，景德镇由此得名。元朝设立浮梁瓷局，明朝设御窑厂，清朝康雍乾三代达到鼎盛。千年以来，景德镇始终是中国乃至世界的制瓷中心。',
    inheritanceContext: '传统手工制瓷技艺主要分布在景德镇市珠山区、昌江区及浮梁县等地。以家族传承和师徒传承为主要方式，代表性传承人多为世代从事陶瓷行业的家族。当前面临原材料枯竭、年轻人从业意愿低等挑战，但通过非遗进校园、大师工作室等途径正在逐步改善。',
    processSteps: [
      { step: 1, title: '揉泥', description: '将瓷土反复揉搓，排出气泡，使泥料均匀致密', image: '/images/heritage/ceramic-step1.jpg' },
      { step: 2, title: '拉坯', description: '将揉好的泥料置于辘轳车上，手工拉制成型', image: '/images/heritage/ceramic-step2.jpg' },
      { step: 3, title: '利坯', description: '待坯体半干后，用刀具修整外形，使器型规整', image: '/images/heritage/ceramic-step3.jpg' },
      { step: 4, title: '晒坯', description: '将修整好的坯体自然晾干或低温烘干', image: '/images/heritage/ceramic-step4.jpg' },
      { step: 5, title: '施釉', description: '将干坯浸入釉料中，或采用吹釉、荡釉等方法上釉', image: '/images/heritage/ceramic-step5.jpg' },
      { step: 6, title: '烧窑', description: '将施釉后的坯体装入窑炉，经1300℃以上高温烧成', image: '/images/heritage/ceramic-step6.jpg' },
    ],
    inheritors: [
      { id: 'ih1', name: '王锡良', title: '中国工艺美术大师', avatar: '/images/avatars/inheritor1.jpg', bio: '1922年生于景德镇，首批中国工艺美术大师，擅长粉彩、青花装饰，从艺八十余载。', yearsOfExperience: 80 },
      { id: 'ih2', name: '张松茂', title: '中国工艺美术大师', avatar: '/images/avatars/inheritor2.jpg', bio: '1934年生于景德镇，擅长粉彩人物、山水，作品被国内外多家博物馆收藏。', yearsOfExperience: 70 },
    ],
    relatedFestivals: ['景德镇国际陶瓷博览会', '中国陶瓷艺术大展'],
    relatedSpots: ['景德镇古窑民俗博览区', '中国陶瓷博物馆', '陶溪川文创街区'],
    relatedProducts: ['手工青花瓷茶具套装', '粉彩瓷板画《山水清韵》', '玲珑瓷手工主人杯'],
    isPremium: false, collectCount: 2341, viewCount: 15800, createdAt: '2024-01-10',
  },
  {
    id: 'h2', name: '端午节（屈原故里）', level: '国家级', category: '传统民俗', region: '湖北省秭归县',
    coverImage: '/images/heritage/dragonboat.jpg',
    images: ['/images/heritage/dragonboat.jpg', '/images/heritage/dragonboat2.jpg'],
    summary: '端午节是中国首个入选世界非遗的传统节日，秭归作为屈原故里，龙舟竞渡、粽叶飘香。',
    description: '端午节起源于中国，最初是上古先民以龙舟竞渡形式祭祀龙祖的节日。因战国时期楚国诗人屈原在端午节抱石跳汨罗江自尽，后亦将端午节作为纪念屈原的节日。2009年被列入联合国教科文组织人类非物质文化遗产代表作名录。',
    originHistory: '端午节源自天象崇拜，由上古时代祭龙演变而来。仲夏端午，苍龙七宿飞升于正南中央，处在全年最"中正"之位。屈原于公元前278年农历五月初五投江，当地百姓划船打捞，投粽子喂鱼以防其遗体被食，遂成习俗。',
    inheritanceContext: '秭归端午节以"屈原故里端午祭"为核心，包括龙舟竞渡、包粽子、挂艾草、饮雄黄酒、屈原祭祀大典等丰富内容。秭归乐平里是屈原诞生地，当地端午习俗保存完好，传承群体广泛。',
    processSteps: [
      { step: 1, title: '采粽叶', description: '采摘新鲜芦苇叶或箬竹叶，洗净备用', image: '/images/heritage/dragonboat-step1.jpg' },
      { step: 2, title: '浸糯米', description: '糯米淘洗干净，浸泡2-3小时至充分吸水', image: '/images/heritage/dragonboat-step2.jpg' },
      { step: 3, title: '包粽子', description: '将粽叶卷成漏斗状，填入糯米和馅料，折叠包裹并用线绳扎紧', image: '/images/heritage/dragonboat-step3.jpg' },
      { step: 4, title: '煮粽子', description: '将包好的粽子放入大锅中，加水煮2-3小时至熟透', image: '/images/heritage/dragonboat-step4.jpg' },
    ],
    inheritors: [
      { id: 'ih3', name: '谭先生', title: '屈原故里端午习俗传承人', avatar: '/images/avatars/inheritor3.jpg', bio: '秭归县屈原文化研究会会长，从事端午文化研究与传承工作三十余年。', yearsOfExperience: 35 },
    ],
    relatedFestivals: ['屈原故里端午文化节'],
    relatedSpots: ['屈原故里文化旅游区', '秭归县归州古城'],
    relatedProducts: ['秭归端午礼盒（粽子+雄黄酒）', '屈原文化主题书签'],
    isPremium: false, collectCount: 1876, viewCount: 12400, createdAt: '2024-02-05',
  },
  {
    id: 'h3', name: '苏绣', level: '国家级', category: '传统技艺', region: '江苏省苏州市',
    coverImage: '/images/heritage/embroidery1.jpg',
    images: ['/images/heritage/embroidery1.jpg', '/images/heritage/embroidery2.jpg'],
    summary: '苏绣以"精细雅洁"著称，双面绣技艺堪称一绝，是中国四大名绣之一。',
    description: '苏绣是苏州地区刺绣产品的总称，以其精湛的技艺、细腻的针法和清雅的风格闻名于世。苏绣作品绣工精细、色彩清雅、图案秀丽，被誉为"东方明珠"。2006年被列入第一批国家级非物质文化遗产名录。',
    originHistory: '苏绣的历史可追溯至2500多年前的春秋战国时期。三国时期吴国孙权命赵夫人绣制山川地形图，开苏绣先河。宋代苏绣已形成独特风格，明代出现"精、细、雅、洁"的特点，清代达到鼎盛，苏州被誉为"绣市"。',
    inheritanceContext: '苏绣主要分布在苏州古城区、镇湖街道等地。镇湖街道有"中国刺绣之乡"美誉，八千绣娘传承着这门古老技艺。当前苏绣面临机绣冲击、传承人老龄化等问题，但通过非遗进校园、文创开发等方式正在逐步年轻化。',
    processSteps: [
      { step: 1, title: '设计画稿', description: '根据主题设计刺绣图案，勾画线稿', image: '/images/heritage/embroidery-step1.jpg' },
      { step: 2, title: '上绷', description: '将绣布紧绷于绣绷上，保持平整', image: '/images/heritage/embroidery-step2.jpg' },
      { step: 3, title: '选线配色', description: '根据图案需求选择丝线颜色和粗细', image: '/images/heritage/embroidery-step3.jpg' },
      { step: 4, title: '刺绣', description: '运用齐针、散套针、乱针等多种针法进行刺绣', image: '/images/heritage/embroidery-step4.jpg' },
      { step: 5, title: '装裱', description: '将绣好的作品精心装裱，完成最后呈现', image: '/images/heritage/embroidery-step5.jpg' },
    ],
    inheritors: [
      { id: 'ih4', name: '姚建萍', title: '中国工艺美术大师', avatar: '/images/avatars/inheritor4.jpg', bio: '1967年生，苏绣代表性传承人，开创"融针绣"技法，作品多次作为国礼赠送外国元首。', yearsOfExperience: 40 },
    ],
    relatedFestivals: ['苏州文化创意设计产业交易博览会'],
    relatedSpots: ['苏州刺绣研究所', '镇湖刺绣艺术馆', '苏州博物馆'],
    relatedProducts: ['苏绣双面绣屏风《荷塘月色》', '苏绣丝巾套装', '苏绣团扇'],
    isPremium: true, collectCount: 3210, viewCount: 22100, createdAt: '2024-01-20',
  },
  {
    id: 'h4', name: '昆曲', level: '国家级', category: '传统戏曲', region: '江苏省苏州市',
    coverImage: '/images/heritage/kunqu1.jpg',
    images: ['/images/heritage/kunqu1.jpg', '/images/heritage/kunqu2.jpg'],
    summary: '昆曲被誉为"百戏之祖"，是中国最古老的戏曲声腔之一，2001年入选世界非遗。',
    description: '昆曲原名"昆山腔"，是中国古老的戏曲声腔、剧种，发源于14世纪的苏州昆山。昆曲以曲词典雅、行腔婉转、表演细腻著称，是中国传统戏曲艺术的最高典范之一。',
    originHistory: '元末明初，顾坚等人对南曲原有腔调整理改进，形成昆山腔。明代嘉靖年间，魏良辅改革昆山腔，使昆曲音乐更加委婉细腻。万历年间昆曲进入鼎盛期，出现了《牡丹亭》等传世佳作。',
    inheritanceContext: '昆曲传承主要集中在苏州、上海、南京、北京等地。苏州昆曲传习所、上海昆剧团等单位在传承中发挥重要作用。当前昆曲面临观众老龄化、市场萎缩等挑战，但"青春版《牡丹亭》"等创新尝试为昆曲注入了新活力。',
    processSteps: [
      { step: 1, title: '唱念', description: '学习昆曲唱腔，掌握曲牌体音乐特点', image: '/images/heritage/kunqu-step1.jpg' },
      { step: 2, title: '身段', description: '练习台步、水袖、折扇等表演基本功', image: '/images/heritage/kunqu-step2.jpg' },
      { step: 3, title: '化妆', description: '按照角色行当进行戏曲化妆，勾画脸谱', image: '/images/heritage/kunqu-step3.jpg' },
      { step: 4, title: '排练', description: '配合乐队进行全场排练，磨合唱做念打', image: '/images/heritage/kunqu-step4.jpg' },
    ],
    inheritors: [
      { id: 'ih5', name: '张继青', title: '昆曲表演艺术家', avatar: '/images/avatars/inheritor5.jpg', bio: '1939年生，国家级非遗传承人，被誉为"昆曲皇后"，代表作《牡丹亭》杜丽娘。', yearsOfExperience: 65 },
    ],
    relatedFestivals: ['中国昆剧艺术节', '苏州虎丘曲会'],
    relatedSpots: ['苏州昆曲博物馆', '中国昆曲博物馆', '苏州园林'],
    relatedProducts: ['昆曲《牡丹亭》高清DVD', '昆曲脸谱文创书签'],
    isPremium: true, collectCount: 2890, viewCount: 19300, createdAt: '2024-03-01',
  },
  {
    id: 'h5', name: '苗族古歌', level: '国家级', category: '民间文学', region: '贵州省黔东南州',
    coverImage: '/images/heritage/miao-song1.jpg',
    images: ['/images/heritage/miao-song1.jpg'],
    summary: '苗族古歌是苗族先民创造的口头史诗，记录了苗族从远古到现代的历史变迁。',
    description: '苗族古歌是苗族人民世代口耳相传的长篇史诗，内容包括开天辟地、人类起源、民族迁徙等，被誉为"苗族百科全书"。2008年被列入第二批国家级非物质文化遗产名录。',
    originHistory: '苗族古歌产生于苗族原始社会时期，距今已有数千年历史。古歌以口传方式流传，在苗族重大节庆、祭祀活动中演唱。内容涵盖神话传说、历史故事、生产生活、爱情婚姻等方方面面。',
    inheritanceContext: '苗族古歌主要流传于黔东南苗族侗族自治州台江、雷山、凯里等地。传承人多为村寨中的歌师，以口传心授方式传承。当前面临现代文化冲击、年轻一代对古歌兴趣减弱等困境。',
    processSteps: [
      { step: 1, title: '学唱', description: '跟随歌师一句一句学习古歌歌词和曲调', image: '/images/heritage/miao-step1.jpg' },
      { step: 2, title: '记忆', description: '通过反复吟诵，牢记数千行的长篇歌词', image: '/images/heritage/miao-step2.jpg' },
      { step: 3, title: '传唱', description: '在节庆活动中当众演唱，传承给下一代', image: '/images/heritage/miao-step3.jpg' },
    ],
    inheritors: [
      { id: 'ih6', name: '王安江', title: '苗族古歌传承人', avatar: '/images/avatars/inheritor6.jpg', bio: '1945年生，苗族歌师，走遍黔东南搜集整理苗族古歌，出版《王安江苗族古歌集》。', yearsOfExperience: 50 },
    ],
    relatedFestivals: ['苗年节', '鼓藏节'],
    relatedSpots: ['西江千户苗寨', '台江姊妹节广场'],
    relatedProducts: ['苗族古歌CD专辑', '苗族银饰手工饰品'],
    isPremium: false, collectCount: 1234, viewCount: 8700, createdAt: '2024-04-15',
  },
  {
    id: 'h6', name: '太极拳（陈氏）', level: '国家级', category: '传统舞蹈', region: '河南省温县',
    coverImage: '/images/heritage/taiji1.jpg',
    images: ['/images/heritage/taiji1.jpg'],
    summary: '陈氏太极拳是太极拳的源头活水，刚柔相济，老少皆宜，全球习练者超三亿。',
    description: '陈氏太极拳起源于明末清初河南温县陈家沟，由陈王廷创编。融合了阴阳学说、经络学说和导引吐纳之术，形成了一套内外兼修、刚柔相济的拳术体系。2006年被列入第一批国家级非物质文化遗产名录。',
    originHistory: '明末清初（约1600-1680年），陈王廷依据《易经》阴阳之理，结合中医经络学说和导引吐纳之术，创编了太极拳。后经陈长兴、陈鑫、杨露禅等历代大师的发展，形成了陈、杨、武、吴、孙等主要流派。',
    inheritanceContext: '核心传承地在河南省温县陈家沟，全球有数亿人习练太极拳。陈家沟太极拳学校培养了来自世界各地的学员。2020年太极拳被列入联合国教科文组织人类非物质文化遗产代表作名录。',
    processSteps: [
      { step: 1, title: '站桩', description: '学习无极桩、太极桩等基本桩功，培养内气', image: '/images/heritage/taiji-step1.jpg' },
      { step: 2, title: '基本功', description: '练习缠丝劲、云手、单鞭等基本动作', image: '/images/heritage/taiji-step2.jpg' },
      { step: 3, title: '套路', description: '学习老架一路、二路等传统套路', image: '/images/heritage/taiji-step3.jpg' },
      { step: 4, title: '推手', description: '练习双人推手，体会听劲、化劲的运用', image: '/images/heritage/taiji-step4.jpg' },
    ],
    inheritors: [
      { id: 'ih7', name: '陈正雷', title: '陈氏太极拳第十一代传人', avatar: '/images/avatars/inheritor7.jpg', bio: '1949年生，中国武术九段，陈氏太极拳领军人物，著有《陈氏太极拳术》等专著。', yearsOfExperience: 55 },
    ],
    relatedFestivals: ['温县太极拳年会', '世界太极拳健康大会'],
    relatedSpots: ['陈家沟太极拳祖祠', '中国太极拳博物馆'],
    relatedProducts: ['太极练功服套装', '陈氏太极拳教学DVD'],
    isPremium: false, collectCount: 4567, viewCount: 31200, createdAt: '2024-02-20',
  },
];

// ========== 文旅点位 ==========
export const mockSpots: CultureSpot[] = [
  {
    id: 's1', name: '景德镇古窑民俗博览区', type: '非遗工坊', region: '江西省景德镇市',
    address: '景德镇市昌江区瓷都大道古窑路1号', latitude: 29.29, longitude: 117.18,
    coverImage: '/images/spots/gukiln.jpg',
    images: ['/images/spots/gukiln.jpg', '/images/spots/gukiln2.jpg'],
    summary: '国家5A级景区，展示历代古窑及手工制瓷全流程，可亲自体验拉坯。',
    description: '古窑民俗博览区集中展示了景德镇历代古窑遗址和手工制瓷工艺，游客可亲眼见证"泥与火的艺术"从揉泥到烧制的全过程。',
    openingHours: '08:00-17:30', phone: '0798-8382800',
    experienceItems: ['手工拉坯体验（80元/人）', '青花绘制体验（120元/人）', '陶瓷烧制体验（200元/人）'],
    bookingChannel: '景区官网或美团预约', tips: '建议上午去，可参观完所有古窑后下午体验手工；节假日人多需提前预约。', nearbyFood: ['景德镇冷粉', '碱水粑', '瓷泥煨鸡'],
    suitableDuration: '一日游', rating: 4.8, collectCount: 3240, isPremium: false,
  },
  {
    id: 's2', name: '苏州刺绣研究所', type: '非遗工坊', region: '江苏省苏州市',
    address: '苏州市姑苏区景德路274号', latitude: 31.31, longitude: 120.62,
    coverImage: '/images/spots/embroidery.jpg',
    images: ['/images/spots/embroidery.jpg'],
    summary: '苏绣最高研究机构，可观摩大师现场刺绣，欣赏顶级苏绣作品。',
    description: '苏州刺绣研究所是中国苏绣艺术的研究和创作中心，汇集了众多苏绣大师。所内设有绣品展厅和工艺演示区，游客可近距离观赏苏绣创作过程。',
    openingHours: '09:00-16:30', phone: '0512-65232765',
    experienceItems: ['苏绣作品观摩', '苏绣体验课（150元/人/小时）'],
    bookingChannel: '电话预约', tips: '所内展品不可拍照，请遵守规定；附近可逛苏州园林。', nearbyFood: ['松鼠鳜鱼', '苏州汤包', '桂花糖藕'],
    suitableDuration: '一日游', rating: 4.7, collectCount: 2180, isPremium: true,
  },
  {
    id: 's3', name: '西江千户苗寨', type: '古镇景区', region: '贵州省黔东南州',
    address: '黔东南苗族侗族自治州雷山县西江镇', latitude: 26.49, longitude: 108.17,
    coverImage: '/images/spots/miao-village.jpg',
    images: ['/images/spots/miao-village.jpg'],
    summary: '世界最大苗族聚居村寨，吊脚楼层层叠叠，夜景如繁星落地。',
    description: '西江千户苗寨由十余个依山而建的自然村寨相连成片，是世界上最大的苗族聚居地。苗寨吊脚楼、风雨桥、梯田构成了一幅美丽的苗族人文画卷。',
    openingHours: '全天开放', phone: '0855-3333333',
    experienceItems: ['苗族歌舞表演', '苗族长桌宴体验', '苗族刺绣学习', '银饰锻造观摩'],
    bookingChannel: '各大旅游平台均可预订', tips: '旺季住宿需提前一周预订；古镇石板路多，建议穿舒适的鞋。', nearbyFood: ['酸汤鱼', '苗家腊肉', '糯米饭'],
    suitableDuration: '多日深度游', rating: 4.6, collectCount: 5670, isPremium: false,
  },
  {
    id: 's4', name: '陈家沟太极拳文化旅游区', type: '民俗体验基地', region: '河南省温县',
    address: '焦作市温县陈家沟村', latitude: 34.98, longitude: 113.08,
    coverImage: '/images/spots/taiji-village.jpg',
    images: ['/images/spots/taiji-village.jpg'],
    summary: '太极拳发源地，感受太极文化，跟随大师学习正宗太极拳。',
    description: '陈家沟是太极拳的发源地，村中有太极拳祖祠、太极拳博物馆、杨露禅学拳处等景点。每年有大量太极拳爱好者前来朝圣学艺。',
    openingHours: '08:00-18:00', phone: '0391-6418889',
    experienceItems: ['太极拳体验课', '太极推手体验', '太极拳晨练观摩'],
    bookingChannel: '电话咨询', tips: '建议住一晚，清晨跟当地拳师一起晨练是难得的体验。', nearbyFood: ['铁棍山药', '武陟油茶', '怀府闹汤驴肉'],
    suitableDuration: '周末研学', rating: 4.5, collectCount: 1890, isPremium: false,
  },
  {
    id: 's5', name: '中国昆曲博物馆', type: '非遗博物馆', region: '江苏省苏州市',
    address: '苏州市平江区中张家巷14号', latitude: 31.31, longitude: 120.63,
    coverImage: '/images/spots/kunqu-museum.jpg',
    images: ['/images/spots/kunqu-museum.jpg'],
    summary: '国内唯一昆曲专题博物馆，收藏了大量昆曲文物和史料。',
    description: '昆曲博物馆位于全晋会馆内，馆藏昆曲文物、剧本、服饰、乐器等万余件。古戏台精美绝伦，定期有昆曲演出。',
    openingHours: '09:00-17:00（周一闭馆）', phone: '0512-65215152',
    experienceItems: ['昆曲文物展览', '古戏台昆曲演出观摩'],
    bookingChannel: '免费参观，演出票需现场购买', tips: '周一下午闭馆，注意安排时间；演出票通常50-100元。', nearbyFood: ['平江路小吃街', '苏州面馆'],
    suitableDuration: '一日游', rating: 4.4, collectCount: 1450, isPremium: false,
  },
];

// ========== 匠人店铺 ==========
export const mockShops: Shop[] = [
  {
    id: 'sh1', name: '景德镇·玉瓷坊', ownerName: '李师傅', avatar: '/images/avatars/shop1.jpg',
    coverImage: '/images/shops/shop1-cover.jpg', story: '祖上三代制瓷，从爷爷辈的柴窑到如今的气窑，始终坚守手工制瓷初心。店内的每一件瓷器都经过至少72道工序，希望让更多人用上正宗的景德镇手工瓷器。',
    craftDescription: '主营青花、玲珑、粉彩等传统工艺瓷器，从泥料到成品全程手工制作。特色产品为仿古青花瓷和现代设计茶具。',
    region: '江西省景德镇市', rating: 4.9, salesCount: 3450, isFeatured: true, joinDate: '2024-01-01',
    products: [],
  },
  {
    id: 'sh2', name: '姑苏·锦绣坊', ownerName: '王绣娘', avatar: '/images/avatars/shop2.jpg',
    coverImage: '/images/shops/shop2-cover.jpg', story: '苏州镇湖人，从小跟着母亲学刺绣，至今已三十余年。希望将苏绣这门技艺传承下去，让苏绣走入寻常百姓家。',
    craftDescription: '专业苏绣定制，产品涵盖屏风、团扇、丝巾、服饰等，可来图定制。采用传统手工刺绣，每一针每一线都是匠心之作。',
    region: '江苏省苏州市', rating: 4.8, salesCount: 2180, isFeatured: true, joinDate: '2024-02-01',
    products: [],
  },
  {
    id: 'sh3', name: '黔东南·苗银工坊', ownerName: '杨师傅', avatar: '/images/avatars/shop3.jpg',
    coverImage: '/images/shops/shop3-cover.jpg', story: '苗族银饰锻制技艺传承人，从事银饰制作三十余年。每一件银饰都蕴含着苗族的文化图腾和美好祝福。',
    craftDescription: '手工制作苗族传统银饰，包括头饰、项圈、手镯、耳环等。采用錾刻、浮雕、花丝等传统技法。',
    region: '贵州省黔东南州', rating: 4.7, salesCount: 1560, isFeatured: false, joinDate: '2024-03-01',
    products: [],
  },
  {
    id: 'sh4', name: '潮汕·工夫茶韵', ownerName: '陈掌柜', avatar: '/images/avatars/shop4.jpg',
    coverImage: '/images/shops/shop4-cover.jpg', story: '潮汕工夫茶艺传承者，致力于推广潮汕茶文化。精选凤凰单丛、武夷岩茶等优质茶叶，搭配手工陶制茶具。',
    craftDescription: '主营潮汕工夫茶相关产品：凤凰单丛茶叶、手拉壶、工夫茶具套装。每一款茶叶都亲自到茶山挑选。',
    region: '广东省潮州市', rating: 4.6, salesCount: 980, isFeatured: false, joinDate: '2024-04-01',
    products: [],
  },
];

// 为店铺补充商品
export const mockProducts: Product[] = [
  { id: 'p1', name: '手工青花瓷茶具套装', shopId: 'sh1', category: '陶瓷', images: ['/images/products/teaset1.jpg'], description: '全手工制作的青花瓷茶具，一壶四杯，青花缠枝莲纹，白如玉、明如镜。', heritageSource: '景德镇手工制瓷技艺', craftProcess: '选用景德镇高岭土，经拉坯、利坯、绘制、施釉、高温烧制而成。', specifications: '壶200ml，杯50ml/只', price: 680, originalPrice: 880, stock: 50, salesCount: 230, rating: 4.9, reviews: [], isDigital: false, isPremium: false },
  { id: 'p2', name: '玲珑瓷手工主人杯', shopId: 'sh1', category: '陶瓷', images: ['/images/products/cup1.jpg'], description: '手工玲珑瓷杯，半透雕工艺，光照下玲珑剔透。', heritageSource: '景德镇手工制瓷技艺', craftProcess: '在坯体上镂雕米粒状孔洞，填入透明釉料后烧制而成。', specifications: '容量80ml，直径7cm', price: 168, originalPrice: 228, stock: 100, salesCount: 580, rating: 4.8, reviews: [], isDigital: false, isPremium: false },
  { id: 'p3', name: '苏绣双面绣屏风《荷塘月色》', shopId: 'sh2', category: '刺绣', images: ['/images/products/screen1.jpg'], description: '双面绣屏风，荷叶田田，月色朦胧，两面图案相同，技艺精湛。', heritageSource: '苏绣', craftProcess: '选用真丝面料，数十种色线，运用齐针、套针、滚针等多种针法绣制。', specifications: '高120cm，宽80cm', price: 5800, stock: 5, salesCount: 12, rating: 5.0, reviews: [], isDigital: false, isPremium: true },
  { id: 'p4', name: '苏绣真丝团扇', shopId: 'sh2', category: '刺绣', images: ['/images/products/fan1.jpg'], description: '手工苏绣团扇，真丝扇面，竹制扇柄，花鸟图案栩栩如生。', heritageSource: '苏绣', craftProcess: '在真丝扇面上手工刺绣花鸟图案，每把需耗时3-5天。', specifications: '扇面直径25cm', price: 388, originalPrice: 488, stock: 30, salesCount: 120, rating: 4.9, reviews: [], isDigital: false, isPremium: false },
  { id: 'p5', name: '苗族银饰手工项圈', shopId: 'sh3', category: '民俗配饰', images: ['/images/products/necklace1.jpg'], description: '纯手工打制苗银项圈，錾刻蝴蝶、花卉等苗族图腾纹样。', heritageSource: '苗族银饰锻制技艺', craftProcess: '将银料熔炼、捶打、拉丝、錾刻、焊接，全手工制成。', specifications: '重约50g，可调节', price: 880, stock: 20, salesCount: 65, rating: 4.7, reviews: [], isDigital: false, isPremium: false },
  { id: 'p6', name: '凤凰单丛·鸭屎香（2025春茶）', shopId: 'sh4', category: '传统美食', images: ['/images/products/tea1.jpg'], description: '正宗凤凰单丛鸭屎香，高香型乌龙茶，兰花香馥郁，回甘持久。', heritageSource: '潮汕工夫茶艺', craftProcess: '采自凤凰山海拔800米以上茶树，传统晒青、晾青、做青、杀青、揉捻、烘焙工艺。', specifications: '250g/罐', price: 298, stock: 200, salesCount: 450, rating: 4.8, reviews: [], isDigital: false, isPremium: false },
  { id: 'p7', name: '非遗纹样AI素材包·龙凤呈祥', shopId: '', category: '数字非遗纹样素材', images: ['/images/products/pattern1.jpg'], description: '高清非遗传统纹样素材包，含30款龙凤、祥云、花卉纹样，可商用。', heritageSource: '中国传统纹样', craftProcess: '', specifications: '30款AI/PNG格式，300dpi', price: 9.9, stock: 9999, salesCount: 1280, rating: 4.6, reviews: [], isDigital: true, isPremium: false },
  { id: 'p8', name: '非遗科普PPT模板合集', shopId: '', category: '数字非遗纹样素材', images: ['/images/products/ppt1.jpg'], description: '国风非遗科普PPT模板，适配中小学研学、高校课题、文化展览等场景。', heritageSource: '非遗综合', craftProcess: '', specifications: '20页模板，PPTX格式', price: 19.9, stock: 9999, salesCount: 890, rating: 4.7, reviews: [], isDigital: true, isPremium: false },
];

// ========== 民俗活动 ==========
export const mockActivities: Activity[] = [
  { id: 'a1', name: '景德镇国际陶瓷博览会', type: '庙会', region: '江西省景德镇市', date: '2026-10-18', endDate: '2026-10-22', address: '景德镇国际会展中心', coverImage: '/images/activities/ceramic-fair.jpg', description: '一年一度的陶瓷行业盛会，汇聚国内外陶瓷精品、大师作品展、手工体验、学术论坛。', experienceContent: '欣赏大师陶瓷作品、现场观摩制瓷工艺、亲手体验拉坯绘制', registrationLink: '#', ticketPrice: '免费预约', isPremium: false, },
  { id: 'a2', name: '苏州端午民俗文化节', type: '庙会', region: '江苏省苏州市', date: '2026-06-20', endDate: '2026-06-22', address: '苏州古胥门广场', coverImage: '/images/activities/suzhou-dragon.jpg', description: '苏州传统端午民俗活动，龙舟竞渡、粽子制作、香囊缝制、民俗巡游。', experienceContent: '观看龙舟赛、学习包粽子、亲手制作端午香囊', registrationLink: '#', ticketPrice: '免费', isPremium: false, },
  { id: 'a3', name: '贵州苗年节庆典', type: '非遗研学营', region: '贵州省黔东南州', date: '2026-11-07', endDate: '2026-11-10', address: '雷山县西江千户苗寨', coverImage: '/images/activities/miao-year.jpg', description: '苗族最隆重的传统节日，盛装巡游、芦笙舞、长桌宴、苗族古歌演唱。', experienceContent: '穿苗族盛装拍照、学跳芦笙舞、品尝长桌宴、学唱苗族古歌', registrationLink: '#', ticketPrice: '体验套餐298元/人', isPremium: false, },
  { id: 'a4', name: '陈家沟太极拳研学营', type: '非遗研学营', region: '河南省温县', date: '2026-08-15', endDate: '2026-08-20', address: '温县陈家沟太极拳学校', coverImage: '/images/activities/taiji-camp.jpg', description: '为期6天的太极拳深度研学，由陈氏太极拳传人亲自授课，含住宿餐饮。', experienceContent: '学习陈氏太极拳老架一路、太极推手、太极文化讲座', registrationLink: '#', ticketPrice: '会员价2680元/人（原价3280元）', isPremium: true, },
  { id: 'a5', name: '潮汕工夫茶文化市集', type: '手工市集', region: '广东省潮州市', date: '2026-09-15', endDate: '2026-09-17', address: '潮州牌坊街', coverImage: '/images/activities/tea-market.jpg', description: '潮汕工夫茶文化主题市集，汇集茶艺表演、手拉壶制作、凤凰单丛品鉴。', experienceContent: '观看潮汕工夫茶艺表演、体验手拉壶制作、品鉴多种凤凰单丛茶', registrationLink: '#', ticketPrice: '免费入场', isPremium: false, },
];

// ========== UGC帖子 ==========
export const mockUGCPosts: UGCPost[] = [
  { id: 'ugc1', userId: 'u4', username: '手艺旅行家', avatar: '/images/avatars/ugc1.jpg', title: '在景德镇亲手做了一只青花碗', content: '这次景德镇之旅最大的收获就是在古窑民俗区亲手拉坯做了一只青花碗！从揉泥到绘制，花了整整一个下午。虽然成品很粗糙，但那种亲手创造的满足感无法形容。老师傅说，陶瓷是有生命的，每一件作品都有自己的性格。我觉得他说得太对了！', images: ['/images/ugc/ugc1-1.jpg', '/images/ugc/ugc1-2.jpg'], tags: ['景德镇', '制瓷', '手工体验'], likes: 234, comments: [{ id: 'c1', userId: 'u5', username: '江南烟雨', avatar: '/images/avatars/comment1.jpg', content: '好棒！下次我也要去体验！', createdAt: '2026-05-20T10:30:00Z' }], collects: 45, isApproved: true, createdAt: '2026-05-18T08:00:00Z' },
  { id: 'ugc2', userId: 'u6', username: '民俗摄影控', avatar: '/images/avatars/ugc2.jpg', title: '西江苗寨的清晨与黄昏，美到窒息', content: '在西江千户苗寨住了三天，每天清晨看着云雾缭绕的吊脚楼，黄昏时分万家灯火亮起如繁星落地。这里不仅仅是一个旅游景点，更是一个活着的苗族文化博物馆。推荐大家一定要住一晚，感受苗寨的日夜更替。', images: ['/images/ugc/ugc2-1.jpg', '/images/ugc/ugc2-2.jpg', '/images/ugc/ugc2-3.jpg'], tags: ['西江苗寨', '摄影', '苗族文化'], likes: 567, comments: [], collects: 89, isApproved: true, createdAt: '2026-05-10T06:30:00Z' },
  { id: 'ugc3', userId: 'u7', username: '茶香一缕', avatar: '/images/avatars/ugc3.jpg', title: '跟着老师傅学了三天潮汕工夫茶', content: '潮州之行最难忘的是在牌坊街的一家老茶馆，跟着一位七十多岁的老茶人学了三天工夫茶。从选茶、温壶、洗茶到关公巡城、韩信点兵，每一道程序都有讲究。老茶人说：喝茶不只是喝茶，喝的是人生。', images: ['/images/ugc/ugc3-1.jpg'], tags: ['潮汕工夫茶', '茶文化', '传承'], likes: 345, comments: [], collects: 67, isApproved: true, createdAt: '2026-04-28T14:00:00Z' },
];

// ========== 会员方案 ==========
export const memberPlans: MemberPlan[] = [
  { tier: 'monthly', name: '月卡会员', price: 26.9, duration: '1个月', benefits: ['高清素材无限制下载', 'AI定制旅行报告完整版', '全站无广告体验', '匠人独家工艺视频', '线下体验活动9折优惠券', '数字素材每月免费领'], isPopular: false },
  { tier: 'yearly', name: '年卡会员', price: 148, originalPrice: 322.8, duration: '12个月（省174.8元）', benefits: ['月卡全部权益', '线下体验活动8折优惠券', '数字素材每季免费领', '会员专属非遗研学营', '生日好礼一份', '优先客服响应'], isPopular: true },
];

export const paidServices: PaidService[] = [
  { id: 'ps1', name: '私人非遗旅行规划报告', description: 'AI根据你的出发城市、出行天数、兴趣爱好，定制专属非遗旅行方案', price: 29.9, image: '/images/services/travel-plan.jpg', type: 'travel-plan' },
  { id: 'ps2', name: '非遗研学PPT/科普文案定制', description: 'AI生成专业非遗科普PPT大纲或完整科普文案，适配教学场景', price: 19.9, image: '/images/services/research-ppt.jpg', type: 'research-ppt' },
  { id: 'ps3', name: '单套非遗数字纹样素材', description: '高清非遗传统纹样素材，AI/PNG格式，可商用', price: 9.9, image: '/images/services/digital-pattern.jpg', type: 'digital-pattern' },
];

// ========== 分页数据获取函数 ==========
export async function getHeritageList(page: number = 1, pageSize: number = 6) {
  await delay(300);
  const start = (page - 1) * pageSize;
  const items = mockHeritageItems.slice(start, start + pageSize);
  return { items, total: mockHeritageItems.length, page, pageSize };
}

export async function getHeritageById(id: string) {
  await delay(200);
  return mockHeritageItems.find((item) => item.id === id) || null;
}

export async function getSpots() {
  await delay(300);
  return mockSpots;
}

export async function getShops() {
  await delay(300);
  return mockShops.map(shop => ({
    ...shop,
    products: mockProducts.filter(p => p.shopId === shop.id),
  }));
}

export async function getProducts() {
  await delay(200);
  return mockProducts;
}

export async function getActivities() {
  await delay(300);
  return mockActivities;
}

export function delay(ms: number = 500) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// 将所有关联数据挂接到店铺
export function getShopsWithProducts() {
  return mockShops.map(shop => ({
    ...shop,
    products: mockProducts.filter(p => p.shopId === shop.id),
  }));
}

// 获取入驻匠人展示 (用于首页)
export const featuredArtisans = mockShops.map(shop => ({
  id: shop.id,
  name: shop.ownerName,
  shopName: shop.name,
  avatar: shop.avatar,
  craft: shop.craftDescription,
  region: shop.region,
}));