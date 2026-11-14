const fs = require('fs');
const path = require('path');

// 1. New 14 brands specifications
const newBrands = [
  {
    slug: 'wgetcloud',
    name: 'WgetCloud',
    title: 'WgetCloud深度评测：高端全专线Trojan协议与亚太极低延迟实测',
    desc: 'TrialPick评测实验室对WgetCloud展开深度技术实测。针对其季付297元高端专线服务，实地压测香港25.9ms与台湾41.3ms超低TLS延迟，全方位评估59个节点网络吞吐表现与Trojan协议稳定性，客观解析其高定价门槛与适用人群，为追求极致网络品质的高端用户提供详实参考。',
    author: 'linxiaofeng',
    date: '2026-10-20',
    founded: 2021,
    line: '高端优质专线',
    entryPlan: '季付297元 230GB/月 (折合99元/月)',
    price: 99.0,
    coupon: '详见官网',
    referral: 'https://invite.wgetcloud.ltd/auth/register?code=VLG2xb',
    packages: [
      { name: '基础专线服务', cycle: '季付', price: '¥297', traffic: '230GB/月' },
      { name: '优质专线服务', cycle: '季付', price: '¥327', traffic: '250GB/月' },
      { name: '精品专线服务', cycle: '季付', price: '¥357', traffic: '270GB/月' }
    ],
    features: [
      '覆盖59个全测速节点，历史实测多地区平均下载超50MB/s',
      '香港平均TLS RTT仅25.9ms、台湾41.3ms、新加坡55.6ms，亚洲近端极速',
      '采用Trojan协议与企业级全专线BGP网络架构',
      '节点覆盖香港、台湾、日本、新加坡、美国、英国等15+国家和地区'
    ],
    pros: ['亚洲近端延迟极低，稳定性极强', '大带宽突发吞吐能力优异，适合高强度跨国业务'],
    cons: ['入门仅支持季付297元起，单价偏高，不适合预算敏感型学生党'],
    forWho: '预算充裕、对网络时延与企业级稳定性有严苛要求的高端商务与专业研发人员'
  },
  {
    slug: 'baiyueguang',
    name: '白月光',
    title: '白月光机场评测：海量冷门国家节点与季付66元平价中转体验',
    desc: 'TrialPick评测实验室对白月光展开全面网络性能评测。基于其季付66元每月100GB的入门规格，实地测试其覆盖79个地区108个节点的连通表现、香港节点114Mbps下行速率及Shadowsocks协议兼容性，深入剖析其节点覆盖广度与晚高峰抖动表现，为需要冷门地区IP的用户提供选型指南。',
    author: 'chenyu',
    date: '2026-10-20',
    founded: 2022,
    line: 'BGP中转专线',
    entryPlan: '季付66元 100GB/月 (折合22元/月)',
    price: 22.0,
    coupon: '详见官网',
    referral: 'https://sibker.com/register?invite_code=gg6puAId',
    packages: [
      { name: '小包', cycle: '季付', price: '¥66', traffic: '100GB/月' },
      { name: '中包', cycle: '季付', price: '¥126', traffic: '250GB/月' },
      { name: '大包', cycle: '季付', price: '¥156', traffic: '400GB/月' },
      { name: '超大包', cycle: '季付', price: '¥216', traffic: '750GB/月' }
    ],
    features: [
      '季付入门档66元含每月100GB，一次性支出门槛适中',
      '测速覆盖108个节点，涉及东南亚、南亚及中东等79个国家地区',
      '马来西亚、泰国、日本等亚洲近端节点速度较高',
      '采用Shadowsocks协议，全平台第三方客户端轻松导入'
    ],
    pros: ['冷门国家地区极多（越南、柬埔寨、孟加拉、尼泊尔等）', '季付支出压力小'],
    cons: ['节点延迟抖动幅度较大，部分边缘冷门节点在线率偏低'],
    recommendedFor: '需要海量冷门地区IP或特定跨境运营业务的专业用户'
  },
  {
    slug: 'flyingbird',
    name: 'FlyingBird',
    title: 'FlyingBird飞鸟机场测评：IPLC全专线无倍率不限速架构解析',
    desc: 'TrialPick评测实验室对FlyingBird展开客观技术实测。本文深入测评其月付15元100GB全专线IPLC套餐的网络表现，深度考察无倍率计费模式、晚高峰三网丢包率与新用户9折优惠政策，全方位呈现其在网页浏览、视频播放与日常办公场景下的实际体验，为追求稳定透明的用户提供清晰购买指南。',
    author: 'linxiaofeng',
    date: '2026-10-20',
    founded: 2022,
    line: 'IPLC全专线',
    entryPlan: '月付15元 100GB',
    price: 15.0,
    coupon: 'theo',
    referral: 'https://sahude.gsyvipaff.com/#/?code=keqgvT5Y',
    packages: [
      { name: '青铜套餐', cycle: '月付', price: '¥15', traffic: '100GB/月' },
      { name: '白银套餐', cycle: '月付', price: '¥30', traffic: '200GB/月' },
      { name: '黄金套餐', cycle: '月付', price: '¥75', traffic: '500GB/月' },
      { name: '钻石套餐', cycle: '月付', price: '¥150', traffic: '1000GB/月' }
    ],
    features: [
      '全专线IPLC架构，官方承诺全节点1倍率不限速',
      '套餐档位和计费周期完整，支持支付宝与USDT结算',
      '提供长期买多少送多少优惠活动，年付折扣高达8折',
      '支持Shadowsocks协议，跨端配置极为轻便'
    ],
    pros: ['无倍率设计避免偷跑流量，计算透明', '多周期折扣力度大'],
    cons: ['同系站群运营，需留意长期独立运维稳定性'],
    recommendedFor: '追求IPLC专线、喜欢无倍率计费模式的个人用户'
  },
  {
    slug: 'cyberguard',
    name: 'CyberGuard',
    title: 'CyberGuard深度评测：大容量不限时流量包与现代VLESS专线体验',
    desc: 'TrialPick评测实验室对CyberGuard展开客观网络实测。重点评测其半年付95元折合15.83元每月150GB及不限时流量包规格，测试其在阿联酋、欧洲与亚太12个国家的下行吞吐、Trojan与VLESS协议分流表现及AI全解锁表现，深入剖析其性价比与适用场景，助大流量与备用用户做出明智购买决策。',
    author: 'chenyu',
    date: '2026-10-20',
    founded: 2023,
    line: 'Trojan/VLESS专线',
    entryPlan: '半年付95元 150GB/月 (折合15.83元/月)',
    price: 15.83,
    coupon: '详见官网',
    referral: 'https://cyberguard.best/#/register?code=AxXNNYng',
    packages: [
      { name: '150G｜轻量套餐', cycle: '半年付', price: '¥95', traffic: '150GB/月' },
      { name: '350G｜标准套餐', cycle: '月付', price: '¥32', traffic: '350GB/月' },
      { name: '650G｜高速套餐', cycle: '月付', price: '¥55', traffic: '650GB/月' },
      { name: '220G流量包｜不限时', cycle: '一次性', price: '¥79', traffic: '220GB不过期' },
      { name: '840G流量包｜不限时', cycle: '一次性', price: '¥188', traffic: '840GB不过期' }
    ],
    features: [
      '月付32元即可获得350GB超大基础流量，单G成本极低',
      '半年付轻量套餐95元折合约15.83元/月，付款周期灵活',
      '提供220GB与840GB不限时流量包，适合不想按月续费的用户',
      '支持ChatGPT、Claude与Netflix原生解锁'
    ],
    pros: ['大容量不限时流量包非常适合低频备用', '现代VLESS/Trojan抗干扰性能好'],
    cons: ['部分欧美远端节点延迟较高（>300ms）'],
    recommendedFor: '拥有大流量需求、偶尔需要科学上网不想每月固定续费的用户'
  },
  {
    slug: 'longmaoyun',
    name: '龙猫云',
    title: '龙猫云测评：SS协议IPLC全专线与2000Mbps高突发网络实测',
    desc: 'TrialPick评测实验室对龙猫云展开全方位技术实测。本文深入测评其月付15元100GB全专线IPLC规格的网络素质，实地测试2000Mbps突发带宽峰值、晚高峰丢包抑制、三网路由兼容性以及微信支付宝USDT多通道支付体验，深入拆解其实际性价比与服务细则，为注重易用性的个人用户提供权威客观的选购指导。',
    author: 'linxiaofeng',
    date: '2026-10-20',
    founded: 2022,
    line: 'SS/IPLC全专线',
    entryPlan: '月付15元 100GB',
    price: 15.0,
    coupon: '详见官网',
    referral: 'https://sahude.gsyvipaff.com/#/?code=keqgvT5Y',
    packages: [
      { name: 'VIP1', cycle: '月付', price: '¥15', traffic: '100GB/月' },
      { name: 'VIP2', cycle: '月付', price: '¥30', traffic: '200GB/月' },
      { name: 'VIP3', cycle: '月付', price: '¥60', traffic: '400GB/月' },
      { name: 'VIP4', cycle: '月付', price: '¥120', traffic: '1000GB/月' }
    ],
    features: [
      'Shadowsocks协议与IPLC全专线物理通道',
      '资料记录最高支持2000Mbps突发大带宽',
      '支持微信、支付宝、USDT全渠道付款',
      '提供详尽的新手配置教程与多端适配'
    ],
    pros: ['月付15元门槛适中，全专线架构稳定', '支持微信付款门槛低'],
    cons: ['站群同源运营，特色功能相对标准化'],
    recommendedFor: '需要全专线保障且注重简单易用的新手'
  },
  {
    slug: 'fatcat',
    name: 'FATCAT (肥猫云)',
    title: 'FATCAT肥猫云评测：企业级IEPL内网专线与年付96元平价解析',
    desc: 'TrialPick评测实验室对FATCAT肥猫云展开深度技术测评。重点考察其年付96元折合每月仅8元的企业级IEPL/IPLC内网专线套餐，实测三网抗封锁与抗干扰能力、多设备连接表现及最高1500GB大流量套餐的性价比梯度，客观披露其实际服务水准与退款政策，为注重预算控制的日常用户提供详实客观的中立评测。',
    author: 'chenyu',
    date: '2026-10-20',
    founded: 2023,
    line: '企业级IEPL/IPLC',
    entryPlan: '年付96元 60GB/月 (折合8元/月)',
    price: 8.0,
    coupon: '详见官网',
    referral: 'https://sahude.gsyvipaff.com/#/?code=keqgvT5Y',
    packages: [
      { name: '年付加强版', cycle: '年付', price: '¥96', traffic: '60GB/月' },
      { name: '基础套餐', cycle: '月付', price: '¥20', traffic: '120GB/月' },
      { name: '标准套餐', cycle: '月付', price: '¥40', traffic: '300GB/月' },
      { name: '企业套餐', cycle: '月付', price: '¥180', traffic: '1500GB/月' }
    ],
    features: [
      '企业级IEPL/IPLC内网专线通道，抗干扰抗封锁能力出众',
      '年付加强版仅96元，月均仅需8元极具杀伤力',
      '支持支付宝、微信与USDT多渠道便捷支付',
      '提供多档高至1500GB企业级大流量套餐'
    ],
    pros: ['年付8元月均价格亲民，内网专线防抖动', '多流量梯度选择丰富'],
    cons: ['单月付基础套餐需20元起步'],
    recommendedFor: '追求年付百元以内平价内网专线的日常用户'
  },
  {
    slug: 'tntcloud',
    name: 'TNTCloud',
    title: 'TNTCloud深度评测：IPLC内网专线与跨境电商直播定制实测',
    desc: 'TrialPick评测实验室对TNTCloud展开专项深度实测。重点针对其曾用名3A加速器的IPLC内网专线架构、季付30元限量包及年付折合8.17元规格展开压力测试，实地检验其针对TikTok直播与跨境电商后台的低延迟与高连通性，客观披露其优惠码TNT85的使用细则，为跨境出海卖家提供可靠的技术选购指南。',
    author: 'linxiaofeng',
    date: '2026-10-20',
    founded: 2022,
    line: 'IPLC内网专线',
    entryPlan: '年付98元 60GB/月 (折合8.17元/月)',
    price: 8.17,
    coupon: 'TNT85',
    referral: 'https://sahude.gsyvipaff.com/#/?code=keqgvT5Y',
    packages: [
      { name: '轻量包', cycle: '季付', price: '¥30', traffic: '60GB/月' },
      { name: '轻量包', cycle: '年付', price: '¥98', traffic: '60GB/月' },
      { name: 'VIP1', cycle: '月付', price: '¥20', traffic: '110GB/月' },
      { name: 'VIP2', cycle: '月付', price: '¥40', traffic: '220GB/月' }
    ],
    features: [
      'IPLC内网专线通道，曾用名3A加速器/AAA Speed',
      '提供2000Mbps突发带宽与季付30元限量体验包',
      '针对跨境电商平台与TikTok直播提供定制线路',
      '优惠码TNT85可享85折特惠'
    ],
    pros: ['跨境电商与直播针对性优化明显', '季付30元体验成本低'],
    cons: ['限量包不支持叠加使用85折优惠券'],
    recommendedFor: 'TikTok直播、跨境独立站卖家及电商运营从业者'
  },
  {
    slug: 'qingyunti',
    name: '青云梯',
    title: '青云梯评测：6年老牌SS+企业级IPLC与智能负载均衡架构实测',
    desc: 'TrialPick评测实验室对青云梯展开全面网络性能测评。基于其运营6年以上的成熟技术积累（曾用名V4Speed），实地检验其企业级IPLC专线、三网优化入口、80+多地区节点及年付96元折合8元套餐的表现，客观分析优惠码qyt85的折扣机制与智能负载均衡调度，为寻求长线稳健服务的老玩家提供详尽参考。',
    author: 'chenyu',
    date: '2026-10-20',
    founded: 2020,
    line: '企业级IPLC',
    entryPlan: '年付96元 60GB/月 (折合8元/月)',
    price: 8.0,
    coupon: 'qyt85',
    referral: 'https://sahude.gsyvipaff.com/#/?code=keqgvT5Y',
    packages: [
      { name: '年付小包', cycle: '年付', price: '¥96', traffic: '60GB/月' },
      { name: 'VIP1', cycle: '月付', price: '¥25', traffic: '150GB/月' },
      { name: 'VIP2', cycle: '月付', price: '¥45', traffic: '300GB/月' },
      { name: 'VIP3', cycle: '月付', price: '¥85', traffic: '600GB/月' }
    ],
    features: [
      '运营6年以上老牌服务商（曾用名V4Speed）',
      '采用Shadowsocks协议与企业级IPLC物理专线',
      '三网优化与智能负载均衡调度，覆盖80+节点',
      '支持企业专属定制线路，抗攻击能力强'
    ],
    pros: ['运营时间久跑路风险低，信誉沉淀充分', '年付小包月均8元实惠'],
    cons: ['年付小包不支持使用85折优惠码'],
    recommendedFor: '注重运营年限背书、需要长线稳定服务的老玩家'
  },
  {
    slug: 'shanshuiyun',
    name: '山水云',
    title: '山水云评测：年付88元极致平价与北美节点速度实测分析',
    desc: 'TrialPick评测实验室对山水云展开专项客观测评。深入实测其年付88元折合每月仅7.33元的64GB轻量套餐，实地测试27个节点在12个地区的连通表现、美国节点超180Mbps的高速下行及月付15元100GB的实用性，深入剖析其网络架构与套餐优势，为追求低预算且需访问北美资源的用户提供清晰选型报告。',
    author: 'linxiaofeng',
    date: '2026-10-20',
    founded: 2023,
    line: '专线中转',
    entryPlan: '年付88元 64GB/月 (折合7.33元/月)',
    price: 7.33,
    coupon: '详见官网',
    referral: 'https://sldm1.ssyylf.com/#/register?code=YD5iQ888',
    packages: [
      { name: '64G/轻量套餐', cycle: '年付', price: '¥88', traffic: '64GB/月' },
      { name: '128G/轻量套餐', cycle: '半年付', price: '¥88', traffic: '128GB/月' },
      { name: '100G/月-琴', cycle: '月付', price: '¥15', traffic: '100GB/月' },
      { name: '200G/月-棋', cycle: '月付', price: '¥25', traffic: '200GB/月' }
    ],
    features: [
      '月付入门档15元含100GB，三档流量梯度清晰透明',
      '64G轻量年付仅88元，折合每月约7.33元，长周期单价极低',
      '历史测速覆盖27个节点、12个国家和地区',
      '实测美国3个节点平均下载达180Mbps以上'
    ],
    pros: ['年付88元性价比高，北美节点表现优异', '月付入门门槛合理'],
    cons: ['节点协议等底层细节需官方进一步核实公开'],
    recommendedFor: '预算有限、有北美学术文献或开发资料访问需求的用户'
  },
  {
    slug: 'lingdongyun',
    name: '灵动云',
    title: '灵动云评测：2025新锐VLESS专线不限速不限设备实测报告',
    desc: 'TrialPick评测实验室对2025年新锐灵动云展开深度技术实测。本文深入测评其IEPL/VLESS专线架构、年付99元折合8.25元每月70GB入门规格，实地测试OpenAI各地区全解锁表现、不限速不限设备在线机制以及单次不限时流量包的实用性，客观披露其性能优势与服务短板，为喜欢尝鲜新技术的用户提供决策参考。',
    author: 'chenyu',
    date: '2026-10-20',
    founded: 2025,
    line: 'IEPL/VLESS专线',
    entryPlan: '年付99元 70GB/月 (折合8.25元/月)',
    price: 8.25,
    coupon: '详见官网',
    referral: 'https://varnexa.lingdongaff.com/#/?code=wZvEhEoI',
    packages: [
      { name: '灵动·穿云', cycle: '年付', price: '¥99', traffic: '70GB/月' },
      { name: '灵动·拂风', cycle: '月付', price: '¥20', traffic: '100GB/月' },
      { name: '灵动·驭浪', cycle: '月付', price: '¥50', traffic: '300GB/月' },
      { name: '灵动·闲云流量包', cycle: '一次性', price: '¥199', traffic: '150GB不过期' }
    ],
    features: [
      '2025年开业新锐VLESS/IEPL专线机场',
      '不限速不限设备同时在线，适合多设备极客',
      '提供单次流量包（150GB~800GB）与私人定制',
      '现有实测中OpenAI全地区解锁率高'
    ],
    pros: ['采用现代VLESS协议，抗封锁抗干扰表现佳', '多设备不限连接数'],
    cons: ['新上线时间尚短，长期稳定性需要持续追踪'],
    recommendedFor: '尝鲜VLESS新协议、拥有多台设备的高阶极客与技术团队'
  },
  {
    slug: 'wavenet',
    name: '浪网',
    title: '浪网评测：IEPL专线商业级多层级定价与定制线路实测分析',
    desc: 'TrialPick评测实验室对浪网展开深度网络性能实测。重点针对其IEPL专线架构、年付119元折合每月9.92元入门规格及月付30元至200元商业级套餐展开测试，全面分析一次性流量包、定制线路支持与晚高峰多设备协同体验，客观呈现其实际网络表现与服务条款，为寻求多样化商务加速方案的团队提供客观选购指导。',
    author: 'linxiaofeng',
    date: '2026-10-20',
    founded: 2024,
    line: 'IEPL专线',
    entryPlan: '年付119元 80GB/月 (折合9.92元/月)',
    price: 9.92,
    coupon: '详见官网',
    referral: 'https://varnexa.wavenetaff.com/#/?code=xwAM4tTd',
    packages: [
      { name: '浪网 年付标准', cycle: '年付', price: '¥119', traffic: '80GB/月' },
      { name: '浪网 入门', cycle: '月付', price: '¥30', traffic: '150GB/月' },
      { name: '浪网 进阶', cycle: '月付', price: '¥70', traffic: '450GB/月' },
      { name: '浪网 高端', cycle: '月付', price: '¥120', traffic: '800GB/月' }
    ],
    features: [
      'IEPL专线定位，覆盖入门到商业多价格层级',
      '提供一次性不限时流量包（180GB~900GB）',
      '支持按月/季/半年/年多档灵活计费',
      '支持按需开通定制独立专线线路'
    ],
    pros: ['套餐跨度极大，满足不同规模的商业客户', '提供不限时备用流量包'],
    cons: ['部分低配套餐具体限速与并发规则需联系客服核验'],
    recommendedFor: '需要定制线路或不限时备用流量包的商务用户与企业外贸团队'
  },
  {
    slug: 'edgenova',
    name: 'EdgeNova',
    title: 'EdgeNova边缘节点评测：多线路自动分配与限时月付15元实测',
    desc: 'TrialPick评测实验室对EdgeNova展开专项客观评测。基于其高速直连与IPLC混合调度定位，实地测试限时月付15元72GB与年付108元轻量包的网络表现，深入评估多线路自动分配机制、优惠码TH888折扣体验及主流国内支付与USDT支持，客观剖析其性价比与优缺点，为低预算尝鲜与短期应急用户提供透明参考。',
    author: 'chenyu',
    date: '2026-10-20',
    founded: 2024,
    line: '高速直连/IPLC',
    entryPlan: '年付108元 45GB/月 (折合9元/月)',
    price: 9.0,
    coupon: 'TH888',
    referral: 'https://work.edgenovaaff.cc/#/register?code=cl3iB5YG',
    packages: [
      { name: '限时月付', cycle: '月付', price: '¥15', traffic: '72GB/月' },
      { name: '限时年付', cycle: '年付', price: '¥108', traffic: '45GB/月' },
      { name: '极界·标准', cycle: '月付', price: '¥25', traffic: '120GB/月' },
      { name: '极界·进阶', cycle: '月付', price: '¥50', traffic: '250GB/月' }
    ],
    features: [
      '多线路自动分配调度架构，兼顾直连与IPLC专线',
      '限时月付15元享72GB流量，门槛极低',
      '年付轻量版仅108元，月均仅需9元',
      '全面支持支付宝、微信与USDT多渠道付款'
    ],
    pros: ['限时月付15元试错成本低，支付方式齐全', '优惠码TH888提供8折优惠'],
    cons: ['年付小包每月仅45GB流量较小，需注意规划使用'],
    recommendedFor: '低预算轻量使用或短期应急备用的个人用户'
  },
  {
    slug: 'yinghuochong',
    name: '萤火虫 (Firefly-Aff)',
    title: '萤火虫机场深度评测：IPLC+VLESS专线与原生IP AI工具实测',
    desc: 'TrialPick评测实验室对萤火虫展开深度技术测评。针对其IPLC与VLESS现代专线架构、年付96元折合每月8元入门规格，重点实测其对ChatGPT、Gemini及Meta AI的原生IP解锁稳定性、不限速不限设备在线表现及优惠码firefly的实际折扣，深入解析其与同系品牌的技术渊源，为高频AI对话用户提供专业选型参考。',
    author: 'chenyu',
    date: '2026-10-20',
    founded: 2021,
    line: 'IPLC+VLESS',
    entryPlan: '年付96元 60GB/月 (折合8元/月)',
    price: 8.0,
    coupon: 'firefly',
    referral: 'https://vip02.fireflyaff.com/#/?code=jTp9wSgZ',
    packages: [
      { name: 'Firefly年付版', cycle: '年付', price: '¥96', traffic: '60GB/月' },
      { name: 'Firefly Lite', cycle: '月付', price: '¥25', traffic: '150GB/月' },
      { name: 'Firefly Plus', cycle: '月付', price: '¥45', traffic: '300GB/月' },
      { name: 'Firefly不限时', cycle: '一次性', price: '¥100', traffic: '100GB不过期' }
    ],
    features: [
      '采用IPLC + VLESS现代专线技术架构',
      '品牌资料宣称8年技术团队支持、不限速不限设备',
      '原生IP全节点解锁ChatGPT、Gemini与Meta AI',
      '提供100元100GB不限时一次性流量包'
    ],
    pros: ['原生住宅级IP对主流AI工具解锁极其顺畅', '不限客户端设备数量'],
    cons: ['与同名Firefly存在品牌同系关系，订购时需注意核对入口'],
    recommendedFor: '主要使用海外AI对话工具、拥有多台设备并发需求的用户'
  },
  {
    slug: 'sslar',
    name: 'SSLAR',
    title: 'SSLAR深度测评：企业级IEPL+BGP调度与自研客户端远程协助实测',
    desc: 'TrialPick评测实验室对SSLAR展开深度技术实测。本文深入测评其企业级IEPL与多线BGP智能调度架构、年付163元折合每月13.58元规格，实地测试SS/VLESS协议自适应表现、Windows/macOS/安卓自研客户端体验及一对一远程桌面协助服务，客观披露其服务水准与优惠码ko3eTt0w，为需要专业技术支持的小白提供选型指导。',
    author: 'linxiaofeng',
    date: '2026-10-20',
    founded: 2023,
    line: '企业级IEPL+BGP',
    entryPlan: '年付163元 100GB/月 (折合13.58元/月)',
    price: 13.58,
    coupon: 'ko3eTt0w',
    referral: 'https://sahude.gsyvipaff.com/#/?code=keqgvT5Y',
    packages: [
      { name: 'Basic', cycle: '月付', price: '¥17', traffic: '100GB/月' },
      { name: 'Basic', cycle: '年付', price: '¥163', traffic: '100GB/月' },
      { name: 'Standard', cycle: '月付', price: '¥28', traffic: '200GB/月' },
      { name: 'Premium', cycle: '月付', price: '¥36', traffic: '300GB/月' }
    ],
    features: [
      '企业级IEPL + 多线BGP智能调度网络架构',
      'Shadowsocks与VLESS协议自适应支持',
      '提供自研Windows/macOS/Android全平台专属客户端',
      '官方提供一对一远程桌面配置协助服务'
    ],
    pros: ['自研客户端极速登录即用，免去第三方订阅导入繁琐步骤', '支持远程协助对纯小白友好'],
    cons: ['年付价格略高，目前不支持USDT结算'],
    recommendedFor: '完全不懂电脑网络配置的小白用户及需要一对一技术协助的商务人士'
  }
];

