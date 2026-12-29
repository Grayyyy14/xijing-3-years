// Auto-generated offline fallback bundle for v2.0 Roguelike Tower
(function (global) {
  global.XIJING_DATA = {
    acts: [
  {
    "act": 1,
    "id": "act1_shiyan",
    "name": "第一幕 · 实验中学",
    "subtitle": "发育期的阳光少年（尚未掉入低谷）",
    "period": "2015–2018 · 初中",
    "outfit": "middle",
    "defaultScene": "shiyan",
    "floors": 7,
    "tuitionCost": 0,
    "familySupport": 800,
    "intro": "那年你还在实验中学，成绩一般、长相一般、正值发育期。身边有沈阳、唐凯杰、盛俊辉（小盛学长）三个铁哥们，还没见识过什么叫全班孤立与零下三度。",
    "enemies": ["lv_wenjie", "shiyan_topper", "chen_zimo_jr"],
    "elites": ["chen_jiahao"],
    "boss": "boss_zhongkao"
  },
  {
    "act": 2,
    "id": "act2_gushan",
    "name": "第二幕 · 鼓山中学",
    "subtitle": "真假石俊杰与沉默教室",
    "period": "2018–2021 · 高中",
    "outfit": "highschool",
    "defaultScene": "gushan",
    "floors": 7,
    "tuitionCost": 1500,
    "familySupport": 2500,
    "intro": "踏入县城三高鼓山中学！本来据说稳进重点班，爸爸托关系反而阴差阳错让你遭遇了“真假石俊杰”分班乌龙……更大的风暴正在沉默的教室里酝酿。",
    "enemies": ["gushan_clique", "leilei_heartbreak", "lv_wenjie_hs"],
    "elites": ["fake_junjie"],
    "boss": "boss_monitor"
  },
  {
    "act": 3,
    "id": "act3_minban",
    "name": "第三幕 · 五年民办长征",
    "subtitle": "大专、专升本、虚报浙财与白月光",
    "period": "2021–2026 · 大专/本科/考研",
    "outfit": "xijing",
    "defaultScene": "campus",
    "floors": 7,
    "tuitionCost": 8000,
    "familySupport": 11000,
    "intro": "对沈阳的建议满口“好的好的”，转身开启民办大专→专升本经济学五年长征。期间有阿鸡哥与张磊（磊磊）的浙财乌龙、也有天津白月光董 ll 与“老二”的三排修罗场……",
    "enemies": ["dusty_chuhui", "minban_tuition", "zhecai_awkward"],
    "elites": ["dongll_laoer"],
    "boss": "boss_tiaoji"
  },
  {
    "act": 4,
    "id": "act4_xijing_early",
    "name": "第四幕 · 西京研一研二",
    "subtitle": "零下三度的皇帝与无数个“1”",
    "period": "2026.9–2028.6 · 西安西京学院",
    "outfit": "xijing",
    "defaultScene": "dorm",
    "floors": 7,
    "tuitionCost": 18000,
    "familySupport": 22000,
    "intro": "调剂关闭前压哨补录进去年刚新开的西京学院会计专硕！一年学费 3 万，寝室里有瘦如柴的双标子龙，师门有秒回“1”的孙菁师姐，KTV 里还有三连巴掌等着你……",
    "enemies": ["sunjing_senior", "doudou_mist", "pie_senior", "scam_agent"],
    "elites": ["zilong_duo", "ktv_drunk", "zilong_2"],
    "boss": "boss_chuhui_tkj"
  },
  {
    "act": 5,
    "id": "act5_xijing_final",
    "name": "第五幕 · 西京研三终章",
    "subtitle": "九万学费大清算与自我破局",
    "period": "2028.9–2029.6 · 毕业季",
    "outfit": "xijing",
    "defaultScene": "interview",
    "floors": 7,
    "tuitionCost": 18000,
    "familySupport": 18000,
    "intro": "八年民办长征最后一战！秋招毒舌总监拿着阿鸡哥大一过初会、CPA两门的简历模板压制你，新石溪兄弟们举着二维码上门催债——唯有直面心魔，才能真正上岸！",
    "enemies": ["thesis_jury", "cfo_interviewer"],
    "elites": ["xinxishi_debt"],
    "boss": "boss_inner_self"
  }
]
,
    events: [
  {
    "id": "ev_a1_black_bean",
    "act": 1,
    "scene": "shiyan",
    "npcSprite": "shenyang",
    "speaker": "实验中学 · 放学小卖部",
    "title": "Black Bean Star 结义",
    "body": "发育期的阳光午后！你成绩一般、长相一般，还没体会过日后的孤立与寒夜。小卖部门口，唐凯杰、沈阳、盛俊辉（小盛学长）和你四个初中死党喝着汽水，决定在 QQ 上建个只放彼此的分组叫 `Black Bean Star`！",
    "options": [
      {
        "label": "拉钩立誓一辈子死党",
        "desc": "立下铁律：往后无论去哪座城市，谁也不配和这三位坐一桌！（获得史诗羁绊）",
        "effects": { "dignity": 10, "social": 10, "money": -20 },
        "danmaku": [
          { "sender": "沈阳", "text": "Black Bean Star 正式成立！" },
          { "sender": "盛俊辉", "text": "一辈子的铁哥们，以后谁欺负你跟哥说" },
          { "sender": "唐凯杰", "text": "汽水20块你请了啊，先记你一功" }
        ]
      },
      {
        "label": "顺便借沈阳笔记抄两道题",
        "desc": "友情学习两手抓，趁发育期打好数理基础",
        "effects": { "study": 10, "dignity": 5, "social": 5 },
        "danmaku": [
          { "sender": "沈阳", "text": "笔记拿去抄，记得看懂步骤！" },
          { "sender": "cc哥哥", "text": "那时候的俊杰还是真听劝的阳光少年啊" }
        ]
      }
    ]
  },
  {
    "id": "ev_a1_growth_spurt",
    "act": 1,
    "scene": "shiyan",
    "npcSprite": "lv_wenjie",
    "speaker": "实验中学 · 课间走廊",
    "title": "发育期的课间日常与吕文杰脱鞋",
    "body": "午休教室里，同班的吕文杰刚打完篮球回来一脱鞋，一股难以名状的脚臭直冲天灵盖！旁边陈佳豪（大头）已经暴躁地要掀桌子了。",
    "options": [
      {
        "label": "屏住呼吸拉着盛俊辉溜操场",
        "desc": "溜去操场跑两圈避毒气，顺便把发育期体能练起来（为高中接力赛打基础！）",
        "effects": { "dignity": 8, "study": 4 },
        "danmaku": [
          { "sender": "盛俊辉", "text": "快跑快跑，吕文杰这脚味儿能熏晕一排人" },
          { "sender": "cc哥哥", "text": "这就是后来鼓山博尔特的体能起源吗？" }
        ]
      },
      {
        "label": "劝大头陈佳豪冷静点",
        "desc": "当一回和事佬，虽然有点冒险但稳住了班级秩序",
        "effects": { "social": 12, "dignity": -4, "money": 150 },
        "danmaku": [
          { "sender": "唐凯杰", "text": "敢劝大头冷静，初中胆子比读研时候大啊" }
        ]
      }
    ]
  },
  {
    "id": "ev_a1_zimo_chat",
    "act": 1,
    "scene": "shiyan",
    "npcSprite": "chen_zimo",
    "speaker": "实验中学 · 自习课",
    "title": "与陈梓末聊以后想干嘛",
    "body": "晚自习停电点蜡烛，同学陈梓末跟大家瞎聊以后读什么大学。那时候谁也不知道，多年以后陈梓末大专毕业居然去当了助教，而你将开启八年民办长征。",
    "options": [
      {
        "label": "认真定个小目标：稳冲县城高中",
        "desc": "发育期虽成绩一般，但肯啃题就有机会",
        "effects": { "study": 10, "dignity": 6 },
        "danmaku": [
          { "sender": "沈阳", "text": "初中先别想太远，把基础打牢！" }
        ]
      },
      {
        "label": "跟兄弟们偷溜去网吧看人打游戏",
        "desc": "青春哪能没有网吧，花点零花钱买个痛快",
        "effects": { "money": -60, "dignity": 12, "social": 8, "study": -3 },
        "danmaku": [
          { "sender": "cc哥哥", "text": "经典放学黑网吧五连坐！" }
        ]
      }
    ]
  },
  {
    "id": "ev_a1_stone_creek_leilei",
    "act": 1,
    "scene": "shiyan",
    "npcSprite": "zhecai_duo",
    "speaker": "石溪老乡聚会",
    "title": "偶遇石溪同乡张磊（磊磊）",
    "body": "周末在石溪村口碰见同乡张磊（磊磊），他正捧着习题册准备冲名校。多年以后他会和阿鸡哥一起在浙财读书，成为你“虚报考研院校”名场面的核心见证人。",
    "options": [
      {
        "label": "虚心请教学习方法",
        "desc": "趁早跟未来浙财高材生取取经",
        "effects": { "study": 11, "social": 6 },
        "danmaku": [
          { "sender": "张磊(磊磊)", "text": "都是石溪人，一起加油冲重点！" },
          { "sender": "孔老师", "text": "友情提示：这是石溪同乡磊磊，不是高中那个蕾蕾！" }
        ]
      },
      {
        "label": "吹牛说以后跟他在杭州会师",
        "desc": "早早埋下一颗“考浙财”的远期大饼",
        "effects": { "dignity": 10, "pie": 1, "money": 200 },
        "danmaku": [
          { "sender": "唐凯杰", "text": "好家伙，初中就开始给磊磊画考浙财的大饼了" }
        ]
      }
    ]
  },
  {
    "id": "ev_a2_relay_race",
    "act": 2,
    "scene": "gushan",
    "npcSprite": "student_generic",
    "speaker": "鼓山中学 · 秋季运动会",
    "title": "传奇高光：接力赛硬生生跑赢体育生！",
    "body": "鼓山中学秋季运动会 4×100 米接力决赛！你是最后一棒，隔壁道站着肌肉线条拉满的校队体育生。全场同学都在看热闹，接力棒拍进你手心的一瞬间，风在耳边呼啸！",
    "options": [
      {
        "label": "燃尽一切冲刺！干翻体育生！",
        "desc": "化身鼓山博尔特反超体育生冲线！解锁传奇成就与专属遗物【👟 鼓山接力钉鞋】！",
        "effects": { "dignity": 18, "social": 12 },
        "grantRelic": "relic_relay_spikes",
        "achievementId": "ach_gushan_bolt",
        "danmaku": [
          { "sender": "cc哥哥", "text": "卧槽！！俊杰真把体育生给超了！！全场起立！" },
          { "sender": "盛俊辉", "text": "鼓山博尔特！这是你高中最高光的十秒钟！" },
          { "sender": "唐凯杰", "text": "这波不吹牛，真能吹一辈子！" }
        ]
      },
      {
        "label": "稳妥跑完保体力刷题",
        "desc": "不拼命拉伤大腿，安全完赛回去看书",
        "effects": { "study": 10, "dignity": 6 },
        "danmaku": [
          { "sender": "沈阳", "text": "稳健，不受伤就行" }
        ]
      }
    ]
  },
  {
    "id": "ev_a2_lv_wenjie_danzhao",
    "act": 2,
    "scene": "gushan",
    "npcSprite": "lv_wenjie",
    "speaker": "鼓山中学 · 高三公告栏",
    "title": "对照组震撼：吕文杰单招进“专科小清华”",
    "body": "高三下学期大家还在题海里挣扎，初中脚臭的吕文杰也在鼓山中学，但他压根没盲目硬卷高考，果断走单招提前被“专科小清华”金华职业技术大学录取，已经开始潇洒放假了！",
    "options": [
      {
        "label": "向吕文杰请教单招与规划哲学",
        "desc": "解锁成就【专科小清华的凝视】，获得遗物【🎓 金职大单招简章】（商店8折）！",
        "effects": { "study": 8, "dignity": 6 },
        "grantRelic": "relic_lv_admission",
        "achievementId": "ach_lv_clear",
        "danmaku": [
          { "sender": "阿鸡哥", "text": "吕文杰是真清醒，单招进金职大省下几十万民办学费" },
          { "sender": "孔老师", "text": "脱鞋是生化武器，择校是人间清醒" }
        ]
      },
      {
        "label": "嘴硬“我肯定要走正规高考读本科”",
        "desc": "死守体面不甘心单招，结果离八年民办长征越来越近",
        "effects": { "dignity": 10, "money": 300 },
        "achievementId": "ach_lv_clear",
        "danmaku": [
          { "sender": "唐凯杰", "text": "后来发现读了个民办大专，学费翻五倍" }
        ]
      }
    ]
  },
  {
    "id": "ev_a2_gaokao_advice",
    "act": 2,
    "scene": "gushan",
    "npcSprite": "shenyang",
    "speaker": "沈阳 · 高考填志愿长途电话",
    "title": "高考放榜：沈阳苦口婆心劝填志愿",
    "body": "高考分数平庸，沈阳熬夜帮你查完院校库和性价比，苦口婆心在电话那头分析了整整一小时。你盯着电脑屏幕上看起来很时髦的民办大专“大数据与会计”，手指悬在确认键上。",
    "options": [
      {
        "label": "嘴上“好的好的”，转身选大数据与会计",
        "desc": "经典敷衍反射触发！保住当下体面，正式开启八年民办长征",
        "effects": { "dignity": 8, "money": 600 },
        "qteId": "qte_good_good",
        "danmaku": [
          { "sender": "沈阳", "text": "只要你一说‘好的好的’，我就知道你肯定反着选" },
          { "sender": "唐凯杰", "text": "大数据与会计，名字听起来比清华还时髦" }
        ]
      },
      {
        "label": "真听进去一半！提前买好初会教材",
        "desc": "虽然还是进了会计方向，但把沈阳的话记进了心里，实力大涨",
        "effects": { "study": 15, "money": -120, "dignity": 6 },
        "danmaku": [
          { "sender": "沈阳", "text": "泪目，平行时空终于听进去一次人话了！" }
        ]
      }
    ]
  },
  {
    "id": "ev_a3_chen_zimo_ta",
    "act": 3,
    "scene": "campus",
    "npcSprite": "chen_zimo",
    "speaker": "大专毕业节点 · 朋友圈彩蛋",
    "title": "偶遇初中同学陈梓末：大专毕业去当助教了！",
    "body": "你刚熬完三年民办大专、准备专升本冲民办本科，刷朋友圈突然刷到实验中学老同学陈梓末——人家大专一毕业居然直接去高校当助教了，工牌挂得倍儿体面！",
    "options": [
      {
        "label": "点个赞请教职场经验",
        "desc": "解锁彩蛋成就【🧑‍🏫 助教奇遇】，收获宝贵清醒认知与实操心态！",
        "effects": { "study": 10, "dignity": 8, "money": 400 },
        "achievementId": "ach_chen_zimo",
        "danmaku": [
          { "sender": "盛俊辉", "text": "陈梓末大专毕业直接当助教，走得稳啊" },
          { "sender": "cc哥哥", "text": "初中同学们各有出路，俊杰你也得支棱起来！" }
        ]
      },
      {
        "label": "暗暗较劲：等我专升本办升学宴！",
        "desc": "雄心勃勃冲进新石溪群里宣布：考上专升本绝对请大家吃顿大的！",
        "effects": { "dignity": 12, "pie": 1 },
        "achievementId": "ach_chen_zimo",
        "danmaku": [
          { "sender": "唐凯杰", "text": "升学宴大饼 +1！先拿小本本记下来！" }
        ]
      }
    ]
  },
  {
    "id": "ev_a3_zhecai_fake_apply",
    "act": 3,
    "scene": "campus",
    "npcSprite": "zhecai_duo",
    "speaker": "浙财双雄 · 张磊(磊磊) & 阿鸡哥",
    "title": "名场面：虚报考研院校（根本没报浙财）",
    "body": "整个大四你一直跟石溪同乡张磊（磊磊）说自己要考浙财！浙财会计本硕大神阿鸡哥（大一过初会、CPA过两门、目前炒股）热心给你打包了一大箱浙财真题笔记——可报名截止时，你其实偷偷报了绍兴文理学院……",
    "options": [
      {
        "label": "硬着头皮收下资料继续装考浙财",
        "desc": "解锁成就【空气浙财考生】！虽然被唐凯杰拷问，但阿鸡哥的真传笔记确实管用！",
        "effects": { "study": 14, "dignity": -6, "pie": 1 },
        "qteId": "qte_zhecai",
        "achievementId": "ach_zhecai_air",
        "danmaku": [
          { "sender": "张磊(磊磊)", "text": "俊杰，你准考证上咋写着绍兴文理学院啊？？" },
          { "sender": "阿鸡哥", "text": "哈哈哈没事，我这CPA两门底子的笔记考哪都能用" }
        ]
      },
      {
        "label": "坦白目标并向阿鸡哥虚心请教初会",
        "desc": "老实交代改报绍兴，阿鸡哥顺手送你【📒 阿鸡哥CPA手写笔记】残页心得！",
        "effects": { "study": 18, "dignity": 10, "social": 8 },
        "achievementId": "ach_zhecai_air",
        "danmaku": [
          { "sender": "阿鸡哥", "text": "坦诚好！记住会计核心就两句，先把初会考出来！" },
          { "sender": "沈阳", "text": "不装逼直接向真大佬取经，这波成长太大了" }
        ]
      }
    ]
  },
  {
    "id": "ev_a3_poverty_scholarship",
    "act": 3,
    "scene": "bbq",
    "npcSprite": "boss_tkj",
    "speaker": "新石溪群聊 · 贫困奖学金公告",
    "title": "转发贫困奖学金公告：等下来请吃顿大的！",
    "body": "民办本科发了贫困奖学金申请通知，你兴冲冲转发到新石溪群里准备画大饼，结果一个月后名单公布——根本没申上！",
    "options": [
      {
        "label": "经典起手式：等下笔钱到账绝对请！",
        "desc": "大饼数量 +1，保住当下慷慨的幻觉",
        "effects": { "dignity": 8, "pie": 1, "money": 500 },
        "danmaku": [
          { "sender": "唐凯杰", "text": "升学宴 + 贫困奖学金，两张史诗级大饼已入库！" },
          { "sender": "孔老师", "text": "这顿饭咱哥几个能从2023年吃到2030年" }
        ]
      },
      {
        "label": "不画饼了，去兼职攒钱请喝奶茶",
        "desc": "脚踏实地给兄弟每人点了杯奶茶，钱包小痛但赢得尊重",
        "effects": { "money": -180, "dignity": 14, "social": 10 },
        "danmaku": [
          { "sender": "沈阳", "text": "喝到了！比画一百张大饼都实在！" },
          { "sender": "盛俊辉", "text": "俊杰真兑现了，泪目！" }
        ]
      }
    ]
  },
  {
    "id": "ev_a3_ajige_stock",
    "act": 3,
    "scene": "campus",
    "npcSprite": "zhecai_duo",
    "speaker": "阿鸡哥（浙财会计本硕 · 炒股大神）",
    "title": "阿鸡哥分享 K 线与财务分析心得",
    "body": "大一就过初会、CPA 已过两门的阿鸡哥正在看大盘 K 线，顺手把一份上市公司财报分析模板甩给了你：“正儿八经学会计的，得看懂现金流和资产负债表！”",
    "options": [
      {
        "label": "死磕阿鸡哥的财报与初会方法",
        "desc": "实力大幅飙升，离拿初会证更近一大步！",
        "effects": { "study": 16, "dignity": 8 },
        "danmaku": [
          { "sender": "阿鸡哥", "text": "照这个节奏刷，初会闭着眼都能过" },
          { "sender": "张磊(磊磊)", "text": "向阿鸡哥看齐，别再躺平了！" }
        ]
      },
      {
        "label": "跟着拿 500 块生活费小试一把股票",
        "desc": "获得【📈 阿鸡哥炒股K线图】遗物（每战结束50%暴赚+1200）！",
        "effects": { "money": -500, "dignity": 6 },
        "grantRelic": "relic_stock_kline",
        "danmaku": [
          { "sender": "cc哥哥", "text": "还没考出初会先成大A股民了，勇气可嘉！" }
        ]
      }
    ]
  },
  {
    "id": "ev_a4_empty_classroom",
    "act": 4,
    "scene": "classroom",
    "npcSprite": "zilong",
    "speaker": "西京教学楼三楼 · 21:30 零下三度",
    "title": "零下三度的空教室：忍让还是回寝？",
    "body": "西安十二月寒风刺骨！子龙9点嫌你打游戏吵，凌晨12点自己开灯洗澡聊天。你拉紧羽绒服拉链站在零下三度的空教室门口，手指已经冻僵。",
    "options": [
      {
        "label": "坐空教室原地登基（🥶空教室+1）",
        "desc": "默念“牲畜的血液怎么能沾染皇帝”，尊严暴涨但挨冻打卡+1",
        "effects": { "dignity": 14, "frost": 1, "study": -4 },
        "qteId": "qte_hit_zilong",
        "danmaku": [
          { "sender": "cc哥哥", "text": "陛下又移驾三楼东侧行宫了！" },
          { "sender": "孔老师", "text": "羽绒服拉到下巴当皇帝，史上最冻人登基" }
        ]
      },
      {
        "label": "戴耳机直接回暖和寝室刷初会",
        "desc": "凭啥交住宿费自己挨冻？大步回寝室立规矩看书！",
        "effects": { "study": 12, "dignity": 10, "social": -6 },
        "danmaku": [
          { "sender": "沈阳", "text": "就该这样！别拿自己身体给双标室友买单" }
        ]
      }
    ]
  },
  {
    "id": "ev_a4_walk_home",
    "act": 4,
    "scene": "campus",
    "npcSprite": "doudou",
    "speaker": "西京校园 · 晚归路口",
    "title": "同校顺路走回校门：“送同门回学校”",
    "body": "开完组会和一个平时对你挺客气的女同门顺路走回西京宿舍区。新石溪群里正好 @ 你问干嘛去了。",
    "options": [
      {
        "label": "发群炫耀“刚才在送同门回学校”",
        "desc": "强行给自己加上护花使者主角滤镜，迎来唐凯杰无情拆台",
        "effects": { "dignity": 10, "social": 8 },
        "danmaku": [
          { "sender": "唐凯杰", "text": "？你俩不都住同一个学校吗，啥叫送她回学校？" },
          { "sender": "cc哥哥", "text": "顺路走=专程护送，主角光环拉满" }
        ]
      },
      {
        "label": "大方说顺路，顺便约成AA自习搭子",
        "desc": "不乱加戏、不献殷勤，轻松收获正向学习动力！",
        "effects": { "study": 14, "dignity": 8, "social": 6 },
        "danmaku": [
          { "sender": "沈阳", "text": "不自我加戏，平等相处太舒服了！" }
        ]
      }
    ]
  },
  {
    "id": "ev_a4_wangli_project",
    "act": 4,
    "scene": "shimen",
    "npcSprite": "sunjing",
    "speaker": "班主任导师 · 王丽",
    "title": "王丽老师派发带薪横向财税课题",
    "body": "导师兼班主任王丽找人整理一份真实企业税务调研报告，认真做完有 ¥1,800 劳务费 + 高额综测加分！",
    "options": [
      {
        "label": "踏实钻研上市公司财报高质量交付",
        "desc": "赚现钱 ¥1,800 + 大涨实力 + 综测分，一举三得！",
        "effects": { "money": 1800, "study": 14, "dignity": 10, "zongce": 3 },
        "danmaku": [
          { "sender": "沈阳", "text": "这才是正经搞钱涨实力的路子！" },
          { "sender": "阿鸡哥", "text": "财报分析扎实，越来越像专业会计了" }
        ]
      },
      {
        "label": "花两天兼职代账同步练实务",
        "desc": "连带校外小微企业一起跑，现金流暴涨 ¥2,400！",
        "effects": { "money": 2400, "study": 10, "dignity": 8 },
        "danmaku": [
          { "sender": "唐凯杰", "text": "2400真金白银到账，今晚烧烤有望了！" }
        ]
      }
    ]
  },
  {
    "id": "ev_a4_sister_support",
    "act": 4,
    "scene": "dorm",
    "npcSprite": "shenyang",
    "speaker": "亲姐姐 · 微信转账",
    "title": "降温了，姐姐悄悄转来 ¥1,500",
    "body": "西安突降大雪，自己工作攒钱也不容易的姐姐悄悄给你转了 ¥1,500：“西安冷吧？买件厚衣服，别省着不吃饭，不够再跟姐说。”",
    "options": [
      {
        "label": "收下心意，购置正版真题与保暖装备",
        "desc": "获得 ¥1,500 + 回复尊严 + 赠送遗物【🧣 姐姐织的暖围巾】！",
        "effects": { "money": 1500, "dignity": 12, "study": 8 },
        "grantRelic": "relic_sister_scarf",
        "danmaku": [
          { "sender": "沈阳", "text": "家人永远是底气，今年一定争口气考出证！" },
          { "sender": "盛俊辉", "text": "好姐姐！加油俊杰！" }
        ]
      },
      {
        "label": "把一半退给姐姐，靠财务处助管自力更生",
        "desc": "只收 ¥800，主动面试拿下暖气十足的财务处助管岗再赚 ¥2,000！",
        "effects": { "money": 2800, "dignity": 16, "study": 6 },
        "danmaku": [
          { "sender": "唐凯杰", "text": "有担当！这波比原地登基硬气一万倍！" }
        ]
      }
    ]
  },
  {
    "id": "ev_a4_cnki_trap",
    "act": 4,
    "scene": "shimen",
    "npcSprite": "sunjing",
    "speaker": "同门小组群 · 知网查重",
    "title": "作业需要知网查重（¥45）",
    "body": "论文明天截止需要知网查重报告，一次要 ¥45。同门女生主动说可以免费帮你查一下，但你知道欠下人情以后八成要替人家讲 15 分钟 AI 视频。",
    "options": [
      {
        "label": "自己爽快花 ¥45，绝不欠人情！",
        "desc": "花小钱买自由！获得遗物【📄 知网免费查重券】！",
        "effects": { "money": -45, "dignity": 12, "study": 6 },
        "grantRelic": "relic_cnki_voucher",
        "danmaku": [
          { "sender": "唐凯杰", "text": "终于算明白账了！45块买断免费劳动力风险！" }
        ]
      },
      {
        "label": "省下 45 块蹭同门免费查重",
        "desc": "当下省了钱、涨了表面社交，但心里隐隐觉得亏了",
        "effects": { "social": 12, "dignity": -8 },
        "qteId": "qte_ai_video",
        "danmaku": [
          { "sender": "孔老师", "text": "命运馈赠的45块查重，早已标好了代讲AI视频的价格" }
        ]
      }
    ]
  },
  {
    "id": "ev_a5_bbq_clear_pie",
    "act": 5,
    "scene": "bbq",
    "npcSprite": "boss_tkj",
    "speaker": "老家深夜烧烤摊 · 新石溪全员集合",
    "title": "毕业前终极聚会：大饼清算之夜！",
    "body": "2029年春，沈阳、唐凯杰、盛俊辉（小盛学长）、孔老师、cc哥哥、张磊（磊磊）和阿鸡哥难得齐聚烧烤摊！大家盯着桌上的账单，笑眯眯看着你——这是你清零十一年请客大饼的绝佳机会！",
    "options": [
      {
        "label": "豪气抢过二维码扫码买单！（清零大饼！）",
        "desc": "花费 ¥1,200 痛快请全桌兄弟吃顿大的！欠大饼瞬间清零，冲刺 SSR 真结局必备！",
        "effects": { "money": -1200, "dignity": 24, "social": 12 },
        "clearPie": true,
        "achievementId": "ach_pie_zero",
        "danmaku": [
          { "sender": "唐凯杰", "text": "卧槽！！历史性时刻！十一年大饼账本今天当场烧掉！" },
          { "sender": "沈阳", "text": "这顿烧烤值千金！敬我们的 Black Bean Star！" },
          { "sender": "盛俊辉", "text": "今晚全员起立给俊杰敬酒！" }
        ]
      },
      {
        "label": "手头太紧，再画最后一张毕业大饼",
        "desc": "“等发第一个月工资直接请海底捞！”（大饼 +1）",
        "effects": { "dignity": 4, "pie": 1, "social": -8 },
        "qteId": "qte_treat_dinner",
        "danmaku": [
          { "sender": "唐凯杰", "text": "行，海底捞的饼我先记到 2035 年" },
          { "sender": "cc哥哥", "text": "真结局大门缓缓关上了一半..." }
        ]
      }
    ]
  },
  {
    "id": "ev_a5_tax_exam_sprint",
    "act": 5,
    "scene": "study",
    "npcSprite": "zhecai_duo",
    "speaker": "税务省考 / 初会终极冲刺",
    "title": "毕业前最后一次硬核提分窗口",
    "body": "阿鸡哥把自己过 CPA 两门整理出的税务实务精华发给了你，沈阳也在群里帮你圈出了老家竞争比只有 1:18 的税务局会计专硕岗！",
    "options": [
      {
        "label": "全真闭关死磕真题与税务实操",
        "desc": "实力狂涨 +22，冲破 80 即可稳拿【初级会计合格证】！",
        "effects": { "money": -300, "study": 22, "dignity": 12 },
        "danmaku": [
          { "sender": "阿鸡哥", "text": "把增值税和所得税彻底吃透，面试官问不倒你！" },
          { "sender": "沈阳", "text": "最后冲刺了兄弟，稳住就是大逆袭！" }
        ]
      },
      {
        "label": "帮唐凯杰餐饮店理清小规模税务申报",
        "desc": "学以致用赚 ¥1,500 咨询红包 + 实力 +12！",
        "effects": { "money": 1500, "study": 12, "dignity": 14 },
        "danmaku": [
          { "sender": "唐凯杰", "text": "卧槽专业！！1500咨询费拿好，九万学费没白花！" }
        ]
      }
    ]
  },
  {
    "id": "ev_a5_internship_offer",
    "act": 5,
    "scene": "interview",
    "npcSprite": "cfo_boss",
    "speaker": "西安会计师事务所 · 终面回血",
    "title": "忙季审计项目奖金结算",
    "body": "你在研三咬牙跟完了一个年报审计底稿项目，项目经理对你核对凭证的细心刮目相看，当场给你发了项目补贴并给出转正推荐信！",
    "options": [
      {
        "label": "收下 ¥3,200 补贴与推荐信",
        "desc": "现金流大回血，自信心爆棚，底气十足迎接最终 Boss！",
        "effects": { "money": 3200, "dignity": 15, "study": 12 },
        "danmaku": [
          { "sender": "沈阳", "text": "凭真本事挣来的钱和尊重，腰杆彻底直了！" },
          { "sender": "张磊(磊磊)", "text": "石溪人的骄傲，冲进终局礼堂吧！" }
        ]
      }
    ]
  }
]
,
    combat: {
  "playerMoves": [
    {
      "id": "strike",
      "name": "硬刚立规矩",
      "icon": "⚡",
      "cost": 1,
      "type": "attack",
      "baseDmg": 14,
      "desc": "造成 {dmg} 点气势打击，打破退让反射",
      "action": "defend"
    },
    {
      "id": "shield",
      "name": "体面护盾",
      "icon": "👑",
      "cost": 1,
      "type": "defense",
      "baseBlock": 13,
      "healDignity": 3,
      "desc": "获得 {block} 点护盾抵挡伤害，并回复 3 点尊严",
      "action": "emperor"
    },
    {
      "id": "accounting",
      "name": "实力降维",
      "icon": "📘",
      "cost": 1,
      "type": "study_attack",
      "baseDmg": 7,
      "studyScale": 0.32,
      "desc": "造成 {dmg} 点专业打击（随📘实力值大幅成长！）",
      "action": "study"
    },
    {
      "id": "bluff_pie",
      "name": "嘴硬画饼反制",
      "icon": "🫓",
      "cost": 1,
      "type": "qte_trick",
      "baseDmg": 10,
      "desc": "发动嘴硬找补（触发限时QTE！答对暴击 {crit} 伤+叠盾，失误自损）",
      "action": "pie"
    }
  ],
  "enemies": {
    "lv_wenjie": {
      "id": "lv_wenjie",
      "name": "吕文杰（脚臭预警）",
      "title": "实验中学同窗",
      "sprite": "lv_wenjie",
      "scene": "shiyan",
      "maxHp": 40,
      "rewardMoney": 450,
      "rewardStudy": 4,
      "introQuote": "刚打完球脱鞋透气，生化毒气弥漫教室！",
      "danmaku": [
        { "sender": "cc哥哥", "text": "吕文杰把鞋脱了！全班速撤！" },
        { "sender": "唐凯杰", "text": "这味儿冲得发育期提前结束了" }
      ],
      "intents": [
        { "type": "debuff_attack", "label": "生化脱鞋熏击", "dmg": 9, "debuff": "stink", "debuffTurns": 2 },
        { "type": "attack", "label": "球场冲撞", "dmg": 12 },
        { "type": "block_attack", "label": "臭袜防御反击", "dmg": 8, "block": 8 }
      ]
    },
    "shiyan_topper": {
      "id": "shiyan_topper",
      "name": "实验中学卷王",
      "title": "年级前十学霸",
      "sprite": "student_generic",
      "scene": "shiyan",
      "maxHp": 44,
      "rewardMoney": 500,
      "rewardStudy": 7,
      "introQuote": "月考刚结束，卷王拿着满分数学卷路过你桌边。",
      "danmaku": [
        { "sender": "沈阳", "text": "初中先打好底子，别光顾着玩啊" },
        { "sender": "盛俊辉", "text": "Black Bean Star 帮你压阵！" }
      ],
      "intents": [
        { "type": "attack", "label": "满分压迫", "dmg": 10 },
        { "type": "block_attack", "label": "刷题护体", "dmg": 8, "block": 10 },
        { "type": "heavy", "label": "压轴大题暴击", "dmg": 15 }
      ]
    },
    "chen_zimo_jr": {
      "id": "chen_zimo_jr",
      "name": "陈梓末（初中切磋）",
      "title": "未来大专助教潜质",
      "sprite": "chen_zimo",
      "scene": "shiyan",
      "maxHp": 42,
      "rewardMoney": 480,
      "rewardStudy": 6,
      "introQuote": "课间跟陈梓末争辩一道数学题，谁也不服谁！",
      "danmaku": [
        { "sender": "孔老师", "text": "谁能想到多年以后人家大专毕业去当助教了" }
      ],
      "intents": [
        { "type": "attack", "label": "讲台口才试炼", "dmg": 10 },
        { "type": "attack", "label": "粉笔头点名", "dmg": 11 },
        { "type": "block_attack", "label": "助教预备式", "dmg": 9, "block": 8 }
      ]
    },
    "chen_jiahao": {
      "id": "chen_jiahao",
      "name": "陈佳豪（大头）",
      "title": "脾气火爆社会人 · 精英",
      "sprite": "chen_jiahao",
      "scene": "shiyan",
      "isElite": true,
      "maxHp": 64,
      "rewardMoney": 900,
      "rewardStudy": 6,
      "introQuote": "绰号“大头”的陈佳豪脾气一点就炸，堵在走廊门口怒目而视！",
      "danmaku": [
        { "sender": "cc哥哥", "text": "卧槽是大头陈佳豪！快开体面护盾！" },
        { "sender": "沈阳", "text": "看他蓄力的时候一定要叠盾别硬吃！" }
      ],
      "intents": [
        { "type": "attack", "label": "大头怒吼震慑", "dmg": 12 },
        { "type": "charge", "label": "社会人暴怒蓄力（下回合重击！）", "dmg": 0, "block": 10 },
        { "type": "heavy", "label": "火爆铁头功", "dmg": 22 }
      ]
    },
    "boss_zhongkao": {
      "id": "boss_zhongkao",
      "name": "中考放榜与志愿路口",
      "title": "第一幕关底 Boss",
      "sprite": "exam_boss",
      "scene": "study",
      "isBoss": true,
      "maxHp": 82,
      "rewardMoney": 1500,
      "rewardStudy": 10,
      "introQuote": "2018年中考放榜！分数线压顶，通往鼓山中学的大门正在缓缓开启！",
      "danmaku": [
        { "sender": "沈阳", "text": "第一幕关底 Boss 来了，稳扎稳打过中考！" },
        { "sender": "盛俊辉", "text": "兄弟们挺你，冲过去！" }
      ],
      "intents": [
        { "type": "attack", "label": "理综压轴题", "dmg": 12 },
        { "type": "debuff_attack", "label": "志愿焦虑袭来", "dmg": 11, "debuff": "isolate", "debuffTurns": 2 },
        { "type": "charge", "label": "分数线公示蓄力", "dmg": 0, "block": 14 },
        { "type": "heavy", "label": "最终录取核验", "dmg": 21 }
      ]
    },
    "gushan_clique": {
      "id": "gushan_clique",
      "name": "鼓山起哄小团体",
      "title": "走廊冷嘲热讽二人组",
      "sprite": "gushan_clique",
      "scene": "gushan",
      "maxHp": 54,
      "rewardMoney": 650,
      "rewardStudy": 5,
      "introQuote": "课间走过走廊，班长那帮跟班故意提高音量哄笑！",
      "danmaku": [
        { "sender": "唐凯杰", "text": "别怕，这回平行时空重来，直接干他们！" }
      ],
      "intents": [
        { "type": "debuff_attack", "label": "分组没人要", "dmg": 11, "debuff": "isolate", "debuffTurns": 2 },
        { "type": "attack", "label": "走廊阴阳哄笑", "dmg": 14 },
        { "type": "block_attack", "label": "抱团排挤", "dmg": 10, "block": 10 }
      ]
    },
    "leilei_heartbreak": {
      "id": "leilei_heartbreak",
      "name": "初恋幻影 · 蕾蕾",
      "title": "转身牵手班长的心碎记忆",
      "sprite": "leilei",
      "scene": "gushan",
      "maxHp": 56,
      "rewardMoney": 600,
      "rewardStudy": 6,
      "introQuote": "刚确认关系没多久，蕾蕾转身就跟手握话语权的班长走在一起……",
      "danmaku": [
        { "sender": "孔老师", "text": "注意！这是高中初恋蕾蕾，不是石溪同乡张磊(磊磊)！" },
        { "sender": "沈阳", "text": "别内耗，早点看清往前走！" }
      ],
      "intents": [
        { "type": "attack", "label": "突然冷淡划清界限", "dmg": 13 },
        { "type": "debuff_attack", "label": "当众牵手班长暴击", "dmg": 15, "debuff": "isolate", "debuffTurns": 2 },
        { "type": "attack", "label": "回忆反复内耗", "dmg": 12 }
      ]
    },
    "lv_wenjie_hs": {
      "id": "lv_wenjie_hs",
      "name": "吕文杰（单招觉醒版）",
      "title": "金华职业技术大学准新生",
      "sprite": "lv_wenjie",
      "scene": "gushan",
      "maxHp": 54,
      "rewardMoney": 700,
      "rewardStudy": 8,
      "introQuote": "同样在鼓山中学，脚臭的吕文杰人间清醒，直接单招提前上岸“专科小清华”金华职业技术大学！",
      "danmaku": [
        { "sender": "阿鸡哥", "text": "吕文杰这波单招进金职大，比盲目八年民办清醒十倍" },
        { "sender": "唐凯杰", "text": "连脚臭哥都提前上岸了，俊杰你咋还在画饼？" }
      ],
      "intents": [
        { "type": "debuff_attack", "label": "升级版臭脚毒气", "dmg": 11, "debuff": "stink", "debuffTurns": 2 },
        { "type": "attack", "label": "金职大录取通知炫耀", "dmg": 15 },
        { "type": "block_attack", "label": "提前放暑假护体", "dmg": 10, "block": 12 }
      ]
    },
    "fake_junjie": {
      "id": "fake_junjie",
      "name": "真假石俊杰（分班乌龙）",
      "title": "镜像差生石俊杰 & 乌龙中间人 · 精英",
      "sprite": "fake_junjie",
      "scene": "gushan",
      "isElite": true,
      "maxHp": 82,
      "rewardMoney": 1300,
      "rewardStudy": 8,
      "qteId": "qte_fake_junjie",
      "introQuote": "据你所说本来稳进重点班，爸爸托关系却被中间人误认成了“成绩差的石俊杰”塞进普通班！镜像体挡在重点班门口！",
      "danmaku": [
        { "sender": "唐凯杰", "text": "等等！既然你本来能进重点班，你爸为啥还要托关系？！" },
        { "sender": "孔老师", "text": "鼓山中学头号悬案：真假美猴王之真假石俊杰！" }
      ],
      "intents": [
        { "type": "attack", "label": "分班名单错换", "dmg": 14 },
        { "type": "qte_strike", "label": "唐凯杰突袭质检（逻辑漏洞！）", "dmg": 18 },
        { "type": "heavy", "label": "被塞进普通班重击", "dmg": 22 }
      ]
    },
    "boss_monitor": {
      "id": "boss_monitor",
      "name": "鼓山班长（孤立之王）",
      "title": "第二幕关底 Boss · 十年心魔起点",
      "sprite": "boss_monitor",
      "scene": "gushan",
      "isBoss": true,
      "maxHp": 102,
      "rewardMoney": 2000,
      "rewardStudy": 12,
      "introQuote": "走进教室，四十多双眼睛突然同时安静。鼓山班长冷笑着收拢全班话语权——这一战，决定你能不能打破十年阴影！",
      "danmaku": [
        { "sender": "沈阳", "text": "就是他！所有退让恐惧的源头，用盾顶住重击干爆他！" },
        { "sender": "盛俊辉", "text": "平行时空复仇之战，别怂！" }
      ],
      "intents": [
        { "type": "debuff_attack", "label": "四十双眼睛瞬间安静", "dmg": 14, "debuff": "isolate", "debuffTurns": 2 },
        { "type": "attack", "label": "班委话语权碾压", "dmg": 16 },
        { "type": "charge", "label": "煽动全班孤立蓄力", "dmg": 0, "block": 16 },
        { "type": "heavy", "label": "孤立结界终极重压", "dmg": 26 }
      ]
    },
    "dusty_chuhui": {
      "id": "dusty_chuhui",
      "name": "吃灰初会网课怪",
      "title": "永远停在“第1讲 12%”",
      "sprite": "exam_boss",
      "scene": "study",
      "maxHp": 64,
      "rewardMoney": 800,
      "rewardStudy": 10,
      "introQuote": "从大专存到本科的《初级会计精讲》网盘发出了嘲笑——阿鸡哥大一就过了，你还在改文件夹名字！",
      "danmaku": [
        { "sender": "阿鸡哥", "text": "初会大一顺手就考了啊，咋拖了五年还没过？" },
        { "sender": "沈阳", "text": "赶紧刷分录干掉拖延症！" }
      ],
      "intents": [
        { "type": "attack", "label": "借贷分录糊脸", "dmg": 15 },
        { "type": "block_attack", "label": "改名《必过终极版》拖延", "dmg": 12, "block": 12 },
        { "type": "heavy", "label": "税率改版暴击", "dmg": 21 }
      ]
    },
    "minban_tuition": {
      "id": "minban_tuition",
      "name": "民办学费抽水机",
      "title": "大专+专升本五年账单",
      "sprite": "tuition_monster",
      "scene": "campus",
      "maxHp": 68,
      "rewardMoney": 1500,
      "rewardStudy": 6,
      "introQuote": "贫困奖学金没评上，升学宴大饼却先画了出去，民办账单准时上门收割！",
      "danmaku": [
        { "sender": "唐凯杰", "text": "说好的升学宴和贫困奖学金请客呢？记账本已打开！" }
      ],
      "intents": [
        { "type": "attack", "label": "天价学费抽血", "dmg": 16 },
        { "type": "debuff_attack", "label": "穷鬼自卑触发", "dmg": 14, "debuff": "isolate", "debuffTurns": 2 },
        { "type": "heavy", "label": "账单连环轰炸", "dmg": 22 }
      ]
    },
    "zhecai_awkward": {
      "id": "zhecai_awkward",
      "name": "虚报浙财修罗场",
      "title": "张磊(磊磊) & 阿鸡哥的热心资料",
      "sprite": "zhecai_duo",
      "scene": "campus",
      "maxHp": 72,
      "rewardMoney": 1100,
      "rewardStudy": 12,
      "qteId": "qte_zhecai",
      "introQuote": "一直跟石溪同乡张磊（磊磊）说自己考浙财，浙财本硕大神阿鸡哥还热心塞来一堆复习资料——可你其实压根没报浙财！",
      "danmaku": [
        { "sender": "张磊(磊磊)", "text": "俊杰，阿鸡哥给你整理的浙财真题看完了没？" },
        { "sender": "阿鸡哥", "text": "大一过初会CPA过两门，顺便炒股，浙财复试有不懂问我" },
        { "sender": "唐凯杰", "text": "笑死，根本没报浙财硬蹭资料！" }
      ],
      "intents": [
        { "type": "attack", "label": "阿鸡哥CPA两门降维打击", "dmg": 16 },
        { "type": "qte_strike", "label": "磊磊灵魂发问（考的啥专业？）", "dmg": 20 },
        { "type": "block_attack", "label": "热心资料堆成山", "dmg": 14, "block": 14 }
      ]
    },
    "dongll_laoer": {
      "id": "dongll_laoer",
      "name": "董 ll & 老二（三排修罗场）",
      "title": "天津白月光与同居三年男友 · 精英",
      "sprite": "dongll_laoer",
      "scene": "ktv",
      "isElite": true,
      "maxHp": 94,
      "rewardMoney": 1800,
      "rewardStudy": 10,
      "qteId": "qte_sansan",
      "introQuote": "天津白月光董 ll 和大学同居三年的男友“老二”拉你组队三排！你一边自称“三三”，一边还要忍受对面疯狂秀恩爱！",
      "danmaku": [
        { "sender": "孔老师", "text": "人家同居三年叫老二，你搁这自称三三还陪着三排？！" },
        { "sender": "cc哥哥", "text": "三排变电灯泡，伤害溢出了兄弟！" }
      ],
      "intents": [
        { "type": "attack", "label": "“记得你生日和口味”温柔刀", "dmg": 16 },
        { "type": "qte_strike", "label": "三排连麦秀恩爱暴击", "dmg": 22 },
        { "type": "charge", "label": "赴天津之约买票冲动", "dmg": 0, "block": 14 },
        { "type": "heavy", "label": "老二宣示主权", "dmg": 27 }
      ]
    },
    "boss_tiaoji": {
      "id": "boss_tiaoji",
      "name": "绍兴落榜 & 调剂最后10分钟",
      "title": "第三幕关底 Boss · 压哨补录战",
      "sprite": "boss_tiaoji",
      "scene": "study",
      "isBoss": true,
      "maxHp": 120,
      "rewardMoney": 2600,
      "rewardStudy": 14,
      "introQuote": "一志愿绍兴文理落榜！调剂前几批全石沉大海，系统还有 10 分钟关闭——顶住窒息倒计时，抓住西京学院最后一根稻草！",
      "danmaku": [
        { "sender": "沈阳", "text": "顶住！挺过最后倒计时就能压哨上岸！" },
        { "sender": "唐凯杰", "text": "虽然西京一年三万，但先活下来再说！" }
      ],
      "intents": [
        { "type": "attack", "label": "一志愿落榜暴击", "dmg": 17 },
        { "type": "debuff_attack", "label": "前几批调剂全拒", "dmg": 15, "debuff": "isolate", "debuffTurns": 2 },
        { "type": "charge", "label": "系统关闭 60 秒倒计时", "dmg": 0, "block": 18 },
        { "type": "heavy", "label": "最终压哨面试考官压迫", "dmg": 29 }
      ]
    },
    "sunjing_senior": {
      "id": "sunjing_senior",
      "name": "审计班长 · 孙菁师姐",
      "title": "王丽导师后援会派活总管",
      "sprite": "sunjing",
      "scene": "shimen",
      "maxHp": 82,
      "rewardMoney": 1100,
      "rewardStudy": 8,
      "qteId": "qte_ai_video",
      "introQuote": "14:21 两条语音袭来：“子慧职规赛、万万来姨妈，这15分钟AI唐氏视频你去讲，顺便把这叠表手抄了加综测！”",
      "danmaku": [
        { "sender": "孔老师", "text": "师姐没手？跨班还能给你加综测？" },
        { "sender": "唐凯杰", "text": "千万别条件反射扣 1 啊！" }
      ],
      "intents": [
        { "type": "attack", "label": "14:21 语音点名代讲", "dmg": 18 },
        { "type": "qte_strike", "label": "跨班手抄画饼（逻辑质检！）", "dmg": 22 },
        { "type": "block_attack", "label": "师门靠山滤镜", "dmg": 15, "block": 14 }
      ]
    },
    "doudou_mist": {
      "id": "doudou_mist",
      "name": "26岁暧昧大师 · 豆豆",
      "title": "图书馆捂手与小团体冷落",
      "sprite": "doudou",
      "scene": "ktv",
      "maxHp": 80,
      "rewardMoney": 1000,
      "rewardStudy": 8,
      "introQuote": "豆豆笑着说“我喜欢暧昧期”，顺手翻到你 QQ 里只有沈阳、唐凯杰、盛俊辉的 Black Bean Star 分组……",
      "danmaku": [
        { "sender": "沈阳", "text": "董ll都不配跟咱们坐一桌，清醒点！" },
        { "sender": "cc哥哥", "text": "积分暖手宝正在掉耐久！" }
      ],
      "intents": [
        { "type": "debuff_attack", "label": "“我喜欢暧昧期”迷雾", "dmg": 16, "debuff": "isolate", "debuffTurns": 2 },
        { "type": "attack", "label": "背着你小团体吃火锅", "dmg": 20 },
        { "type": "heavy", "label": "Black Bean Star 灵魂发问", "dmg": 24 }
      ]
    },
    "pie_senior": {
      "id": "pie_senior",
      "name": "竞赛画饼学姐",
      "title": "永远不到账的 1000 块",
      "sprite": "sunjing",
      "scene": "shimen",
      "maxHp": 78,
      "rewardMoney": 1400,
      "rewardStudy": 9,
      "introQuote": "“俊杰帮我赶篇竞赛论文，得奖分你 1000！”——大半年过去了连个微信红包的影子都没见着！",
      "danmaku": [
        { "sender": "唐凯杰", "text": "西京金融闭环：学姐发债，俊杰认购！" }
      ],
      "intents": [
        { "type": "attack", "label": "通宵改数据压榨", "dmg": 17 },
        { "type": "block_attack", "label": "1000元虚幻支票护盾", "dmg": 14, "block": 16 },
        { "type": "attack", "label": "已读回个“辛苦啦”", "dmg": 20 }
      ]
    },
    "scam_agent": {
      "id": "scam_agent",
      "name": "保过班推销学长",
      "title": "1500元盗版PDF割韭菜王",
      "sprite": "scam_agent",
      "scene": "campus",
      "maxHp": 76,
      "rewardMoney": 1600,
      "rewardStudy": 8,
      "introQuote": "图书馆门口拦住你猛夸“一看就是有领导气质的硕士”，让你扫码交 1500 买内部押题班！",
      "danmaku": [
        { "sender": "孔老师", "text": "省6块配送费，转身被人叫两声帅哥割1500？" }
      ],
      "intents": [
        { "type": "attack", "label": "“硕士气质”甜言蜜语", "dmg": 16 },
        { "type": "heavy", "label": "1500元强制扫码推销", "dmg": 23 },
        { "type": "block_attack", "label": "假保过协议护身", "dmg": 14, "block": 14 }
      ]
    },
    "zilong_duo": {
      "id": "zilong_duo",
      "name": "子龙（瘦如柴）& 烟友",
      "title": "深夜00:15双标霸凌组合 · 精英",
      "sprite": "zilong",
      "scene": "dorm",
      "isElite": true,
      "maxHp": 112,
      "rewardMoney": 2000,
      "rewardStudy": 10,
      "qteId": "qte_hit_zilong",
      "introQuote": "9点嫌你打游戏吵，凌晨12点开大灯洗澡大声聊天，阳台二手烟倒灌——今天你是去零下三度空教室，还是当场立规矩？！",
      "danmaku": [
        { "sender": "孔老师", "text": "瘦得跟根柴一样，干他啊！" },
        { "sender": "cc哥哥", "text": "经典台词预警：牲畜的血液怎么能沾染皇帝！" }
      ],
      "intents": [
        { "type": "debuff_attack", "label": "阳台二手烟倒灌", "dmg": 17, "debuff": "smoke", "debuffTurns": 3 },
        { "type": "qte_strike", "label": "00:15开大灯洗澡聊天", "dmg": 23 },
        { "type": "charge", "label": "温柔叫第四室友名字（蓄力孤立）", "dmg": 0, "block": 16 },
        { "type": "heavy", "label": "逐出寝室→零下三度流放", "dmg": 29 }
      ]
    },
    "ktv_drunk": {
      "id": "ktv_drunk",
      "name": "KTV 醉酒室友",
      "title": "无道歉三连巴掌战神 · 精英",
      "sprite": "ktv_drunk",
      "scene": "ktv",
      "isElite": true,
      "maxHp": 108,
      "rewardMoney": 1900,
      "rewardStudy": 8,
      "qteId": "qte_ktv_slap",
      "introQuote": "你全程掐酒量用绅士手护人，反被醉酒室友连骂带打！打头、推头、甩脸三连蓄势待发！",
      "danmaku": [
        { "sender": "沈阳", "text": "这次千万别再忍着说什么保留体面了，给我反击！" },
        { "sender": "唐凯杰", "text": "看准她蓄力三连巴掌的回合，叠满护盾或打断！" }
      ],
      "intents": [
        { "type": "attack", "label": "第一掌：莫名打头", "dmg": 18 },
        { "type": "charge", "label": "醉酒暴走蓄力（三连预警！）", "dmg": 0, "block": 14 },
        { "type": "heavy", "label": "第二推头 + 第三甩脸连击", "dmg": 32 }
      ]
    },
    "zilong_2": {
      "id": "zilong_2",
      "name": "盲盒室友 · 子龙 2.0",
      "title": "两点开麦打瓦升级版 · 精英",
      "sprite": "zilong",
      "scene": "classroom",
      "isElite": true,
      "maxHp": 110,
      "rewardMoney": 2100,
      "rewardStudy": 10,
      "introQuote": "换寝室没提前联系任何人，老师盲盒一塞——竟抽出了凌晨两点外放开麦打瓦的子龙 Pro Max！",
      "danmaku": [
        { "sender": "唐凯杰", "text": "不是说本来能跟师哥住吗？托的啥关系？" }
      ],
      "intents": [
        { "type": "debuff_attack", "label": "通宵外放音浪", "dmg": 18, "debuff": "smoke", "debuffTurns": 2 },
        { "type": "attack", "label": "盲盒精神折磨", "dmg": 22 },
        { "type": "heavy", "label": "零下三度寒风刺骨", "dmg": 28 }
      ]
    },
    "boss_chuhui_tkj": {
      "id": "boss_chuhui_tkj",
      "name": "3万学费 × 初会考场 & 唐凯杰突袭",
      "title": "第四幕关底 Boss · 西京生死考",
      "sprite": "boss_tkj",
      "scene": "study",
      "isBoss": true,
      "maxHp": 144,
      "rewardMoney": 3500,
      "rewardStudy": 18,
      "qteId": "qte_cross_class",
      "introQuote": "西京 3 万天价催缴单、初级会计终极考卷、以及头号逻辑质检员唐凯杰联手压阵！实力值(📘)越高，【实力降维】伤害越炸裂！",
      "danmaku": [
        { "sender": "唐凯杰", "text": "让我看看你这三年到底学没学会计，逻辑漏洞全部曝光！" },
        { "sender": "阿鸡哥", "text": "初会实务分录别算错，借贷必相等！" }
      ],
      "intents": [
        { "type": "attack", "label": "30,000元学费重压", "dmg": 20 },
        { "type": "qte_strike", "label": "唐凯杰连环逻辑质检", "dmg": 26 },
        { "type": "charge", "label": "经济法不定项压轴蓄力", "dmg": 0, "block": 20 },
        { "type": "heavy", "label": "不及格挂科审判", "dmg": 33 }
      ]
    },
    "thesis_jury": {
      "id": "thesis_jury",
      "name": "硕士盲审评委团",
      "title": "财报数据与查重终极考核",
      "sprite": "cfo_boss",
      "scene": "interview",
      "maxHp": 98,
      "rewardMoney": 1800,
      "rewardStudy": 12,
      "introQuote": "论文盲审与开题答辩现场，三位教授盯着你的上市公司财务分析表连发追问！",
      "danmaku": [
        { "sender": "沈阳", "text": "用你攒的实力值直接专业反杀！" }
      ],
      "intents": [
        { "type": "attack", "label": "现金流量表挑刺", "dmg": 21 },
        { "type": "block_attack", "label": "延毕警告威慑", "dmg": 18, "block": 16 },
        { "type": "heavy", "label": "知网查重红线重击", "dmg": 28 }
      ]
    },
    "cfo_interviewer": {
      "id": "cfo_interviewer",
      "name": "秋招毒舌财务总监",
      "title": "拿阿鸡哥简历当标杆的面试官",
      "sprite": "cfo_boss",
      "scene": "interview",
      "maxHp": 106,
      "rewardMoney": 2500,
      "rewardStudy": 14,
      "introQuote": "总监把你的八年民办简历和浙财本硕阿鸡哥的简历摆在一起：“凭什么录用你？”",
      "danmaku": [
        { "sender": "阿鸡哥", "text": "别慌，现场把税务筹划和三大报表讲透就能反杀！" },
        { "sender": "张磊(磊磊)", "text": "石溪老乡加油，硬气点！" }
      ],
      "intents": [
        { "type": "debuff_attack", "label": "“八年民办出身”轻蔑打击", "dmg": 20, "debuff": "isolate", "debuffTurns": 2 },
        { "type": "attack", "label": "合并报表压力面试", "dmg": 23 },
        { "type": "heavy", "label": "“回去等通知”终极拒绝", "dmg": 31 }
      ]
    },
    "xinxishi_debt": {
      "id": "xinxishi_debt",
      "name": "新石溪讨债天团",
      "title": "唐凯杰 + 孔老师 + cc哥哥 · 精英",
      "sprite": "boss_tkj",
      "scene": "bbq",
      "isElite": true,
      "maxHp": 130,
      "rewardMoney": 2200,
      "rewardStudy": 10,
      "qteId": "qte_treat_dinner",
      "introQuote": "老家深夜烧烤摊，唐凯杰掏出记了十一年的大饼账本，孔老师和 cc哥哥齐刷刷亮出收款码！",
      "danmaku": [
        { "sender": "唐凯杰", "text": "专升本升学宴、贫困奖学金、考研上岸饭，今天必须结清！" },
        { "sender": "cc哥哥", "text": "谁画饼谁买单！" }
      ],
      "intents": [
        { "type": "attack", "label": "十一年大饼旧账齐发", "dmg": 22 },
        { "type": "qte_strike", "label": "唐凯杰二维码灵魂拷问", "dmg": 26 },
        { "type": "heavy", "label": "全群起哄强制买单", "dmg": 32 }
      ]
    },
    "boss_inner_self": {
      "id": "boss_inner_self",
      "name": "心魔之王 · 过去的软柿子自己",
      "title": "最终关底 Boss · 打破十一年退让魔咒",
      "sprite": "inner_self",
      "scene": "classroom",
      "isBoss": true,
      "isFinalBoss": true,
      "maxHp": 178,
      "rewardMoney": 5000,
      "rewardStudy": 20,
      "qteId": "qte_good_good",
      "introQuote": "2029年6月毕业礼堂化作零下三度的空教室。那个总是秒回“1”、满口“好的好的”、缩在上铺不敢发声的影子挡在你面前——击败他，真正走出过去！",
      "danmaku": [
        { "sender": "沈阳", "text": "最终Boss来了！这十一年走过来，只有你自己能救自己！" },
        { "sender": "盛俊辉", "text": "Black Bean Star 永远在你身后，干碎心魔！" },
        { "sender": "唐凯杰", "text": "打赢这把，今晚烧烤哥几个陪你喝到天亮！" }
      ],
      "intents": [
        { "type": "debuff_attack", "label": "条件反射秒回“1”", "dmg": 22, "debuff": "isolate", "debuffTurns": 2 },
        { "type": "qte_strike", "label": "心魔低语：“先忍一忍吧”", "dmg": 28 },
        { "type": "charge", "label": "零下三度自我流放蓄力", "dmg": 0, "block": 24 },
        { "type": "heavy", "label": "十一年体面崩塌终极一击", "dmg": 38 }
      ]
    }
  }
}
,
    relics: {
  "relics": [
    {
      "id": "relic_relay_spikes",
      "name": "鼓山接力钉鞋",
      "icon": "👟",
      "rarity": "rare",
      "price": 900,
      "desc": "高中跑赢体育生的传奇战靴！每场战斗首回合额外获得 +1 点行动点（可出 3 张牌）"
    },
    {
      "id": "relic_anc_headphones",
      "name": "降噪耳机",
      "icon": "🎧",
      "rarity": "rare",
      "price": 1200,
      "desc": "彻底免疫寝室吵闹与【二手烟/脚臭】持续掉血，每回合额外 +3 护盾"
    },
    {
      "id": "relic_thick_down",
      "name": "加厚羽绒服",
      "icon": "🧥",
      "rarity": "common",
      "price": 800,
      "desc": "零下三度护体！每累计 1 夜空教室打卡，所有攻击额外 +2 伤害"
    },
    {
      "id": "relic_paper_crown",
      "name": "纸糊皇冠",
      "icon": "👑",
      "rarity": "common",
      "price": 850,
      "desc": "使用【体面护盾】时额外 +5 护盾，且每次 QTE 成功额外回 +6 尊严"
    },
    {
      "id": "relic_dongao_book",
      "name": "东奥初会真题册",
      "icon": "📖",
      "rarity": "rare",
      "price": 1100,
      "desc": "所有学习与休整获得的📘实力值额外 +4，且【实力降维】伤害 +25%"
    },
    {
      "id": "relic_ajige_notes",
      "name": "阿鸡哥CPA手写笔记",
      "icon": "📒",
      "rarity": "epic",
      "price": 1600,
      "desc": "浙财会计本硕真传！【实力降维】额外造成 +10 伤害并回复 3 尊严"
    },
    {
      "id": "relic_wechat_collect",
      "name": "微信群收款码",
      "icon": "🧾",
      "rarity": "common",
      "price": 750,
      "desc": "绝不免费垫资！每场战斗胜利额外获得 +25% 现金奖励"
    },
    {
      "id": "relic_iron_pie",
      "name": "祖传铁锅大饼",
      "icon": "🫓",
      "rarity": "rare",
      "price": 950,
      "desc": "邪道神装！身上每欠 1 张兄弟大饼，战斗每回合自动获得 +3 点护盾"
    },
    {
      "id": "relic_cnki_voucher",
      "name": "知网免费查重券",
      "icon": "📄",
      "rarity": "common",
      "price": 700,
      "desc": "两不相欠！所有攻击对师门/推销类敌人额外 +6 伤害"
    },
    {
      "id": "relic_hand_warmer",
      "name": "积分暖手宝",
      "icon": "🔥",
      "rarity": "common",
      "price": 650,
      "desc": "战斗开始时自动回复 6 点尊严，抵御寒风与情感内耗"
    },
    {
      "id": "relic_black_bean",
      "name": "Black Bean Star 徽章",
      "icon": "⭐",
      "rarity": "epic",
      "price": 1500,
      "desc": "沈阳、唐凯杰、盛俊辉的铁杆羁绊！免疫【孤立阴影】降攻，所有伤害 +4"
    },
    {
      "id": "relic_erp_cert",
      "name": "用友ERP实操证",
      "icon": "🧮",
      "rarity": "rare",
      "price": 1150,
      "desc": "实务底气拉满！进入战斗时自动获得 +8 初始护盾，且实力上限效果放大"
    },
    {
      "id": "relic_counselor_phone",
      "name": "辅导员快捷拨号",
      "icon": "📱",
      "rarity": "rare",
      "price": 1000,
      "desc": "用规则打败魔法！使用【硬刚立规矩】时额外 +6 伤害"
    },
    {
      "id": "relic_sister_scarf",
      "name": "姐姐织的暖围巾",
      "icon": "🧣",
      "rarity": "common",
      "price": 800,
      "desc": "每跨越一个新幕（换学年），额外恢复 18 点尊严并获得 ¥1,000 生活补助"
    },
    {
      "id": "relic_stock_kline",
      "name": "阿鸡哥炒股K线图",
      "icon": "📈",
      "rarity": "rare",
      "price": 1250,
      "desc": "每场战斗胜利有 50% 概率翻红暴赚 +¥1,200，50% 概率小亏 -¥200"
    },
    {
      "id": "relic_lv_admission",
      "name": "金职大单招简章",
      "icon": "🎓",
      "rarity": "common",
      "price": 750,
      "desc": "吕文杰的清醒哲学！商店所有道具与休整服务全部打 8 折"
    }
  ],
  "talents": [
    {
      "id": "t_dignity_cap",
      "branch": "精神胜利流",
      "name": "厚脸皮底座",
      "icon": "👑",
      "maxLevel": 3,
      "costs": [50, 100, 180],
      "desc": "每级开局最大尊严上限 +10、初始尊严 +8"
    },
    {
      "id": "t_qte_time",
      "branch": "精神胜利流",
      "name": "阿Q慢动作",
      "icon": "⏱️",
      "maxLevel": 2,
      "costs": [60, 140],
      "desc": "每级延长嘴硬找补 QTE 反应时间 +1.0 秒（最高 5.5 秒），答对额外 +5 暴击伤害"
    },
    {
      "id": "t_revive_shield",
      "branch": "精神胜利流",
      "name": "成年人的体面（免死）",
      "icon": "🛡️",
      "maxLevel": 1,
      "costs": [180],
      "desc": "每局拥有 1 次免死保底：尊严首次归零时强制锁血 22 点并获得 20 护盾绝地翻盘！"
    },
    {
      "id": "t_reject_one",
      "branch": "听劝觉醒流",
      "name": "主动大招：礼貌拒 1",
      "icon": "🚫",
      "maxLevel": 1,
      "costs": [90],
      "desc": "解锁战斗大招【礼貌拒 1】（每场战斗限 1 次，0 消耗）：立刻获得 22 护盾 + 净化所有 Debuff + 造成 18 伤害！"
    },
    {
      "id": "t_study_boost",
      "branch": "听劝觉醒流",
      "name": "真听劝效率",
      "icon": "📘",
      "maxLevel": 3,
      "costs": [55, 110, 190],
      "desc": "每级开局初始📘实力 +6，且图书馆休整刷题效率额外 +30%"
    },
    {
      "id": "t_power_strike",
      "branch": "听劝觉醒流",
      "name": "硬刚底气",
      "icon": "⚡",
      "maxLevel": 3,
      "costs": [65, 130, 210],
      "desc": "每级所有战斗招式基础伤害永久 +3"
    },
    {
      "id": "t_start_money",
      "branch": "民办理财流",
      "name": "家里加厚积蓄",
      "icon": "💰",
      "maxLevel": 3,
      "costs": [50, 100, 180],
      "desc": "每级开局额外多带 ¥1,500，且每幕家里托举资金额外 +¥1,000"
    },
    {
      "id": "t_scholarship",
      "branch": "民办理财流",
      "name": "奖学金直通车",
      "icon": "🏅",
      "maxLevel": 2,
      "costs": [80, 160],
      "desc": "每级降低每幕学费压力 15%（最高减免 30% 学费！）"
    },
    {
      "id": "t_call_shenyang",
      "branch": "兄弟羁绊流",
      "name": "主动大招：呼叫沈阳支援",
      "icon": "🧠",
      "maxLevel": 1,
      "costs": [110],
      "desc": "解锁战斗大招【呼叫沈阳支援】（每场战斗限 1 次，0 消耗）：召唤沈阳弹幕轰炸，造成 28 伤害并回复 10 尊严！"
    },
    {
      "id": "t_start_relic",
      "branch": "兄弟羁绊流",
      "name": "平行时空遗物传承",
      "icon": "🎁",
      "maxLevel": 1,
      "costs": [150],
      "desc": "每局开局自动随机携带 1 件来自上个平行时空的稀有遗物！"
    }
  ]
}
,
    qte: [
  {
    "id": "qte_fake_junjie",
    "triggerTags": ["gushan", "fake_junjie"],
    "asker": "唐凯杰",
    "askerAvatar": "🧐",
    "question": "等等！你既然本来成绩够进鼓山重点班，你爸干嘛还要托关系把你搞进普通班？",
    "context": "鼓山中学 · 真假石俊杰逻辑质检",
    "options": [
      {
        "text": "我怎么知道嘞！托关系那人以为我是成绩差的石俊杰！",
        "correct": true,
        "junjieReply": ["我怎么知道嘞", "托关系那人搞混了，以为我是成绩差的石俊杰", "其实我才是成绩好的那个！"],
        "groupReaction": [
          { "sender": "唐凯杰", "text": "好家伙，鼓山中学真假美猴王，逻辑闭环得严丝合缝" },
          { "sender": "cc哥哥", "text": "当年如果没搞混，现在早清北复交了（狗头）" }
        ]
      },
      {
        "text": "其实我分数压根没够重点班线",
        "correct": false,
        "junjieReply": ["行吧，其实差了几十分没够线"],
        "groupReaction": [
          { "sender": "唐凯杰", "text": "终于说实话了，传奇故事瞬间破灭" }
        ]
      },
      {
        "text": "是我主动让给另一个石俊杰的",
        "correct": false,
        "junjieReply": ["我当时风格高，把重点班让给他了"],
        "groupReaction": [
          { "sender": "孔老师", "text": "活菩萨石俊杰，重点班都能谦让？" }
        ]
      }
    ]
  },
  {
    "id": "qte_zhecai",
    "triggerTags": ["zhecai", "minban"],
    "asker": "唐凯杰",
    "askerAvatar": "🧐",
    "question": "你天天跟张磊(磊磊)说考浙财，阿鸡哥还给你备资料，咋最后连名都没报？",
    "context": "新石溪群聊 · 虚报考研院校质检",
    "options": [
      {
        "text": "战略调整！我最后看绍兴文理性价比更高，没毛？",
        "correct": true,
        "junjieReply": ["战略调整懂不懂", "浙财太卷了，我综合评估选了绍兴文理", "阿鸡哥的资料我也在看啊没浪费！"],
        "groupReaction": [
          { "sender": "张磊(磊磊)", "text": "合着跟我聊半年考浙财全是在画空气大饼？" },
          { "sender": "阿鸡哥", "text": "行吧，我继续炒股考CPA第三门去了" }
        ]
      },
      {
        "text": "我就吹个牛，压根没打算考浙财",
        "correct": false,
        "junjieReply": ["就是嘴上说说显得有面子"],
        "groupReaction": [
          { "sender": "唐凯杰", "text": "虚报考研院校第一人实锤！" }
        ]
      },
      {
        "text": "报名系统卡了我点错学校了",
        "correct": false,
        "junjieReply": ["研招网太卡，手滑点成绍兴了"],
        "groupReaction": [
          { "sender": "孔老师", "text": "手滑还能精准避开杭州点到绍兴？" }
        ]
      }
    ]
  },
  {
    "id": "qte_sansan",
    "triggerTags": ["dongll", "romance"],
    "asker": "孔老师",
    "askerAvatar": "🔥",
    "question": "人家董 ll 跟同居三年的男朋友叫“老二”，你自称“三三”还陪他俩三排图啥？",
    "context": "新石溪群聊 · 三排修罗场拷问",
    "options": [
      {
        "text": "别的都不说，单是她一直记得我生日和口味就没几个人比得了！",
        "correct": true,
        "junjieReply": ["你们不懂", "别的都不说，单是她记得我喜欢的东西、生日、口味", "三排就是纯朋友开黑，想多了！"],
        "groupReaction": [
          { "sender": "孔老师", "text": "记住你口味就能当三三陪老二三排，顶级纯爱战神" },
          { "sender": "cc哥哥", "text": "三三这代号直接载入新石溪史册" }
        ]
      },
      {
        "text": "确实是我太缺爱犯傻了",
        "correct": false,
        "junjieReply": ["好吧，我那阵子确实上头傻了"],
        "groupReaction": [
          { "sender": "沈阳", "text": "认清就好，早点翻篇！" }
        ]
      },
      {
        "text": "我是为了帮老二上分",
        "correct": false,
        "junjieReply": ["我看老二段位低，好心带带他"],
        "groupReaction": [
          { "sender": "唐凯杰", "text": "给情敌当上分工具人，你无敌了" }
        ]
      }
    ]
  },
  {
    "id": "qte_ai_video",
    "triggerTags": ["ai_video", "shimen"],
    "asker": "唐凯杰",
    "askerAvatar": "🧐",
    "question": "你跟子慧、万万又不是一组的，干嘛秒回 1 替人家上台讲 AI 唐氏视频？",
    "context": "新石溪群聊 · 逻辑质检警报",
    "options": [
      {
        "text": "那我们要的是知网查重，要钱的！那我不傻呀！",
        "correct": true,
        "junjieReply": ["之前欠人家人情了", "那我们要的是知网查重，要钱的！", "那我不傻呀，人家组的事我去凑什么热闹"],
        "groupReaction": [
          { "sender": "孔老师", "text": "省30块查重换台上社死15分钟，血赚" },
          { "sender": "沈阳", "text": "行行行，jj这波讲义气、性情了" }
        ]
      },
      {
        "text": "因为我不敢拒绝孙菁师姐",
        "correct": false,
        "junjieReply": ["主要是怕师姐不高兴吧"],
        "groupReaction": [
          { "sender": "唐凯杰", "text": "软柿子救火队员实锤了" }
        ]
      },
      {
        "text": "为了锻炼我的英语演讲能力",
        "correct": false,
        "junjieReply": ["我想上台锻炼一下胆量"],
        "groupReaction": [
          { "sender": "cc哥哥", "text": "那你冲进群里喊急救急救干嘛？" }
        ]
      }
    ]
  },
  {
    "id": "qte_cross_class",
    "triggerTags": ["handwrite", "shimen"],
    "asker": "唐凯杰",
    "askerAvatar": "🧐",
    "question": "孙菁师姐比你大一届还不同班，每个班固定名额咋给你加综测分？",
    "context": "新石溪群聊 · 逻辑质检警报",
    "options": [
      {
        "text": "那是院系负责人给的活，每次做完要签字的！",
        "correct": true,
        "junjieReply": ["是啊", "但她做的是院系负责人给的活", "每次做完要签字的，普通流浪者根本拿不到！"],
        "groupReaction": [
          { "sender": "唐凯杰", "text": "院系负责人亲自下凡派手抄表，排面拉满" },
          { "sender": "孔老师", "text": "等你1万奖学金到手别忘了请客" }
        ]
      },
      {
        "text": "其实我也不确定能不能加上分",
        "correct": false,
        "junjieReply": ["好像确实没写进学生手册"],
        "groupReaction": [
          { "sender": "孔老师", "text": "合着纯纯免费手抄打印机啊" }
        ]
      },
      {
        "text": "因为我是我们班的学习委员",
        "correct": false,
        "junjieReply": ["我在班里有点职务在身"],
        "groupReaction": [
          { "sender": "唐凯杰", "text": "昨天不是刚自称班级流浪者吗？" }
        ]
      }
    ]
  },
  {
    "id": "qte_hit_zilong",
    "triggerTags": ["zilong", "dorm", "classroom"],
    "asker": "孔老师",
    "askerAvatar": "🔥",
    "question": "子龙瘦得跟根柴一样，12点开灯洗澡吵你睡觉，你干嘛不直接干他？",
    "context": "抖音群 · 凌晨 00:20 拷问",
    "options": [
      {
        "text": "牲畜的血液怎么能沾染皇帝，当🐶都不配！",
        "correct": true,
        "junjieReply": ["那不是", "牲畜的血液怎么能沾染皇帝", "如果骂牲畜会听，那就没有畜牧业了！"],
        "groupReaction": [
          { "sender": "cc哥哥", "text": "卧槽！原地登基！零下三度的皇帝驾临！" },
          { "sender": "唐凯杰", "text": "精神胜利法满级，阿Q连夜拜师！" }
        ]
      },
      {
        "text": "我怕他瘦归瘦，真打起来打不过",
        "correct": false,
        "junjieReply": ["万一他练过散打呢"],
        "groupReaction": [
          { "sender": "孔老师", "text": "一根柴还能给你使出降龙十八掌啊？" }
        ]
      },
      {
        "text": "其实我觉得零下三度空教室更凉快",
        "correct": false,
        "junjieReply": ["空教室清醒，适合打排位"],
        "groupReaction": [
          { "sender": "唐凯杰", "text": "羽绒服拉到下巴打游戏还嘴硬凉快" }
        ]
      }
    ]
  },
  {
    "id": "qte_dorm_connection",
    "triggerTags": ["dorm", "swap"],
    "asker": "唐凯杰",
    "askerAvatar": "🧐",
    "question": "你说本来可以跟师哥住，被别人托关系捷足先登了——托的啥关系？",
    "context": "新石溪群聊 · 逻辑质检警报",
    "options": [
      {
        "text": "我怎么知道嘞，当我神仙什么都知道！",
        "correct": true,
        "junjieReply": ["我怎么知道嘞", "当我神仙什么都知道", "反正下学期让老师安排下"],
        "groupReaction": [
          { "sender": "cc哥哥", "text": "经典光速急眼闭麦触发！" },
          { "sender": "唐凯杰", "text": "行行行，你神仙，这波逻辑过关" }
        ]
      },
      {
        "text": "托的是宿管阿姨的关系",
        "correct": false,
        "junjieReply": ["跟宿管大爷挺熟的吧"],
        "groupReaction": [
          { "sender": "唐凯杰", "text": "现编得挺流畅，宿管还能跨年级分寝？" }
        ]
      },
      {
        "text": "其实我根本没开口问过师哥",
        "correct": false,
        "junjieReply": ["不好意思张嘴问..."],
        "groupReaction": [
          { "sender": "沈阳", "text": "连嘴都没张就先脑补输了，服了" }
        ]
      }
    ]
  },
  {
    "id": "qte_ktv_slap",
    "triggerTags": ["doudou", "ktv"],
    "asker": "沈阳",
    "askerAvatar": "🧠",
    "question": "你在 KTV 护着人反而被她醉酒室友连打三次，你真一句没还嘴？",
    "context": "深夜私聊 · 兄弟复盘",
    "options": [
      {
        "text": "保留点成年人的体面吧，说白了我还是太老实了",
        "correct": true,
        "junjieReply": ["保留点成年人的体面吧", "我说白了，我还是太老实了", "要占便宜真的随便占"],
        "groupReaction": [
          { "sender": "沈阳", "text": "体面是互相给的，不能光让你单方面挨打" },
          { "sender": "孔老师", "text": "绅士手换三连巴掌，太憋屈了" }
        ]
      },
      {
        "text": "当时人太多我吓懵了",
        "correct": false,
        "junjieReply": ["当时确实腿软没敢吱声"],
        "groupReaction": [
          { "sender": "沈阳", "text": "离这种酒局远点吧兄弟" }
        ]
      },
      {
        "text": "我怕还嘴之后豆豆删我微信",
        "correct": false,
        "junjieReply": ["怕闹僵了影响暧昧期"],
        "groupReaction": [
          { "sender": "唐凯杰", "text": "人家第二天背着你聚餐，也没理你啊" }
        ]
      }
    ]
  },
  {
    "id": "qte_treat_dinner",
    "triggerTags": ["brothers", "pie"],
    "asker": "唐凯杰",
    "askerAvatar": "💰",
    "question": "升学宴、贫困奖学金、考研上岸饭全没影，你到底啥时候请兄弟们吃饭？",
    "context": "新石溪群聊 · 旧账清算",
    "options": [
      {
        "text": "等1万奖学金和学姐那1000到账，绝对请顿大的！",
        "correct": true,
        "junjieReply": ["最近穷鬼一个消费不起", "等我奖学金发下来", "放假回去绝对请顿大的，这次一定不鸽！"],
        "groupReaction": [
          { "sender": "唐凯杰", "text": "用师姐的饼给兄弟画新饼，顶级金融闭环！" },
          { "sender": "cc哥哥", "text": "大饼库存 +1，老传统不能丢" }
        ]
      },
      {
        "text": "我确实没钱，以后别指望我请了",
        "correct": false,
        "junjieReply": ["真掏不出，算了吧"],
        "groupReaction": [
          { "sender": "孔老师", "text": "哟，皇帝今天咋不画饼了？" }
        ]
      },
      {
        "text": "明天每人先转 500 红包",
        "correct": false,
        "junjieReply": ["行明天给你们全转钱"],
        "groupReaction": [
          { "sender": "唐凯杰", "text": "已截图立证！明天不见钱全群清算" }
        ]
      }
    ]
  },
  {
    "id": "qte_good_good",
    "triggerTags": ["brothers", "advice", "inner_self"],
    "asker": "沈阳",
    "askerAvatar": "🧠",
    "question": "从高考志愿、专升本到考研择校，我每次给你分析半天，你到底听进去没？",
    "context": "新石溪群聊 · 终极复盘",
    "options": [
      {
        "text": "好的好的，这次绝对听你的，回头细聊！",
        "correct": true,
        "junjieReply": ["好的好的", "这次肯定听劝，我都记心里了", "先不说了师姐发语音了"],
        "groupReaction": [
          { "sender": "沈阳", "text": "听见‘好的好的’我就知道你要反着干，DNA动了" },
          { "sender": "盛俊辉", "text": "经典敷衍反射，笑死我了" }
        ]
      },
      {
        "text": "其实你不懂我们会计专硕行情",
        "correct": false,
        "junjieReply": ["你没读会计专硕你不了解"],
        "groupReaction": [
          { "sender": "阿鸡哥", "text": "？那我浙财会计本硕总懂行情吧" }
        ]
      },
      {
        "text": "我每次都忘得一干二净",
        "correct": false,
        "junjieReply": ["当时太忙没记住"],
        "groupReaction": [
          { "sender": "沈阳", "text": "合着我打几千字全喂空气了" }
        ]
      }
    ]
  }
]
,
    endings: {
  "endings": [
    {
      "id": "true_ending",
      "title": "戒掉老好人：初会+税务上岸请兄弟吃顿大的",
      "badge": "SSR 真结局",
      "tier": "ssr",
      "emoji": "🏆",
      "pose": "pay",
      "quote": "只有真正的实力，才不会因为外在因素而去泯灭自己的人性。今晚烧烤，我扫码！",
      "summary": "你一路从实验中学、鼓山中学杀穿五年民办与西京三年，不仅击败了心魔之王、拿下初级会计证与体面财税岗，还在毕业烧烤局上抢着给沈阳、唐凯杰、盛俊辉、孔老师、cc哥哥、张磊和阿鸡哥扫了码！零下三度的风雪终于彻底翻篇。",
      "hint": "打通全部 5 幕击败最终 Boss + 考出初会证(📘≥80) + 欠大饼清零(🫓=0)"
    },
    {
      "id": "good_ending",
      "title": "带证上岸：九万学费总算没白花",
      "badge": "SR 良好结局",
      "tier": "sr",
      "emoji": "🎓",
      "pose": "study",
      "quote": "心魔干碎了、初会证拿到手了——至于欠唐凯杰那几顿饭，发第一个月工资一定请！",
      "summary": "你咬着牙打穿了 5 幕 35 层人生爬塔，顺利拿证并找到不错的工作，家里八年民办长征总算有了交代。唯一美中不足的是，新石溪群里那几张请客大饼依然钉在唐凯杰的账本上。",
      "hint": "打通全部 5 幕击败最终 Boss + 持初会证，但仍欠着兄弟请客大饼(🫓>0)"
    },
    {
      "id": "unemployed_ending",
      "title": "九万学费打水漂：毕业即缓冲",
      "badge": "R 苦涩结局",
      "tier": "r",
      "emoji": "📉",
      "pose": "sweat",
      "quote": "书买过，阿鸡哥笔记存过……早知道少帮师姐抄两份表了。",
      "summary": "你虽然靠毅力熬到了毕业礼堂，但手头连初级会计证都没考出来。秋招面对财务总监的质疑只能苦笑退场，你在群里发了句“最近行情不好，先回石溪缓冲一阵”。",
      "hint": "打通全部 5 幕，但毕业时仍未考出初级会计证(📘<80)"
    },
    {
      "id": "emperor_ascension",
      "title": "原地登基：牲畜不配沾染皇帝",
      "badge": "SSR 隐藏邪道结局",
      "tier": "ssr",
      "emoji": "👑",
      "pose": "emperor",
      "quote": "如果骂牲畜，牲畜会乖乖听你的，那也就没有畜牧业了。朕，原地登基！",
      "summary": "当尊严值蓄满巅峰，你主动戴上黄金龙袍原地登基！子龙、鼓山班长、毒舌总监皆为凡尘牲畜，唯有朕立于零下三度的空教室之巅，精神胜利法达成古今第一大圆满！",
      "hint": "尊严值满格触发皇帝亢奋态后，主动点击【👑 原地登基】按钮解锁"
    },
    {
      "id": "bankrupt_ending",
      "title": "八年民办破产：回县城吃泡面",
      "badge": "BE 破产结局",
      "tier": "be",
      "emoji": "💸",
      "pose": "sweat",
      "quote": "太贵了，穷鬼一个消费不起……爸，这三万学费咱们别交了吧。",
      "summary": "面对天价学费与接连不断的冤枉开销，银行卡余额彻底见底。家里连姐姐的积蓄都掏空了，你只能暂停这场长征，回到县城网吧泡了一桶老坛酸菜。平行时空记忆碎片已回收！",
      "hint": "余额跌破 0 元触发"
    },
    {
      "id": "depressed_ending",
      "title": "彻底玉玉：在空教室冻僵",
      "badge": "BE 崩溃结局",
      "tier": "be",
      "emoji": "🥶",
      "pose": "freeze",
      "quote": "话是讲给人听的……算了，我太老实了，连体面都守不住了。",
      "summary": "连续的精神压迫与退让击穿了你最后一层心理防线，尊严值彻底归零。好在平行时空启动了回溯机制——带着这一世攒下的记忆碎片回到实验中学，点满天赋再来复仇！",
      "hint": "尊严值(👑)归零触发"
    },
    {
      "id": "isolated_ending",
      "title": "鼓山重演：全班孤立流浪者",
      "badge": "BE 孤立结局",
      "tier": "be",
      "emoji": "🚶",
      "pose": "sweat",
      "quote": "我们班全小团体，我不从属任何小团体，所以是流浪者。",
      "summary": "十七岁在鼓山中学最害怕的噩梦再次重演——社交安全感彻底清零，四周鸦雀无声。别怕，带上传承记忆碎片开启下一个平行时空，这回有 Black Bean Star 给你撑腰！",
      "hint": "社交安全感(🤝)归零触发"
    },
    {
      "id": "toolman_ending",
      "title": "终身免费工具人：师姐的专属手抄打印机",
      "badge": "BE 工具人结局",
      "tier": "be",
      "emoji": "🖨️",
      "pose": "type_one",
      "quote": "1，好嘞师姐，手抄表格、代讲AI视频我全包了！",
      "summary": "你靠着无底线秒回“1”把社交安全感叠爆到了极限，成了全校最出名的免费工具人。毕业那天大家夸你老实靠谱，却没人在意你兜里的余额与前途。",
      "hint": "社交安全感(🤝)拉满 100 后继续无底线接盘触发"
    },
    {
      "id": "frost_god_ending",
      "title": "零下三度战神：空教室常驻居民",
      "badge": "SR 特殊隐藏结局",
      "tier": "sr",
      "emoji": "🧊",
      "pose": "freeze",
      "quote": "宿舍是给牲畜住的，三楼东侧靠暖气片，才是朕的行宫！",
      "summary": "你在零下三度的空教室打卡次数突破天际！连教学楼锁门大爷都被你的毅力感动，直接配了把行宫钥匙给你，彻底封神西京学院。",
      "hint": "累计空教室打卡(🥶)达到 6 夜触发"
    },
    {
      "id": "pie_king_ending",
      "title": "宇宙大饼王：新石溪债务清算委员会",
      "badge": "SR 特殊隐藏结局",
      "tier": "sr",
      "emoji": "🫓",
      "pose": "pie",
      "quote": "放假回去绝对请顿大的！……喂？唐凯杰你怎么把群名改了？",
      "summary": "从专升本升学宴、贫困奖学金一直画到西京毕业饭，累计欠下 8 张巨型大饼！唐凯杰联合沈阳、盛俊辉、孔老师和 cc哥哥正式成立《石俊杰债务清算委员会》，全票授予你“画饼非遗传承人”。",
      "hint": "欠兄弟请客大饼数(🫓)累计达到 8 张触发"
    }
  ],
  "achievements": [
    { "id": "ach_gushan_bolt", "icon": "🏃", "title": "鼓山博尔特", "desc": "在鼓山中学运动会接力赛中成功跑赢体育生！" },
    { "id": "ach_fake_junjie", "icon": "🎭", "title": "真假美猴王", "desc": "在鼓山中学击败【真假石俊杰分班乌龙】精英战" },
    { "id": "ach_revenge_monitor", "icon": "💥", "title": "击碎十年心魔", "desc": "在鼓山中学亲手击败关底 Boss【鼓山班长】" },
    { "id": "ach_zhecai_air", "icon": "🌫️", "title": "空气浙财考生", "desc": "经历张磊(磊磊)与阿鸡哥的【虚报考研院校】名场面" },
    { "id": "ach_sansan", "icon": "🎮", "title": "三三的自我修养", "desc": "挺过天津白月光董 ll 与“老二”的三排修罗场" },
    { "id": "ach_chen_zimo", "icon": "🧑‍🏫", "title": "助教奇遇", "desc": "在大专毕业节点偶遇去当助教的初中同学陈梓末" },
    { "id": "ach_lv_clear", "icon": "👟", "title": "专科小清华的凝视", "desc": "见证吕文杰单招提前上岸金华职业技术大学" },
    { "id": "ach_frost_god", "icon": "🥶", "title": "零下三度战神", "desc": "单局累计在空教室打卡 4 夜以上" },
    { "id": "ach_qte_master", "icon": "🗣️", "title": "知网查重辩手", "desc": "单局成功通过 3 次逻辑质检嘴硬 QTE" },
    { "id": "ach_chuhui_cert", "icon": "📘", "title": "终于考出初会了", "desc": "实力值达到 80+ 并成功拿到初级会计合格证" },
    { "id": "ach_pie_zero", "icon": "🍢", "title": "今晚我扫码", "desc": "痛快请新石溪兄弟吃饭，彻底清零大饼" },
    { "id": "ach_true_clear", "icon": "🏆", "title": "十一年长征终结者", "desc": "通关全部 5 幕并击败终极 Boss【心魔之王】" }
  ]
}

  };
})(window);