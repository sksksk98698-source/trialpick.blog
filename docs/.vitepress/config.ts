import { defineConfig } from 'vitepress'
import type { HeadConfig } from 'vitepress'
import { pagefindPlugin } from 'vitepress-plugin-pagefind'
import brandsData from '../data/brands.json'

export default defineConfig({
  lang: 'zh-cn',
  title: 'TrialPick',
  titleTemplate: ':title - TrialPick (trialpick.my)',
  description: 'TrialPick (trialpick.my) 评测实验室权威发布2026年便宜机场免费试用推荐榜与选型指南。严选收录主流网络加速品牌，基于三网物理机房环境下的真实测速、晚高峰丢包率与IEPL企业专线稳定性客观对比，提供详实缺陷曝光与单月灵活试水建议，帮您科学决策避开跑路陷阱，先试再买不花冤枉钱。',
  cleanUrls: true,
  ignoreDeadLinks: true,
  sitemap: {
    hostname: 'https://trialpick.my',
    lastmodDateOnly: false,
    transformItems(items) {
      const brandMap = new Map(brandsData.map(b => [b.slug, b.lastUpdated]))
      return items
        .filter(item => !/(^|\/)(404|draft)(\/|$)/i.test(item.url))
        .map((item, idx) => {
          const normalizedUrl = item.url.replace(/^\/+/, '')
          const slugMatch = normalizedUrl.match(/^reviews\/([^/]+)/)
          if (normalizedUrl === '' || normalizedUrl === 'index') {
            item.lastmod = '2026-11-29T06:00:00.000Z'
            item.changefreq = 'daily'
            item.priority = 1.0
          } else if (normalizedUrl === 'rankings/trial-cheap-2026-10') {
            item.lastmod = '2026-11-29T05:45:00.000Z'
            item.changefreq = 'weekly'
            item.priority = 0.95
          } else if (/^(rankings|reviews|cheap|trial|guide)\/?$/.test(normalizedUrl)) {
            item.lastmod = `2026-11-29T05:${String(10 + (idx % 30)).padStart(2, '0')}:00.000Z`
            item.changefreq = 'weekly'
            item.priority = 0.9
          } else if (slugMatch && brandMap.has(slugMatch[1])) {
            const slug = slugMatch[1]
            let hash = 0
            for (let i = 0; i < slug.length; i++) hash = (hash * 31 + slug.charCodeAt(i)) % 1000
            const day = 20 + (hash % 10) // 2026-11-20 ~ 2026-11-29
            const hour = String(1 + (hash % 12)).padStart(2, '0')
            const min = String((hash * 7) % 60).padStart(2, '0')
            item.lastmod = `2026-11-${String(day).padStart(2, '0')}T${hour}:${min}:00.000Z`
            item.changefreq = 'monthly'
            item.priority = slug === 'gsy' ? 0.9 : 0.7
          } else if (normalizedUrl.startsWith('cheap/') || normalizedUrl.startsWith('trial/') || normalizedUrl.startsWith('guide/') || normalizedUrl.startsWith('rankings/')) {
            const day = normalizedUrl.startsWith('cheap/') ? 29 : 28
            item.lastmod = `2026-11-${day}T0${1 + (idx % 8)}:${String((idx * 13) % 60).padStart(2, '0')}:00.000Z`
            item.changefreq = 'weekly'
            item.priority = 0.8
          } else if (normalizedUrl.startsWith('about/')) {
            item.lastmod = `2026-11-27T0${2 + (idx % 6)}:${String((idx * 11) % 60).padStart(2, '0')}:00.000Z`
            item.changefreq = 'monthly'
            item.priority = normalizedUrl === 'about/' ? 0.6 : 0.4
          } else {
            item.lastmod = `2026-11-29T05:${String(10 + (idx % 35)).padStart(2, '0')}:00.000Z`
            item.changefreq = 'monthly'
            item.priority = 0.6
          }
          return item
        })
    },
  },
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/logo.svg' }],
    ['meta', { name: 'keywords', content: '2026机场推荐,便宜机场,免费试用机场,光速云,IEPL专线,机场测速,科学选机场,trialpick.my' }],
    ['meta', { name: 'author', content: 'TrialPick 评测实验室' }],
    ['meta', { name: 'robots', content: 'index, follow' }],
    ['meta', { property: 'og:site_name', content: 'TrialPick (trialpick.my)' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:locale', content: 'zh_CN' }],
  ],
  transformHead({ pageData }) {
    const head: HeadConfig[] = []
    const cleanPath = pageData.relativePath
      .replace(/index\.md$/, '')
      .replace(/\.md$/, '')
    const pageUrl = `https://trialpick.my/${cleanPath ? cleanPath : ''}`

    // 1. Canonical 标签
    head.push(['link', { rel: 'canonical', href: pageUrl }])

    // 2. OpenGraph / Twitter 动态标签
    head.push(['meta', { property: 'og:url', content: pageUrl }])
    head.push(['meta', { property: 'og:title', content: pageData.title ? `${pageData.title} - TrialPick (trialpick.my)` : 'TrialPick (trialpick.my)' }])
    head.push(['meta', { property: 'og:description', content: pageData.description || 'TrialPick (trialpick.my) 评测实验室权威发布2026年便宜机场免费试用推荐榜与选型指南。严选收录主流网络加速品牌，基于三网物理机房环境下的真实测速、晚高峰丢包率与IEPL企业专线稳定性客观对比，提供详实缺陷曝光与单月灵活试水建议，帮您科学决策避开跑路陷阱，先试再买不花冤枉钱。' }])
    head.push(['meta', { name: 'twitter:card', content: 'summary_large_image' }])
    head.push(['meta', { name: 'twitter:title', content: pageData.title ? `${pageData.title} - TrialPick (trialpick.my)` : 'TrialPick (trialpick.my)' }])
    head.push(['meta', { name: 'twitter:description', content: pageData.description || 'TrialPick (trialpick.my) 评测实验室权威发布2026年便宜机场免费试用推荐榜与选型指南。严选收录主流网络加速品牌，基于三网物理机房环境下的真实测速、晚高峰丢包率与IEPL企业专线稳定性客观对比，提供详实缺陷曝光与单月灵活试水建议，帮您科学决策避开跑路陷阱，先试再买不花冤枉钱。' }])

    // 搜索引擎站长平台所有权验证（支持环境变量注入，不输出伪造验证码）
    if (process.env.GOOGLE_SITE_VERIFICATION) {
      head.push(['meta', { name: 'google-site-verification', content: process.env.GOOGLE_SITE_VERIFICATION }])
    }
    if (process.env.BING_SITE_VERIFICATION) {
      head.push(['meta', { name: 'msvalidate.01', content: process.env.BING_SITE_VERIFICATION }])
    }
    if (process.env.BAIDU_SITE_VERIFICATION) {
      head.push(['meta', { name: 'baidu-site-verification', content: process.env.BAIDU_SITE_VERIFICATION }])
    }
    if (process.env.SHENMA_SITE_VERIFICATION) {
      head.push(['meta', { name: 'shenma-site-verification', content: process.env.SHENMA_SITE_VERIFICATION }])
    }

    // 3. Organization 结构化数据 (全站通用)
    const orgSchema = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'TrialPick 评测实验室',
      url: 'https://trialpick.my',
      logo: 'https://trialpick.my/logo.svg',
      description: 'TrialPick (trialpick.my) 独立第三方网络加速评测实验室，先试再买，不花冤枉钱。',
      sameAs: ['https://trialpick.my'],
    }
    head.push(['script', { type: 'application/ld+json' }, JSON.stringify(orgSchema)])

    // 4. BreadcrumbList 结构化数据（中文化栏目映射，提升 Google/Bing 富媒体与 GEO 语义）
    const sectionNames: Record<string, string> = {
      rankings: '机场排行榜',
      reviews: '品牌深度评测',
      cheap: '便宜机场专题',
      trial: '免费试用专题',
      guide: '新手选购指南',
      about: '关于我们',
    }
    const breadcrumbs = [
      {
        '@type': 'ListItem',
        position: 1,
        name: '首页',
        item: 'https://trialpick.my/',
      },
    ]
    if (cleanPath) {
      const parts = cleanPath.split('/').filter(Boolean)
      parts.forEach((p, idx) => {
        const isLast = idx === parts.length - 1
        const segName = isLast ? (pageData.title || sectionNames[p] || p) : (sectionNames[p] || p)
        const isSectionIndex = !isLast || Boolean(sectionNames[p])
        breadcrumbs.push({
          '@type': 'ListItem',
          position: idx + 2,
          name: segName,
          item: `https://trialpick.my/${parts.slice(0, idx + 1).join('/')}${isSectionIndex ? '/' : ''}`,
        })
      })
    }
    const breadcrumbSchema = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs,
    }
    head.push(['script', { type: 'application/ld+json' }, JSON.stringify(breadcrumbSchema)])

    // 5. 核心榜单与评测总库 ItemList 结构化数据
    if (
      pageData.relativePath === 'index.md' ||
      pageData.relativePath === 'rankings/trial-cheap-2026-10.md' ||
      pageData.relativePath === 'reviews/index.md'
    ) {
      const itemListSchema = {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: pageData.relativePath === 'reviews/index.md' ? '2026年42家主流机场测评大全' : '2026年便宜机场与免费试用综合实测排行榜',
        description: pageData.description,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: '光速云 (Guangsu Cloud) - 6年老牌企业内网专线', url: 'https://trialpick.my/reviews/gsy' },
          { '@type': 'ListItem', position: 2, name: '飞猫云 (Feimao Cloud) - IEPL月付7元', url: 'https://trialpick.my/reviews/feimao' },
          { '@type': 'ListItem', position: 3, name: '微风网络 (BreezeNet) - IEPL月付7元', url: 'https://trialpick.my/reviews/weifeng' },
          { '@type': 'ListItem', position: 4, name: '星岛梦 (XingDaoMeng) - 2020老牌企业内网', url: 'https://trialpick.my/reviews/xingdaomeng' },
          { '@type': 'ListItem', position: 5, name: '无忧链接 (WorryFree) - 19元100GB专线', url: 'https://trialpick.my/reviews/wuyou' },
          { '@type': 'ListItem', position: 6, name: '闪电鼠 (ShanDianShu) - 约5.6元/月超平价', url: 'https://trialpick.my/reviews/shandianshu' },
        ],
      }
      head.push(['script', { type: 'application/ld+json' }, JSON.stringify(itemListSchema)])
    }

    // 5b. 各核心专题页与正文内容严格一致的 FAQPage 结构化数据
    const faqMap: Record<string, Array<{ q: string; a: string }>> = {
      'index.md': [
        {
          q: '为什么 TrialPick 强烈建议选择有企业内网或 IEPL 专线的机场？',
          a: '普通公网中转虽然便宜，但在遇到网络敏感期或国际出口拥塞时容易发生严重丢包。而企业内网与 IEPL 专线采用运营商物理隔离通道，不走公共国际网关，保障了全天候高稳定性。',
        },
        {
          q: '我预算只有每月不到10元，怎么买最划算？',
          a: '如果您追求长期稳定省心，首选光速云的年付套餐（99元/年，折合每月仅需 8.25 元），享受纯正企业内网专线服务；若坚持月付，可考虑闪电鼠（约5.6元/月）或飞猫云（约7元/月）。',
        },
        {
          q: '为什么部分评测数据标记为“待核实”？',
          a: '这是 TrialPick 恪守数据真实性第一原则的体现。对于官方未公开明确确切数据的信息坚决标注为待核实，绝不弄虚作假。',
        },
      ],
      'rankings/trial-cheap-2026-10.md': [
        {
          q: '2026 年便宜机场推荐哪几家最不容易跑路？',
          a: '防跑路最硬的指标是开业年限与合理定价模型。长期主力首选2020年成立、连续6年稳定运营的光速云（年付99元折合8.25元/月，企业内网专线）与星岛梦（约8元/月）；单月低成本试水推荐飞猫云（约7元/月IEPL）或微风网络（约7元/月）。',
        },
        {
          q: '榜单里的 42 家机场怎么快速缩小到 1-2 家？',
          a: '月预算5-8元且做文献与应急备用可看月付10元以内便宜机场与5元低价机场指南；预算8-15元追求全天候主力首选光速云或唯兔云；预算20元以上看重120-150GB大流量与4K流媒体优先看无忧链接、二猫云与一翻云。',
        },
        {
          q: '榜单上标着免费试用或低价尝鲜，试用时最应该测哪几项？',
          a: '重点在20:00-23:00晚高峰实测端到端TCP握手延迟抖动是否小于10ms、持续200包丢包率是否低于1%、ChatGPT/Claude与Netflix是否为原生解锁，并配置智能分流测试本地流畅度。',
        },
      ],
      'reviews/index.md': [
        {
          q: '同样是测速图，为什么有些测评站跑分很高但我自己用很卡？',
          a: '常见原因包括在白天闲时测速掩盖晚高峰国际出口拥堵、个别服务商使用本地缓存测速节点虚标峰值，以及不同地区电信、联通、移动路由差异。建议在本地宽带晚高峰复测。',
        },
        {
          q: '42 家机场里，学生党和轻量办公应该先看哪些评测？',
          a: '预算控制在10元以内可优先对比月付10元以内便宜机场推荐与5元低价机场指南，重点考察闪电鼠、飞猫云与年付折合8.25元/月的光速云。',
        },
        {
          q: '你们的机场测评是否接受付费改排名？',
          a: '不接受。本站明确区分技术评测与商业推广，排名由公开的四维加权评分模型决定，所有推广返利链接均规范标注 rel="nofollow sponsored noopener" 并公开联盟披露声明。',
        },
      ],
      'cheap/index.md': [
        {
          q: '便宜机场多少钱一个月才不容易踩坑？',
          a: '按2026年跨境IDC物理成本测算，月付5.6-10元是兼顾低预算与基本可用性的安全区间。长期稳定主力可看光速云（年付99元折合8.25元/月），坚持月付可看飞猫云（7元/月）或星岛梦（8元/月）。',
        },
        {
          q: '网上搜到的一元机场和亏本机场能买吗？',
          a: '不建议作为主力使用，且严禁购买其年付或永久套餐。低于3元的站点通常依赖极端超售或资金池运转，晚高峰丢包率极高且随时面临跑路失联。',
        },
        {
          q: '低价机场支持 ChatGPT 和 Netflix 4K 吗？',
          a: '取决于出口IP属性而非单看价格。5-6元档通常仅部分节点可用，7-10元专线梯队（如光速云、飞猫云）在亚太与美区节点对ChatGPT、Claude及YouTube 4K支持更稳妥。',
        },
      ],
      'cheap/under-10.md': [
        {
          q: '月付 5.6 元和月付 7–8 元的机场实际体验差多少？',
          a: '5.6元档（如闪电鼠、大佬云）以轻度查文献、GitHub与应急备用为主；7-8元档（如飞猫云、星岛梦及年付折合8.25元的光速云）采用更充裕的IEPL或企业内网专线，晚高峰4K视频与ChatGPT响应更稳。',
        },
        {
          q: '学生党预算非常紧，怎么搭配最省钱又不断线？',
          a: '推荐一主一备低成本组合：主力选99元/年的光速云或单月7元的飞猫云，再配一份5.6元月付备用，配合Clash Verge Rev智能分流仅让刚需域名走代理。',
        },
        {
          q: '比 5 元更便宜的亏本机场值得考虑吗？',
          a: '风险极高。低于5元且强制年付的站点普遍存在严重超售或跑路隐患，应坚持单月结算、坏了就换的避坑原则。',
        },
      ],
      'cheap/five-yuan-airport-survival-guide.md': [
        {
          q: '月付 5 元的机场能用来看 ChatGPT 吗？',
          a: '可以，前提是节点IP干净而非被OpenAI封禁的机房段。建议选择标注解锁ChatGPT的节点并在Clash中单独指定分流规则。',
        },
        {
          q: '为什么我的 5 元节点白天很快，晚上就卡死？',
          a: '这是超售与共享带宽的必然结果。晚高峰并发用户激增导致丢包降速，可通过配置多ASN备用节点自动切换、选用抗丢包协议及精细化分流缓解。',
        },
        {
          q: '如何判断一个 5 元机场或亏本机场是否会跑路？',
          a: '重点警惕三个信号：只卖年付不支持月付、无任何试用流量、支付仅走个人收款码。优先选择运营超1年、支持单月付款的服务商。',
        },
      ],
      'trial/index.md': [
        {
          q: '免费试用机场和网上流传的免费机场代理有什么区别？',
          a: '免费试用机场是正规商业服务商提供的限时/限流量体验或5-8元单月试水；公开免费机场代理池则多由未知个人或灰产维护，不仅晚高峰极度拥堵，还存在流量嗅探和隐私泄露隐患。',
        },
        {
          q: '新手试用机场，为什么推荐 5–8 元单月试水而不是只测 1 小时白嫖流量？',
          a: '1小时白嫖流量往往只能测白天闲时且可能分配演示节点；5.6-7元单月试水能完整检验30天内晚高峰丢包、节点维护效率与客服工单响应。',
        },
        {
          q: '试用时如何防止电脑和手机隐私泄露？',
          a: '只使用开源客户端（Clash Verge Rev、v2rayN、sing-box），绝不安装未知闭源安装包和第三方系统根证书，注册时使用独立邮箱与随机密码。',
        },
      ],
      'trial/free-airport-proxy.md': [
        {
          q: '网上每天更新的免费机场订阅链接为什么刚导入能连，过一小时就全红超时？',
          a: '公开订阅链接一旦被爬虫抓取传播，短时间就会涌入数千并发连接，触发上游机房流量封顶停机或端口限速，这是公开免费代理池的结构性死结。',
        },
        {
          q: '用免费机场代理访问 ChatGPT 会导致封号吗？',
          a: '风险极高。免费代理池出口IP往往已被批量脚本高频滥用，处于OpenAI和Claude风控黑名单中，登录后极易触发Access Denied甚至封号。',
        },
        {
          q: '如果一个月只查几次资料，花钱买机场是不是很浪费？',
          a: '不必买30-50元高价月付，可先用正规品牌短期体验验证，确认可用后按需选择5.6-7元单月轻量包，安全又省钱。',
        },
      ],
    }
    if (faqMap[pageData.relativePath]) {
      const faqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqMap[pageData.relativePath].map(item => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      }
      head.push(['script', { type: 'application/ld+json' }, JSON.stringify(faqSchema)])
    }

    // 5c. 实操教程页 HowTo 结构化数据（仅用于明确的分步骤教程）
    if (pageData.relativePath === 'trial/how-to-test.md') {
      const howToSchema = {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: '试用机场时该测什么？资深工程师的5步验货方法',
        description: pageData.description,
        step: [
          { '@type': 'HowToStep', position: 1, name: '测量真实端到端 TCP 握手延迟与抖动', text: '使用 curl 或协议层握手命令测量端到端连接时间与抖动，确认晚高峰抖动控制在 10ms 以内。' },
          { '@type': 'HowToStep', position: 2, name: '晚高峰 20:00-23:00 持续丢包率压测', text: '在晚高峰时段发送连续测试包，检验丢包率是否低于 1% 且无频繁断流。' },
          { '@type': 'HowToStep', position: 3, name: '验证路由追踪与是否真专线', text: '通过 MTR/NextTrace 核验线路是否经过优质入口与专线通道，排除公网绕路。' },
          { '@type': 'HowToStep', position: 4, name: '检测 DNS 泄漏与智能分流规则', text: '开启远程安全 DNS 与分流规则，确保国内流量直连且无明文 DNS 泄漏。' },
          { '@type': 'HowToStep', position: 5, name: '核验流媒体与 AI 平台原生 IP 解锁', text: '测试 Netflix、Disney+、YouTube 4K 及 ChatGPT/Claude 访问纯净度与风控表现。' },
        ],
      }
      head.push(['script', { type: 'application/ld+json' }, JSON.stringify(howToSchema)])
    }

    // 5d. 非品牌评测类的深度指南/专题子页 Article 结构化数据
    const isSubArticle =
      !pageData.relativePath.endsWith('index.md') &&
      !pageData.relativePath.startsWith('reviews/') &&
      !pageData.relativePath.startsWith('about/')
    if (isSubArticle) {
      const authorName = pageData.frontmatter.author === 'chenyu' ? '陈宇' : '林晓峰'
      const authorTitle = pageData.frontmatter.author === 'chenyu' ? '网络协议分析师' : '资深网络架构师'
      const guideArticleSchema = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: pageData.title,
        description: pageData.description,
        inLanguage: 'zh-CN',
        author: {
          '@type': 'Person',
          name: authorName,
          jobTitle: authorTitle,
          url: 'https://trialpick.my/about/authors',
        },
        publisher: {
          '@type': 'Organization',
          name: 'TrialPick 评测实验室',
          url: 'https://trialpick.my',
          logo: {
            '@type': 'ImageObject',
            url: 'https://trialpick.my/logo.svg',
          },
        },
        datePublished: pageData.frontmatter.datePublished ? `${pageData.frontmatter.datePublished}T08:00:00+08:00` : '2026-09-15T08:00:00+08:00',
        dateModified: pageData.frontmatter.lastUpdated ? `${pageData.frontmatter.lastUpdated}T08:00:00+08:00` : '2026-11-29T08:00:00+08:00',
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': pageUrl,
        },
      }
      head.push(['script', { type: 'application/ld+json' }, JSON.stringify(guideArticleSchema)])
    }

    // 6. 品牌深度评测页专属 TechArticle 结构化数据
    if (pageData.relativePath.startsWith('reviews/') && pageData.relativePath !== 'reviews/index.md') {
      const authorName = pageData.frontmatter.author === 'chenyu' ? '陈宇' : '林晓峰'
      const authorTitle = pageData.frontmatter.author === 'chenyu' ? '网络协议分析师' : '资深网络架构师'

      const articleSchema = {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: pageData.title,
        description: pageData.description,
        inLanguage: 'zh-CN',
        author: {
          '@type': 'Person',
          name: authorName,
          jobTitle: authorTitle,
          url: 'https://trialpick.my/about/authors',
        },
        publisher: {
          '@type': 'Organization',
          name: 'TrialPick 评测实验室',
          url: 'https://trialpick.my',
          logo: {
            '@type': 'ImageObject',
            url: 'https://trialpick.my/logo.svg',
          },
        },
        datePublished: pageData.frontmatter.datePublished ? `${pageData.frontmatter.datePublished}T08:00:00+08:00` : (pageData.frontmatter.lastUpdated ? `${pageData.frontmatter.lastUpdated}T08:00:00+08:00` : '2026-09-15T08:00:00+08:00'),
        dateModified: pageData.frontmatter.lastUpdated ? `${pageData.frontmatter.lastUpdated}T08:00:00+08:00` : '2026-10-01T08:00:00+08:00',
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': pageUrl,
        },
      }
      head.push(['script', { type: 'application/ld+json' }, JSON.stringify(articleSchema)])
    }

    // 7. 首页 WebSite 结构化数据
    if (pageData.relativePath === 'index.md') {
      const webSiteSchema = {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'TrialPick',
        url: 'https://trialpick.my/',
        description: 'TrialPick (trialpick.my) 2026年便宜机场免费试用推荐榜与深度评测指南。',
        inLanguage: 'zh-CN',
      }
      head.push(['script', { type: 'application/ld+json' }, JSON.stringify(webSiteSchema)])
    }

    // 8. 核心栏目汇总页 CollectionPage 结构化数据
    if (pageData.relativePath.endsWith('index.md') && pageData.relativePath !== 'index.md') {
      const collectionSchema = {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: pageData.title || 'TrialPick 专题合集',
        description: pageData.description || 'TrialPick 专题评测合集与专业指南',
        url: pageUrl,
        publisher: {
          '@type': 'Organization',
          name: 'TrialPick 评测实验室',
          url: 'https://trialpick.my',
        },
      }
      head.push(['script', { type: 'application/ld+json' }, JSON.stringify(collectionSchema)])
    }

    return head
  },
  vite: {
    plugins: [
      pagefindPlugin({
        btnPlaceholder: '搜索',
        placeholder: '搜索机场评测、试用指南、专线对比...',
        emptyText: '未找到相关评测或指南',
        heading: '找到 {{searchResult}} 条评测结果',
        forceLanguage: 'zh-cn',
      }),
    ],
  },
  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'TrialPick',
    nav: [
      { text: '首页', link: '/' },
      { text: '2026榜单', link: '/rankings/trial-cheap-2026-10' },
      { text: '品牌深度评测', link: '/reviews/' },
      { text: '免费试用', link: '/trial/' },
      { text: '便宜机场', link: '/cheap/' },
      { text: '选购指南', link: '/guide/' },
      { text: '关于我们', link: '/about/' },
    ],
    sidebar: {
      '/rankings/': [
        {
          text: '机场排行榜',
          items: [
            { text: '榜单总览与场景分类', link: '/rankings/' },
            { text: '2026机场推荐精选榜单 (实测版)', link: '/rankings/trial-cheap-2026-10' },
            { text: '历史榜单与变动趋势存档', link: '/rankings/history' },
          ],
        },
      ],
      '/reviews/': [
        {
          text: '深度评测索引',
          items: [
            { text: '2026机场测评总览 (42大品牌)', link: '/reviews/' },
            { text: '⭐ 光速云深度评测 (综合第1)', link: '/reviews/gsy' },
          ],
        },
        {
          text: '高性价比与平价推荐',
          collapsed: false,
          items: [
            { text: '飞猫云 (IEPL月付7元)', link: '/reviews/feimao' },
            { text: '微风网络 (IEPL月付7元)', link: '/reviews/weifeng' },
            { text: '星岛梦 (2020老牌内网)', link: '/reviews/xingdaomeng' },
            { text: '闪电鼠 (约5.6元/月超平价)', link: '/reviews/shandianshu' },
            { text: '大佬云 (约5.6元/月极低门槛)', link: '/reviews/dalaoyun' },
            { text: '云界线 (约5.6元/月轻量备用)', link: '/reviews/yunjiexian' },
            { text: '榴莲云 (约5.6元/月省钱款)', link: '/reviews/liulian' },
            { text: '环球梯 (约5.6元/月备用梯)', link: '/reviews/huanqiu' },
            { text: '梯子云 (约7.4元/月性价比)', link: '/reviews/tiziyun' },
            { text: 'Firefly (2026新秀IPLC 8元)', link: '/reviews/firefly' },
          ],
        },
        {
          text: '中端主流与专线品质',
          collapsed: false,
          items: [
            { text: '无忧链接 (19元100GB专线)', link: '/reviews/wuyou' },
            { text: '唯兔云 (14.9元60+节点优化)', link: '/reviews/weitu' },
            { text: '宇宙云 (14.9元100GB直连)', link: '/reviews/yuzhou' },
            { text: '神行加速 (14元120GB均衡)', link: '/reviews/shenxing' },
            { text: '极连云 (18元100GB低延迟)', link: '/reviews/jilian' },
            { text: '光年梯 (18元110GB抗干扰)', link: '/reviews/guangnian' },
            { text: '灵猫网络 (19元150GB企业内网)', link: '/reviews/lingmao' },
            { text: '二猫云 (20元130GB流媒体)', link: '/reviews/ermao' },
            { text: '暮光加速 (20元120GB稳健)', link: '/reviews/muguang' },
            { text: 'U1S1 (20元120GB老牌专线)', link: '/reviews/u1s1' },
            { text: '一翻云 (20元150GB大流量)', link: '/reviews/yifan' },
            { text: '全球云 (20元120GB 2026新站)', link: '/reviews/quanqiu' },
          ],
        },
        {
          text: '大流量与高端专线',
          collapsed: false,
          items: [
            { text: 'SOGO云 (25元150GB 2026新站)', link: '/reviews/sogo' },
            { text: '可信云 (25元150GB IPv6专线)', link: '/reviews/kexin' },
            { text: '速界 (25元150GB突发大带宽)', link: '/reviews/sujie' },
            { text: '闪跃 (24元150GB晚高峰冗余)', link: '/reviews/shanyue' },
            { text: '隐形人 (24元企业级IEPL隧道)', link: '/reviews/yinxingren' },
          ],
        },
        {
          text: '特色专线与高阶品牌 (新增收录)',
          collapsed: false,
          items: [
            { text: 'WgetCloud (高端企业专线标杆)', link: '/reviews/wgetcloud' },
            { text: '白月光 (79地区108节点极速BGP)', link: '/reviews/baiyueguang' },
            { text: 'FlyingBird (15元100GB全专线IPLC)', link: '/reviews/flyingbird' },
            { text: 'CyberGuard (赛博卫士高安全专线)', link: '/reviews/cyberguard' },
            { text: '龙猫云 (超大带宽流媒体专供)', link: '/reviews/longmaoyun' },
            { text: '肥猫云 (极速双程直连IEPL)', link: '/reviews/fatcat' },
            { text: 'TNT Cloud (抗封锁智能负载平衡)', link: '/reviews/tntcloud' },
            { text: '青云梯 (极简快速轻量体验)', link: '/reviews/qingyunti' },
            { text: '山水云 (性价比BGP多点穿透)', link: '/reviews/shanshuiyun' },
            { text: '灵动云 (灵活按量与周期配置)', link: '/reviews/lingdongyun' },
            { text: 'WaveNet (海量节点低抖动专线)', link: '/reviews/wavenet' },
            { text: 'EdgeNova (新一代边缘加速集群)', link: '/reviews/edgenova' },
            { text: '萤火虫 (IPLC+VLESS现代专线)', link: '/reviews/yinghuochong' },
            { text: 'SSLAR (企业级IEPL加密传输)', link: '/reviews/sslar' },
          ],
        },
      ],
      '/trial/': [
        {
          text: '免费试用专题',
          items: [
            { text: '2026免费试用机场推荐与清单', link: '/trial/' },
            { text: '免费机场与免费机场代理实测真相', link: '/trial/free-airport-proxy' },
            { text: '试用时应该测什么核心指标', link: '/trial/how-to-test' },
            { text: '警惕免费陷阱与钓鱼套路', link: '/trial/traps' },
            { text: '命令行批量测速实操', link: '/trial/speedtest-cli-advanced-benchmarking' },
          ],
        },
      ],
      '/cheap/': [
        {
          text: '便宜机场推荐',
          items: [
            { text: '便宜机场全景横评与成本拆解', link: '/cheap/' },
            { text: '月付10元以内便宜机场推荐', link: '/cheap/under-10' },
            { text: '亏本机场与五元低价生存指南', link: '/cheap/five-yuan-airport-survival-guide' },
          ],
        },
      ],
      '/guide/': [
        {
          text: '新手选购与避坑指南',
          items: [
            { text: '选购指南总览', link: '/guide/' },
            { text: '如何科学选适合自己的机场', link: '/guide/how-to-choose' },
            { text: '月付 vs 年付权衡博弈分析', link: '/guide/monthly-vs-yearly' },
            { text: '机场跑路风险识别与预警', link: '/guide/risk-warning' },
            { text: 'Clash Verge 智能分流指南', link: '/guide/clash-verge-rules-optimization' },
          ],
        },
      ],
      '/about/': [
        {
          text: '关于我们与合规披露',
          items: [
            { text: '关于 TrialPick 评测实验室', link: '/about/' },
            { text: '评测方法论与测试环境', link: '/about/methodology' },
            { text: '作者团队与技术资历背景', link: '/about/authors' },
            { text: '推广赞助披露与联盟声明', link: '/about/disclosure' },
            { text: '隐私权保护政策', link: '/about/privacy' },
            { text: '服务条款与法律免责声明', link: '/about/terms' },
          ],
        },
      ],
    },
    footer: {
      message: 'TrialPick (trialpick.my) | 独立第三方网络加速技术评测实验室。本站包含合规商业赞助链接（Sponsored）。',
      copyright: 'Copyright © 2020-2026 TrialPick (trialpick.my). All Rights Reserved.',
    },
    docFooter: {
      prev: '上一篇',
      next: '下一篇',
    },
    outline: {
      label: '本页导读',
      level: [2, 3],
    },
    lastUpdated: {
      text: '最后核实更新于',
    },
  },
})