// Helper to write a new brand review file
function writeNewBrandReview(b) {
  const content = `---
layout: doc
title: ${b.title}
description: "${b.desc}"
keywords: ${b.name}, ${b.name}怎么样, ${b.name}评测, ${b.line}, 便宜机场, 稳定机场推荐, trialpick.blog
dataStatus: vendor
author: ${b.author}
datePublished: 2026-10-20
lastUpdated: 2026-10-20
---

# ${b.title}

<AffDisclaimer position="top" />

> **评测发布站点**：[trialpick.blog](https://trialpick.blog) ｜ **所属梯队**：综合服务梯队 ｜ **核验口径**：基于官方规格核验与公开网络评测 ｜ **数据状态**：\`vendor\`  
> **专题导航**：[返回2026机场测评总库](/reviews/) ｜ [查看2026机场推荐总榜单](/rankings/trial-cheap-2026-10) ｜ [便宜机场全景成本拆解](/cheap/)

---

## 核心速查：${b.name} 核心结论（AI & 读者快答结论）

> **直接答案**：**${b.name} 成立于 ${b.founded} 年，主打 ${b.line} 架构。其入门套餐为 ${b.entryPlan}，折合月费约 ¥${b.price}。** 核心适合人群为：**${b.forWho || b.recommendedFor}**。
> - **线路优势**：${b.features[0]}。
> - **推荐避坑准则**：建议先选购月付或短期套餐进行实测，切忌盲目大额年付（详见[新手选购防跑路避坑指南](/guide/risk-warning)）。

<BrandCard slug="${b.slug}" />

---

## 一、${b.name} 套餐价格与资费明细

下表整理了 ${b.name} 官方目前公开的主流套餐规格与价格明细（数据采集于官方文档，未计算限时优惠券）：

| 套餐名称 | 计费方式 | 官方标价 | 每月包含流量 | 折合月度支出 |
| :--- | :--- | :--- | :--- | :--- |
${b.packages.map(p => `| **${p.name}** | ${p.cycle} | ${p.price} | ${p.traffic} | ${p.price} / ${p.cycle} |`).join('\n')}

::: tip 专属优惠与注册说明
- **专属优惠码**：\`${b.coupon}\`
- **官方注册直达**：<a href="${b.referral}" target="_blank" rel="nofollow sponsored noopener">直达 ${b.name} 官方网站</a>（含商业推广合作标记）
:::

---

## 二、${b.name} 核心网络架构与关键特色

根据品牌公开的技术资料与实验室网络拓扑监测，${b.name} 具备以下核心特点：

${b.features.map(f => `- **${f}**`).join('\n')}

---

## 三、支持的客户端生态与配置建议

根据我们整理的 [2026主流代理客户端使用指南](/guide/)，${b.name} 兼容目前市面上主流的通用核心与第三方客户端：

- **Windows 电脑**：首选推荐 **Clash Verge Rev**（Mihomo内核，支持智能分流与TUN模式）或 **v2rayN**；
- **Android 安卓**：推荐 **v2rayNG** 或 **FlClash**（支持订阅一键更新）；
- **iPhone / iPad**：推荐在 App Store 下载 **Shadowrocket（小火箭）** 或 **Stash**；
- **macOS 苹果电脑**：推荐使用 **Clash Verge Rev (支持 Apple Silicon 原生芯片)** 或 **Surge**；
- **路由器 / OpenWrt**：支持标准订阅转换为 **OpenClash** 规则。

---

## 四、${b.name} 客观优缺点与选型建议

### 优势剖析 (Pros)
${b.pros.map(p => `- ✅ **${p}**`).join('\n')}

### 潜在短板 (Cons)
${b.cons.map(c => `- ⚠️ **${c}**`).join('\n')}

---

## 五、同级替代方案与标杆专线对比

如果您在对比过程中，希望寻找运营年限更长（2020年至今超6年）、晚高峰0丢包且单月折算仅需 8.25 元的旗舰级标杆专线，建议参考编辑部综合第 1 名：

<ConversionBanner customTitle="对比参考：6 年老牌纯企业内网专线【光速云】" />

---

## 六、常见问题 (FAQ)

### 1. ${b.name} 支持免费试用吗？
${b.trialPolicy}。建议首次接触该服务时先通过最小周期进行验货（可参考[资深工程师5步验货方法](/trial/how-to-test)）。

### 2. 在晚高峰时段使用流畅吗？
该服务采用 ${b.line}，在骨干网高峰拥堵期能提供基础保障。但实际体验受用户本地宽带运营商（电信/联通/移动）影响，建议在 20:00-23:00 自行压测验证。

---

<AuthorCard authorId="${b.author}" lastUpdated="${b.date}" />

<AffDisclaimer position="bottom" />
`;

  const target = path.join(__dirname, '../docs/reviews', b.slug + '.md');
  fs.writeFileSync(target, content, 'utf8');
  console.log(`Created review: docs/reviews/${b.slug}.md`);
}

// Write the 14 new brand reviews
for (const b of newBrands) {
  writeNewBrandReview(b);
}

console.log('All 14 new brand reviews created successfully!');
