// 由 data/site.json 自动生成，请勿手改。修改后运行：python3 scripts/build_data.py
window.SITE_DATA = {
  "_说明": "本文件是站点唯一需要维护的清单：studio 为工作室信息，apps 为应用列表。页面 index.html 通过同目录的 site.js 读取（site.js 由本文件自动生成，请勿手改 site.js）。",
  "schemaVersion": 1,
  "defaultLocale": "zh-Hans",
  "supportedLocales": [
    "zh-Hans",
    "en"
  ],
  "_多语言说明": "首页支持简体中文和英文切换，默认 zh-Hans。右上角下拉框切换语言，选择记在浏览器本地。文案按语言代码存放；缺少某种语言时回退到 defaultLocale。",
  "studio": {
    "name": {
      "zh-Hans": "jianfeng app team",
      "en": "jianfeng app team"
    },
    "slogan": {
      "zh-Hans": "认真做好每一款应用",
      "en": "Made with care, every app"
    },
    "intro": {
      "zh-Hans": "我们做实用的应用，每一款都围绕用户切身需求来做。你可以在这里查看这些应用，以及它们的介绍和支持信息。",
      "en": "We make practical apps, and each one is built around what users actually need. Here you can browse these apps, along with their introductions and support information."
    },
    "contactEmail": "jianfeng7890@126.com",
    "_联系邮箱说明": "这一个邮箱同时是开发者邮箱、App Store Connect 账号邮箱、页面联系人邮箱和 GitHub 账号邮箱。须经用户确认后再填写；留空时页面显示占位文字。也可写在本地凭据 config/asc.credentials.json 的 accountEmail，同步时复制到这里。",
    "appStoreDeveloperUrl": ""
  },
  "ui": {
    "zh-Hans": {
      "navApps": "应用",
      "navContact": "联系我们",
      "heroCtaExplore": "浏览应用",
      "heroCtaContact": "联系我们",
      "statApps": "款应用",
      "appsEyebrow": "我们的应用",
      "appsTitle": "应用一览",
      "cardCta": "查看详情",
      "exampleBadge": "示例",
      "beliefsEyebrow": "理念",
      "beliefsTitle": "我们在意的事",
      "contactEyebrow": "联系我们",
      "contactTitle": "有问题或建议？",
      "contactSubtitle": "欢迎通过邮件与我们联系。",
      "contactEmailPending": "联系邮箱待确认",
      "navBeliefs": "理念",
      "langLabel": "语言",
      "themeToggle": "切换深浅色"
    },
    "en": {
      "navApps": "Apps",
      "navBeliefs": "Beliefs",
      "navContact": "Contact",
      "heroCtaExplore": "Browse apps",
      "heroCtaContact": "Contact us",
      "statApps": "apps",
      "appsEyebrow": "Our apps",
      "appsTitle": "All apps",
      "cardCta": "View details",
      "exampleBadge": "Example",
      "beliefsEyebrow": "Beliefs",
      "beliefsTitle": "What we care about",
      "contactEyebrow": "Contact us",
      "contactTitle": "Questions or suggestions?",
      "contactSubtitle": "Feel free to email us.",
      "contactEmailPending": "Contact email pending",
      "langLabel": "Language",
      "themeToggle": "Toggle light and dark mode"
    }
  },
  "beliefs": [
    {
      "title": {
        "zh-Hans": "专注体验",
        "en": "Focus on experience"
      },
      "desc": {
        "zh-Hans": "把常用操作做顺手，打开就能完成要做的事。",
        "en": "Make everyday actions smooth, so you can finish what you came to do."
      }
    },
    {
      "title": {
        "zh-Hans": "简洁可靠",
        "en": "Simple and reliable"
      },
      "desc": {
        "zh-Hans": "界面保持清楚，功能按实际用途来做，不堆多余步骤。",
        "en": "Keep the interface clear, and build features around their actual purpose, without extra steps."
      }
    },
    {
      "title": {
        "zh-Hans": "持续改进",
        "en": "Keep improving"
      },
      "desc": {
        "zh-Hans": "根据使用中遇到的问题继续调整，让应用更好用。",
        "en": "Keep adjusting based on problems found in use, so the apps become easier to use."
      }
    }
  ],
  "sync": {
    "appStoreConnect": {
      "enabled": true,
      "status": "synced",
      "note": "由 scripts/sync_apps.py 执行：用本地凭据（config/asc.credentials.json，已 gitignore）调用 App Store Connect API 列出应用，再用公开 iTunes Lookup 补 mzstatic 图标链接和 App Store 页面链接，写回 apps。缺少凭据时不改动数据。",
      "credentialsFile": "config/asc.credentials.json",
      "lastSyncedAt": "2026-12-28T20:23:40-08:00"
    }
  },
  "apps": [
    {
      "id": "tpbj",
      "isExample": false,
      "platforms": [
        "iPhone",
        "iPad"
      ],
      "ascLocales": [
        "zh-Hans"
      ],
      "accent": {
        "from": "#f59e0b",
        "to": "#ef4444"
      },
      "locales": {
        "zh-Hans": {
          "name": "GIMP - 图片编辑",
          "tagline": "照片修图与图像合成，gimp编辑器，像素绘画，免费修图软件",
          "blurb": "",
          "highlights": []
        }
      },
      "appleId": "6851710159",
      "bundleId": "ll.ios.tpbj",
      "iconUrl": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/f9/3a/00/f93a0015-a90c-72fd-76cb-84856ace562a/AppIcon-0-1x_U007epad-0-1-85-220-0.png/512x512bb.jpg",
      "appStoreUrl": "https://apps.apple.com/cn/app/gimp-%E5%9B%BE%E7%89%87%E7%BC%96%E8%BE%91/id6851710159?uo=4",
      "order": 1,
      "siteUrl": "tpbj/"
    },
    {
      "id": "jiehoujq",
      "isExample": false,
      "platforms": [
        "iPhone",
        "iPad"
      ],
      "ascLocales": [
        "zh-Hans"
      ],
      "accent": {
        "from": "#10b981",
        "to": "#0ea5e9"
      },
      "locales": {
        "zh-Hans": {
          "name": "黄历万年历-黄道吉日 紫薇斗数 八字排盘",
          "tagline": "日程待办备忘录，传统节假日提醒",
          "blurb": "",
          "highlights": []
        }
      },
      "appleId": "6803013826",
      "bundleId": "dian.qi.jiehoujq",
      "iconUrl": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/40/76/05/40760597-d65b-9485-ae68-c59131f8eea5/AppIcon-0-1x_U007epad-0-1-85-220-0.png/512x512bb.jpg",
      "appStoreUrl": "https://apps.apple.com/cn/app/%E9%BB%84%E5%8E%86%E4%B8%87%E5%B9%B4%E5%8E%86-%E9%BB%84%E9%81%93%E5%90%89%E6%97%A5-%E7%B4%AB%E8%96%87%E6%96%97%E6%95%B0-%E5%85%AB%E5%AD%97%E6%8E%92%E7%9B%98/id6803013826?uo=4",
      "order": 2,
      "siteUrl": "jiehoujq/"
    },
    {
      "id": "cadht",
      "isExample": false,
      "platforms": [
        "iPhone",
        "iPad"
      ],
      "ascLocales": [
        "zh-Hans"
      ],
      "accent": {
        "from": "#8b5cf6",
        "to": "#ec4899"
      },
      "locales": {
        "zh-Hans": {
          "name": "CAD看图王 - dwg手机快速看图，看图纸软件",
          "tagline": "CAD看图，CAD软件，cad手机看图，手机CAD，图纸测量",
          "blurb": "",
          "highlights": []
        }
      },
      "appleId": "6845966987",
      "bundleId": "ll.dian.cadht",
      "iconUrl": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/47/cb/e9/47cbe933-d0df-95e6-2d82-0c930cc010d1/AppIcon-0-1x_U007epad-0-1-85-220-0.png/512x512bb.jpg",
      "appStoreUrl": "https://apps.apple.com/cn/app/cad%E7%9C%8B%E5%9B%BE%E7%8E%8B-dwg%E6%89%8B%E6%9C%BA%E5%BF%AB%E9%80%9F%E7%9C%8B%E5%9B%BE-%E7%9C%8B%E5%9B%BE%E7%BA%B8%E8%BD%AF%E4%BB%B6/id6845966987?uo=4",
      "order": 3,
      "siteUrl": "cadht/"
    },
    {
      "id": "bianshen",
      "isExample": false,
      "platforms": [
        "iPhone",
        "iPad"
      ],
      "ascLocales": [
        "zh-Hans"
      ],
      "accent": {
        "from": "#0ea5e9",
        "to": "#14b8a6"
      },
      "locales": {
        "zh-Hans": {
          "name": "伪音变声器-语音聊天变声器",
          "tagline": "海量音色随意变声",
          "blurb": "",
          "highlights": []
        }
      },
      "appleId": "6797557420",
      "bundleId": "csjf.tfef.bianshen",
      "iconUrl": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/a6/aa/59/a6aa595f-3cd2-4362-6dd6-6c0e39778852/AppIcon-1x_U007epad-0-1-85-220-0.png/512x512bb.jpg",
      "appStoreUrl": "https://apps.apple.com/cn/app/%E4%BC%AA%E9%9F%B3%E5%8F%98%E5%A3%B0%E5%99%A8-%E8%AF%AD%E9%9F%B3%E8%81%8A%E5%A4%A9%E5%8F%98%E5%A3%B0%E5%99%A8/id6797557420?uo=4",
      "order": 4,
      "siteUrl": "bianshen/"
    },
    {
      "id": "qilqh",
      "isExample": false,
      "platforms": [
        "iPhone",
        "iPad"
      ],
      "ascLocales": [
        "zh-Hans"
      ],
      "accent": {
        "from": "#3b82f6",
        "to": "#6366f1"
      },
      "locales": {
        "zh-Hans": {
          "name": "象棋残局破解",
          "tagline": "中国象棋，残局闯关，人机双人对决，学习棋谱",
          "blurb": "",
          "highlights": []
        }
      },
      "appleId": "6794621706",
      "bundleId": "asgvj.kdjaa.qilqh",
      "iconUrl": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/45/a8/e2/45a8e264-2dd7-965b-44f0-e9bb319ef64f/AppIcon-0-1x_U007epad-0-1-85-220-0.png/512x512bb.jpg",
      "appStoreUrl": "https://apps.apple.com/cn/app/%E8%B1%A1%E6%A3%8B%E6%AE%8B%E5%B1%80%E7%A0%B4%E8%A7%A3/id6794621706?uo=4",
      "order": 5,
      "siteUrl": "qilqh/"
    },
    {
      "id": "wjgl",
      "isExample": false,
      "platforms": [
        "iPhone",
        "iPad"
      ],
      "ascLocales": [
        "zh-Hans"
      ],
      "accent": {
        "from": "#f59e0b",
        "to": "#ef4444"
      },
      "locales": {
        "zh-Hans": {
          "name": "文件管理-es文件浏览器·",
          "tagline": "本地文件浏览传输，解压压缩文档查看文件夹管理工具",
          "blurb": "",
          "highlights": []
        }
      },
      "appleId": "6800259293",
      "bundleId": "dian.qi.hao.wjgl",
      "iconUrl": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/c7/ef/d8/c7efd8a8-ac28-ec16-164c-bece7a83d061/AppIcon-0-1x_U007epad-0-1-85-220-0.png/512x512bb.jpg",
      "appStoreUrl": "https://apps.apple.com/cn/app/%E6%96%87%E4%BB%B6%E7%AE%A1%E7%90%86-es%E6%96%87%E4%BB%B6%E6%B5%8F%E8%A7%88%E5%99%A8/id6800259293?uo=4",
      "order": 6,
      "siteUrl": "wjgl/"
    },
    {
      "id": "tbox",
      "isExample": false,
      "platforms": [
        "iPhone",
        "iPad"
      ],
      "ascLocales": [
        "zh-Hans"
      ],
      "accent": {
        "from": "#10b981",
        "to": "#0ea5e9"
      },
      "locales": {
        "zh-Hans": {
          "name": "小巧手工具箱-多种实用工具聚合",
          "tagline": "更简单好用的工具app",
          "blurb": "",
          "highlights": []
        }
      },
      "appleId": "1570775953",
      "bundleId": "lingyi.zn.tbox",
      "iconUrl": "https://is1-ssl.mzstatic.com/image/thumb/Purple115/v4/c2/91/6c/c2916c74-057f-8f28-750d-6ffed198d16c/AppIcon-0-0-1x_U007emarketing-0-0-0-7-0-0-sRGB-0-0-0-GLES2_U002c0-512MB-85-220-0-0.png/512x512bb.jpg",
      "appStoreUrl": "https://apps.apple.com/cn/app/%E5%B0%8F%E5%B7%A7%E6%89%8B%E5%B7%A5%E5%85%B7%E7%AE%B1-%E5%A4%9A%E7%A7%8D%E5%AE%9E%E7%94%A8%E5%B7%A5%E5%85%B7%E8%81%9A%E5%90%88/id1570775953?uo=4",
      "order": 7,
      "siteUrl": "tbox/"
    },
    {
      "id": "jfqx",
      "isExample": false,
      "platforms": [
        "iPhone",
        "iPad"
      ],
      "ascLocales": [
        "zh-Hans"
      ],
      "accent": {
        "from": "#8b5cf6",
        "to": "#ec4899"
      },
      "locales": {
        "zh-Hans": {
          "name": "记分器 - 轻松记录各类体育比赛比分和时间",
          "tagline": "记录与管理各类体育赛事的比分和时间",
          "blurb": "",
          "highlights": []
        }
      },
      "appleId": "6803030011",
      "bundleId": "csjf.tfef.jfqx",
      "iconUrl": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/d9/03/70/d903707b-a983-adc7-5980-4b2123a86f67/AppIcon-0-1x_U007epad-0-1-85-220-0.png/512x512bb.jpg",
      "appStoreUrl": "https://apps.apple.com/cn/app/%E8%AE%B0%E5%88%86%E5%99%A8-%E8%BD%BB%E6%9D%BE%E8%AE%B0%E5%BD%95%E5%90%84%E7%B1%BB%E4%BD%93%E8%82%B2%E6%AF%94%E8%B5%9B%E6%AF%94%E5%88%86%E5%92%8C%E6%97%B6%E9%97%B4/id6803030011?uo=4",
      "order": 8,
      "siteUrl": "jfqx/"
    }
  ]
};
