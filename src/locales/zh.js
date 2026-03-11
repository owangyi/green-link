export default {
  banner: {
    message: '接入 GreenLink，99.99% 送达率，全球短信触达。',
    button: '联系我们'
  },
  help: {
    title: '常见问题',
    intro: '找不到您想要的答案？请联系我们的',
    supportLink: '客服团队',
    faq: {
      delivery: {
        q: 'GreenLink 如何保证短信送达率？',
        a: '我们通过智能路由、多通道容灾和实时回执监控，在 190+ 国家实现 99.99% 送达率。关键 OTP 消息会优先处理以确保即时送达。'
      },
      payment: {
        q: '支持哪些支付方式？',
        a: '支持按量付费与预付费套餐，可使用信用卡、银行转账、支付宝。发票与用量报表可在控制台查看下载。'
      },
      api: {
        q: '如何接入短信 API？',
        a: '使用 RESTful API 搭配回执 Webhook，并提供多语言 SDK。API 文档中有发送短信、OTP、语音呼叫的示例与代码片段。'
      },
      security: {
        q: '数据是否安全？',
        a: '是的。全链路 TLS 1.3 与 AES-256 加密。企业账号支持双因素认证、API 密钥轮换、IP 白名单和操作审计日志。'
      },
      contact: {
        q: '如何联系客服？',
        a: '7×24 通过 Email、Skype、Telegram（@Greenlink888）、WhatsApp 支持。2 小时内响应。工作时间：周一至周五 9:00–18:00 (UTC+8)。'
      }
    }
  },
  nav: {
    home: '首页',
    menu: '菜单',
    products: '产品',
    features: '能力优势',
    flyout: {
      getStarted: '免费试用',
      contact: '联系我们'
    },
    api: 'API 文档',
    apiDocs: 'API 文档',
    help: '帮助中心',
    login: '登录',
    about: '关于我们',
    resources: '资源',
    language: '语言'
  },
  hero: {
    titlePrefix: '全球触达，',
    brand: 'GreenLink',
    titleSuffix: '可靠短信服务',
    title: '全球触达，',
    titleHighlight: '可靠短信服务',
    stats: '{suppliers}+ 供应商信赖 | {years}+ 年经验 | {rate}% 送达率',
    description: '为全球用户提供快速、安全、可靠的短信服务——确保高可见性、即时触达和稳定性能，满足时效性通信需求。',
    suppliers: '供应商信赖',
    years: '年经验',
    deliveryRate: '送达率',
    cta: '免费试用',
    apiSnippet: 'POST /sendsms\n{ "account": "...", "numbers": "...", "content": "..." }'
  },
  cta: {
    title: '开启全球短信通信之旅',
    description: '接入 GreenLink，快速、安全、可靠地触达全球用户。立即免费试用，体验专业 CPaaS 服务。',
    button: '免费试用'
  },
  about: {
    title: '关于 GreenLink',
    subtitle: '专业的 CPaaS 通信平台',
    content: 'GreenLink 致力于为全球企业提供一站式通信即服务（CPaaS）解决方案。我们覆盖短信验证、语音通知、营销短信等多种场景，帮助您高效触达用户，保障业务安全与增长。',
    para1: 'GreenLink 致力于为全球企业提供一站式通信即服务（CPaaS）解决方案。',
    para2: '我们覆盖短信验证、语音通知、营销短信等多种场景，帮助您高效触达用户，保障业务安全与增长。',
    connect: {
      title: '改变人与人之间的连接方式',
      description: '我们相信每家企业都有权与用户建立可靠、即时的沟通。GreenLink 通过世界级的短信与语音基础设施，为企业与终端用户架起桥梁，助力 OTP 验证、事务通知、营销短信在数秒内触达全球 190+ 国家与地区。',
    },
    mission: {
      title: '我们的使命',
      para1: '为全球企业提供企业级通信基础设施。我们构建的短信与语音通道，帮助品牌完成用户验证、投递时效性通知、规模化客户触达。',
      para2: '我们的平台整合智能路由、全球运营商合作与严格合规，确保每一条消息抵达目标。从初创到财富 500 强，我们以现代应用所需的可靠性为准则。',
      stat1Value: '10亿+',
      stat1Desc: '月均消息送达量',
      stat2Value: '190+',
      stat2Desc: '覆盖国家与地区',
      stat3Value: '10,000+',
      stat3Desc: '企业信赖 GreenLink',
    },
    values: {
      title: '我们的价值观',
      intro: '我们以诚信与透明，构建与商业节奏同频的基础设施。',
      worldClass: {
        title: '追求卓越',
        desc: '每一次 API 调用、每一次运营商握手、每一条送达回执，我们以最高标准要求自己，让您无需妥协。',
      },
      share: {
        title: '分享所知',
        desc: '文档、最佳实践、合规指南。我们致力于让开发者与运维拥有成功所需的知识。',
      },
      learning: {
        title: '持续学习',
        desc: '通信行业日新月异。我们紧跟法规、技术与客户需求，让您专注产品构建。',
      },
    },
    leadership: {
      title: '认识我们的核心团队',
      description: '我们是一群充满热情、专注事业的伙伴，致力于为客户创造最佳交付结果。',
      roleCeo: '联合创始人 / 首席执行官',
      roleCto: '联合创始人 / 首席技术官',
      roleBusiness: '商务合作',
      roleFrontend: '前端开发',
      roleDesigner: '设计师',
      roleProduct: '产品总监',
    },
    features: {
      secure: {
        title: '安全短信平台',
        desc: '高级加密保护所有数据，确保安全传输和用户安全。'
      },
      support: {
        title: '7×24 支持',
        desc: '专业团队全天候提供协助，快速响应您的需求。'
      },
      compliance: {
        title: '全球合规',
        desc: '确保您的短信营销符合国际法规，助力全球业务拓展。'
      }
    }
  },
  products: {
    title: '产品矩阵',
    subtitle: '面向未来的通信方案，无缝增长。支持自定义发件人 ID，保障全球合规。',
    items: {
      otp: {
        title: 'OTP 验证码',
        desc: '99.99% 送达率，降低 70% 客服成本，7×24 保障用户满意。',
        f1: '99.99% 送达',
        f2: '降低 70% 客服成本',
        f3: '7×24 保障用户满意'
      },
      transactional: {
        title: '事务短信',
        desc: '订单通知、物流提醒、账户安全，关键信息即时触达。',
        f1: '订单通知',
        f2: '物流提醒',
        f3: '账户安全'
      },
      marketing: {
        title: '营销短信',
        desc: '精准触达目标用户，提升转化率，助力业务增长。',
        f1: '精准触达',
        f2: '提升转化',
        f3: '助力增长'
      },
      voice: {
        title: '语音通知',
        desc: '语音验证码、语音提醒，多通道保障关键信息送达。',
        f1: '语音验证码',
        f2: '语音提醒',
        f3: '多通道保障'
      }
    }
  },
  features: {
    title: '为什么选择 GreenLink',
    subtitle: '支撑您全球短信业务的核心能力，可靠、安全、可扩展。',
    items: {
      reliable: {
        title: '高可靠送达',
        desc: '99.99% 送达率，智能路由，多通道冗余，保障关键短信稳定触达。',
      },
      secure: {
        title: '企业级安全',
        desc: '数据加密、访问控制与安全基础设施，全链路守护用户与业务安全。',
      },
      support: {
        title: '专业运营支持',
        desc: '7×24 专业团队监控质量，快速响应告警与问题，助力业务稳步增长。',
      },
    },
  },
  partners: {
    title: '合作伙伴',
    subtitle: '携手全球优秀企业，共创通信未来',
    play: '播放'
  },
  footer: {
    ctaTitle: '准备好开始了吗？',
    ctaDesc: '接入 GreenLink，即刻体验全球短信服务。',
    ctaButton: '免费试用',
    products: '产品',
    resources: '资源',
    contact: '联系我们',
    brandDesc: '专业的 CPaaS 通信平台，为全球企业提供可靠短信服务。',
    telegram: 'Telegram',
    workingHours: '工作时间',
    workHours: '工作时间',
    workHoursDesc: '周一至周五 9:00 - 18:00 (UTC+8)',
    hours: '周一至周五 9:00 - 18:00 (UTC+8)',
    copyright: '© {year} GreenLink. 保留所有权利。'
  },
  contact: {
    title: '联系我们',
    desc: '留下您的 Email/Skype/Telegram/WhatsApp，我们将尽快与您联系！'
  },
  sidebar: {
    title: 'GreenLink',
    message: '留下您的 Email/Skype/Telegram/WhatsApp，我们将尽快与您联系！',
    reach: '您也可以通过以下方式联系我们：',
    telegram: 'Telegram',
    thanks: '感谢访问！'
  }
}
