// Auto-generated offline fallback bundle from events.json, qte.json, endings.json
// Allows direct file:// double-click play without a web server.
// When hosted over HTTP/HTTPS, app.js fetches the live .json files automatically.
(function (global) {
  global.XIJING_DATA = {
    events: {
  "fixedEvents": [
    {
      "id": "fixed_tuition_y1",
      "fixedMonth": 1,
      "category": "学费",
      "speaker": "西京学院财务处",
      "avatar": "🏛️",
      "chatType": "system",
      "title": "研一入学：30,000元学费催缴单",
      "body": "调剂系统关闭前压哨补录进西京学院会计专硕！去年刚新开的专业，学制三年，一年学费高达3万。手里攥着爸妈和姐姐掏空积蓄凑的32,000元，缴费截止就是今天。",
      "tags": ["money", "tuition"],
      "left": {
        "label": "咬牙全款交",
        "text": "立刻扫码全款交齐30,000元，群里喊句“穷鬼一个，等奖学金下来请大家吃饭！”",
        "effects": { "money": -30000, "dignity": 5, "social": 5, "pie": 1 },
        "qteTrigger": false,
        "junjieSay": "交完只剩两千块生活费了，等我拿奖学金请哥几个吃顿大的",
        "comments": [
          { "sender": "Gray", "text": "一年三万，八年民办长征进入终极DLC" },
          { "sender": "唐老板", "text": "又画一张饼！目前累计3张大饼已记账" },
          { "sender": "...", "text": "赶紧把初会考了吧，别毕业证到手啥也没学" }
        ]
      },
      "right": {
        "label": "申请助学贷款",
        "text": "拉下脸走绿色通道办12,000元助学贷先交18,000，留足现金流和考证资金",
        "effects": { "money": -18000, "dignity": -8, "study": 8 },
        "qteTrigger": false,
        "junjieSay": "先办个助学贷款周转下，手头留点钱报初会刷题班",
        "comments": [
          { "sender": "Gray", "text": "这波清醒！手里留现金流比硬撑面子强多了" },
          { "sender": "pursue", "text": "太阳打西边出来了，jj居然听进去人话了" }
        ]
      }
    },
    {
      "id": "fixed_winter_y1",
      "fixedMonth": 5,
      "category": "兄弟",
      "speaker": "新石溪 (11)",
      "avatar": "🍻",
      "chatType": "group",
      "title": "寒假回老家：考研上岸饭清算日",
      "body": "2027年1月放寒假回到老家，唐老板和 cc 在群里疯狂 @ 你：“俊杰大硕士回来啦？专升本升学宴加考研上岸饭，今天到底请不请？”",
      "tags": ["brothers", "pie"],
      "left": {
        "label": "经典画饼拖延",
        "text": "“md西安学费太贵了最近真穷鬼，等明年发了奖学金绝对请顿大的！”",
        "effects": { "dignity": 6, "social": -4, "pie": 1 },
        "qteTrigger": true,
        "junjieSay": "太贵了最近穷鬼一个，明年发完奖学金绝对请顿大的，这次一定不鸽",
        "comments": [
          { "sender": "唐老板", "text": "我就知道！新石溪大饼银行再添一笔坏账" },
          { "sender": "cc", "text": "从专升本拖到研一，我孩子都能打酱油了" }
        ]
      },
      "right": {
        "label": "咬牙扫码请客",
        "text": "哪怕卡里肉疼，照样带哥几个去吃顿实在的平价炭火烧烤，痛快扫码清旧账！",
        "effects": { "money": -900, "dignity": 22, "social": 8 },
        "special": "clear_pie",
        "qteTrigger": false,
        "junjieSay": "别逼逼了今晚烧烤我请，全算我的，过去那些饼全清了！",
        "comments": [
          { "sender": "Gray", "text": "卧槽！！历史性时刻！给兄弟们截屏留念" },
          { "sender": "pursue", "text": "这顿饭吃得真香，大饼终于清零了！" },
          { "sender": "唐老板", "text": "今晚谁都不准嘲笑皇帝，全员起立敬酒！" }
        ]
      }
    },
    {
      "id": "fixed_chuhui_y1",
      "fixedMonth": 9,
      "category": "学业",
      "speaker": "财政部会计资格评价中心",
      "avatar": "📘",
      "chatType": "system",
      "title": "2027年5月：初级会计职称考试日",
      "body": "拖了整整五年的初级会计考试终于来了！考场外人山人海，全是本科生和大专生。只要实力值(📘)达到80即可稳过拿证。",
      "tags": ["study", "exam"],
      "special": "chuhui_exam",
      "left": {
        "label": "凭感觉裸考",
        "text": "“那玩意儿全是选择题不难”，硬着头皮进考场蒙一套试试",
        "effects": { "study": 5, "dignity": -4 },
        "qteTrigger": true,
        "junjieSay": "进场了兄弟们，全是选择题我感觉稳得很",
        "comments": [
          { "sender": "...", "text": "你书都没翻过两页，稳哪门子？" },
          { "sender": "Gray", "text": "赶紧好好考吧，别明年二战初会" }
        ]
      },
      "right": {
        "label": "考前通宵押题",
        "text": "花300块买冲刺密卷+考前熬夜死磕实务与经济法分录，全力一搏！",
        "effects": { "money": -300, "study": 15, "dignity": 5 },
        "qteTrigger": false,
        "junjieSay": "这次真闭关刷完真题了，实务分录全背下来了",
        "comments": [
          { "sender": "Gray", "text": "这才像个会计专硕的样子，加油！" },
          { "sender": "cc", "text": "拿下初会直接脱离流浪者行列" }
        ]
      }
    },
    {
      "id": "fixed_family_y2",
      "fixedMonth": 12,
      "category": "搞钱",
      "speaker": "老妈（微信语音）",
      "avatar": "🏠",
      "chatType": "dm",
      "title": "八月家里来电：爸妈和姐姐凑研二学费",
      "body": "下个月又要交3万学费了。老妈发来60秒语音：“俊杰啊，你爸和你姐又凑了两万四，家里最近紧巴，你在西安该省点省点，听说你们有奖学金能拿不？”",
      "tags": ["money", "family"],
      "left": {
        "label": "全盘收下转账",
        "text": "心里发酸但还是全收下了，嘴上安慰老妈“放心吧我帮师姐干活肯定能评奖学金”",
        "effects": { "money": 24000, "dignity": -8, "pie": 1 },
        "qteTrigger": false,
        "junjieSay": "好的妈，放心吧，今年综测分稳拿奖学金的",
        "comments": [
          { "sender": "Gray", "text": "八年民办全家扛，真得争口气把证考出来" },
          { "sender": "pursue", "text": "你给老妈都画上奖学金大饼了？" }
        ]
      },
      "right": {
        "label": "少收点自己扛",
        "text": "只收18,000，把剩下的退给姐姐，发誓这学年靠代账兼职和奖学金自己补齐",
        "effects": { "money": 18000, "dignity": 12, "study": 10 },
        "qteTrigger": false,
        "junjieSay": "姐的钱退回去了，我自己暑假接点财务兼职顶上",
        "comments": [
          { "sender": "Gray", "text": "真爷们，开始有担当了" },
          { "sender": "...", "text": "前提是下个月学费别破产，算好账" }
        ]
      }
    },
    {
      "id": "fixed_tuition_y2",
      "fixedMonth": 13,
      "category": "学费",
      "speaker": "西京学院财务处",
      "avatar": "🏛️",
      "chatType": "system",
      "title": "研二开学：第2笔 30,000元学费催缴",
      "body": "2027年9月，熟悉的30,000元账单准时弹窗！如果过去一年你的综测表现或学业实力达标，可以冲刺最高10,000元的1/3奖学金减免。",
      "tags": ["money", "tuition"],
      "special": "tuition_scholarship",
      "left": {
        "label": "老实交费听天命",
        "text": "按系统审核结果缴费（综测/实力达标自动减免10,000元），继续低调做流浪者",
        "effects": { "money": -30000, "dignity": -2 },
        "qteTrigger": false,
        "junjieSay": "第二年三万又出去了，呼吸都是钱的味道",
        "comments": [
          { "sender": "唐老板", "text": "六万块进去了，西京学院感谢石总的慷慨赞助" },
          { "sender": "Gray", "text": "过半了兄弟，坚持住！" }
        ]
      },
      "right": {
        "label": "主动申诉争奖学金",
        "text": "整理全部实绩材料找班主任王丽据理力争奖学金名额，绝不让小团体全吞！",
        "effects": { "money": -27000, "dignity": 10, "social": -6, "study": 5 },
        "qteTrigger": false,
        "junjieSay": "直接找王丽老师把材料摊桌上了，该争的必须争",
        "comments": [
          { "sender": "Gray", "text": "就该这样！不哭的孩子没奶吃" },
          { "sender": "pursue", "text": "硬气了啊，不再是纯流浪者了" }
        ]
      }
    },
    {
      "id": "fixed_winter_y2",
      "fixedMonth": 17,
      "category": "兄弟",
      "speaker": "新石溪 (11)",
      "avatar": "🧨",
      "chatType": "group",
      "title": "2028寒假聚会：兄弟们再催请客饭",
      "body": "研二寒假回家过年，Black Bean Star 三兄弟加上新石溪群友组局吃饭。酒过三巡，大家齐刷刷盯着你的手机二维码。",
      "tags": ["brothers", "pie"],
      "left": {
        "label": "借口没发补助",
        "text": "“md学校补助还没发，学姐竞赛那1000也没到账，明年毕业绝对请！”",
        "effects": { "dignity": 4, "social": -5, "pie": 1 },
        "qteTrigger": true,
        "junjieSay": "md学校补助卡流程了，毕业拿到offer我直接包场请",
        "comments": [
          { "sender": "cc", "text": "学姐那1000块钱算上通货膨胀现在值800了" },
          { "sender": "唐老板", "text": "已续费年度大饼会员" }
        ]
      },
      "right": {
        "label": "痛快扫码买单",
        "text": "直接抢过账单扫码买单！“这顿算我请的，以后别拿升学宴说事了！”",
        "effects": { "money": -1000, "dignity": 24, "social": 10 },
        "special": "clear_pie",
        "qteTrigger": false,
        "junjieSay": "别抢了这顿我扫！Black Bean Star 必须安排到位",
        "comments": [
          { "sender": "Gray", "text": "爽快！这才是真兄弟，大饼全销账！" },
          { "sender": "...", "text": "逻辑质检通过，今日免拷问一次" }
        ]
      }
    },
    {
      "id": "fixed_chuhui_y2",
      "fixedMonth": 21,
      "category": "学业",
      "speaker": "考试提醒助手",
      "avatar": "📘",
      "chatType": "system",
      "title": "2028年5月：初会二战 / 税务进阶考期",
      "body": "又到一年五月考季！如果还没拿初会证，这是研二最关键的翻身仗；若已持证，趁热报考税务师/CPA会计单科将直接拉满秋招身价。",
      "tags": ["study", "exam"],
      "special": "chuhui_exam",
      "left": {
        "label": "佛系刷两天题",
        "text": "白天被师门杂活缠身，晚上打两把游戏，考前随便看看错题集",
        "effects": { "study": 8, "dignity": -3 },
        "qteTrigger": true,
        "junjieSay": "最近杂活太多费劲啊，考前看两眼冲一把",
        "comments": [
          { "sender": "Gray", "text": "研二都快结束了，还被杂活牵着鼻子走？" },
          { "sender": "...", "text": "好的好的，等下次一定闭关" }
        ]
      },
      "right": {
        "label": "闭关死磕真题",
        "text": "退出所有无效群聊免打扰，手机卸载游戏，在图书馆连续死磕14天真题！",
        "effects": { "money": -200, "study": 22, "social": -5, "dignity": 8 },
        "qteTrigger": false,
        "junjieSay": "游戏卸了，群免打扰了，这十四天谁找都不回1",
        "comments": [
          { "sender": "Gray", "text": "稳了！只要你真下死功夫，过个初会绰绰有余" },
          { "sender": "pursue", "text": "戒掉秒回1，功德无量" }
        ]
      }
    },
    {
      "id": "fixed_family_y3",
      "fixedMonth": 24,
      "category": "搞钱",
      "speaker": "老爸（微信转账）",
      "avatar": "🏠",
      "chatType": "dm",
      "title": "八月家里来电：八年民办最后一笔学费",
      "body": "2028年8月，最后一年学费将至。老爸沉默了半天发来转账：“俊杰，这是最后一年了。爸妈能托举你的就到这了，今年一定要把工作和证都落稳。”",
      "tags": ["money", "family"],
      "left": {
        "label": "含泪收下24,000",
        "text": "鼻头一酸收下转账，暗暗发誓这最后一年绝不内耗、拼死上岸",
        "effects": { "money": 24000, "dignity": -6, "study": 8 },
        "qteTrigger": false,
        "junjieSay": "爸妈辛苦了，最后一年我一定把证和工作都拿下",
        "comments": [
          { "sender": "Gray", "text": "最后一年了，真的别再给别人当免费工具人了" },
          { "sender": "cc", "text": "加油jj，熬过这一年就翻身了" }
        ]
      },
      "right": {
        "label": "用实习积蓄分担",
        "text": "只收16,000，把平时接单实习攒的底气摆出来：“爸，剩下我自己顶得住！”",
        "effects": { "money": 16000, "dignity": 15, "study": 12 },
        "qteTrigger": false,
        "junjieSay": "家里留点养老钱吧，剩下学费我自己搞得定",
        "comments": [
          { "sender": "Gray", "text": "刮目相看！真成长起来了" },
          { "sender": "唐老板", "text": "这波含金量比原地登基高一万倍" }
        ]
      }
    },
    {
      "id": "fixed_tuition_y3",
      "fixedMonth": 25,
      "category": "学费",
      "speaker": "西京学院财务处",
      "avatar": "🏛️",
      "chatType": "system",
      "title": "研三开学：最后一笔 30,000元学费",
      "body": "2028年9月！交完这最后3万，九万学费长征便正式封顶。秋招与考公季已经打响，能否拿到1/3奖学金减免全看你前两年的积累！",
      "tags": ["money", "tuition"],
      "special": "tuition_scholarship",
      "left": {
        "label": "平静刷卡缴费",
        "text": "默默交完最后一笔学费（达标自动减免10,000元），把所有精力转入求职",
        "effects": { "money": -30000, "dignity": 4 },
        "qteTrigger": false,
        "junjieSay": "九万学费交齐了，西京三年进入最后倒计时",
        "comments": [
          { "sender": "唐老板", "text": "九万学费达成！西京荣誉VIP股东" },
          { "sender": "Gray", "text": "冲刺秋招和省考，别掉链子！" }
        ]
      },
      "right": {
        "label": "凭成果领满奖学金",
        "text": "亮出实打实的成绩和实习证明硬气申请减免，同时申请助研补贴回血！",
        "effects": { "money": -26000, "dignity": 10, "study": 6 },
        "qteTrigger": false,
        "junjieSay": "助研补贴和奖学金一起申了，绝不白花冤枉钱",
        "comments": [
          { "sender": "...", "text": "难得逻辑严密一次，点赞" },
          { "sender": "pursue", "text": "jj终于学会替自己算账了" }
        ]
      }
    },
    {
      "id": "fixed_winter_y3",
      "fixedMonth": 29,
      "category": "兄弟",
      "speaker": "新石溪 (11)",
      "avatar": "🎆",
      "chatType": "group",
      "title": "2029毕业前寒假：最后一次兑现机会",
      "body": "还有半年就毕业了，新石溪兄弟们齐聚老家。Gray 拍拍你肩膀：“不管以前画过多少饼，今年要是真请哥几个吃一顿，过去的事全一笔勾销。”",
      "tags": ["brothers", "pie"],
      "left": {
        "label": "嘴硬再画终极大饼",
        "text": "“等6月发毕业证拿第一个月工资，直接请你们去海底捞吃到撑！”",
        "effects": { "dignity": 2, "social": -8, "pie": 1 },
        "qteTrigger": true,
        "junjieSay": "等六月发第一个月工资，海底捞随便点！",
        "comments": [
          { "sender": "唐老板", "text": "完了，这饼要画到下辈子了" },
          { "sender": "pursue", "text": "海底捞的饼我都吃撑三年了" }
        ]
      },
      "right": {
        "label": "豪气请客清零大饼",
        "text": "直接订好大桌请全部兄弟吃顿硬菜！“这些年多亏哥几个骂醒我，今天全算我的！”",
        "effects": { "money": -1200, "dignity": 25, "social": 12 },
        "special": "clear_pie",
        "qteTrigger": false,
        "junjieSay": "这顿我全包了！谢谢哥几个这些年一直拉着我",
        "comments": [
          { "sender": "Gray", "text": "感动了兄弟，这一顿值千金！" },
          { "sender": "cc", "text": "大饼清零！真结局大门已经敞开！" },
          { "sender": "...", "text": "今晚谁也不许提空教室和AI视频，干杯！" }
        ]
      }
    },
    {
      "id": "fixed_chuhui_y3",
      "fixedMonth": 33,
      "category": "学业",
      "speaker": "税务/初会联考通知",
      "avatar": "🏛️",
      "chatType": "system",
      "title": "2029年5月：毕业前终极考试窗口",
      "body": "毕业前最后一次拿证与上岸考试！这是决定九万学费是“血本无归”还是“逆风翻盘”的决胜之月。",
      "tags": ["study", "exam"],
      "special": "chuhui_exam",
      "left": {
        "label": "求稳保底参加",
        "text": "按平时积累进场作答，同时海投县城小公司会计岗保底",
        "effects": { "study": 10, "money": 1500 },
        "qteTrigger": false,
        "junjieSay": "考完顺便投了一圈保底简历，心里踏实点",
        "comments": [
          { "sender": "Gray", "text": "能稳稳上岸就是胜利" },
          { "sender": "pursue", "text": "快到终点了兄弟，稳住！" }
        ]
      },
      "right": {
        "label": "全力冲刺税务上岸",
        "text": "咬牙花500报面试实战班，把初会与税务实操一次拉满！",
        "effects": { "money": -500, "study": 25, "dignity": 10 },
        "qteTrigger": false,
        "junjieSay": "最后一把梭哈了，面试和证书全都要拿下！",
        "comments": [
          { "sender": "Gray", "text": "干就完了！我看好你这波上岸" },
          { "sender": "cc", "text": "西京三年最终章，燃起来了！" }
        ]
      }
    },
    {
      "id": "fixed_graduation",
      "fixedMonth": 36,
      "category": "结局",
      "speaker": "西京学院研究生院",
      "avatar": "🎓",
      "chatType": "system",
      "title": "2029年6月：西京三年毕业清算日",
      "body": "三年的风雪、空教室的寒夜、无数个秒回的“1”与兄弟群的午夜吐槽，终于走到了终点。今天领完毕业证，你决定怎么告别这座校园？",
      "tags": ["graduation"],
      "special": "final_reckoning",
      "left": {
        "label": "体面告别发朋友圈",
        "text": "在教学楼前拍张学位服照片发朋友圈：“三年不易，感谢所有遇见，保留体面。”",
        "effects": { "dignity": 5, "social": 5 },
        "qteTrigger": false,
        "junjieSay": "走了西安，零下三度的空教室再也不见",
        "comments": [
          { "sender": "Gray", "text": "毕业快乐兄弟！欢迎回家" },
          { "sender": "pursue", "text": "三年熬出头了，来看看最终鉴定报告吧！" }
        ]
      },
      "right": {
        "label": "拉黑糟心群大步离开",
        "text": "果断退出各种派活群，把行李往肩上一扛，昂首走出西京校门！",
        "effects": { "dignity": 12, "study": 5 },
        "qteTrigger": false,
        "junjieSay": "退群了！从此只为自己活，不再当老好人！",
        "comments": [
          { "sender": "唐老板", "text": "这才是真正的皇帝出宫！" },
          { "sender": "...", "text": "恭喜熬过36个月，终局清算开始！" }
        ]
      }
    }
  ],
  "randomEvents": [
    {
      "id": "ev_ai_video",
      "category": "师门",
      "speaker": "审计2508孙菁（师姐）",
      "avatar": "👩‍💼",
      "chatType": "group",
      "title": "14:21 师姐语音点名代讲 AI 视频",
      "body": "【王丽导师后援会(6)】师姐发来两条语音：“俊杰，子慧去职规赛、万万来姨妈肚肚疼，下节课《第13章》15分钟AI唐氏视频你去讲就行，其他人不用去。”你压根没带电脑，而且和她们不是一组。",
      "tags": ["ai_video", "shimen"],
      "left": {
        "label": "秒回 1 去兄弟群求救",
        "text": "秒回“1，好嘞师姐”，三分钟后冲进新石溪喊“急救急救！帮j个忙把视频写成大白话Word”",
        "effects": { "social": 14, "dignity": -10, "study": -5, "zongce": 1 },
        "qteTrigger": true,
        "junjieSay": "1，好嘞师姐让她们好好休息！（转头兄弟群：急救急救帮j个忙！）",
        "comments": [
          { "sender": "pursue", "text": "经典一分钟内秒回1，然后让兄弟兜底" },
          { "sender": "...", "text": "你跟她们不是一组的，干嘛替她们讲？" },
          { "sender": "cc", "text": "末日短剧里小仙女拿主角当冤大头照进现实" }
        ]
      },
      "right": {
        "label": "婉拒专心刷初会",
        "text": "深吸一口气回复：“不好意思师姐，我不在那组而且下午要赶初会模考，实在去不了。”",
        "effects": { "social": -14, "dignity": 15, "study": 10 },
        "qteTrigger": false,
        "junjieSay": "不好意思师姐，我和她们不是一组，下午得复习初会去不了",
        "comments": [
          { "sender": "Gray", "text": "漂亮！！这才是正常成年人的边界感" },
          { "sender": "pursue", "text": "居然没扣1？今天太阳真从西边出来了" }
        ]
      }
    },
    {
      "id": "ev_handwrite_task",
      "category": "师门",
      "speaker": "审计2508孙菁（师姐）",
      "avatar": "✍️",
      "chatType": "dm",
      "title": "审计班长师姐派手抄杂活",
      "body": "师姐私聊甩来一叠几十页的表格让你纯手抄，画饼说“这活能加综合素质分，评1万奖学金全靠它，别人想干还轮不上呢”。其实她比你大一届且根本不同班。",
      "tags": ["handwrite", "shimen"],
      "left": {
        "label": "伏案狂抄吹成特权",
        "text": "“好嘞师姐小事一桩！”抄到手抽筋，还在群里炫耀这是师姐给的专属加分渠道",
        "effects": { "social": 14, "study": -10, "dignity": -6, "zongce": 2 },
        "qteTrigger": true,
        "junjieSay": "现在在给师姐干活，手写的AI干不了，能加综测评奖学金的！",
        "comments": [
          { "sender": "pursue", "text": "师姐没手？有GPT了咋还要你纯手抄" },
          { "sender": "...", "text": "师姐不是比你大一届还不同班吗？咋给你加分？" }
        ]
      },
      "right": {
        "label": "核实规则果断拒绝",
        "text": "查完学生手册确认跨班手抄压根不计综测，礼貌回复：“师姐我最近忙着刷初会，真抽不开身。”",
        "effects": { "social": -12, "study": 12, "dignity": 10 },
        "qteTrigger": false,
        "junjieSay": "刚查了跨班加不了分，直接拒了，回去刷实务真题",
        "comments": [
          { "sender": "Gray", "text": "终于看穿大饼了，手抄打印机正式下岗！" },
          { "sender": "...", "text": "逻辑通畅，大快人心" }
        ]
      }
    },
    {
      "id": "ev_competition_1000",
      "category": "师门",
      "speaker": "某学姐",
      "avatar": "📄",
      "chatType": "dm",
      "title": "学姐竞赛论文求助（画饼分 1000）",
      "body": "另一位学姐突然找你救火：“俊杰听说你写东西最靠谱了！帮我赶一份竞赛论文和数据分析，得奖了直接分你1000块钱！”",
      "tags": ["money", "shimen"],
      "left": {
        "label": "熬夜狂写等画饼",
        "text": "听到1000块眼睛一亮，二话不说熬三个通宵帮她写完，结果发完消息对方只回了句“辛苦啦”",
        "effects": { "money": 0, "study": -10, "social": 10, "dignity": -8, "zongce": 1 },
        "qteTrigger": true,
        "junjieSay": "没事没事学姐不用客气，等发奖金了请哥几个吃饭！",
        "comments": [
          { "sender": "pursue", "text": "1000块大饼已入库，预计兑现时间：下辈子" },
          { "sender": "唐老板", "text": "学姐给你画1000的饼，你再拿去给兄弟画请客饼，金融闭环了" }
        ]
      },
      "right": {
        "label": "先谈报酬否则免谈",
        "text": "提出“先定好署名权和劳务费500定金，不然我自己也在备考没时间”",
        "effects": { "money": 600, "social": -10, "dignity": 12 },
        "qteTrigger": false,
        "junjieSay": "跟她明说了先打定金才干，她咬牙转了600，舒坦！",
        "comments": [
          { "sender": "Gray", "text": "卧槽！白纸黑字拿到真金白银，太帅了" },
          { "sender": "cc", "text": "俊杰终于学会收现钱不吃饼了！" }
        ]
      }
    },
    {
      "id": "ev_walk_home",
      "category": "师门",
      "speaker": "女同门",
      "avatar": "🌙",
      "chatType": "dm",
      "title": "晚上和女同门顺路回学校",
      "body": "开完组会出校外吃晚饭，正好和一个平时对你还算客气的女同门同路走回西京学院宿舍区。刚进校门兄弟群正好在 @ 你问干嘛去了。",
      "tags": ["romance", "shimen"],
      "left": {
        "label": "吹成“送同门回学校”",
        "text": "给对方送到楼下嘱咐“注意保暖早点休息”，转头在兄弟群轻描淡写：“刚才在送同门回学校，没看手机”",
        "effects": { "dignity": 10, "social": 10, "study": -4 },
        "qteTrigger": true,
        "junjieSay": "刚才在送同门回学校，没看手机",
        "comments": [
          { "sender": "...", "text": "？你俩不都住同一个学校吗，啥叫送她回学校？" },
          { "sender": "cc", "text": "经典同校顺路强行加主角滤镜" }
        ]
      },
      "right": {
        "label": "平常心刷题回寝",
        "text": "路上聊了两句初会备考进度，到路口道别后直接回图书馆刷完两套卷子",
        "effects": { "study": 10, "dignity": 4 },
        "qteTrigger": false,
        "junjieSay": "刚跟同门顺路走回学校，我去图书馆刷题了",
        "comments": [
          { "sender": "Gray", "text": "不自我加戏、不乱上头，好起来了" },
          { "sender": "pursue", "text": "居然没说成专程护送，爷青结" }
        ]
      }
    },
    {
      "id": "ev_zilong_shower",
      "category": "寝室",
      "speaker": "4人寝 · 子龙",
      "avatar": "🚿",
      "chatType": "dorm",
      "title": "子龙9点嫌吵，12点自己开灯洗澡聊天",
      "body": "西安零下三度的寒夜！瘦得像根柴的舍友子龙9点多嫌你打游戏声音大让你小点声；到了凌晨12点，他却大灯全开痛快洗澡，还跟烟友正常音量大声聊天。",
      "tags": ["zilong", "classroom", "dorm"],
      "left": {
        "label": "偷拍门缝 + 明天去空教室",
        "text": "不敢开口怕“喷了直接爆”，凌晨00:15缩上铺偷拍开灯门缝发抖音群，明晚9点自觉抱电脑去零下三度空教室",
        "effects": { "dignity": -10, "social": 5, "frost": 1 },
        "qteTrigger": true,
        "junjieSay": "12点洗澡无敌了，我9点打游戏就得小点声，12点洗澡聊天就没毛？",
        "comments": [
          { "sender": "pursue", "text": "他又瘦得跟根柴一样，你咋不直接让他关灯？" },
          { "sender": "cc", "text": "空教室打卡+1！零下三度的皇帝再次起驾行宫" }
        ]
      },
      "right": {
        "label": "探头冷脸直接制止",
        "text": "从上铺直接探头冷声开口：“十二点了，麻烦把大灯关一下说话小点声，明天还要早起。”",
        "effects": { "dignity": 18, "social": -12 },
        "qteTrigger": false,
        "junjieSay": "直接探头让他关灯小点声了，他愣了两秒居然乖乖关了",
        "comments": [
          { "sender": "Gray", "text": "早该这样了！软柿子硬起来一次，对方反而老实了" },
          { "sender": "唐老板", "text": "真皇帝！不用睡空教室了！" }
        ]
      }
    },
    {
      "id": "ev_zilong_meeting",
      "category": "寝室",
      "speaker": "4人寝 · 子龙",
      "avatar": "🗣️",
      "chatType": "dorm",
      "title": "子龙拉你去隔壁寝室开小会孤立室友",
      "body": "趁第四个室友睡着，子龙和烟友鬼鬼祟祟拉你去隔壁寝室“开小会”，疯狂吐槽第四个室友是“傻逼”。你突然想起高中被全班孤立的阴影。",
      "tags": ["zilong", "dorm"],
      "left": {
        "label": "坐旁边听着附和几句",
        "text": "怕拒绝了下一个被孤立的就是自己，坐着听他们骂，问到你了就跟着附和两句",
        "effects": { "social": 10, "dignity": -14 },
        "qteTrigger": true,
        "junjieSay": "我就看、听听，问我了我就附和几句，不敢扯破脸皮",
        "comments": [
          { "sender": "...", "text": "等过两天子龙温柔叫第四个人名字的时候，就轮到你了" },
          { "sender": "Gray", "text": "靠附和霸凌换来的安全感，是最脆弱的" }
        ]
      },
      "right": {
        "label": "拒绝参与保持底线",
        "text": "借口要去背书直接离场，第二天还顺手帮第四个室友带了份早饭，拒绝当帮凶",
        "effects": { "dignity": 15, "social": -6, "study": 5 },
        "qteTrigger": false,
        "junjieSay": "没去听他们背后嚼舌根，跟第四个哥们处得还挺好",
        "comments": [
          { "sender": "Gray", "text": "有骨气！这样寝室里至少不是三打一了" },
          { "sender": "pursue", "text": "这波三观极正，点赞！" }
        ]
      }
    },
    {
      "id": "ev_dorm_swap",
      "category": "寝室",
      "speaker": "宿管科通知",
      "avatar": "🛏️",
      "chatType": "system",
      "title": "下学期换寝室窗口开放",
      "body": "终于迎来换寝室的机会！原本听说师哥那边有空床，但好像已经被人占了。你手里没有其他班同学的名单，现在需要决定怎么换寝室。",
      "tags": ["dorm", "swap"],
      "left": {
        "label": "摆烂等老师盲盒分配",
        "text": "“怎么联系，我又没有名单，下学期让老师随机塞个空床位算了”（50%踩雷新子龙！）",
        "effects": { "dignity": -6, "social": -5 },
        "special": "blindbox_dorm",
        "qteTrigger": true,
        "junjieSay": "本来可以和师哥住，有人托关系捷足先登了，等老师安排吧",
        "comments": [
          { "sender": "...", "text": "托的啥关系？你倒是问问别人有没有空床啊" },
          { "sender": "cc", "text": "寝室抽盲盒：保底SR子龙2.0" }
        ]
      },
      "right": {
        "label": "硬着头皮主动打听",
        "text": "克服社恐在年级群和图书馆主动联系了两个爱学习的考研人，提前组队锁定安静学霸寝！",
        "effects": { "social": 12, "dignity": 12, "study": 8 },
        "qteTrigger": false,
        "junjieSay": "拉下脸在年级群问了一圈，居然真找到俩安静刷题的哥们拼寝室了！",
        "comments": [
          { "sender": "Gray", "text": "你看！主动迈出一步根本没那么可怕" },
          { "sender": "唐老板", "text": "告别子龙和零下三度空教室，史诗级胜利！" }
        ]
      }
    },
    {
      "id": "ev_doudou_ambiguous",
      "category": "感情",
      "speaker": "豆豆 (26岁)",
      "avatar": "🧋",
      "chatType": "dm",
      "title": "26岁豆豆说“我比较喜欢暧昧期”",
      "body": "刚来西安最孤单的时候认识了26岁的豆豆，她天天找你聊天，但真心话大冒险时明说“我喜欢暧昧期”。冬天图书馆里她喊手冷，水汪汪看着你。",
      "tags": ["doudou", "romance"],
      "left": {
        "label": "水杯+积分暖手宝捂手",
        "text": "给学校发的水杯灌满热水，又攒积分换暖手宝送她，甚至鼓起勇气握住她的手在图书馆捂着聊天",
        "effects": { "money": -250, "study": -14, "dignity": -10, "social": 8 },
        "qteTrigger": false,
        "junjieSay": "她手太冷了，我拿学校水杯和积分暖手宝给她捂手，感觉关系挺不错",
        "comments": [
          { "sender": "Gray", "text": "人家都明牌‘喜欢暧昧期’了，警报拉满你装看不见？" },
          { "sender": "pursue", "text": "低成本保姆式关怀拉满，接下来是不是要去KTV当保镖了？" }
        ]
      },
      "right": {
        "label": "清醒识别果断止损",
        "text": "听懂“喜欢暧昧期”的潜台词，礼貌保持距离，把时间和精力全收回来刷初会！",
        "effects": { "dignity": 16, "study": 14, "social": -4 },
        "qteTrigger": false,
        "junjieSay": "26岁的人了还跟我玩喜欢暧昧期，告辞，我刷题去了",
        "comments": [
          { "sender": "Gray", "text": "太清醒了！！这波直接省下三个月内耗" },
          { "sender": "cc", "text": "提前避开了KTV三连巴掌副本！" }
        ]
      }
    },
    {
      "id": "ev_ktv_slap",
      "category": "感情",
      "speaker": "豆豆 & 醉酒室友",
      "avatar": "🎤",
      "chatType": "dm",
      "title": "KTV 护人反被醉酒室友连打三次",
      "body": "酒局转场KTV，你掐着酒量不敢喝只顾看护豆豆。扶她起来时她醉酒室友骂你占便宜打你头；换绅士手又推你头；前面打架你护着她们又被一巴掌甩脸上！事后无道歉无谢谢。",
      "tags": ["doudou", "romance"],
      "left": {
        "label": "默默退场“保留体面”",
        "text": "一句没还嘴默默退场，凌晨11:56给兄弟发满屏她的自拍哭诉：“保留点成年人的体面吧，我太老实了”",
        "effects": { "dignity": -18, "social": -6 },
        "special": "ktv_slap",
        "qteTrigger": true,
        "junjieSay": "我说白了，我还是太老实了，保留点成年人的体面吧",
        "comments": [
          { "sender": "Gray", "text": "连挨三巴掌还不翻脸，体面全让你一个人保留了" },
          { "sender": "pursue", "text": "第一次打头第二次推头第三次甩脸，这是把你当沙包啊" }
        ]
      },
      "right": {
        "label": "当场翻脸要求道歉",
        "text": "按住对方手腕直接翻脸开麦：“手放干净点！好心帮忙被你连打三次，今天不道歉谁也别想走！”",
        "effects": { "dignity": 22, "social": -12 },
        "qteTrigger": false,
        "junjieSay": "当场翻脸让保安调监控了，她室友酒直接吓醒跟我道歉",
        "comments": [
          { "sender": "唐老板", "text": "解气！！终于不是窝囊退场了！" },
          { "sender": "Gray", "text": "好样的，底线守住了别人才不敢欺负你" }
        ]
      }
    },
    {
      "id": "ev_black_bean_star",
      "category": "感情",
      "speaker": "豆豆",
      "avatar": "⭐",
      "chatType": "dm",
      "title": "QQ“Black Bean Star”分组灵魂拷问",
      "body": "玩真心话大冒险时，豆豆翻到你 QQ 里只放了三个初中死党的特别分组 `Black Bean Star`，歪着头问你：“你觉得我和他们三个，谁更特别呀？”",
      "tags": ["doudou", "brothers"],
      "left": {
        "label": "嘴上哄她心里冷笑",
        "text": "表面哄她说“你当然也是特别的人啦”，心里狂骂“董ll都不配和这三个坐一桌，你算老几”",
        "effects": { "social": 8, "dignity": -6 },
        "qteTrigger": false,
        "junjieSay": "嘴上哄了句特别的人，md其实董ll都不配跟那三个坐一桌",
        "comments": [
          { "sender": "Gray", "text": "感动了兄弟，咱们仨在心里地位稳如泰山" },
          { "sender": "cc", "text": "表面笑嘻嘻，心里MMP，标准俊杰双模切换" }
        ]
      },
      "right": {
        "label": "直球护兄弟不惯着",
        "text": "直接把手机收回来笑着说：“没法比，那三个是过命的发小，谁也比不了。”",
        "effects": { "dignity": 16, "social": -8 },
        "qteTrigger": false,
        "junjieSay": "直接跟她说我发小谁也比不了，她脸当时就垮了，爽！",
        "comments": [
          { "sender": "Gray", "text": "义气拉满！Black Bean Star 永远的神" },
          { "sender": "pursue", "text": "直球打死茶艺，舒服了" }
        ]
      }
    },
    {
      "id": "ev_dongll_birthday",
      "category": "感情",
      "speaker": "董ll / 恋恋（天津）",
      "avatar": "🌕",
      "chatType": "dm",
      "title": "天津白月光董 ll 发来生日祝福",
      "body": "深夜十二点零一分，绍兴家教班认识的天津女孩董 ll 准时发来一句“生日快乐，记得吃你爱吃的口味”。哪怕她曾和别人同居分手，你心口还是猛地一颤。",
      "tags": ["romance", "money"],
      "left": {
        "label": "瞬间上头订票去天津",
        "text": "觉得这世上只有她记得自己口味和生日，冲动抢特价机票火车票打算周末去天津见一面",
        "effects": { "money": -1600, "study": -10, "dignity": -6 },
        "qteTrigger": false,
        "junjieSay": "别的都不说，单是她一直记得我生日和口味，这世上就没几个人比得了",
        "comments": [
          { "sender": "Gray", "text": "一顿饭钱都没舍得掏，买票去天津倒是挺快" },
          { "sender": "...", "text": "几句文字就能收买你1600块，白月光溢价太高了" }
        ]
      },
      "right": {
        "label": "礼貌道谢彻底封存",
        "text": "笑着回一句“谢谢恋恋，祝你也一切顺利”，关掉对话框把白月光安安静静封存进回忆里",
        "effects": { "dignity": 14, "study": 10 },
        "qteTrigger": false,
        "junjieSay": "礼貌谢过了，人总得往前看，先把眼前这关过了再说",
        "comments": [
          { "sender": "Gray", "text": "这才是真正的放下与成长，给你鼓掌" },
          { "sender": "cc", "text": "白月光毕业，省下1600真金白银" }
        ]
      }
    },
    {
      "id": "ev_gray_advice",
      "category": "兄弟",
      "speaker": "Gray（新石溪）",
      "avatar": "🧠",
      "chatType": "group",
      "title": "Gray 苦口婆心给你规划考公和初会",
      "body": "Gray 熬夜给你写了八百字长文：分析西京会计专硕的求职痛点，建议立刻停掉无效社交、先过初会再准备省考税务岗和实习，连时间表都帮你排好了。",
      "tags": ["brothers", "advice", "study"],
      "left": {
        "label": "回“好的好的”转身刷抖音",
        "text": "满口顺从“好的好的，我都记心里了，听你的”，转身锁屏继续刷短视频打排位",
        "effects": { "study": -6, "dignity": 5, "social": 4 },
        "qteTrigger": true,
        "junjieSay": "好的好的我知道了，这次绝对听你的！（随后打开抖音）",
        "comments": [
          { "sender": "Gray", "text": "你一说‘好的好的’我就知道我这八百字又白打了" },
          { "sender": "...", "text": "从高考志愿到专升本再到考研，一脉相承的好的好的" }
        ]
      },
      "right": {
        "label": "真听劝卸载游戏开卷",
        "text": "把 Gray 的规划打印贴在书桌前，当场卸载手机游戏，每天打卡2小时初会网课与题库！",
        "effects": { "study": 22, "dignity": 10 },
        "qteTrigger": false,
        "junjieSay": "这次不敷衍了，计划表贴墙上了，每天在群里打卡监督我",
        "comments": [
          { "sender": "Gray", "text": "泪目了兄弟！十年来头一回真听劝！" },
          { "sender": "pursue", "text": "保持这个节奏，税务上岸稳稳的" }
        ]
      }
    },
    {
      "id": "ev_empty_classroom_freeze",
      "category": "寝室",
      "speaker": "三楼空教室 · 21:30",
      "avatar": "🥶",
      "chatType": "dorm",
      "title": "零下三度寒夜：去空教室还是回宿舍",
      "body": "西安十二月寒风刺骨，教学楼走廊空无一人。你想打两把游戏放松一下，但想到9点在宿舍打游戏又会被子龙翻白眼嫌吵，羽绒服拉链拉到了下巴。",
      "tags": ["classroom", "zilong"],
      "left": {
        "label": "坐空教室原地登基",
        "text": "手指冻得发僵也要坐三楼空教室打完两把，心里默念“话是讲给人听的，皇帝不与牲畜计较”",
        "effects": { "dignity": 12, "study": -6, "frost": 1 },
        "qteTrigger": true,
        "junjieSay": "在空教室打游戏呢，md西安这天气冻死人，话是讲给人听的",
        "comments": [
          { "sender": "cc", "text": "冻得打哆嗦还要登基，精神胜利法满级！" },
          { "sender": "唐老板", "text": "零下三度的皇帝，御驾亲征三楼东侧教室" }
        ]
      },
      "right": {
        "label": "戴耳机回暖和宿舍学习",
        "text": "凭啥交着住宿费自己挨冻？直接回暖和宿舍戴上降噪耳机看初会网课，子龙爱咋咋地",
        "effects": { "study": 12, "dignity": 8, "social": -4 },
        "qteTrigger": false,
        "junjieSay": "不冻自己了，回宿舍戴耳机看网课，这床位我也交了钱的",
        "comments": [
          { "sender": "Gray", "text": "这就对了！大冷天别拿自己身子骨开玩笑" },
          { "sender": "pursue", "text": "退位回宫，理智回归" }
        ]
      }
    },
    {
      "id": "ev_zilong_gentle_fourth",
      "category": "寝室",
      "speaker": "4人寝 · 微妙气氛",
      "avatar": "🎭",
      "chatType": "dorm",
      "title": "子龙突然温柔叫第四个室友名字",
      "body": "魔幻的一幕发生了：之前天天拉着你骂第四个室友傻逼的子龙，今天突然用极其温柔的语气叫第四个室友名字、还帮他拿外卖！你瞬间感到孤立的寒意袭来。",
      "tags": ["zilong", "dorm"],
      "left": {
        "label": "搬出班主任导师撑腰",
        "text": "在抖音群疯狂心理防御：“他不敢骂我！我们导是班主任，他导师是校外的没师哥师姐，孤儿一个！”",
        "effects": { "dignity": 10, "social": -8 },
        "qteTrigger": true,
        "junjieSay": "他没那个胆，我们导是班主任！他导师校外的，没师哥师姐孤儿一个",
        "comments": [
          { "sender": "...", "text": "那他导师今年才进来的吗？你咋知道人家没师哥师姐？" },
          { "sender": "Gray", "text": "你越搬导师撑腰，越说明你心里虚啊兄弟" }
        ]
      },
      "right": {
        "label": "无视宫斗专注自己",
        "text": "彻底看透寝室小团体的塑料情谊，不内耗也不站队，把宿舍纯粹当睡觉旅馆",
        "effects": { "dignity": 10, "study": 10, "social": -4 },
        "qteTrigger": false,
        "junjieSay": "爱抱团抱团去吧，宿舍就当免费旅馆，白天全泡图书馆",
        "comments": [
          { "sender": "Gray", "text": "通透！把精力全花在自己前途上才是降维打击" },
          { "sender": "cc", "text": "走出高中阴影第一步" }
        ]
      }
    },
    {
      "id": "ev_class_wanderer",
      "category": "师门",
      "speaker": "会计专硕班群",
      "avatar": "🚶",
      "chatType": "group",
      "title": "班级评优自评：小团体互投",
      "body": "班里进行奖学金班级自评打分，你早就发现“我们班全小团体，我不从属任何小团体，所以是流浪者”。果然，他们小团体互相打满分，给你的自评分垫底。",
      "tags": ["shimen", "social"],
      "left": {
        "label": "咽下委屈更依赖师姐",
        "text": "暗自叹气“流浪者一辈子拿不到班里分”，转头给师姐发消息：“师姐还有啥手抄活我随时有空！”",
        "effects": { "social": 10, "dignity": -10, "zongce": 1 },
        "qteTrigger": false,
        "junjieSay": "我们班全小团体他们直接无敌了，像我这种流浪者只能指望师姐给的活",
        "comments": [
          { "sender": "Gray", "text": "别从一个火坑跳进另一个画饼坑啊" },
          { "sender": "pursue", "text": "流浪者+手抄机，双Buff叠满" }
        ]
      },
      "right": {
        "label": "靠硬成绩和考证破局",
        "text": "不跟小团体玩人情分，直接把专业课成绩考到年级前5%，让加权绩点硬生生碾压自评分！",
        "effects": { "study": 16, "dignity": 12, "social": -6, "zongce": 2 },
        "qteTrigger": false,
        "junjieSay": "人情分爱给谁给谁，期末硬成绩我直接干到专业前五！",
        "comments": [
          { "sender": "Gray", "text": "牛逼！绝对实力面前小团体都是纸老虎" },
          { "sender": "...", "text": "这回逻辑无懈可击" }
        ]
      }
    },
    {
      "id": "ev_cnki_check",
      "category": "学业",
      "speaker": "课程作业小组群",
      "avatar": "🔍",
      "chatType": "group",
      "title": "小组作业要交知网查重（¥45）",
      "body": "明早就要交课程论文，老师要求附带查重报告。知网查重一次要花45块钱，你看着余额一阵肉疼，正好同门女生说她有免费渠道可以顺手帮你查一下。",
      "tags": ["money", "shimen", "ai_video"],
      "left": {
        "label": "蹭同门人情省45块",
        "text": "美滋滋省下45块钱连说“不用客气呀太感谢了”，殊不知这笔人情债后面要替人上台讲三次课来还",
        "effects": { "money": 0, "social": 12, "dignity": -6 },
        "qteTrigger": true,
        "junjieSay": "省了45块知网查重钱，同门人还怪好的",
        "comments": [
          { "sender": "...", "text": "命运馈赠的免费查重，早已在暗中标好了替讲AI视频的价格" },
          { "sender": "唐老板", "text": "省45块，欠价值5000块的劳动力" }
        ]
      },
      "right": {
        "label": "自己掏45块不欠人情",
        "text": "咬咬牙自己扫码花45块查完，两清不欠任何人情，谁也别想拿人情道德绑架我！",
        "effects": { "money": -45, "dignity": 12, "study": 5 },
        "qteTrigger": false,
        "junjieSay": "自己花45查完了，两不相欠，以后谁派活我拒得理直气壮",
        "comments": [
          { "sender": "Gray", "text": "花小钱买自由，这笔账你算明白了" },
          { "sender": "pursue", "text": "不再吃免费午餐，防套路意识+100" }
        ]
      }
    },
    {
      "id": "ev_borrow_vip",
      "category": "兄弟",
      "speaker": "新石溪 (11)",
      "avatar": "🎟️",
      "chatType": "group",
      "title": "想看剧/点外卖：借会员和满减券",
      "body": "周末在宿舍想看部新电影顺便点份外卖，结果要开15块视频会员、外卖还差6块配送费。你肉疼得手指悬在付款键上方迟迟点不下去。",
      "tags": ["money", "brothers"],
      "left": {
        "label": "群里借会员找券",
        "text": "“谁有那个会员和外卖券啊借我用一下，太贵了算了算了穷鬼一个”",
        "effects": { "money": 50, "dignity": -4, "social": 4 },
        "qteTrigger": false,
        "junjieSay": "谁有视频会员啊借我登一下，配送费6块太贵了穷鬼消费不起",
        "comments": [
          { "sender": "cc", "text": "密码私发你了，记得别看一半把我顶掉" },
          { "sender": "唐老板", "text": "省下21块，离还清请客饭又近了一大步" }
        ]
      },
      "right": {
        "label": "下楼吃8块食堂干饭",
        "text": "不借也不花冤枉钱，直接下楼吃8块钱学校食堂，吃完顺路去自习室刷50道题",
        "effects": { "money": -20, "study": 8, "dignity": 6 },
        "qteTrigger": false,
        "junjieSay": "不点外卖了，下楼吃顿食堂顺便把经济法刷完",
        "comments": [
          { "sender": "Gray", "text": "省钱又健康，自律起来了兄弟" },
          { "sender": "pursue", "text": "难得没在群里乞讨会员，赞一个" }
        ]
      }
    },
    {
      "id": "ev_avengers5_debate",
      "category": "兄弟",
      "speaker": "新石溪 (11)",
      "avatar": "🦸",
      "chatType": "group",
      "title": "群里聊《复联5》漫威漫画设定",
      "body": "群里聊起《复联5》和漫威原著剧情，你只刷了两个抖音解说就忍不住冲进去发表高论，结果被懂行的 ... 和 pursue 三句话盘出设定漏洞！",
      "tags": ["brothers", "advice"],
      "left": {
        "label": "死鸭子嘴硬强行圆场",
        "text": "疯狂找补“我说的那是平行宇宙设定”“不知道关我屁事，当我神仙什么都知道”",
        "effects": { "dignity": 8, "social": -6 },
        "qteTrigger": true,
        "junjieSay": "我说的那是漫画平行宇宙，不知道关我屁事，当我神仙什么都知道",
        "comments": [
          { "sender": "...", "text": "经典：先硬科普，被抓漏洞立刻急眼闭麦" },
          { "sender": "cc", "text": "抖音三分钟漫威大师惨遭滑铁卢" }
        ]
      },
      "right": {
        "label": "大方认错哈哈一笑",
        "text": "“哈哈哈行吧我抖音云的，记串宇宙了，甘拜下风！”顺手发个搞笑表情包化解尴尬",
        "effects": { "dignity": 6, "social": 10 },
        "qteTrigger": false,
        "junjieSay": "哈哈哈哈行吧我刷抖音云错了，各位漫威博士饶命",
        "comments": [
          { "sender": "pursue", "text": "卧槽jj今天居然没嘴硬？有点不习惯" },
          { "sender": "Gray", "text": "大大方方认个错多爽快，气氛好多了" }
        ]
      }
    },
    {
      "id": "ev_accounting_parttime",
      "category": "搞钱",
      "speaker": "本地代账公司老板",
      "avatar": "💼",
      "chatType": "dm",
      "title": "西安小微企业代理记账兼职",
      "body": "你在招聘软件上刷到一个靠谱的财务代理记账兼职：帮整理凭证、录入发票和报税，虽然挺枯燥而且占用周末时间，但干完能拿实打实的 2,500 元报酬还能练实操！",
      "tags": ["money", "study"],
      "left": {
        "label": "怕太累婉拒继续躺",
        "text": "觉得单程坐地铁40分钟“费劲啊”，算了还是留宿舍帮师姐搞杂活顺便打两把游戏",
        "effects": { "study": -6, "social": 6, "dignity": -4 },
        "qteTrigger": false,
        "junjieSay": "太远了坐地铁费劲啊，周末还是在学校歇着吧",
        "comments": [
          { "sender": "Gray", "text": "一边天天喊没钱，一边真有干活赚钱的机会又嫌费劲" },
          { "sender": "唐老板", "text": "2500块够你请新石溪吃两顿烧烤了！" }
        ]
      },
      "right": {
        "label": "立刻接单赚现钱练手",
        "text": "周末坐一小时地铁也要去！把发票和账套理得明明白白，拿到2,500元还顺便摸透了报税流程",
        "effects": { "money": 2500, "study": 14, "dignity": 10 },
        "qteTrigger": false,
        "junjieSay": "干完一个月代账到手2500！实操比光看书管用多了",
        "comments": [
          { "sender": "Gray", "text": "太顶了！！又赚钱又攒简历经验" },
          { "sender": "pursue", "text": "2500真金白银到账，比学姐那1000画饼实在多了" }
        ]
      }
    },
    {
      "id": "ev_tutor_parttime",
      "category": "搞钱",
      "speaker": "西安兼职群",
      "avatar": "📚",
      "chatType": "group",
      "title": "周末初中数学/经济家教机会",
      "body": "校外家长招硕士生给初二孩子补习，每周六下午三小时，月结 1,800 元。唯一问题是周六下午正好撞上了师门的例行“凑人头茶话会”。",
      "tags": ["money", "shimen"],
      "left": {
        "label": "推掉家教去师门凑人头",
        "text": "怕缺席茶话会被师姐觉得不合群，推掉1800家教跑去给师门端茶倒水听大家吹牛",
        "effects": { "social": 12, "dignity": -8 },
        "qteTrigger": false,
        "junjieSay": "家教推了，师门聚会不敢不去啊，怕被边缘化",
        "comments": [
          { "sender": "唐老板", "text": "放着1800不要去当茶水小弟，你是懂投资的" },
          { "sender": "...", "text": "茶话会能给你交3万学费吗？" }
        ]
      },
      "right": {
        "label": "请假去赚1800块真钱",
        "text": "跟王丽老师诚恳请假说家里负担重需要兼职补贴，爽快接下家教把1,800元揣进口袋！",
        "effects": { "money": 1800, "dignity": 10, "social": -4 },
        "qteTrigger": false,
        "junjieSay": "跟导师请假去当家教了，1800到手直接顶一个月生活费",
        "comments": [
          { "sender": "Gray", "text": "导师其实最欣赏自食其力的学生，干得漂亮" },
          { "sender": "cc", "text": "钱包鼓起来，腰杆也直起来了" }
        ]
      }
    },
    {
      "id": "ev_doudou_secret_dinner",
      "category": "感情",
      "speaker": "抖音推荐页",
      "avatar": "📱",
      "chatType": "system",
      "title": "刷到豆豆小团体背着你聚餐",
      "body": "刚在兄弟群看到有人转发豆豆朋友圈——她和 KTV 那帮人带着新认识的男生热火朝天吃火锅，压根没叫你，甚至屏蔽了你的动态。群友问你啥感受。",
      "tags": ["doudou", "romance"],
      "left": {
        "label": "装没看见直接跳过话题",
        "text": "在兄弟群假装完全没看到这条消息，强行切话题聊游戏，晚上躲被窝里疯狂内耗到两点",
        "effects": { "dignity": -10, "study": -6 },
        "qteTrigger": false,
        "junjieSay": "（装没看见）兄弟们今晚开黑不，来把匹配",
        "comments": [
          { "sender": "pursue", "text": "经典装瞎冷处理，心在滴血嘴上开黑" },
          { "sender": "Gray", "text": "早就让你远离那个圈子了，别为不值得的人内耗" }
        ]
      },
      "right": {
        "label": "取关删除彻底翻篇",
        "text": "果断把豆豆和她那帮室友全删了，群里坦然回一句：“早看清了，以后专注搞证搞钱！”",
        "effects": { "dignity": 15, "study": 10 },
        "qteTrigger": false,
        "junjieSay": "全删了，与其对不把你当人看的人好，不如对自己好",
        "comments": [
          { "sender": "Gray", "text": "漂亮！彻底止损，恭喜走出情绪泥潭" },
          { "sender": "cc", "text": "这回是真体面，不是硬拗的体面" }
        ]
      }
    },
    {
      "id": "ev_mentor_wangli_call",
      "category": "师门",
      "speaker": "班主任导师 · 王丽",
      "avatar": "👩‍🏫",
      "chatType": "dm",
      "title": "班主任王丽找你做横向课题整理",
      "body": "你的导师兼班主任王丽在群里问谁有空帮忙整理一份企业税务调研报告，干得好有 1,200 元劳务费，还能写进硕士毕业论文和简历。",
      "tags": ["shimen", "money", "study"],
      "left": {
        "label": "敷衍搬运让AI凑数",
        "text": "扣了个“1”，但没静下心研究，直接用AI胡乱凑了一篇交上去，被王丽老师一眼看穿批评了一顿",
        "effects": { "dignity": -10, "social": -8, "study": -5 },
        "qteTrigger": false,
        "junjieSay": "md被王丽老师说了一顿，说我写得太水像AI生成的",
        "comments": [
          { "sender": "...", "text": "帮师姐抄废纸那么认真，真给钱的课题你拿AI糊弄？" },
          { "sender": "Gray", "text": "分清主次啊兄弟，这才是正经履历！" }
        ]
      },
      "right": {
        "label": "踏实钻研高质量交付",
        "text": "老老实实查财报、核税率熬了一周交出漂亮报告！王丽老师大赞专业，当场发1,200元劳务费加综测加分！",
        "effects": { "money": 1200, "study": 16, "social": 10, "dignity": 12, "zongce": 3 },
        "qteTrigger": false,
        "junjieSay": "王丽老师夸我报告扎实，1200劳务费直接到账还给加综测！",
        "comments": [
          { "sender": "Gray", "text": "这才是正经搞钱+涨实力的黄金通道！" },
          { "sender": "唐老板", "text": "有钱有面有综测，全胜！" }
        ]
      }
    },
    {
      "id": "ev_dorm_electric_bill",
      "category": "寝室",
      "speaker": "4人寝微信群",
      "avatar": "⚡",
      "chatType": "dorm",
      "title": "寝室空调电费AA：子龙装死不交",
      "body": "宿舍电费欠费停电了！这个月子龙和烟友整宿开空调打游戏，结果你在空教室待了大半个月。宿管催交 200 元电费，群里三个人全装死不说话。",
      "tags": ["dorm", "zilong", "money"],
      "left": {
        "label": "自掏200先垫上",
        "text": "怕没电耽误充电又不好意思催他们，默默自己掏200把电费充了，结果到月底没人提AA",
        "effects": { "money": -200, "dignity": -12, "social": 6 },
        "qteTrigger": false,
        "junjieSay": "寝室停电了我先垫了200，md那仨人装死提都不提还钱",
        "comments": [
          { "sender": "pursue", "text": "你睡空教室，还替开空调的牲畜交电费？" },
          { "sender": "唐老板", "text": "西京慈善大帝！" }
        ]
      },
      "right": {
        "label": "群收款每人50不垫一分",
        "text": "直接在4人寝群发起微信群收款每人50，留言：“我先交了我的50，齐了就去充，不然一起摸黑。”",
        "effects": { "money": -50, "dignity": 14, "social": -6 },
        "qteTrigger": false,
        "junjieSay": "直接发群收款了，果然半小时内全交齐了，舒服！",
        "comments": [
          { "sender": "Gray", "text": "对待双标人就得公事公办，干得漂亮！" },
          { "sender": "cc", "text": "省下150块冤枉钱！" }
        ]
      }
    },
    {
      "id": "ev_shimen_dinner_aa",
      "category": "师门",
      "speaker": "王丽导师后援会(6)",
      "avatar": "🍲",
      "chatType": "group",
      "title": "师门聚餐：人均 180 元网红餐厅",
      "body": "师姐提议师门聚餐去城里吃一家人均180元的网红火锅，顺便让你提前一个小时去排队占座、点菜拍照。",
      "tags": ["shimen", "money"],
      "left": {
        "label": "打肿脸去排一小时队",
        "text": "明明肉疼180块，但怕被说不合群还是回了个“1”，提前一小时冒冷风排队，席间光顾着给大家涮肉",
        "effects": { "money": -180, "social": 12, "dignity": -8 },
        "qteTrigger": false,
        "junjieSay": "1，我先过去排号哈！md这网红店180连毛肚都没吃几片",
        "comments": [
          { "sender": "唐老板", "text": "花钱买罪受，还兼职免费排队黄牛" },
          { "sender": "pursue", "text": "对师姐180眼睛不眨，对兄弟6块配送费喊穷" }
        ]
      },
      "right": {
        "label": "婉拒省钱图书馆啃书",
        "text": "礼貌回复：“最近在全力备考初会时间比较紧，这顿就不去啦，大家吃开心！”省下180块",
        "effects": { "social": -8, "study": 10, "dignity": 10 },
        "qteTrigger": false,
        "junjieSay": "推了那顿180的网红火锅，在图书馆啃完两章资产负债表",
        "comments": [
          { "sender": "Gray", "text": "省了180块又涨了实力，血赚" },
          { "sender": "...", "text": "无效社交该拒就拒，很清醒" }
        ]
      }
    },
    {
      "id": "ev_online_course_dust",
      "category": "学业",
      "speaker": "网盘提醒",
      "avatar": "💻",
      "chatType": "system",
      "title": "吃灰的初级会计网课",
      "body": "整理电脑桌面时，你看到了从大专存到本科又存到研一的《初级会计全套精讲网课》文件夹。进度条依然停留在“第1讲：会计概述（已观看 12%）”。",
      "tags": ["study"],
      "left": {
        "label": "建个新文件夹再拖明天",
        "text": "把文件夹重命名为《2027必过终极版》，心满意足关掉电脑去打两把排位",
        "effects": { "study": -5, "dignity": -4 },
        "qteTrigger": true,
        "junjieSay": "资料我都整理好了，等这周忙完闭关两月稳过",
        "comments": [
          { "sender": "Gray", "text": "收藏等于学会，改名等于考过" },
          { "sender": "...", "text": "大专存的网课现在税率都改三轮了" }
        ]
      },
      "right": {
        "label": "立刻打开刷完三章",
        "text": "强迫自己扔掉手机，戴上耳机直接把《交易性金融资产》三章网课加课后题一口气啃完！",
        "effects": { "study": 18, "dignity": 8 },
        "qteTrigger": false,
        "junjieSay": "今晚一口气刷完三章实务，分录终于搞明白了！",
        "comments": [
          { "sender": "Gray", "text": "好家伙！只要开动了就成功一半" },
          { "sender": "pursue", "text": "保持住，离初级会计证越来越近了" }
        ]
      }
    },
    {
      "id": "ev_highschool_nightmare",
      "category": "感情",
      "speaker": "凌晨 03:15 · 梦境",
      "avatar": "🌫️",
      "chatType": "system",
      "title": "噩梦重现：县城三高的沉默教室",
      "body": "半夜你又梦到了十七岁那年——蕾蕾和班长坐在一起笑，你走进教室，四十多双眼睛突然同时安静下来。你惊出一身冷汗醒来，窗外西安的夜风呜呜作响。",
      "tags": ["romance", "psychology"],
      "left": {
        "label": "更加害怕冲突继续忍让",
        "text": "心里默念“千万别惹事、吃点亏没关系，只要不被全班孤立就好”，暗自决定明天对谁都笑脸相迎",
        "effects": { "dignity": -12, "social": 8 },
        "qteTrigger": false,
        "junjieSay": "又梦到高中那档子破事了，算了在学校还是别跟人起冲突吧",
        "comments": [
          { "sender": "Gray", "text": "那都是十年前的事了，现在的你早就不是十七岁了" },
          { "sender": "cc", "text": "别让当年的阴影绑架你一辈子啊兄弟" }
        ]
      },
      "right": {
        "label": "喝口热水与过去和解",
        "text": "坐起来喝了口热水，打开手机看了看 `Black Bean Star` 三兄弟的聊天记录：“我有真兄弟，怕个屁！”",
        "effects": { "dignity": 14, "study": 6 },
        "qteTrigger": false,
        "junjieSay": "醒来想通了，反正有哥几个撑腰，不融进破小团体又咋样",
        "comments": [
          { "sender": "Gray", "text": "随时在兄弟！想吐槽随时打语音" },
          { "sender": "pursue", "text": "破除心魔，防御力拉满！" }
        ]
      }
    },
    {
      "id": "ev_firm_internship",
      "category": "搞钱",
      "speaker": "某会计师事务所 HR",
      "avatar": "🏢",
      "chatType": "dm",
      "title": "审计忙季实习生录用通知",
      "body": "西安本地一家中型会计师事务所招年报审计实习生！虽然要出差盘点加班挺辛苦，但补贴有 3,000 元，还能把真刀真枪的审计项目写进简历！",
      "tags": ["money", "study"],
      "left": {
        "label": "怕加班太苦放弃机会",
        "text": "听说忙季要加班到十点觉得“费劲啊”，回绝了HR继续窝在校园里当救火队员",
        "effects": { "study": -6, "social": 4, "dignity": -6 },
        "qteTrigger": false,
        "junjieSay": "听说事务所忙季太累了，算了我不去遭那个罪了",
        "comments": [
          { "sender": "Gray", "text": "宁愿零下三度坐空教室遭罪，不愿去事务所拿3000块攒简历？" },
          { "sender": "...", "text": "你这吃苦方向永远选在收益最低的地方" }
        ]
      },
      "right": {
        "label": "迎难而上拿下3000补贴",
        "text": "咬牙冲进事务所忙季实习！底稿做了一摞，3,000元实习工资稳稳到账，对会计实务瞬间开窍！",
        "effects": { "money": 3000, "study": 18, "dignity": 12 },
        "qteTrigger": false,
        "junjieSay": "事务所忙季实习挺过来了，3000块到手，简历终于有硬货了！",
        "comments": [
          { "sender": "Gray", "text": "牛！！这下秋招和税务面试都有底气了" },
          { "sender": "唐老板", "text": "石总发达了，请客基金+3000" }
        ]
      }
    },
    {
      "id": "ev_ppt_midnight",
      "category": "师门",
      "speaker": "同门女生 · 万万",
      "avatar": "📊",
      "chatType": "dm",
      "title": "23:40 同门求助改汇报 PPT",
      "body": "晚上十一点四十，万万发来一个哭泣表情包：“俊杰哥救命呀，明天早八汇报的PPT我排版乱套了，听说你上次手改拿了两个班最高分，能不能帮我调一下呀~”",
      "tags": ["shimen", "ai_video"],
      "left": {
        "label": "受宠若惊通宵帮改",
        "text": "一听“两个班分最高”瞬间虚荣心爆棚，秒回“没事没事发我吧”，熬到凌晨三点手改完，第二天早八睡过头",
        "effects": { "social": 14, "dignity": 6, "study": -12 },
        "qteTrigger": true,
        "junjieSay": "没事没事发我吧，上次我们组就是我手改拿的两个班最高分",
        "comments": [
          { "sender": "pursue", "text": "夸你一句‘分最高’，直接白嫖你一整个通宵" },
          { "sender": "...", "text": "情绪价值给两毛，干活干到凌晨三点" }
        ]
      },
      "right": {
        "label": "发个模板教程早点睡觉",
        "text": "礼貌回复：“太晚了我已经躺下准备睡了，发你一个排版模板链接你套一下很快的，晚安哈！”",
        "effects": { "social": -4, "dignity": 10, "study": 6 },
        "qteTrigger": false,
        "junjieSay": "扔了个模板过去就睡了，绝不为别人熬坏自己身子",
        "comments": [
          { "sender": "Gray", "text": "既体面又守住边界，高情商！" },
          { "sender": "cc", "text": "学会授人以渔了属于是" }
        ]
      }
    },
    {
      "id": "ev_spring_festival_hongbao",
      "category": "搞钱",
      "speaker": "亲戚家庭群",
      "avatar": "🧧",
      "chatType": "group",
      "title": "过年走亲戚：被问“读研花多少钱”",
      "body": "亲戚饭桌上，二舅突然问：“听说俊杰考上西安的硕士了？一年学费三万啊，毕业一个月能挣两万不？”桌上顿时安静下来，姐姐赶紧给你夹菜解围。",
      "tags": ["money", "family"],
      "left": {
        "label": "硬撑面子吹牛画大饼",
        "text": "脸涨得通红硬吹：“我们导师是班主任资源老多了，毕业进事务所年薪轻松十几万！”顺手包出去400块小孩红包",
        "effects": { "money": -400, "dignity": 8, "pie": 1 },
        "qteTrigger": true,
        "junjieSay": "亲戚太烦了，吹了句毕业轻松十几万才算应付过去",
        "comments": [
          { "sender": "唐老板", "text": "不仅给兄弟画饼，连二舅都不放过" },
          { "sender": "Gray", "text": "自己兜里空空还要硬撑红包，真没必要" }
        ]
      },
      "right": {
        "label": "不卑不亢实话实说",
        "text": "大大方方微笑：“学费确实贵，所以我现在边实习边考证呢，争取早点挣回来！”长辈们反倒夸你踏实，给了 1,200 块鼓励红包",
        "effects": { "money": 1200, "dignity": 12, "study": 6 },
        "qteTrigger": false,
        "junjieSay": "实话实说踏实备考，长辈反倒塞了1200鼓励钱，舒服！",
        "comments": [
          { "sender": "Gray", "text": "不装逼不硬撑，反而赢得真正尊重" },
          { "sender": "pursue", "text": "真金白银+1200，学着点！" }
        ]
      }
    },
    {
      "id": "ev_tax_gov_mock",
      "category": "学业",
      "speaker": "国考/省考税务模考群",
      "avatar": "🎯",
      "chatType": "group",
      "title": "税务局岗模考：行测+申论实战",
      "body": "Gray 帮你筛出了老家县市税务局的会计专硕对口岗位，竞争比只有 1:18！周末有一场免费全真模考，但周六晚上游戏正好有排位上分活动。",
      "tags": ["study", "brothers"],
      "left": {
        "label": "先打排位下次一定考",
        "text": "心想离正式考试还早着呢，先和网友五排上波分，模考卷子下载下来放桌面吃灰",
        "effects": { "study": -8, "dignity": 4 },
        "qteTrigger": false,
        "junjieSay": "模考卷子我存好了，今晚先打两把排位放松下",
        "comments": [
          { "sender": "Gray", "text": "税务岗1:18的黄金窗口你都摆烂，服了你了" },
          { "sender": "cc", "text": "排位段位能顶学费吗皇帝？" }
        ]
      },
      "right": {
        "label": "全真计时啃下模考",
        "text": "老老实实掐表考完行测和申论，虽然资料分析错了一片，但终于摸清了税务公考的套路！",
        "effects": { "study": 20, "dignity": 10 },
        "qteTrigger": false,
        "junjieSay": "全真模考干完了！行测64分，把错题全复盘了一遍",
        "comments": [
          { "sender": "Gray", "text": "首考64很有潜力！再刷半年税务岗稳了！" },
          { "sender": "...", "text": "这次是真在干正事，鼓励！" }
        ]
      }
    },
    {
      "id": "ev_fake_discount_trap",
      "category": "搞钱",
      "speaker": "校园推广学长",
      "avatar": "🤡",
      "chatType": "dm",
      "title": "校园代理拉你交 1,500 买考证保过班",
      "body": "一个西装革履的推销员在图书馆门口拦住你，猛夸你“一看就是有领导气质的硕士”，忽悠你交 1,500 元买“内部押题初会保过班，不过退费”。",
      "tags": ["money", "study"],
      "left": {
        "label": "被夸晕头脑热扫码",
        "text": "被对方几句“硕士气质”捧得不好意思拒绝，脑子一热扫码交了1,500，结果发的资料网上9.9包邮",
        "effects": { "money": -1500, "dignity": -12, "study": 2 },
        "qteTrigger": false,
        "junjieSay": "md好像被坑了，1500买的保过班发的全是去年的盗版PDF",
        "comments": [
          { "sender": "...", "text": "省6块外卖费，转身被割1500韭菜，经典！" },
          { "sender": "唐老板", "text": "人家叫你两声帅哥你就掏1500，不如转我我天天叫你皇帝" }
        ]
      },
      "right": {
        "label": "一眼识破直接走人",
        "text": "冷笑一声：“我自己在 B 站看免费名师课加 35 块真题册就够了，别忽悠我。”头也不回走进图书馆",
        "effects": { "money": -35, "study": 12, "dignity": 10 },
        "qteTrigger": false,
        "junjieSay": "差点被校园推销割1500，我直接买35块真题自己刷",
        "comments": [
          { "sender": "Gray", "text": "防骗意识拉满！省下1465！" },
          { "sender": "pursue", "text": "这波智商占领高地了" }
        ]
      }
    },
    {
      "id": "ev_zilong_smoke_friend",
      "category": "寝室",
      "speaker": "4人寝 · 子龙和烟友",
      "avatar": "🚬",
      "chatType": "dorm",
      "title": "子龙带烟友在阳台上抽烟味道倒灌",
      "body": "晚上十点，子龙和烟友窝在寝室阳台上抽烟，门都没关严实，二手烟直往你上铺灌，呛得你直咳嗽。",
      "tags": ["zilong", "dorm", "classroom"],
      "left": {
        "label": "蒙住被子忍气吞声",
        "text": "默默拉起被子捂住口鼻，实在受不了干脆穿羽绒服出门去零下三度空教室避烟",
        "effects": { "dignity": -10, "frost": 1 },
        "qteTrigger": true,
        "junjieSay": "在宿舍抽烟真无敌了，算了去空教室透透气，牲畜听不懂人话",
        "comments": [
          { "sender": "pursue", "text": "连二手烟都能忍，你是要修成舍利子吗？" },
          { "sender": "cc", "text": "空教室喜迎陛下再度驾临" }
        ]
      },
      "right": {
        "label": "拍照发宿管群直接举报",
        "text": "二话不说拍下烟头和烟雾直接私发给宿管老师和辅导员，宿舍抽烟违规铁证如山，子龙喜提警告！",
        "effects": { "dignity": 16, "social": -10 },
        "qteTrigger": false,
        "junjieSay": "懒得跟他们废话，直接反馈给宿管和辅导员了，以后不敢在屋里抽了",
        "comments": [
          { "sender": "Gray", "text": "用规则打败魔法！这招太高级了" },
          { "sender": "...", "text": "比在群里骂人家是牲畜有用一万倍" }
        ]
      }
    },
    {
      "id": "ev_thesis_proposal",
      "category": "学业",
      "speaker": "研究生院教学秘书",
      "avatar": "📑",
      "chatType": "system",
      "title": "硕士毕业论文开题答辩",
      "body": "会计专硕论文开题答辩近在眼前，要求结合真实企业案例做财务风险分析。如果开题挂掉，后面极可能延毕多交一年住宿费！",
      "tags": ["study", "shimen"],
      "left": {
        "label": "临时抱佛脚照抄模板",
        "text": "前面光帮师姐干杂活了，开题前两晚才匆忙套个网上的烂大街模板，答辩被评委问得满头大汗",
        "effects": { "dignity": -12, "study": -6, "zongce": -1 },
        "qteTrigger": false,
        "junjieSay": "md开题被评委怼惨了，让我回去重写案例分析，费劲啊",
        "comments": [
          { "sender": "Gray", "text": "自己的毕业大事千万别敷衍，延毕就真完蛋了" },
          { "sender": "pursue", "text": "你替别人讲PPT那么卖力，自己开题咋拉胯了" }
        ]
      },
      "right": {
        "label": "提前两周深挖上市公司财报",
        "text": "选定一家上市制造业企业，把三年财报指标算得清清楚楚，答辩一次高分通过，导师连连点头！",
        "effects": { "study": 18, "dignity": 14, "zongce": 2 },
        "qteTrigger": false,
        "junjieSay": "开题一次高分过！评委说我财报数据做得很扎实",
        "comments": [
          { "sender": "Gray", "text": "太稳了！毕业论文这块大石头落地了" },
          { "sender": "cc", "text": "真材实料，这波可以吹一年" }
        ]
      }
    },
    {
      "id": "ev_school_scholarship_work",
      "category": "搞钱",
      "speaker": "研究生助管招募",
      "avatar": "🏫",
      "chatType": "system",
      "title": "学校财务处勤工助学岗",
      "body": "西京学院财务处招一名研究生助管，主要帮忙归档凭证和核对报销单，每月发 1,200 元补贴且工作环境暖和安静，不忙时还能看初会书！",
      "tags": ["money", "study"],
      "left": {
        "label": "怕竞争不过没敢报名",
        "text": "心想“肯定早就被关系户内定了，我又没门路”，连报名表都没填就放弃了",
        "effects": { "dignity": -6 },
        "qteTrigger": false,
        "junjieSay": "那种好岗位肯定有人托关系捷足先登了，懒得去凑热闹",
        "comments": [
          { "sender": "...", "text": "还没投就先脑补别人托关系，自我劝退第一名" },
          { "sender": "Gray", "text": "投个简历又不花钱，试都不试就认输？" }
        ]
      },
      "right": {
        "label": "立刻投简历面试拿下",
        "text": "当天就带着简历去财务处面试，老师看你老实细心当场录用！每月稳拿补贴还能吹暖气刷题！",
        "effects": { "money": 2400, "study": 10, "dignity": 12 },
        "qteTrigger": false,
        "junjieSay": "居然面试过了财务处助管！屋里暖气贼足，两个月补贴2400到手！",
        "comments": [
          { "sender": "Gray", "text": "你看！机会都是自己主动去要来的" },
          { "sender": "唐老板", "text": "彻底告别零下三度，吹着暖气挣钱学习两不误！" }
        ]
      }
    },
    {
      "id": "ev_group_game_rank",
      "category": "兄弟",
      "speaker": "cc（新石溪）",
      "avatar": "🎮",
      "chatType": "group",
      "title": "兄弟群半夜开黑喊“四缺一”",
      "body": "周五晚上十点，cc 和 pursue 在新石溪疯狂摇人：“jj快上号四缺一！带你躺赢上钻石！”此时你刚打算刷完今晚的会计实务错题。",
      "tags": ["brothers", "study"],
      "left": {
        "label": "连夜上号打到凌晨两点",
        "text": "经不住诱惑上号开黑，结果连跪五把红温到凌晨两点，第二天上午全睡过去了",
        "effects": { "social": 8, "study": -8, "dignity": -4 },
        "qteTrigger": false,
        "junjieSay": "md连跪五把掉段了，费劲啊，今天真不该上号",
        "comments": [
          { "sender": "cc", "text": "哈哈哈哈菜就多练，明天继续" },
          { "sender": "Gray", "text": "你们几个少拉他熬夜，人家还要考初会呢" }
        ]
      },
      "right": {
        "label": "打完两把准时下线看书",
        "text": "爽快陪哥几个赢了两把娱乐局，十一点准时说“兄弟们我下线刷题了”，劳逸结合美滋滋！",
        "effects": { "social": 6, "study": 8, "dignity": 8 },
        "qteTrigger": false,
        "junjieSay": "两连胜收工！下线刷半小时题睡觉，兄弟们晚安",
        "comments": [
          { "sender": "Gray", "text": "有自控力！这才是成年人的松弛感" },
          { "sender": "pursue", "text": "见好就收，jj越来越稳了" }
        ]
      }
    },
    {
      "id": "ev_sister_message",
      "category": "搞钱",
      "speaker": "亲姐姐",
      "avatar": "👩",
      "chatType": "dm",
      "title": "姐姐悄悄发来 1,000 元生活费",
      "body": "大冬天降温了，已经工作攒钱不易的姐姐悄悄给你转了 1,000 块钱：“西安冷吧？买件厚点羽绒服，别天天吃泡面，不够再跟姐说。”",
      "tags": ["money", "family"],
      "left": {
        "label": "不好意思地收下应急",
        "text": "发了句“谢谢姐”，收下钱心里五味杂陈，却转头又因为不好意思拒绝替师姐垫了打印费",
        "effects": { "money": 850, "dignity": -6, "social": 6 },
        "qteTrigger": false,
        "junjieSay": "姐给我转了1000买衣服，刚顺手替师姐垫了150打印费还没给我报",
        "comments": [
          { "sender": "Gray", "text": "你姐省吃俭用给你的钱，你拿去替师姐垫打印费？？" },
          { "sender": "pursue", "text": "快把打印费要回来吧，真让人着急" }
        ]
      },
      "right": {
        "label": "收下心意全部投进前途",
        "text": "认真给姐姐回语音道谢，用这钱买双保暖鞋和正版初会题库，发誓毕业第一个月工资就给姐买大礼！",
        "effects": { "money": 1000, "study": 12, "dignity": 10 },
        "qteTrigger": false,
        "junjieSay": "姐的心意我记一辈子，今年必须考出证找好工作报答家里",
        "comments": [
          { "sender": "Gray", "text": "有这份孝心和清醒，你绝对能成！" },
          { "sender": "唐老板", "text": "好姐姐！jj加油，别让家里失望" }
        ]
      }
    },
    {
      "id": "ev_shimen_ppt_credit",
      "category": "师门",
      "speaker": "师门小组汇报",
      "avatar": "🏆",
      "chatType": "group",
      "title": "你手改的 PPT 拿了最高分，师姐要挂第一作者",
      "body": "上次你通宵手改的数据和 PPT 拿了两个班最高分，老师准备推荐去参加省赛。师姐发消息问：“俊杰，我马上毕业急需奖项，能不能把我放第一作者、你放第三呀？”",
      "tags": ["shimen", "ai_video"],
      "left": {
        "label": "咬牙答应自我安慰",
        "text": "秒回“好嘞师姐没问题呀”，转头在兄弟群疯狂吹嘘“其实全是靠我改的才拿最高分”",
        "effects": { "social": 12, "dignity": -12, "zongce": 0 },
        "qteTrigger": true,
        "junjieSay": "我们组拿了两个班最高分全是我手改的，一作让给师姐了，人家快毕业了嘛",
        "comments": [
          { "sender": "...", "text": "干活你第一，领奖你第三，这波血亏" },
          { "sender": "pursue", "text": "大善人石俊杰，活该你拿不到奖学金" }
        ]
      },
      "right": {
        "label": "拒绝让位守住自己成果",
        "text": "礼貌但坚定回复：“不好意思师姐，这次核心建模和PPT都是我独立做的，我也需要一作评奖学金交3万学费呢。”",
        "effects": { "social": -12, "dignity": 18, "zongce": 3, "study": 8 },
        "qteTrigger": false,
        "junjieSay": "拒了！核心内容全是我做的，一作凭啥让出去，省赛一等奖稳了！",
        "comments": [
          { "sender": "Gray", "text": "卧槽！！这才是顶级反转！今年1万奖学金稳了！" },
          { "sender": "唐老板", "text": "守住自己蛋糕，不再当软柿子！" }
        ]
      }
    },
    {
      "id": "ev_autumn_recruit_interview",
      "category": "搞钱",
      "speaker": "国企/税务校招现场",
      "avatar": "👔",
      "chatType": "system",
      "title": "大型校招会：面试官质疑民办背景",
      "body": "秋招双选会上，一位财务总监翻着你大专→民办本科→西京专硕的简历，皱眉问：“你这八年一路民办过来，凭什么觉得自己能胜任我们的会计核心岗？”",
      "tags": ["study", "money"],
      "left": {
        "label": "瞬间自卑结巴退缩",
        "text": "被戳中痛处瞬间满脸通红，结结巴巴说“我比较老实能吃苦加班都行”，面试官礼貌让你回去等通知",
        "effects": { "dignity": -14, "study": -4 },
        "qteTrigger": false,
        "junjieSay": "面试官嫌我民办出身，我慌得说不出话，感觉凉了",
        "comments": [
          { "sender": "Gray", "text": "千万别自己先矮半截！用实操和证书说话！" },
          { "sender": "cc", "text": "下次把底气提起来，八年民办咋了，真能干活就行" }
        ]
      },
      "right": {
        "label": "亮出实操与财报功底反杀",
        "text": "不卑不亢接招：“正因为起点普通我才比别人更拼——我做过全套代账和年报审计，现场可以给您拆解一份现金流量表！”面试官眼前一亮发来复试+实习邀约！",
        "effects": { "dignity": 18, "study": 14, "money": 2000 },
        "qteTrigger": false,
        "junjieSay": "直接现场聊透财务报表和税务筹划，总监当场给了带薪实习offer！",
        "comments": [
          { "sender": "Gray", "text": "燃爆了！！只有真正的实力才能赢得尊重！" },
          { "sender": "pursue", "text": "这才是真的皇帝，不靠嘴硬靠实力！" }
        ]
      }
    },
    {
      "id": "ev_new_female_classmate",
      "category": "感情",
      "speaker": "同门女生 · 小陈",
      "avatar": "☕",
      "chatType": "dm",
      "title": "同门女生约你一起去图书馆备考",
      "body": "班里一位同样不爱搞小团体、踏实准备考公的同门女生小陈发来消息：“俊杰，看你最近每天泡图书馆，咱们要不要结个伴互相监督背经济法和行测呀？AA喝咖啡！”",
      "tags": ["romance", "study"],
      "left": {
        "label": "用力过猛强行请客献殷勤",
        "text": "又触发保姆模式，抢着把两杯星巴克全买了还打算送积分暖手宝，把人家吓得尴尬保持距离",
        "effects": { "money": -180, "dignity": -8, "social": -4 },
        "qteTrigger": false,
        "junjieSay": "抢着买了两杯星巴克，结果她后面不太好意思再约我自习了",
        "comments": [
          { "sender": "Gray", "text": "人家都说了AA学习搭子，你别一上来就用力过猛啊" },
          { "sender": "pursue", "text": "积分暖手宝PTSD又犯了" }
        ]
      },
      "right": {
        "label": "大方AA纯粹当学习搭子",
        "text": "爽快答应各付各的，两人每天定时图书馆互相抽背会计分录，效率翻倍、氛围轻松又舒服！",
        "effects": { "study": 16, "social": 10, "dignity": 10 },
        "qteTrigger": false,
        "junjieSay": "跟小陈AA约自习太香了，互相抽背分录一下午效率超高",
        "comments": [
          { "sender": "Gray", "text": "健康的平等关系就是这样！双赢！" },
          { "sender": "cc", "text": "告别豆豆，迎来正向学习搭子！" }
        ]
      }
    },
    {
      "id": "ev_cpa_or_tax_bonus",
      "category": "学业",
      "speaker": "备考里程碑",
      "avatar": "📈",
      "chatType": "system",
      "title": "寒假留校还是回老家：冲刺抉择",
      "body": "期末刚考完离过年还有两周，教学楼空荡荡但图书馆暖气很足。你是多留一周把财税实操和模拟题彻底吃透，还是立刻买高价票回家躺平？",
      "tags": ["study", "money"],
      "left": {
        "label": "抢高价票立刻回家躺平",
        "text": "花600块抢了张春运高价票秒回老家，躺沙发上刷了一周短视频",
        "effects": { "money": -600, "study": -6, "dignity": 4 },
        "qteTrigger": false,
        "junjieSay": "回家躺平真爽，西安零下三度我是一天都待不下去了",
        "comments": [
          { "sender": "唐老板", "text": "回来了？那顺便把欠的饭请了吧" },
          { "sender": "Gray", "text": "休息两天行，别把刚养成的学习习惯全断了" }
        ]
      },
      "right": {
        "label": "错峰留校啃完核心模块",
        "text": "错峰买特价票省下300块，顺便在暖和的图书馆静心攻克所得税和增值税重难点！",
        "effects": { "money": 300, "study": 16, "dignity": 8 },
        "qteTrigger": false,
        "junjieSay": "错峰省了300块车票，还把所得税硬骨头啃下来了！",
        "comments": [
          { "sender": "Gray", "text": "又省钱又涨分，这波操作满分！" },
          { "sender": "pursue", "text": "jj现在做事越来越有章法了" }
        ]
      }
    },
    {
      "id": "ev_group_crisis_help",
      "category": "兄弟",
      "speaker": "唐老板（新石溪）",
      "avatar": "🤝",
      "chatType": "group",
      "title": "唐老板开店做账遇到税务难题",
      "body": "唐老板在老家新开的餐饮店遇到小规模纳税人申报和进项票问题，在群里喊：“jj你不是会计专硕吗，帮兄弟看看这账咋报？搞定了哥请你搓一顿再转你个大红包！”",
      "tags": ["brothers", "money", "study"],
      "left": {
        "label": "答不上来胡乱百度糊弄",
        "text": "平时光抄杂活没学实操，半天说不明白，只能嘴硬：“那是税务局系统的事，当我神仙什么都知道”",
        "effects": { "dignity": -10, "social": -6 },
        "qteTrigger": true,
        "junjieSay": "小规模申报各地区不一样，我怎么知道嘞，当我神仙什么都知道",
        "comments": [
          { "sender": "唐老板", "text": "花九万读会计专硕，连个小规模申报都不会啊？" },
          { "sender": "...", "text": "经典闭麦语录再现江湖" }
        ]
      },
      "right": {
        "label": "查清政策远程一步步教会",
        "text": "翻出实务教材和电子税务局指南，语音一步步帮唐老板把申报表理顺！唐老板爽快转来 800 元咨询红包！",
        "effects": { "money": 800, "dignity": 16, "study": 10, "social": 10 },
        "qteTrigger": false,
        "junjieSay": "搞定了唐老板，季度30万以下免征政策全给你核对好了！",
        "comments": [
          { "sender": "唐老板", "text": "卧槽专业！！800红包拿好，这九万学费没白花！" },
          { "sender": "Gray", "text": "学以致用还挣了钱，全场最佳！" }
        ]
      }
    },
    {
      "id": "ev_secondhand_sell",
      "category": "搞钱",
      "speaker": "闲鱼消息",
      "avatar": "📦",
      "chatType": "system",
      "title": "整理宿舍：转卖闲置考研资料与外设",
      "body": "整理寝室柜子，翻出一堆以前买的考研参考书、吃灰的机械键盘和几乎全新的平板电脑保护套。卖掉能回血一笔现金，或者留着继续落灰。",
      "tags": ["money"],
      "left": {
        "label": "懒得寄快递继续放着落灰",
        "text": "想着打包寄快递“费劲啊”，塞回柜子角落继续吃灰，啥也没动",
        "effects": { "dignity": -2 },
        "qteTrigger": false,
        "junjieSay": "打包发货太费劲了，放着吧万一以后用得着呢",
        "comments": [
          { "sender": "cc", "text": "你那考研数学书留着传给下一代吗？" },
          { "sender": "Gray", "text": "能变现就变现，手里多点钱心里不慌" }
        ]
      },
      "right": {
        "label": "挂闲鱼出给学弟回血900",
        "text": "认真拍图写好笔记介绍挂上闲鱼和本校二手群，三天全卖光，稳稳回血 900 元！",
        "effects": { "money": 900, "dignity": 6 },
        "qteTrigger": false,
        "junjieSay": "闲置全出给考研学弟了，回血900块，寝室也敞亮多了！",
        "comments": [
          { "sender": "pursue", "text": "行动力满分！顺便远离断舍离内耗" },
          { "sender": "唐老板", "text": "900块刚好够一顿大烧烤（暗示）" }
        ]
      }
    },
    {
      "id": "ev_late_night_self_doubt",
      "category": "寝室",
      "speaker": "深夜 01:00 · 床上",
      "avatar": "🌃",
      "chatType": "dorm",
      "title": "凌晨一点失眠：算了一笔八年民办账",
      "body": "半夜睡不着，你在备忘录里算了一笔账：民办大专+民办本科+西京专硕，整整八年花了家里几十万。想到手里如果还没硬证，胸口像压了块大石头。",
      "tags": ["study", "psychology"],
      "left": {
        "label": "刷短视频麻醉自己到天亮",
        "text": "太焦虑不敢面对现实，点开抖音小姐姐和爽文短剧一直刷到凌晨四点，白天直接翘课",
        "effects": { "dignity": -10, "study": -8 },
        "qteTrigger": false,
        "junjieSay": "昨晚算完账失眠了，刷抖音刷到四点今天早八翘了",
        "comments": [
          { "sender": "Gray", "text": "焦虑只能靠行动治，越逃避越睡不着" },
          { "sender": "cc", "text": "别光算账不干活啊兄弟，起来刷两套题比啥都强" }
        ]
      },
      "right": {
        "label": "化焦虑为动力列死线计划",
        "text": "立刻把焦虑拆成可执行目标：明天起每天50道初会题+投5份实习，闭眼强迫自己1点半入睡！",
        "effects": { "study": 14, "dignity": 12 },
        "qteTrigger": false,
        "junjieSay": "想通了，光内耗没用，明天起按死线死磕刷题和实习！",
        "comments": [
          { "sender": "Gray", "text": "就是这股劲！你有死线逼迫下的韧性，用对地方就能逆袭" },
          { "sender": "...", "text": "逻辑满分，执行起来！" }
        ]
      }
    },
    {
      "id": "ev_shimen_printer",
      "category": "师门",
      "speaker": "王丽导师后援会(6)",
      "avatar": "🖨️",
      "chatType": "group",
      "title": "下雨天师姐让你跑校外打印 80 份资料",
      "body": "外面下着冻雨，孙菁师姐在群里 @ 你：“俊杰，校内打印店关门了，麻烦你跑趟南门外把这80份会议材料打印装订好送去行政楼呗，辛苦啦~”",
      "tags": ["shimen", "handwrite"],
      "left": {
        "label": "秒回 1 冒冻雨跑腿垫钱",
        "text": "“1，好嘞师姐我现在去！”冒雨跑了两公里自己垫了60块打印费，淋得像落汤鸡只换来一句“谢谢”",
        "effects": { "money": -60, "social": 14, "dignity": -12, "zongce": 1 },
        "qteTrigger": true,
        "junjieSay": "1，好嘞师姐我现在去！md南门雨真大鞋全湿透了",
        "comments": [
          { "sender": "pursue", "text": "美团跑腿都要加15块恶劣天气费，你倒贴60！" },
          { "sender": "唐老板", "text": "西京免费打印闪送专员上线" }
        ]
      },
      "right": {
        "label": "提议闪送或让值班人去",
        "text": "回复：“外面下冻雨我正好发烧不舒服，师姐可以直接发打印店老板微信叫跑腿送行政楼，更快！”",
        "effects": { "social": -8, "dignity": 14, "study": 6 },
        "qteTrigger": false,
        "junjieSay": "让师姐直接找打印店跑腿送了，大冻雨天我才不去当冤种",
        "comments": [
          { "sender": "Gray", "text": "又给了解决方案又保护了自己，绝招！" },
          { "sender": "cc", "text": "打印机觉醒时刻！" }
        ]
      }
    },
    {
      "id": "ev_accountant_software",
      "category": "学业",
      "speaker": "专业实训通知",
      "avatar": "🧮",
      "chatType": "system",
      "title": "周末金蝶/用友财务软件实训",
      "body": "学院组织周末两天的金蝶/用友 ERP 财务软件免费实训，虽然要早起占座，但学会建账、结转损益和出报表，去企业面试能直接秒杀纯背书的应届生。",
      "tags": ["study"],
      "left": {
        "label": "起不来床请人代签到",
        "text": "周末想睡到中午十二点，花15块找群里人代签了个到，自己在宿舍刷手机",
        "effects": { "money": -15, "study": -6, "dignity": -4 },
        "qteTrigger": false,
        "junjieSay": "花15找人代签了，周末早八实训谁起得来啊",
        "comments": [
          { "sender": "Gray", "text": "免费教你吃饭的家伙事，你还倒贴15块逃课？" },
          { "sender": "...", "text": "九万学费交了个寂寞" }
        ]
      },
      "right": {
        "label": "抢前排彻底练熟ERP建账",
        "text": "顶着早八抢第一排，亲手把全套财务做账流程在用友系统跑通三遍，还顺手考了张实操证书！",
        "effects": { "study": 18, "dignity": 10 },
        "qteTrigger": false,
        "junjieSay": "两天把用友建账到出三大报表全跑通了，感觉自己像个真会计了！",
        "comments": [
          { "sender": "Gray", "text": "硬实力+100！面试官最喜欢问这个" },
          { "sender": "pursue", "text": "这九万总算开始回本了" }
        ]
      }
    },
    {
      "id": "ev_zilong_return_late",
      "category": "寝室",
      "speaker": "4人寝 · 深夜01:30",
      "avatar": "🚪",
      "chatType": "dorm",
      "title": "子龙通宵聚餐回来摔门开大灯",
      "body": "凌晨一点半你刚睡熟，子龙喝完酒回来咣当一声摔上门，啪地打开刺眼的日光灯大声跟人连麦吹牛。你心跳加速，怒火直冲天灵盖。",
      "tags": ["zilong", "dorm", "classroom"],
      "left": {
        "label": "蒙头装睡明天发群吐槽",
        "text": "心跳得像打鼓还是没敢出声，默默戴上耳塞忍到三点，明天再去空教室当皇帝",
        "effects": { "dignity": -12, "frost": 1 },
        "qteTrigger": true,
        "junjieSay": "一点半回来摔门开灯连麦，md牲畜真不配当人，明天还是去空教室",
        "comments": [
          { "sender": "pursue", "text": "你越忍他越觉得你好欺负啊兄弟" },
          { "sender": "cc", "text": "空教室年卡用户再次续费" }
        ]
      },
      "right": {
        "label": "起身直接关灯立死规矩",
        "text": "直接下床啪的一声把大灯关掉，盯着子龙一字一句说：“一点半了，要连麦滚去走廊，别逼我明天找辅导员和王丽老师聊。”",
        "effects": { "dignity": 20, "social": -10 },
        "qteTrigger": false,
        "junjieSay": "直接下床把灯拍灭让他滚走廊打语音了！那根柴当场蔫了，爽死我了！",
        "comments": [
          { "sender": "唐老板", "text": "卧槽！！硬汉觉醒！全群起立鼓掌！" },
          { "sender": "Gray", "text": "你看！这种欺软怕硬的人，硬刚一次立刻老实！" }
        ]
      }
    },
    {
      "id": "ev_national_stipend",
      "category": "搞钱",
      "speaker": "中国银行入账提醒",
      "avatar": "💳",
      "chatType": "system",
      "title": "半年研究生国家助学金 3,000 元到账",
      "body": "手机突然震动：学校把半年的研究生国家助学金 3,000 元一次性打进卡里了！看着难得鼓起来的余额，你心痒痒想犒劳一下自己，又想起下半年还有3万学费。",
      "tags": ["money", "brothers"],
      "left": {
        "label": "冲动换外设+画请客饼",
        "text": "咬牙花1,200换了套炫酷电竞键鼠，顺手在群里发截图：“助学金到账了！回头一定请哥几个吃顿大的！”",
        "effects": { "money": 1800, "dignity": 8, "pie": 1 },
        "qteTrigger": true,
        "junjieSay": "助学金发了先换套外设，剩下的存着，放假回去绝对请你们！",
        "comments": [
          { "sender": "唐老板", "text": "买1200外设眼睛不眨，请兄弟吃烧烤永远等下次" },
          { "sender": "cc", "text": "大饼库存 +1，外设倒是安排得明明白白" }
        ]
      },
      "right": {
        "label": "直接锁进学费专户",
        "text": "克制住消费冲动，把 3,000 元整整齐齐转进定期学费专户，只买杯6块蜜雪冰城庆祝！",
        "effects": { "money": 2994, "dignity": 10, "study": 5 },
        "qteTrigger": false,
        "junjieSay": "3000助学金全锁学费专户了，喝杯柠檬水继续刷分录",
        "comments": [
          { "sender": "Gray", "text": "这理财定力，会计专硕没白读！" },
          { "sender": "...", "text": "现金流稳健，破产风险大幅下降" }
        ]
      }
    },
    {
      "id": "ev_shimen_group_buy",
      "category": "师门",
      "speaker": "审计2508孙菁（师姐）",
      "avatar": "🎁",
      "chatType": "group",
      "title": "教师节师门众筹给导师买礼物",
      "body": "教师节快到了，孙菁师姐在【王丽导师后援会(6)】提议每人凑 200 元给王丽老师买高档礼盒，并顺理成章把选品、比价、垫付和写贺卡全交给你。",
      "tags": ["shimen", "money"],
      "left": {
        "label": "秒回 1 全程垫付1200",
        "text": "秒回“1，我来弄就行！”，结果买完礼盒送完后，有两个同门装傻拖了半个月才转回给你",
        "effects": { "money": -400, "social": 12, "dignity": -8 },
        "qteTrigger": false,
        "junjieSay": "1，我先垫付买好哈！（半个月后：md还有俩人没把200转我，又不好意思催）",
        "comments": [
          { "sender": "pursue", "text": "别人出嘴你出钱出力，还不好意思要账" },
          { "sender": "唐老板", "text": "免费垫资王，西京活菩萨" }
        ]
      },
      "right": {
        "label": "先收齐群收款再下单",
        "text": "笑着在群里发起微信群收款每人150，挑了性价比极高的实用茶叶礼盒：“收齐了我立刻下单，透明省心！”",
        "effects": { "money": -150, "social": 8, "dignity": 10 },
        "qteTrigger": false,
        "junjieSay": "先收齐群收款再买，既体面又不垫一分冤枉钱",
        "comments": [
          { "sender": "Gray", "text": "学会用微信群收款，少走十年弯路" },
          { "sender": "...", "text": "财务专业素养终于用对了地方" }
        ]
      }
    },
    {
      "id": "ev_zilong_borrowed_stuff",
      "category": "寝室",
      "speaker": "4人寝 · 子龙",
      "avatar": "🧴",
      "chatType": "dorm",
      "title": "子龙未经同意乱用你的洗衣液和衣架",
      "body": "刚从图书馆回来，发现你刚买的大瓶洗衣液少了一大半，连你晾在阳台的衣架也被子龙顺手拿去晾他的袜子，还理直气壮说“顺手借用一下嘛”。",
      "tags": ["zilong", "dorm"],
      "left": {
        "label": "笑笑说“没事”转身生闷气",
        "text": "嘴上条件反射吐出“没事没事用吧”，转身把洗衣液藏进柜子最底层，凌晨发群痛骂“当狗都不配”",
        "effects": { "money": -40, "dignity": -10, "social": 4 },
        "qteTrigger": true,
        "junjieSay": "嘴上说没事，md洗衣液被他用掉半桶，牲畜真不讲武德",
        "comments": [
          { "sender": "pursue", "text": "你都亲口说‘没事用吧’，下次人家连你羽绒服都穿走" },
          { "sender": "...", "text": "人前笑嘻嘻，群里当皇帝" }
        ]
      },
      "right": {
        "label": "直接拿回并明确标界限",
        "text": "面无表情把他的袜子拿下来递过去，收回衣架并锁进个人柜：“不好意思我有洁癖，私人用品麻烦先问一声。”",
        "effects": { "dignity": 15, "social": -8 },
        "qteTrigger": false,
        "junjieSay": "直接说有洁癖把衣架要回来了，他一脸尴尬再也不乱碰我东西了",
        "comments": [
          { "sender": "Gray", "text": "立规矩从第一件小事开始，干得漂亮！" },
          { "sender": "cc", "text": "不内耗、不窝囊，这波满分！" }
        ]
      }
    }
  ]
}
,
    qte: [
  {
    "id": "qte_ai_video",
    "triggerTags": ["ai_video", "shimen"],
    "asker": "...",
    "askerAvatar": "🧐",
    "question": "你跟她们又不是一组的，干嘛替人家上台讲那个 AI 唐氏视频？",
    "context": "新石溪群聊 · 逻辑质检警报",
    "options": [
      {
        "text": "那我们要的是知网查重，要钱的！",
        "correct": true,
        "junjieReply": ["之前欠人家人情了", "那我们要的是知网查重，要钱的！", "那我不傻呀，我去凑什么热闹"],
        "groupReaction": [
          { "sender": "pursue", "text": "查重花30块换台上社死15分钟，血赚" },
          { "sender": "Gray", "text": "算了算了，jj这波讲义气、性情了" }
        ]
      },
      {
        "text": "因为我不敢拒绝师姐，怕被孤立",
        "correct": false,
        "junjieReply": ["额...主要是怕师姐不高兴吧"],
        "groupReaction": [
          { "sender": "...", "text": "这不直接实锤软柿子了？" },
          { "sender": "唐老板", "text": "大专本科硕士，八年民办练就顶级老实人" }
        ]
      },
      {
        "text": "为了锻炼我的公开演讲能力",
        "correct": false,
        "junjieReply": ["我就当上台练练口才了"],
        "groupReaction": [
          { "sender": "...", "text": "那你刚才喊急救急救让兄弟写逐字稿干嘛？" },
          { "sender": "cc", "text": "嘴硬失败，直接处刑" }
        ]
      }
    ]
  },
  {
    "id": "qte_cross_class",
    "triggerTags": ["handwrite", "shimen"],
    "asker": "...",
    "askerAvatar": "🧐",
    "question": "审计师姐比你大一届还不同班，固定名额咋给你加综测分？",
    "context": "新石溪群聊 · 逻辑质检警报",
    "options": [
      {
        "text": "那是院系负责人给的活，每次做完要签字的！",
        "correct": true,
        "junjieReply": ["是啊", "但她做的是院系负责人给的活", "每次做完要签字的，普通人根本拿不到"],
        "groupReaction": [
          { "sender": "...", "text": "院系负责人亲自下凡派手抄活，排面" },
          { "sender": "pursue", "text": "行，等你1万奖学金到手记得请吃饭" }
        ]
      },
      {
        "text": "其实我也不确定能不能加分",
        "correct": false,
        "junjieReply": ["好像...确实有点悬"],
        "groupReaction": [
          { "sender": "pursue", "text": "师姐没手？合着纯白干啊" },
          { "sender": "唐老板", "text": "手抄打印机实锤" }
        ]
      },
      {
        "text": "因为我是我们班班委",
        "correct": false,
        "junjieReply": ["我在班里还是有点话语权的"],
        "groupReaction": [
          { "sender": "...", "text": "昨天不是刚自称班级流浪者吗？" },
          { "sender": "Gray", "text": "装逼翻车了兄弟" }
        ]
      }
    ]
  },
  {
    "id": "qte_dorm_connection",
    "triggerTags": ["dorm", "swap"],
    "asker": "...",
    "askerAvatar": "🧐",
    "question": "你说本来能跟师哥住，被别人托关系捷足先登了——托的啥关系？",
    "context": "新石溪群聊 · 逻辑质检警报",
    "options": [
      {
        "text": "我怎么知道嘞，当我神仙什么都知道",
        "correct": true,
        "junjieReply": ["我怎么知道嘞", "当我神仙什么都知道", "反正下学期让老师安排下"],
        "groupReaction": [
          { "sender": "cc", "text": "经典光速闭麦三连触发！" },
          { "sender": "...", "text": "行，你神仙，你赢了" }
        ]
      },
      {
        "text": "托的是后勤宿管大爷的关系",
        "correct": false,
        "junjieReply": ["应该跟宿管阿姨挺熟的吧"],
        "groupReaction": [
          { "sender": "...", "text": "现编的挺流畅啊，宿管还管硕士分寝？" },
          { "sender": "pursue", "text": "别圆了越圆越漏" }
        ]
      },
      {
        "text": "其实我根本没问师哥还有没有空床",
        "correct": false,
        "junjieReply": ["主要是我不好意思开口问师哥..."],
        "groupReaction": [
          { "sender": "Gray", "text": "合着你连嘴都没张啊，真服了" }
        ]
      }
    ]
  },
  {
    "id": "qte_zilong_advisor",
    "triggerTags": ["zilong", "dorm"],
    "asker": "...",
    "askerAvatar": "🧐",
    "question": "你说子龙导师是校外的、没师哥师姐，他导师今年才进来的吗？",
    "context": "新石溪群聊 · 逻辑质检警报",
    "options": [
      {
        "text": "不知道，关我屁事，他没有导师也不关我事",
        "correct": true,
        "junjieReply": ["不知道", "关我屁事", "他没有导师也不关我事"],
        "groupReaction": [
          { "sender": "唐老板", "text": "急了急了急了哈哈哈哈" },
          { "sender": "...", "text": "问两句就光速拔网线，真无敌了" }
        ]
      },
      {
        "text": "对，我查过学校官网公示名单",
        "correct": false,
        "junjieReply": ["我昨晚特意去官网查的"],
        "groupReaction": [
          { "sender": "...", "text": "官网有西京校外导师名录？链接发我看看" },
          { "sender": "cc", "text": "吹牛不打草稿被抓现行" }
        ]
      },
      {
        "text": "其实我是瞎猜的，给自己找点底气",
        "correct": false,
        "junjieReply": ["行吧，我其实也不知道他导师啥情况"],
        "groupReaction": [
          { "sender": "pursue", "text": "自己给自己画后台可还行" }
        ]
      }
    ]
  },
  {
    "id": "qte_hit_zilong",
    "triggerTags": ["zilong", "classroom"],
    "asker": "pursue",
    "askerAvatar": "🔥",
    "question": "子龙瘦得跟根柴一样，半夜开灯吵你睡觉，你干嘛不直接干他？",
    "context": "抖音群 · 凌晨00:20拷问",
    "options": [
      {
        "text": "牲畜的血液怎么能沾染皇帝，当🐶都不配",
        "correct": true,
        "junjieReply": ["那不是", "牲畜的血液怎么能沾染皇帝", "如果骂牲畜会听，那就没有畜牧业了"],
        "groupReaction": [
          { "sender": "cc", "text": "卧槽！原地登基！零下三度的皇帝！" },
          { "sender": "唐老板", "text": "阿Q看了连夜给你磕三个响头" }
        ]
      },
      {
        "text": "主要是我怕打不过，他万一练过呢",
        "correct": false,
        "junjieReply": ["瘦归瘦，万一是个练家子呢"],
        "groupReaction": [
          { "sender": "pursue", "text": "一根柴还能练出降龙十八掌啊？" },
          { "sender": "Gray", "text": "嘴上都不敢硬一下吗兄弟" }
        ]
      },
      {
        "text": "因为我觉得零下三度的教室更有学习氛围",
        "correct": false,
        "junjieReply": ["空教室挺安静的，适合打游戏"],
        "groupReaction": [
          { "sender": "...", "text": "打游戏需要穿羽绒服拉到下巴？" }
        ]
      }
    ]
  },
  {
    "id": "qte_walk_home",
    "triggerTags": ["romance", "shimen"],
    "asker": "...",
    "askerAvatar": "🧐",
    "question": "你俩不都住同一个学校吗，什么叫“刚才在送同门回学校”？",
    "context": "新石溪群聊 · 逻辑质检警报",
    "options": [
      {
        "text": "扯淡呢，女孩子晚上不安全，顺路送楼下不行啊",
        "correct": true,
        "junjieReply": ["扯淡呢", "人家女孩子晚上回去不安全", "我顺路把她送到楼下不行啊，纯同门帮忙"],
        "groupReaction": [
          { "sender": "唐老板", "text": "同校顺路=专程护送，主角滤镜拉满" },
          { "sender": "cc", "text": "下一个豆豆正在加载中..." }
        ]
      },
      {
        "text": "不好意思我用词不当，就是顺路走",
        "correct": false,
        "junjieReply": ["好吧其实就是一块走回校门"],
        "groupReaction": [
          { "sender": "pursue", "text": "老实交代了，没意思" },
          { "sender": "...", "text": "滤镜碎了一地" }
        ]
      },
      {
        "text": "她马上就是我女朋友了",
        "correct": false,
        "junjieReply": ["差不多快确定关系了吧"],
        "groupReaction": [
          { "sender": "Gray", "text": "上次豆豆你也这么觉得，醒醒吧兄弟" }
        ]
      }
    ]
  },
  {
    "id": "qte_treat_dinner",
    "triggerTags": ["brothers", "pie"],
    "asker": "唐老板",
    "askerAvatar": "💰",
    "question": "专升本升学宴、贫困奖学金、考研上岸饭全没影，你到底啥时候请？",
    "context": "新石溪群聊 · 旧账清算",
    "options": [
      {
        "text": "等1万奖学金和学姐那1000到账，绝对请顿大的！",
        "correct": true,
        "junjieReply": ["太贵了最近穷鬼一个", "等我奖学金发下来", "放假回去绝对请顿大的，这次一定不鸽"],
        "groupReaction": [
          { "sender": "唐老板", "text": "好家伙，用师姐的饼给兄弟画新饼，闭环了" },
          { "sender": "cc", "text": "大饼数量 +1，已载入新石溪史册" }
        ]
      },
      {
        "text": "我确实没钱，以后再也不提请客了",
        "correct": false,
        "junjieReply": ["算了别指望我了，我真掏不出"],
        "groupReaction": [
          { "sender": "pursue", "text": "哎哟，皇帝今天咋不硬气了？" }
        ]
      },
      {
        "text": "明天我就给你们每人转200",
        "correct": false,
        "junjieReply": ["行吧明天就转钱"],
        "groupReaction": [
          { "sender": "...", "text": "截图立证！明天不转直播吃键盘" },
          { "sender": "Gray", "text": "你学费够不够交啊瞎吹牛" }
        ]
      }
    ]
  },
  {
    "id": "qte_ktv_slap",
    "triggerTags": ["doudou", "romance"],
    "asker": "Gray",
    "askerAvatar": "🧠",
    "question": "你在 KTV 护着人反而被她醉酒室友连打三次，你真的一句没还嘴？",
    "context": "深夜私聊 · 兄弟复盘",
    "options": [
      {
        "text": "保留点成年人的体面吧，说白了我还是太老实了",
        "correct": true,
        "junjieReply": ["保留点成年人的体面吧", "我说白了，我还是太老实了", "要占便宜真的随便占"],
        "groupReaction": [
          { "sender": "Gray", "text": "体面是互相给的，你这叫单方面挨打" },
          { "sender": "pursue", "text": "真·绅士手换三连巴掌" }
        ]
      },
      {
        "text": "我当时吓懵了，不敢吱声",
        "correct": false,
        "junjieReply": ["当时人多我确实怂了"],
        "groupReaction": [
          { "sender": "Gray", "text": "以后离这种局远点吧，太糟心了" }
        ]
      },
      {
        "text": "我怕还手之后豆豆不理我",
        "correct": false,
        "junjieReply": ["怕闹僵了豆豆讨厌我"],
        "groupReaction": [
          { "sender": "Gray", "text": "人家第二天背着你聚餐，也没理你啊" }
        ]
      }
    ]
  },
  {
    "id": "qte_chuhui_delay",
    "triggerTags": ["study", "brothers"],
    "asker": "Gray",
    "askerAvatar": "🧠",
    "question": "专科会计、现在又读会计专硕，初级会计全选择题你咋拖到现在还没过？",
    "context": "新石溪群聊 · 灵魂发问",
    "options": [
      {
        "text": "那玩意不难，我最近杂活太多，闭关两月稳过！",
        "correct": true,
        "junjieReply": ["好的好的我知道了", "那玩意儿全是选择题不难", "等我把师姐这波活忙完，闭关两个月稳过"],
        "groupReaction": [
          { "sender": "Gray", "text": "这话你从大专二年级说到研一，听出茧子了" },
          { "sender": "...", "text": "好的好的=左耳进右耳出" }
        ]
      },
      {
        "text": "确实是我太菜了，看不进去书",
        "correct": false,
        "junjieReply": ["我就不是读书的料"],
        "groupReaction": [
          { "sender": "Gray", "text": "别摆烂啊，一年3万学费不是大风刮来的" }
        ]
      },
      {
        "text": "初会含金量太低，我直接考 CPA",
        "correct": false,
        "junjieReply": ["初会没啥用，我准备直接冲注会"],
        "groupReaction": [
          { "sender": "...", "text": "先爬出空教室再谈注会好吗" },
          { "sender": "cc", "text": "画饼画到自己头上了" }
        ]
      }
    ]
  },
  {
    "id": "qte_competition_1000",
    "triggerTags": ["money", "shimen"],
    "asker": "pursue",
    "askerAvatar": "🔥",
    "question": "之前帮学姐写竞赛论文说好得奖分你 1000 块，大半年了钱到手没？",
    "context": "新石溪群聊 · 查账时间",
    "options": [
      {
        "text": "学校财务报销流程慢，而且主要是攒师门人脉！",
        "correct": true,
        "junjieReply": ["学校发奖金流程本来就慢", "那我不傻呀，攒个比赛经历和师门人脉不比钱香？"],
        "groupReaction": [
          { "sender": "pursue", "text": "翻译一下：一分没到账，大饼还在炉子里" },
          { "sender": "唐老板", "text": "西京金融生态：师姐发债，俊杰认购" }
        ]
      },
      {
        "text": "没拿到，我也不敢发微信催她",
        "correct": false,
        "junjieReply": ["她一直没提，我不好意思要"],
        "groupReaction": [
          { "sender": "Gray", "text": "自己干的活都不敢要钱，这三年咋熬" }
        ]
      },
      {
        "text": "早到手了，我买初会资料花完了",
        "correct": false,
        "junjieReply": ["早就给了，我拿去买书了"],
        "groupReaction": [
          { "sender": "...", "text": "上个月你还在群里借6块钱外卖券呢" }
        ]
      }
    ]
  },
  {
    "id": "qte_group_meeting",
    "triggerTags": ["dorm", "zilong"],
    "asker": "...",
    "askerAvatar": "🧐",
    "question": "子龙拉你去隔壁开小会骂第四个室友，你当时不是也坐那附和了吗？",
    "context": "新石溪群聊 · 逻辑质检警报",
    "options": [
      {
        "text": "我就是看看听听，问我了附和两句，话是讲给人听的",
        "correct": true,
        "junjieReply": ["我就看、听听", "问我了我就附和几句", "他们能搞小团体，我是真不信喷了不算爆"],
        "groupReaction": [
          { "sender": "...", "text": "现在轮到子龙温柔叫第四个人名字了，轮回啊" },
          { "sender": "Gray", "text": "沉默的大多数，下一个就是自己" }
        ]
      },
      {
        "text": "对，是我墙头草活该",
        "correct": false,
        "junjieReply": ["确实，我当时太怂没站出来"],
        "groupReaction": [
          { "sender": "cc", "text": "破防速度有点快啊今天" }
        ]
      },
      {
        "text": "我是去当卧底收集证据的",
        "correct": false,
        "junjieReply": ["我那是深入敌后卧底"],
        "groupReaction": [
          { "sender": "pursue", "text": "卧底卧到零下三度空教室去了？" }
        ]
      }
    ]
  },
  {
    "id": "qte_good_good",
    "triggerTags": ["brothers", "advice"],
    "asker": "Gray",
    "askerAvatar": "🧠",
    "question": "从高考志愿、专升本到考研择校，我每次给你分析半天，你到底听进去没？",
    "context": "新石溪群聊 · 经典复盘",
    "options": [
      {
        "text": "好的好的，这次绝对听你的，回头细聊！",
        "correct": true,
        "junjieReply": ["好的好的", "这次肯定听劝，我都记心里了", "先不说了师姐发消息了"],
        "groupReaction": [
          { "sender": "Gray", "text": "完了，只要听见‘好的好的’，我就知道你要反着干" },
          { "sender": "cc", "text": "经典敷衍反射，DNA动了" }
        ]
      },
      {
        "text": "你的建议根本不适合我",
        "correct": false,
        "junjieReply": ["说白了你不懂我们会计专硕行情"],
        "groupReaction": [
          { "sender": "...", "text": "懂行情的会花9万读去年刚开的民办专硕？" }
        ]
      },
      {
        "text": "我每次都忘了你说的啥",
        "correct": false,
        "junjieReply": ["哈哈当时太忙没记住"],
        "groupReaction": [
          { "sender": "Gray", "text": "合着我打几千字全喂空气了" }
        ]
      }
    ]
  }
]
,
    endings: [
  {
    "id": "true_ending",
    "title": "戒掉老好人：初会+税务上岸请兄弟吃顿大的",
    "badge": "SSR 真结局",
    "tier": "ssr",
    "emoji": "🏆",
    "quote": "只有真正的实力，才不会因为外在因素而去泯灭自己的人性。这顿饭，我扫码。",
    "summary": "2029年6月，你手握初级会计合格证与税务局/优质会计岗录用通知，终于戒掉了无底线扣“1”的习惯。毕业回老家那天，你把 Gray、...、pursue、唐老板和 cc 全约到烧烤摊，没画饼、没借券，抢着扫了码。零下三度的风雪终于留在了西京的过去。",
    "hint": "熬过36个月 + 考出初级会计证(📘=100) + 欠请客大饼清零(🫓=0) + 余额≥2000"
  },
  {
    "id": "good_ending",
    "title": "带证上岸：至少没白花这九万",
    "badge": "SR 良好结局",
    "tier": "sr",
    "emoji": "🎓",
    "quote": "证拿到手了，工作也有着落了——至于欠兄弟那几顿饭，等发第一个月工资一定请！",
    "summary": "你咬着牙熬过了西京三年，顺利拿下初级会计证并找到了体面的财会工作，家里八年民办长征总算没有血本无归。唯一遗憾的是，新石溪群里那几张请客大饼依然贴在群公告里，成了兄弟们逢年过节催债的保留节目。",
    "hint": "熬过36个月 + 考出初级会计证(📘≥100)，但仍欠着兄弟请客大饼(🫓>0)"
  },
  {
    "id": "unemployed_ending",
    "title": "九万学费打水漂：毕业即失业",
    "badge": "R 苦涩结局",
    "tier": "r",
    "emoji": "📉",
    "quote": "书买过，网课存过，计划列过无数次……早知道当年少帮师姐抄两份表了。",
    "summary": "2029年6月，你穿着租来的硕士学位服在西京学院门口拍了毕业照。家里前前后后砸了十五万，你的简历投进招聘软件却石沉大海——会计专硕毕业，手头连一张初级会计证都没有。你在群里回了句“最近行情不好，先回县城缓冲一下”。",
    "hint": "熬满36个月，但毕业时仍未考出初级会计证(📘<100)"
  },
  {
    "id": "bankrupt_ending",
    "title": "八年民办破产：回县城吃泡面",
    "badge": "BE 破产结局",
    "tier": "be",
    "emoji": "💸",
    "quote": "太贵了，算了算了，穷鬼一个……爸，这三万学费咱们要不别交了。",
    "summary": "面对一年三万的天价学费与接连不断的冤枉花销，你的银行卡余额彻底见底。家里连姐姐的积蓄都掏空了，实在凑不出下一笔缴费单。你含泪办了休学，拖着行李箱回到县城，在网吧通宵后泡了一桶老坛酸菜。",
    "hint": "余额跌至 0 元及以下触发"
  },
  {
    "id": "depressed_ending",
    "title": "彻底玉玉：在空教室冻僵",
    "badge": "BE 崩溃结局",
    "tier": "be",
    "emoji": "🥶",
    "quote": "话是讲给人听的……算了，我太老实了，连体面都保留不住了。",
    "summary": "一次又一次的退让、挨打、被拆穿和深夜内耗，终于击穿了你最后一层心理防线。那个零下三度的夜晚，你独自坐在教学楼三楼黑漆漆的空教室里，连手机都没力气解锁，彻底陷入无尽的自我怀疑。",
    "hint": "皇帝尊严(👑)归零触发"
  },
  {
    "id": "emperor_ascension",
    "title": "原地登基：牲畜不配沾染皇帝",
    "badge": "SSR 隐藏邪道结局",
    "tier": "ssr",
    "emoji": "👑",
    "quote": "如果骂牲畜，牲畜会乖乖听你的，那也就没有畜牧业了。朕，无需向凡人解释。",
    "summary": "你的精神胜利法修炼到了登峰造极的化境！无论现实中是睡空教室、被派杂活还是被追问逻辑，你只需微微一笑，便在脑内完成登基大典。子龙是牲畜、师姐是近侍、新石溪群友是谏官——你活在绝对体面的幻想龙袍里，再也没有任何现实能伤害到朕。",
    "hint": "皇帝尊严(👑)爆满达到 100 触发"
  },
  {
    "id": "isolated_ending",
    "title": "高中重演：全班孤立流浪者",
    "badge": "BE 孤立结局",
    "tier": "be",
    "emoji": "🚶",
    "quote": "我们班全小团体，我不从属任何小团体，所以是流浪者。",
    "summary": "你最害怕的高中噩梦在西安重演了。班里没人和你组队，师门群再也不 @ 你，寝室里三个人抱团把你当空气。走进教室的那一刻，四周安静得像十七岁那年。你拉紧羽绒服，成了西京校园里最沉默的孤岛。",
    "hint": "社交安全感(🤝)归零触发"
  },
  {
    "id": "toolman_ending",
    "title": "终身免费工具人：师姐的专属打印手抄机",
    "badge": "BE 工具人结局",
    "tier": "be",
    "emoji": "🖨️",
    "quote": "1，好嘞师姐，没问题师姐，手抄的我最擅长了！",
    "summary": "你靠着光速扣“1”赢得了师门和全班所有人的“极高评价”。代讲 AI 视频、手抄签字表、改 PPT、帮买咖啡、替占座位……毕业答辩那天，你甚至在替师姐整理致谢词。大家亲切地称你为“西京最靠谱的好人”，只是没人在意你的初会证和未来。",
    "hint": "社交安全感(🤝)爆满达到 100 触发"
  },
  {
    "id": "frost_god_ending",
    "title": "零下三度战神：空教室常驻居民",
    "badge": "SR 特殊隐藏结局",
    "tier": "sr",
    "emoji": "🧊",
    "quote": "宿舍是给牲畜住的，三楼东侧第三排靠暖气片，才是朕的行宫。",
    "summary": "你累计在零下三度的空教室打卡超过了 7 个深夜！连教学楼锁门大爷都认识你，特意给你留了一把备用钥匙和一壶热水。你把折叠床搬进了空教室，彻底放弃了四人寝室，成为西京学院口耳相传的“冬夜战神”。",
    "hint": "累计空教室打卡夜数(🥶)达到 7 夜触发"
  },
  {
    "id": "zilong_2_ending",
    "title": "盲盒换寝室：再遇子龙 2.0",
    "badge": "R 特殊隐藏结局",
    "tier": "r",
    "emoji": "🎲",
    "quote": "我又没有名单，下学期让老师安排下——卧槽怎么这个两点开麦打瓦？！",
    "summary": "你没有提前联系任何靠谱室友，把命运交给了老师的盲盒空床位。推开新寝室大门的一瞬间，三个抽烟开外放打游戏的“子龙 Pro Max”齐刷刷转过头来。你默默拉上羽绒服拉链，转身走向了熟悉的三楼空教室。",
    "hint": "在换寝室事件中选择“不联系任何人，等老师随机塞空床位”踩雷触发"
  },
  {
    "id": "ktv_slap_ending",
    "title": "KTV 三连巴掌：保留成年人的体面",
    "badge": "R 特殊隐藏结局",
    "tier": "r",
    "emoji": "🤚",
    "quote": "第一次打头，第二次推头，第三次甩脸——没关系，保留点成年人的体面。",
    "summary": "KTV 那晚你忍下了全部三次巴掌，事后看着满屏自拍在凌晨一点默默退出了她的小团体。你在私聊里写下三千字宣言发誓专注搞钱，可第二天手机叮咚一响，又有新认识的同门问你“在吗帮个忙”，你的手指已经条件反射敲下了“1”。",
    "hint": "在豆豆 KTV 事件中选择隐忍退场且尊严过低时触发"
  },
  {
    "id": "pie_king_ending",
    "title": "宇宙大饼王：新石溪集体拉黑讨债",
    "badge": "SR 特殊隐藏结局",
    "tier": "sr",
    "emoji": "🫓",
    "quote": "放假回去绝对请顿大的！这次真不鸽！……喂？为什么群里没人说话了？",
    "summary": "你累计欠下了整整 8 顿请客大饼——从专升本升学宴、贫困奖学金、考研上岸饭，一直画到了奖学金庆功宴和毕业谢师宴。新石溪全体兄弟终于忍无可忍，把群名改成了《石俊杰债务清算委员会》，你被全票授予“宇宙级画饼非遗传承人”。",
    "hint": "欠兄弟请客大饼数(🫓)累计达到 8 张触发"
  }
]

  };
})(window);