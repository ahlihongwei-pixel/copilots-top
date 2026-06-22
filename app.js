// ===================================================
//  copilots.top — Bilingual App (EN / ZH)
//  i18n + Tool Data + All Interactions
// ===================================================

// ---------- i18n TRANSLATIONS ----------
const I18N = {
  en: {
    // Nav
    nav_categories: 'Categories', nav_tools: 'Tools',
    nav_agents: 'Agents', nav_mcp: 'MCP Servers',
    nav_ranking: 'Rankings', nav_submit: '+ Submit Tool',
    pillar_tools: 'AI Tools', pillar_agents: 'AI Agents', pillar_mcp: 'MCP Servers',
    // Hero
    hero_badge_pre: 'Updated weekly · ', hero_badge_suf: ' curated AI tools',
    hero_title_1: 'Find the Best', hero_title_2: 'AI Tools',
    hero_title_3: ', All in One Place',
    hero_desc: 'Covering AI writing, coding, image, video, and more —\nfind the right AI assistant for every task, fast.',
    // Search
    search_placeholder: 'Search AI tools, e.g. ChatGPT, Midjourney, Cursor...',
    search_btn: 'Search', search_hot: 'Trending:',
    // Stats
    stat_tools: 'Curated Tools', stat_cats: 'Categories',
    stat_update_num: 'Weekly', stat_update_label: 'Updated',
    // Categories
    cat_title: 'Browse by Category', cat_desc: 'Choose a use case to find the right AI tools',
    cat_all: '🌐 All', cat_chat: '💬 Chat AI', cat_writing: '✍️ AI Writing',
    cat_coding: '💻 AI Coding', cat_image: '🎨 AI Image', cat_video: '🎬 AI Video',
    cat_audio: '🎵 AI Audio', cat_search: '🔍 AI Search', cat_ppt: '📊 AI Slides',
    cat_efficiency: '⚡ Productivity', cat_translate: '🌏 Translation', cat_agent: '🤖 AI Agent',
    cat_dev: '💻 Dev Agents', cat_multi: '👥 Multi-Agent', cat_chatbots: '🤖 Chatbots',
    cat_creation: '🛠️ Agent Builders', cat_database: '🗄️ Databases', cat_api: '🌐 Web & APIs',
    cat_devops: '⚙️ Dev Tools', cat_productivity: '💼 Office & Tasks',
    // Scenes
    scene_title: 'Find by Use Case',
    scene_desc: 'Curated tool packs for different roles',
    scenes: [
      { icon: '✍️', name: 'Content Creators', desc: 'AI tools for writing, video, and social media', count: '12 tools', color: 'purple', cat: 'writing' },
      { icon: '💻', name: 'Developers', desc: 'AI coding assistants and dev tools', count: '8 tools', color: 'cyan', cat: 'coding' },
      { icon: '🎨', name: 'Designers', desc: 'AI image, video & creative tools', count: '10 tools', color: 'pink', cat: 'image' },
      { icon: '📊', name: 'Business & Marketing', desc: 'AI for productivity and marketing', count: '9 tools', color: 'green', cat: 'efficiency' },
      { icon: '🎓', name: 'Students', desc: 'Free AI tools for learning & research', count: '8 tools', color: 'chat' },
    ],
    // Tools section
    tools_all: 'All Tools', tool_visit: 'Visit →',
    filter_all: 'All', filter_free: 'Free', filter_freemium: 'Freemium',
    filter_paid: 'Paid', filter_cn: '🇨🇳 CN Available',
    sort_featured: 'Featured', sort_rating: 'By Rating',
    sort_name: 'By Name', sort_newest: 'Newest',
    load_more: 'Load More',
    // Ranking
    rank_title: '🔥 Weekly Top 10', rank_desc: 'Most visited AI tools this week',
    // Newsletter
    nl_title: 'Weekly AI Tools Digest',
    nl_desc: 'Get the latest AI tools and tips delivered to your inbox',
    nl_placeholder: 'Enter your email address',
    nl_btn: 'Subscribe Free', nl_privacy: '📧 Weekly digest, unsubscribe anytime',
    // Footer
    footer_desc: 'The #1 AI tools directory for discovering the best AI assistants worldwide.',
    footer_col1: 'Categories', footer_col2: 'About', footer_col3: 'Top Tools',
    footer_submit: 'Submit Tool', footer_advertise: 'Advertise',
    footer_contact: 'Contact', footer_privacy: 'Privacy Policy',
    footer_tagline: 'The #1 AI Tools Directory', footer_focus: 'Focused on AI tool discovery',
    // Submit modal
    submit_title: 'Submit an AI Tool', submit_desc: 'Found a great AI tool? Share it!',
    submit_name: 'Tool Name *', submit_url: 'Website URL *',
    submit_cat: 'Category *', submit_desc_label: 'Description *',
    submit_email: 'Your Email (optional)', submit_btn: 'Submit for Review',
    // Tool detail
    detail_features: 'Key Features', detail_visit: '🚀 Visit Website', detail_share: 'Share 🔗',
    detail_pricing: { free: 'Free', paid: 'Paid', freemium: 'Free + Paid' },
    detail_use_cases: 'Recommended Use Cases', detail_skills: 'Agent Skills',
    tab_overview: 'Overview 📄', tab_guide: 'Guide & Video 🎥', tab_ecosystem: 'Ecosystem Match 🔌',
    label_matched_mcp: 'Recommended MCP Servers', label_matched_skills: 'Matched Skills',
    label_walkthrough: 'Case Walkthrough',
    // Badges
    badge_labels: { free: 'Free', paid: 'Paid', freemium: 'Free+Paid', new: '🆕 New', hot: '🔥 Hot', cn: '🇨🇳 CN Available' },
    // Toast
    toast_copied: '🔗 Link copied!',
    toast_subscribed: '✅ Subscribed! Check your inbox.',
    toast_submitted: '✅ Submitted! We\'ll review within 3 days.',
    // Empty
    empty_title: 'No tools found', empty_desc: 'Try different keywords',
    // Tutorials
    tut_title: 'AI Academy',
    tut_desc: 'Trending video guides on AI tools, agents, and MCP servers',
    // Sync
    sync_status_idle: 'Auto-sync active',
    sync_status_synced: 'Database up to date',
    btn_sync: 'Sync Latest',
    sync_loading_title: 'Syncing AI Academy...',
    sync_step_1: 'Connecting to YouTube API...',
    sync_step_2: 'Fetching latest agent tutorials...',
    sync_step_3: 'Writing metadata to database...',
    toast_synced: 'AI Academy updated! 3 new videos added.',
    toast_already_synced: 'Database is already up to date.',
    playlist_title: 'Topic Playlist',
    part_label: 'Part',
    // Page meta
    meta_title: 'Copilots.top — The #1 AI Tools Directory',
    meta_desc: 'Discover, compare and use the use the best AI tools worldwide. 130+ curated AI tools across writing, coding, image, video and more.',
    // Sale Page & Form
    sale_banner_tag: 'DOMAIN PORTFOLIO FOR SALE',
    sale_banner_text: '🔥 Premium Domain Portfolio (imcopilot.com, copilots.cc, copilots.top) & Ready Portal For Sale! Click for details →',
    nav_buy_site: '💎 Buy Site',
    sale_modal_title: 'AI Domain Portfolio & Site Package For Sale',
    sale_modal_subtitle: 'Acquire three premium domains (imcopilot.com, copilots.cc, copilots.top) and the turnkey bilingual directory system.',
    sale_benefits_title: 'Why This AI Asset Package?',
    benefit_1_title: 'Premium Domain Bundle',
    benefit_1_desc: 'Get three high-value AI agent & copilot brand domains: imcopilot.com (global premium brand), copilots.cc (community-focused), and copilots.top (this active portal). Highly memorable, SEO-friendly, and brandable.',
    benefit_2_title: 'Turnkey Bilingual Directory',
    benefit_2_desc: 'Complete responsive frontend source code (EN/ZH), high speed, clean code, SEO semantic structures.',
    benefit_3_title: 'Integrated Dynamic Features',
    benefit_3_desc: 'Fully working AI Academy synchronizer, weekly rankings board, newsletter modules and robust i18n switcher.',
    sale_assets_title: 'Included Assets Checklist',
    asset_1: 'Domain "imcopilot.com" ownership transfer',
    asset_2: 'Domain "copilots.cc" ownership transfer',
    asset_3: 'Domain "copilots.top" ownership transfer',
    asset_4: 'Complete HTML5/CSS3/Vanilla JS source code',
    contact_title: 'Direct Contact Owner',
    contact_email: 'Send Email',
    contact_telegram: 'Telegram Direct',
    contact_wechat: 'WeChat Contact',
    contact_wechat_hover: 'Hover for QR Code',
    wechat_qr_tip: 'Scan to connect on WeChat',
    telegram_qr_tip: 'Scan to connect on Telegram',
    contact_x: 'X (Twitter)',
    offer_form_title: 'Make an Online Offer',
    offer_name: 'Your Name *',
    offer_email: 'Your Contact Email *',
    offer_price: 'Offer Price (USD) *',
    offer_message: 'Message / Questions (optional)',
    offer_submit_btn: 'Submit Offer',
    toast_offer_submitted: '✅ Offer submitted successfully! Owner will contact you via email shortly.',
  },
  zh: {
    // Nav
    nav_categories: '分类', nav_tools: '工具库',
    nav_agents: '智能体', nav_mcp: 'MCP服务',
    nav_ranking: '热榜', nav_submit: '+ 提交工具',
    pillar_tools: 'AI 工具', pillar_agents: 'AI 智能体', pillar_mcp: 'MCP 服务',
    // Hero
    hero_badge_pre: '每周更新 · 已收录 ', hero_badge_suf: ' 款精选AI工具',
    hero_title_1: '发现最好用的', hero_title_2: 'AI 工具',
    hero_title_3: '，一站搞定',
    hero_desc: '涵盖AI写作、编程、绘图、视频、效率等全场景，\n帮你快速找到最适合的AI助手，告别工具选择困难症。',
    // Search
    search_placeholder: '搜索AI工具，例如：ChatGPT、Midjourney、Cursor...',
    search_btn: '搜索', search_hot: '热门搜索：',
    // Stats
    stat_tools: '精选工具', stat_cats: '工具分类',
    stat_update_num: '每周', stat_update_label: '持续更新',
    // Categories
    cat_title: '按分类找工具', cat_desc: '选择你的使用场景，快速找到最适合的助手',
    cat_all: '🌐 全部', cat_chat: '💬 对话 AI', cat_writing: '✍️ AI 写作',
    cat_coding: '💻 AI 编程', cat_image: '🎨 AI 绘图', cat_video: '🎬 AI 视频',
    cat_audio: '🎵 AI 音频', cat_search: '🔍 AI 搜索', cat_ppt: '📊 AI 演示',
    cat_efficiency: '⚡ AI 效率', cat_translate: '🌏 AI 翻译', cat_agent: '🤖 AI Agent',
    cat_dev: '💻 编程智能体', cat_multi: '👥 多智能体协同', cat_chatbots: '🤖 对话智能体',
    cat_creation: '🛠️ 智能体构建', cat_database: '🗄️ 数据库存储', cat_api: '🌐 网络与 API',
    cat_devops: '⚙️ 开发与系统', cat_productivity: '💼 办公与协同',
    // Scenes
    scene_title: '按职业找工具',
    scene_desc: '为不同角色精选的AI工具包',
    scenes: [
      { icon: '✍️', name: '内容创作者', desc: '写作、视频、自媒体必备AI工具', count: '12款工具', color: 'purple', cat: 'writing' },
      { icon: '💻', name: '程序员', desc: 'AI编程助手和开发效率工具', count: '8款工具', color: 'cyan', cat: 'coding' },
      { icon: '🎨', name: '设计师', desc: 'AI绘图、视频和创意设计工具', count: '10款工具', color: 'pink', cat: 'image' },
      { icon: '📊', name: '职场人士', desc: '提升工作效率的AI工具', count: '9款工具', color: 'green', cat: 'efficiency' },
      { icon: '🎓', name: '学生党', desc: '免费好用的学习和研究AI工具', count: '8款工具', color: 'chat' },
    ],
    // Tools section
    tools_all: '全部工具', tool_visit: '访问 →',
    filter_all: '全部', filter_free: '免费', filter_freemium: '免费+付费',
    filter_paid: '付费', filter_cn: '🇨🇳 国内可用',
    sort_featured: '精选排序', sort_rating: '按评分', sort_name: '按名称', sort_newest: '最新收录',
    load_more: '加载更多工具',
    // Ranking
    rank_title: '🔥 本周热榜', rank_desc: '用户访问最多的AI工具 TOP 10',
    // Newsletter
    nl_title: '每周AI工具精选推送',
    nl_desc: '订阅我们，第一时间获取最新AI工具资讯和使用技巧',
    nl_placeholder: '输入你的邮箱地址',
    nl_btn: '免费订阅', nl_privacy: '📧 每周一期，随时可取消，不发垃圾邮件',
    // Footer
    footer_desc: '全球AI工具中文导航第一站，帮你发现最好用的AI助手。',
    footer_col1: '工具分类', footer_col2: '关于我们', footer_col3: '热门工具',
    footer_submit: '提交工具', footer_advertise: '广告合作',
    footer_contact: '联系我们', footer_privacy: '隐私政策',
    footer_tagline: '全球AI工具中文导航第一站', footer_focus: '专注AI工具发现与分享',
    // Submit modal
    submit_title: '提交 AI 工具', submit_desc: '发现好用的AI工具？分享给大家吧！',
    submit_name: '工具名称 *', submit_url: '官网链接 *',
    submit_cat: '工具分类 *', submit_desc_label: '工具介绍 *',
    submit_email: '你的邮箱（可选）', submit_btn: '提交审核',
    // Tool detail
    detail_features: '核心功能', detail_visit: '🚀 访问官网', detail_share: '分享 🔗',
    detail_pricing: { free: '免费', paid: '付费', freemium: '免费+付费' },
    detail_use_cases: '推荐使用场景', detail_skills: '智能体技能',
    tab_overview: '概览 📄', tab_guide: '使用指南 🎥', tab_ecosystem: '生态搭配 🔌',
    label_matched_mcp: '推荐配套 MCP 服务', label_matched_skills: '适配技能',
    label_walkthrough: '实际案例讲解',
    // Badges
    badge_labels: { free: '免费', paid: '付费', freemium: '免费+付费', new: '🆕 新上线', hot: '🔥 热门', cn: '🇨🇳 国内可用' },
    // Toast
    toast_copied: '🔗 链接已复制！',
    toast_subscribed: '✅ 订阅成功！感谢你的关注。',
    toast_submitted: '✅ 提交成功！我们会在3个工作日内审核。',
    // Empty
    empty_title: '没有找到相关工具', empty_desc: '换个关键词试试吧',
    // Tutorials
    tut_title: 'AI 学院',
    tut_desc: '精选热门视频，手把手教你如何使用 AI 工具、智能体与 MCP 服务',
    // Sync
    sync_status_idle: '自动同步已激活',
    sync_status_synced: '数据库已是最新',
    btn_sync: '同步最新',
    sync_loading_title: '正在同步 AI 学院...',
    sync_step_1: '正在连接 YouTube API 接口...',
    sync_step_2: '正在拉取最新 Agent 教程...',
    sync_step_3: '正在写入数据至本地数据库...',
    toast_synced: 'AI 学院同步成功！已新增 3 个专题视频。',
    toast_already_synced: '本地数据库已是最新，无需同步。',
    playlist_title: '专题选集',
    part_label: '第',
    // Page meta
    meta_title: 'Copilots.top — 全球AI工具中文导航第一站',
    meta_desc: '发现、对比、使用全球最好的AI工具。涵盖AI写作、AI编程、AI绘图、AI视频等130+款精选工具。',
    // Sale Page & Form
    sale_banner_tag: '域名资产包出售',
    sale_banner_text: '🔥 顶级 AI 域名资产包与本站双语源码 (imcopilot.com, copilots.cc, copilots.top) 正在打包出售！点此查看详情 →',
    nav_buy_site: '💎 购买本站',
    sale_modal_title: 'AI 域名资产包与本站全套源码打包出售',
    sale_modal_subtitle: '一键获取 imcopilot.com、copilots.cc、copilots.top 三个 AI 时代顶级垂直域名，以及成熟的双语导航门户系统。',
    sale_benefits_title: 'AI 资产包价值分析',
    benefit_1_title: '顶级 AI 垂直行业域名包',
    benefit_1_desc: '包含三个紧扣 AI Copilots & Agents 时代风口的极品域名：imcopilot.com (国际化主打品牌)、copilots.cc (智能体社区/生态) 和 copilots.top (本站运行域名)。极具辨识度与搜索引擎收录潜力。',
    benefit_2_title: '成熟的双语导航框架',
    benefit_2_desc: '完整响应式中英双语前端源码，免数据库静态部署，加载极速，极致SEO语义化。',
    benefit_3_title: '丰富的交互生态系统',
    benefit_3_desc: '内置 AI 学院视频播放列表、热榜排行、周报订阅模块，以及一键异步数据同步更新机制。',
    sale_assets_title: '交割资产清单',
    asset_1: '“imcopilot.com” 极品域名所有权安全转移',
    asset_2: '“copilots.cc” 极品域名所有权安全转移',
    asset_3: '“copilots.top” 极品域名所有权安全转移',
    asset_4: '本站全套响应式前端网页源码 (HTML/CSS/JS)',
    contact_title: '即时取得联系',
    contact_email: '发送电子邮件',
    contact_telegram: 'Telegram 直达',
    contact_wechat: '微信联系',
    contact_wechat_hover: '鼠标悬停显示二维码',
    wechat_qr_tip: '微信扫一扫，添加好友洽谈',
    telegram_qr_tip: '电报扫一扫，添加好友洽谈',
    contact_x: 'X (Twitter)',
    offer_form_title: '在线提交意向报价',
    offer_name: '您的姓名 *',
    offer_email: '您的联系邮箱 *',
    offer_price: '意向报价 (美金 USD) *',
    offer_message: '留言备注 / 问题提问 (可选)',
    offer_submit_btn: '提交意向报价',
    toast_offer_submitted: '✅ 意向报价提交成功！站长会尽快通过邮箱与您联系。',
  }
};

// ---------- TOOL DATA ----------
const PILLAR_CATEGORIES = {
  tool: [
    { id: 'all', key: 'cat_all' }, { id: 'chat', key: 'cat_chat' },
    { id: 'writing', key: 'cat_writing' }, { id: 'coding', key: 'cat_coding' },
    { id: 'image', key: 'cat_image' }, { id: 'video', key: 'cat_video' },
    { id: 'audio', key: 'cat_audio' }, { id: 'search', key: 'cat_search' },
    { id: 'ppt', key: 'cat_ppt' }, { id: 'efficiency', key: 'cat_efficiency' },
    { id: 'translate', key: 'cat_translate' }
  ],
  agent: [
    { id: 'all', key: 'cat_all' },
    { id: 'dev', key: 'cat_dev' },
    { id: 'multi', key: 'cat_multi' },
    { id: 'chatbots', key: 'cat_chatbots' },
    { id: 'creation', key: 'cat_creation' }
  ],
  mcp: [
    { id: 'all', key: 'cat_all' },
    { id: 'database', key: 'cat_database' },
    { id: 'api', key: 'cat_api' },
    { id: 'devops', key: 'cat_devops' },
    { id: 'productivity', key: 'cat_productivity' }
  ]
};

const TOOLS = [
  // --- CHAT ---
  { id:1, name:'ChatGPT', cat:'chat', emoji:'💬', domain:'openai.com',
    en:'The world\'s most popular AI assistant. Powered by GPT-4o, it handles text, images, code, and more. The gold standard for conversational AI.',
    zh:'全球最知名AI对话助手，GPT-4o驱动，支持文字、图片、代码等多种输入，几乎无所不能。',
    pricing:'freemium', url:'https://chat.openai.com', rating:4.9, reviews:12834,
    badges:['hot','freemium'], cn:false, featured:true,
    features_en:['Web browsing & real-time info','Image recognition & generation','Code writing & debugging','Rich plugin ecosystem','Voice conversation mode'],
    features_zh:['支持联网搜索','图像识别与生成','代码调试与编写','多语言对话','插件生态丰富'] },

  { id:2, name:'Claude', cat:'chat', emoji:'🧠', domain:'claude.ai',
    en:'By Anthropic. Exceptional at long-form content, analysis, and coding. Famous for 200K token context window and safety-first design.',
    zh:'Anthropic出品，以长文处理和安全性著称，支持20万token上下文，写作和分析能力极强。',
    pricing:'freemium', url:'https://claude.ai', rating:4.8, reviews:8921,
    badges:['hot','freemium'], cn:false, featured:true,
    features_en:['200K token context window','Superior long-form writing','Code analysis & generation','Document upload & analysis','Safety-focused AI'],
    features_zh:['20万token超长上下文','代码分析与生成','文档总结与翻译','安全无害输出','支持文件上传'] },

  { id:3, name:'Gemini', cat:'chat', emoji:'✨', domain:'gemini.google.com',
    en:'Google DeepMind\'s flagship AI. Natively multimodal, deeply integrated with Google services. Excellent for search, docs, and real-time info.',
    zh:'Google DeepMind出品，原生多模态，深度集成Google全套服务，搜索、文档联动体验优秀。',
    pricing:'freemium', url:'https://gemini.google.com', rating:4.7, reviews:6543,
    badges:['freemium','new'], cn:false, featured:true,
    features_en:['Native multimodal understanding','Google Workspace integration','Real-time web search','Video & image analysis','Free Gemini Pro tier'],
    features_zh:['原生多模态理解','Google服务深度集成','实时联网搜索','支持图像视频分析','免费Gemini Pro'] },

  { id:4, name:'Kimi', cat:'chat', emoji:'🌙', domain:'kimi.moonshot.cn',
    en:'By Moonshot AI. Supports 2M token context — the longest available. Outstanding Chinese language support with free access in China.',
    zh:'月之暗面出品，国内顶级AI助手，支持200万token上下文，中文理解极强，支持上传各种文件。',
    pricing:'free', url:'https://kimi.moonshot.cn', rating:4.7, reviews:5230,
    badges:['free','cn','hot'], cn:true, featured:true,
    features_en:['2M token context (world\'s longest)','Free access in China','PDF & document parsing','Excellent Chinese & English','Math & coding capability'],
    features_zh:['200万token超长上下文','国内免费使用','支持PDF/文档解析','中英文双语优秀','代码与数学能力强'] },

  { id:5, name:'文心一言', cat:'chat', emoji:'🌊', domain:'yiyan.baidu.com',
    en:'Baidu\'s AI assistant. Deep Chinese language understanding, integrated with Baidu Search for real-time info. Supports text+image creation.',
    zh:'百度出品的AI助手，深度中文理解，集成百度搜索实时信息，支持文图混合创作。',
    pricing:'free', url:'https://yiyan.baidu.com', rating:4.5, reviews:7890,
    badges:['free','cn'], cn:true, featured:false,
    features_en:['Free access in China','Real-time Baidu Search integration','Text + image creation','Excellent Chinese language','Baidu ecosystem integration'],
    features_zh:['国内免费使用','实时联网搜索','图文混合创作','中文语境理解极强','百度生态集成'] },

  { id:6, name:'通义千问', cat:'chat', emoji:'🔮', domain:'tongyi.aliyun.com',
    en:'By Alibaba Cloud (Qwen). Strong coding, document analysis, and role-play. Generous free tier and excellent Chinese language performance.',
    zh:'阿里云出品，支持角色扮演、长文档分析、代码生成，免费额度充裕，中文体验出色。',
    pricing:'free', url:'https://tongyi.aliyun.com', rating:4.5, reviews:5678,
    badges:['free','cn'], cn:true, featured:false,
    features_en:['Free access in China','Role-play & creative modes','Long document analysis','Code generation & debugging','Multiple professional modes'],
    features_zh:['国内免费使用','角色扮演模式','长文档分析','代码生成调试','多种专业模式'] },

  // --- SEARCH ---
  { id:7, name:'Perplexity AI', cat:'search', emoji:'🔭', domain:'perplexity.ai',
    en:'AI-powered search engine that gives cited, real-time answers. Say goodbye to traditional search. Best for quick, reliable research.',
    zh:'基于AI的新一代搜索引擎，回答实时、有来源引用，告别传统搜索。适合快速获取可靠信息。',
    pricing:'freemium', url:'https://perplexity.ai', rating:4.8, reviews:4532,
    badges:['hot','freemium'], cn:false, featured:true,
    features_en:['Real-time web search with citations','Multi-turn conversational search','Academic paper search','File upload & analysis','Pro with GPT-4 & Claude'],
    features_zh:['实时联网搜索','答案有来源引用','多轮追问对话','学术文献搜索','支持文件上传分析'] },

  // --- CODING ---
  { id:8, name:'Cursor', cat:'coding', emoji:'⌨️', domain:'cursor.com',
    en:'The most powerful AI code editor. Understands your entire codebase. Composer mode generates whole features at once. Built-in Claude & GPT.',
    zh:'最强AI编程编辑器，深度集成Claude/GPT，支持代码库级别理解，Composer模式可一键生成整个功能。',
    pricing:'freemium', url:'https://cursor.com', rating:4.9, reviews:9876,
    badges:['hot','freemium'], cn:false, featured:true,
    features_en:['Codebase-level AI understanding','Tab autocomplete','Composer multi-file generation','All major languages supported','Built-in terminal & debugger'],
    features_zh:['代码库级别AI理解','Tab智能补全','Composer多文件生成','支持所有主流语言','内置终端与调试'] },

  { id:9, name:'GitHub Copilot', cat:'coding', emoji:'🐙', domain:'github.com',
    en:'GitHub × OpenAI. The industry standard AI coding assistant. Real-time code completion in VS Code, JetBrains, and more.',
    zh:'GitHub × OpenAI联合出品，嵌入VS Code等主流编辑器，实时代码补全，企业使用最广泛。',
    pricing:'paid', url:'https://github.com/features/copilot', rating:4.7, reviews:15678,
    badges:['paid','hot'], cn:false, featured:true,
    features_en:['VS Code & JetBrains plugins','Real-time smart completion','Function-level code generation','Code explanation & comments','Unit test generation'],
    features_zh:['VS Code/JetBrains集成','实时智能补全','函数级代码生成','代码解释与注释','单元测试生成'] },

  { id:10, name:'Codeium', cat:'coding', emoji:'🌊', domain:'codeium.com',
    en:'The free alternative to GitHub Copilot. Supports 70+ languages and all major IDEs. Completely free for individual developers.',
    zh:'GitHub Copilot的免费替代品，支持70+种编程语言，插件支持主流IDE，个人使用完全免费。',
    pricing:'free', url:'https://codeium.com', rating:4.6, reviews:4321,
    badges:['free','new'], cn:false, featured:false,
    features_en:['Completely free for individuals','70+ programming languages','All major IDE plugins','Real-time code completion','Codebase search'],
    features_zh:['个人完全免费','70+编程语言支持','主流IDE插件','实时代码补全','代码搜索功能'] },

  { id:11, name:'Windsurf', cat:'coding', emoji:'🏄', domain:'windsurf.com',
    en:'AI IDE by Codeium. Flow mode deeply understands your entire codebase context. Competitive with Cursor. Generous free tier.',
    zh:'Codeium团队出品的AI编程IDE，Flow模式深度理解代码上下文，与Cursor正面竞争，免费可用。',
    pricing:'freemium', url:'https://codeium.com/windsurf', rating:4.7, reviews:3456,
    badges:['freemium','new'], cn:false, featured:false,
    features_en:['Flow deep context understanding','Multi-file collaborative editing','CLI integration','Live preview','Large codebase support'],
    features_zh:['Flow深度上下文理解','多文件协同编辑','命令行集成','实时预览','支持大型代码库'] },

  // --- IMAGE ---
  { id:12, name:'Midjourney', cat:'image', emoji:'🎨', domain:'midjourney.com',
    en:'The world\'s top AI image generator. Stunning quality, endless styles. Used by designers and creatives worldwide. Via Discord.',
    zh:'全球最顶级AI绘图工具，画质惊艳，风格多样，Discord平台使用，是设计师和创作者的首选。',
    pricing:'paid', url:'https://midjourney.com', rating:4.9, reviews:23456,
    badges:['paid','hot'], cn:false, featured:true,
    features_en:['Ultra-high quality output','Extensive style library','Precise prompt understanding','Variation & upscaling','V6 latest model'],
    features_zh:['超高画质出图','风格极其多样','精准的提示词理解','图片变体与放大','V6最新模型'] },

  { id:13, name:'DALL-E 3', cat:'image', emoji:'🖼️', domain:'openai.com',
    en:'OpenAI\'s image AI, accessible via ChatGPT. Exceptional text-to-image accuracy. Supports prompts in any language including Chinese.',
    zh:'OpenAI出品，可通过ChatGPT直接使用，文字理解能力超强，能精准按描述生成图像，支持中文提示词。',
    pricing:'freemium', url:'https://openai.com/dall-e-3', rating:4.7, reviews:8765,
    badges:['freemium','hot'], cn:false, featured:false,
    features_en:['Chinese prompt support','Text rendering in images','High-accuracy image generation','Multiple styles','Access via ChatGPT'],
    features_zh:['中文提示词支持','文字嵌入图像','高精度描述还原','多种风格','通过ChatGPT使用'] },

  { id:14, name:'Stable Diffusion', cat:'image', emoji:'🌌', domain:'stability.ai',
    en:'Open-source AI image generation. Local deployment possible. Massive community models and LoRAs. Completely free and fully customizable.',
    zh:'开源的AI图像生成模型，可本地部署，拥有海量社区模型和LoRA，完全免费，定制性最强。',
    pricing:'free', url:'https://stability.ai', github:'https://github.com/Stability-AI/Generative-Models', rating:4.6, reviews:18765,
    badges:['free','hot'], cn:false, featured:false,
    features_en:['Completely open source & free','Local deployment available','Massive community models','LoRA style customization','ComfyUI workflow support'],
    features_zh:['完全开源免费','本地部署可用','海量社区模型','LoRA风格定制','ComfyUI工作流'] },

  { id:15, name:'Ideogram', cat:'image', emoji:'🔤', domain:'ideogram.ai',
    en:'Best-in-class text rendering in AI images. Perfect for posters, logos, and brand design. Clean text inside generated images.',
    zh:'文字渲染能力最强的AI绘图工具，能在图像中精准生成清晰的文字，适合做海报、Logo、品牌设计。',
    pricing:'freemium', url:'https://ideogram.ai', rating:4.7, reviews:3456,
    badges:['freemium','new'], cn:false, featured:false,
    features_en:['Best text-in-image generation','Poster & logo design','Brand visual design','Free tier available','High-resolution output'],
    features_zh:['图像内文字生成极强','海报Logo设计','品牌视觉设计','免费额度可用','高分辨率输出'] },

  { id:16, name:'即梦 AI', cat:'image', emoji:'🌅', domain:'jimeng.jianying.com',
    en:'ByteDance\'s AI image tool. Free access in China. Supports img2img and character consistency. Rich style templates.',
    zh:'字节跳动出品，中文AI绘图工具，国内直接访问，支持图生图、人物一致性，绘图风格丰富。',
    pricing:'free', url:'https://jimeng.jianying.com', rating:4.6, reviews:6789,
    badges:['free','cn','new'], cn:true, featured:false,
    features_en:['Free access in China','Character consistency generation','Image-to-image feature','Rich style templates','Commercial license available'],
    features_zh:['国内免费使用','人物一致性生成','图生图功能','丰富风格模板','商业版权可用'] },

  // --- VIDEO ---
  { id:17, name:'Runway', cat:'video', emoji:'🎬', domain:'runwayml.com',
    en:'Professional AI video generation and editing. Gen-3 model produces stunning results. Used by Hollywood directors. Text and image to video.',
    zh:'专业级AI视频生成与编辑平台，Gen-3模型效果惊艳，支持文转视频、图转视频，好莱坞导演在用。',
    pricing:'freemium', url:'https://runwayml.com', rating:4.8, reviews:7654,
    badges:['freemium','hot'], cn:false, featured:true,
    features_en:['Text/image to video','Gen-3 latest model','Professional video editing','Style consistency','Commercial license'],
    features_zh:['文字/图片转视频','Gen-3最新模型','专业视频编辑工具','风格一致性保持','商业授权可用'] },

  { id:18, name:'可灵 AI', cat:'video', emoji:'🎥', domain:'klingai.com',
    en:'Kuaishou\'s AI video generation. Free access in China. Outstanding text-to-video quality with high-def long video support.',
    zh:'快手出品的AI视频生成工具，国内使用方便，文转视频效果出色，支持高清长视频生成。',
    pricing:'freemium', url:'https://klingai.com', rating:4.7, reviews:5432,
    badges:['freemium','cn','hot'], cn:true, featured:false,
    features_en:['Free access in China','HD video generation','Up to 3-minute videos','Image to video','Natural character motion'],
    features_zh:['国内可直接使用','高清视频生成','最长3分钟视频','图转视频','人物动作自然'] },

  { id:19, name:'PixVerse', cat:'video', emoji:'🎞️', domain:'pixverse.ai',
    en:'Generous free tier AI video generation. Quality close to Runway. Supports Chinese prompts. Great for daily content creation.',
    zh:'免费额度最多的AI视频生成工具，效果接近Runway，适合创作者日常使用，支持中文提示词。',
    pricing:'freemium', url:'https://pixverse.ai', rating:4.6, reviews:3210,
    badges:['freemium','new'], cn:false, featured:false,
    features_en:['Generous free credits','Chinese prompt support','Multiple video styles','Character consistency','1080P HD output'],
    features_zh:['免费额度充裕','中文提示词支持','多种视频风格','角色一致性','1080P高清输出'] },

  // --- WRITING ---
  { id:20, name:'Jasper', cat:'writing', emoji:'✍️', domain:'jasper.ai',
    en:'The enterprise AI writing platform. 50+ marketing templates, brand voice training, and SEO-optimized content generation.',
    zh:'专注营销内容的AI写作工具，内置50+营销模板，支持品牌声音训练，企业级使用首选。',
    pricing:'paid', url:'https://jasper.ai', rating:4.6, reviews:8932,
    badges:['paid','hot'], cn:false, featured:false,
    features_en:['50+ marketing templates','Brand voice customization','SEO-optimized writing','Multi-language support','Team collaboration'],
    features_zh:['50+营销内容模板','品牌声音定制','SEO优化写作','多语言支持','团队协作功能'] },

  { id:21, name:'秘塔写作猫', cat:'writing', emoji:'🐱', domain:'xiezuocat.com',
    en:'Chinese AI writing assistant. Excellent for AI polishing, paraphrasing, and rewriting. Best-in-class Chinese writing experience.',
    zh:'国产AI写作助手，支持多种文体创作，AI润色、降重、改写功能强大，中文写作体验极佳。',
    pricing:'freemium', url:'https://xiezuocat.com', rating:4.5, reviews:6789,
    badges:['freemium','cn'], cn:true, featured:false,
    features_en:['AI text polishing','Thesis paraphrasing & rewriting','Multi-format writing','Chinese grammar checking','Smart auto-complete'],
    features_zh:['AI智能润色','论文降重改写','多文体创作','中文语法检查','智能续写'] },

  // --- PPT ---
  { id:22, name:'Gamma', cat:'ppt', emoji:'📊', domain:'gamma.app',
    en:'Generate beautiful presentations, docs, and webpages from a single prompt. AI handles design and layout. Say goodbye to blank slide syndrome.',
    zh:'一句话生成精美PPT、文档和网页，AI自动配图排版，设计感超强，告别对着PPT发愁。',
    pricing:'freemium', url:'https://gamma.app', rating:4.8, reviews:9876,
    badges:['freemium','hot'], cn:false, featured:true,
    features_en:['One-prompt presentation generation','AI auto layout & images','Beautiful design templates','Export to PPT/PDF','Web-based sharing'],
    features_zh:['一句话生成PPT','AI自动排版配图','精美设计模板','支持导出PPT/PDF','网页版分享'] },

  { id:23, name:'讯飞智文', cat:'ppt', emoji:'📝', domain:'xfyun.cn',
    en:'iFlytek\'s AI presentation tool. Excellent Chinese content generation. Automatically converts long documents into slides.',
    zh:'科大讯飞出品，国内AI PPT生成工具，中文内容生成质量高，支持长文档自动生成PPT。',
    pricing:'freemium', url:'https://zhiwen.xfyun.cn', rating:4.5, reviews:4321,
    badges:['freemium','cn'], cn:true, featured:false,
    features_en:['Long document to PPT','Free access in China','Multiple beautiful templates','Optimized for Chinese','One-click PPT export'],
    features_zh:['长文档转PPT','国内直接使用','多种精美模板','中文优化','一键导出PPT'] },

  // --- AUDIO ---
  { id:24, name:'ElevenLabs', cat:'audio', emoji:'🎙️', domain:'elevenlabs.io',
    en:'The world\'s most realistic AI voice synthesis. Voice cloning, 29 languages, emotion control. Essential for podcasters and creators.',
    zh:'全球最逼真语音合成工具，支持声音克隆，多语言配音，Podcast创作者和内容创作者必备。',
    pricing:'freemium', url:'https://elevenlabs.io', rating:4.8, reviews:7890,
    badges:['freemium','hot'], cn:false, featured:true,
    features_en:['Voice cloning & synthesis','29 languages support','Emotion control','Text-to-speech & speech-to-speech','High fidelity audio output'],
    features_zh:['声音克隆与合成','支持29种语言','情感控制','文本转语音与语音转语音','高保真音频输出'] },

  { id:25, name:'Suno AI', cat:'audio', emoji:'🎵', domain:'suno.com',
    en:'The leading AI music generator. Create full songs with lyrics, vocals, and instrumentation from a simple text prompt.',
    zh:'顶尖的 AI 音乐生成器。只需输入文本，即可生成包含歌词、人声和伴奏的完整歌曲。',
    pricing:'freemium', url:'https://suno.com', rating:4.9, reviews:8912,
    badges:['freemium','hot'], cn:false, featured:true,
    features_en:['Generate full songs with vocals','Lyrics & music style prompt','V3/V4 high-quality models','Instrumental mode option','Commercial use for Pro'],
    features_zh:['生成含人声的完整歌曲','歌词与音乐风格提示词','V3/V4高品质模型','纯器乐模式','专业版支持商业用途'] },

  { id:26, name:'Notion AI', cat:'efficiency', emoji:'📓', domain:'notion.so',
    en:'AI assistant integrated directly into Notion. Help you write, edit, summarize, brainstorm, and answer questions within your workspace.',
    zh:'集成在 Notion 中的 AI 助手。帮助你在工作区内进行写作、编辑、总结、头脑风暴和问答。',
    pricing:'paid', url:'https://www.notion.so/product/ai', rating:4.7, reviews:6540,
    badges:['paid'], cn:false, featured:false,
    features_en:['In-page writing assistance','Document summarization','Brainstorming & outlining','Translation & grammar check','Q&A based on workspace docs'],
    features_zh:['页面内写作辅助','文档一键总结','头脑风暴与大纲生成','翻译与语法检查','基于工作区文档的问答'] },

  { id:27, name:'通义听悟', cat:'efficiency', emoji:'🎧', domain:'tingwu.aliyun.com',
    en:'Alibaba\'s AI audio/video transcription and analysis tool. Converts speech to text and automatically generates summaries and action items.',
    zh:'阿里云推出的音视频会议AI助手，支持高精度音视频转文字，自动生成会议纪要和待办事项。',
    pricing:'free', url:'https://tingwu.aliyun.com', rating:4.6, reviews:3412,
    badges:['free','cn'], cn:true, featured:false,
    features_en:['Audio & video transcription','Auto meeting minutes','Industry-best Chinese STT','Multi-speaker identification','Completely free'],
    features_zh:['音视频转文字','会议纪要自动生成','中文识别准确率高','多人分角色识别','完全免费使用'] },

  { id:28, name:'Monica', cat:'efficiency', emoji:'🤩', domain:'monica.im',
    en:'All-in-one AI browser extension. Integrates ChatGPT & Claude. Web summary, AI search, writing assistant — all in your browser.',
    zh:'全能AI浏览器助手，集成ChatGPT/Claude，支持网页总结、AI搜索、写作助手，全平台使用。',
    pricing:'freemium', url:'https://monica.im', rating:4.7, reviews:4321,
    badges:['freemium'], cn:false, featured:false,
    features_en:['Browser extension format','Quick web page summarization','Enhanced AI search','Email writing assistance','Multi-model switching'],
    features_zh:['浏览器插件形式','网页内容快速总结','AI搜索增强','邮件写作辅助','多模型切换'] },

  // --- TRANSLATE ---
  { id:29, name:'DeepL', cat:'translate', emoji:'🌐', domain:'deepl.com',
    en:'The most accurate AI translation tool. Professional document translation quality rivaling human translators. Supports 31 languages.',
    zh:'全球公认最准确的AI翻译工具，专业文档翻译质量堪比人工，支持31种语言，企业首选。',
    pricing:'freemium', url:'https://deepl.com', rating:4.9, reviews:15678,
    badges:['freemium','hot'], cn:false, featured:true,
    features_en:['Professional translation quality','Direct document translation','31 language support','Custom glossaries','API integration available'],
    features_zh:['专业级翻译质量','文档直接翻译','31种语言支持','术语库定制','API可接入'] },

  // --- AGENT ---
  { id:30, name:'Manus AI', cat:'dev', emoji:'🤖', domain:'manus.im', type:'agent',
    en:'The first true general AI Agent. Autonomously browses the web, writes code, analyzes data, and completes complex multi-step tasks.',
    zh:'首个真正意义上的通用AI Agent，可自主浏览网页、写代码、分析数据、完成复杂任务，无需人工干预。',
    pricing:'freemium', url:'https://manus.im', rating:4.7, reviews:3456,
    badges:['freemium','new','hot'], cn:false, featured:true,
    features_en:['Autonomous task planning','Browser operation capability','Code writing & execution','Data analysis & reports','Complex multi-step tasks'],
    features_zh:['自主任务规划执行','浏览器操作能力','代码编写与运行','数据分析报告','多步骤复杂任务'],
    use_cases_en:['Market research analysis','Automated web scraping','Form filling & booking'],
    use_cases_zh:['行业竞品调研分析','自动化网页数据采集','在线表单自动填表与订票'],
    skills_en:['Autonomous web browsing','Python code execution','PDF & Excel report generation'],
    skills_zh:['自主网页浏览器操作','Python 代码编写与执行','PDF 与 Excel 报告生成'],
    walkthrough_en:['Define a research topic (e.g. competitor tools).', 'Autonomous web navigation to compile details.', 'Analyze raw data and generate formatted reports.'],
    walkthrough_zh:['设定研究课题（例如：行业竞品分析）。', '自主开启多标签页浏览，爬取分析数据。', '自动整合数据并输出格式化图表报告。'],
    matched_mcp:[34],
    youtube_id: 'AIVnZT5FWcs' },

  { id:31, name:'Devin', cat:'dev', emoji:'🤖', domain:'cognition.ai', type:'agent',
    en:'The world\'s first fully autonomous AI software engineer. Capable of coding, debugging, and building apps independently.',
    zh:'世界上第一个完全自主的 AI 软件工程师，能够独立编写代码、调试和构建应用程序。',
    pricing:'paid', url:'https://cognition.ai', rating:4.8, reviews:1450,
    badges:['new','paid'], cn:false, featured:true,
    features_en:['Autonomous coding & debugging','Terminal & browser access','Independent app deployment'],
    features_zh:['自主编码与调试','访问终端与浏览器','独立部署应用程序'],
    use_cases_en:['Legacy library migrations','End-to-end web app deployment','Automated bug resolution from issues'],
    use_cases_zh:['老旧代码库版本迁移','端到端 Web 应用独立开发部署','基于 Issue 的自动缺陷修复'],
    skills_en:['Isolated VM workspace control','Full-stack file editing','Integrated browser & shell testing'],
    skills_zh:['独立虚拟机沙盒控制','全栈多文件读写编辑','集成式浏览器与 Shell 自动化测试'],
    walkthrough_en:['Ingest issue tickets from Jira/Linear.', 'Spin up a sandboxed environment to write changes.', 'Run tests, fix syntax errors, and push PR.'],
    walkthrough_zh:['读取 Jira/Linear 的待办任务单。', '在沙盒虚拟机中自动编写修改代码。', '运行测试、修复语法报错并一键提交 PR。'],
    matched_mcp:[35, 36],
    youtube_id: 'fjHtjT7GO1c' },

  { id:32, name:'Coze', cat:'creation', emoji:'🛠️', domain:'coze.com', type:'agent',
    en:'ByteDance\'s AI agent creation platform. Design chatbots, automation workflows, and multi-agent systems with zero coding.',
    zh:'字节跳动出品的 AI 智能体搭建平台。零代码设计聊天机器人、自动化工作流和多智能体系统。',
    pricing:'free', url:'https://www.coze.com', rating:4.7, reviews:4210,
    badges:['free','cn','hot'], cn:true, featured:true,
    features_en:['No-code agent building','Plugin integration','Workflow automation','Multi-model access'],
    features_zh:['零代码智能体构建','插件集成库','工作流自动化','支持多种大模型'],
    use_cases_en:['Zero-code Discord/Telegram bots','Scheduled news aggregator bots','Enterprise knowledge assistant'],
    use_cases_zh:['零代码 Discord/Telegram 机器人搭建','定时新闻资讯聚合与推送','企业内部知识库问答助手'],
    skills_en:['Visual workflow orchestration','Multi-channel API publishing','Plugin marketplace integration'],
    skills_zh:['可视化工作流编排','多渠道一键 API 部署发布','插件市场生态集成'],
    walkthrough_en:['Visually configure bot prompts and models.', 'Select plugins for web search or weather services.', 'Publish to Discord or Telegram in one click.'],
    walkthrough_zh:['可视化配置机器人的提示词和大模型。', '在插件库选择联网搜索或计算服务。', '一键发布至 Discord 或微信服务平台。'],
    matched_mcp:[34, 38] },

  { id:33, name:'AutoGPT', cat:'multi', emoji:'⚙️', domain:'agpt.co', type:'agent',
    en:'An open-source AI agent platform that runs GPT-4 autonomously to achieve complex multi-step user-defined goals.',
    zh:'开源的 AI 智能体平台，能自主运行 GPT-4 来实现用户设定的多步骤复杂目标。',
    pricing:'free', url:'https://agpt.co', github:'https://github.com/Significant-Gravitas/AutoGPT', rating:4.5, reviews:2890,
    badges:['free','new'], cn:false, featured:false,
    features_en:['Autonomous goal execution','Web browsing & search','Local file read/write','Self-improvement memory'],
    features_zh:['自主执行设定目标','网络浏览与搜索','本地 file 读写','自我反思与记忆'],
    use_cases_en:['Autonomous market research campaigns','Auto-generating software prototypes','Personal assistant task schedules'],
    use_cases_zh:['自主化行业市场调研','软件原型自动生成','个人日程与任务自动化调度'],
    skills_en:['Recursive goal decomposition','Internet search & file read/write','Self-improvement memory loop'],
    skills_zh:['递归式复杂目标分解','全网检索与文件读写操作','自我迭代反思与长期记忆管理'],
    walkthrough_en:['Enter high-level goals (e.g. write a crawler).', 'Decompose tasks and execute internet research.', 'Save outputs to local directory autonomously.'],
    walkthrough_zh:['输入高层目标（如：编写垂直爬虫）。', '递归分解步骤，自主调用谷歌搜索和抓取。', '自动编写并将最终文件输出到本地工作目录。'],
    matched_mcp:[34, 37] },

  // --- MCP SERVERS ---
  { id:34, name:'Brave Search MCP', cat:'api', emoji:'🔍', domain:'brave.com', type:'mcp',
    en:'Anthropic\'s official Brave Search MCP server. Connects Claude or Cursor directly to the live web search engine.',
    zh:'Anthropic 官方推出的 Brave 搜索 MCP 服务。让 Claude 或 Cursor 能够直接访问实时网络搜索引擎。',
    pricing:'free', url:'https://github.com/modelcontextprotocol/servers/tree/main/src/brave-search', rating:4.9, reviews:980,
    badges:['free','new'], cn:false, featured:true,
    features_en:['Real-time search results','Official Anthropic support','Zero configuration setup','Free API access'],
    features_zh:['实时网页搜索','Anthropic 官方支持','免配置快速接入','免费 API 使用'] },

  { id:35, name:'GitHub MCP', cat:'devops', emoji:'🐙', domain:'github.com', type:'mcp',
    en:'Model Context Protocol server for GitHub. Allows your LLM to manage repositories, read code, write commits, and file issues.',
    zh:'用于 GitHub 的 MCP 服务。允许大语言模型管理仓库、读取代码、提交 Commit 和提交 Issue。',
    pricing:'free', url:'https://github.com/modelcontextprotocol/servers/tree/main/src/github', rating:4.8, reviews:1250,
    badges:['free','hot'], cn:false, featured:true,
    features_en:['Read/Write repository files','Commit & Push code','Issue & PR management','Token-based auth'],
    features_zh:['读写仓库文件','代码 Commit 与 Push', '管理 Issue 和 PR','Token 安全授权'] },

  { id:36, name:'SQLite MCP', cat:'database', emoji:'🗄️', domain:'sqlite.org', type:'mcp',
    en:'Official database MCP server. Connects local SQLite databases to LLMs for automated schema inspection and queries.',
    zh:'官方数据库 MCP 服务。将本地 SQLite 数据库与大语言模型连接，自动检查数据库结构并运行 SQL 查询。',
    pricing:'free', url:'https://github.com/modelcontextprotocol/servers/tree/main/src/sqlite', rating:4.7, reviews:830,
    badges:['free'], cn:true, featured:false,
    features_en:['Database schema inspection','SQL query execution','Read-only mode protection','Local execution'],
    features_zh:['检查数据库表结构','执行 SQL 查询','只读安全模式','完全本地运行'] },

  { id:37, name:'Memory MCP', cat:'productivity', emoji:'🧠', domain:'github.com', type:'mcp',
    en:'A Graph-based memory MCP server. Gives Claude Desktop or Cursor long-term graph memory to store user preferences and workspace facts.',
    zh:'基于知识图谱的记忆 MCP 服务。赋予 Claude 或 Cursor 长期图谱记忆，用于存储用户偏好和工作区事实。',
    pricing:'free', url:'https://github.com/modelcontextprotocol/servers/tree/main/src/memory', rating:4.8, reviews:1120,
    badges:['free','hot'], cn:true, featured:false,
    features_en:['Graph-based semantic memory','Cursor & Claude Desktop integration','Persistent facts store','Automated memory creation'],
    features_zh:['图谱语义记忆','集成 Cursor 和 Claude','持久化事实存储','自动构建记忆节点'] },

  { id:38, name:'a2asearch-mcp', cat:'api', emoji:'🔍', domain:'github.com', type:'mcp',
    en:'Search over 4,800+ MCP servers, AI agents, CLI tools and agent skills directly from Claude or Cursor.',
    zh:'通过 Claude 或 Cursor 直接在 4800 多个 MCP 服务、AI 智能体、命令行工具中进行网页级检索。',
    pricing:'free', url:'https://github.com/tadas-github/a2asearch-mcp', rating:4.9, reviews:980,
    badges:['free','new'], cn:false, featured:true,
    features_en:['Search 4,800+ MCP assets','Zero configuration','npx command installer','Instant search responses'],
    features_zh:['检索超4800个MCP资产','免配置即用','npx命令一键安装','极速检索响应'] },

  { id:39, name:'anyquery', cat:'database', emoji:'🗄️', domain:'anyquery.dev', type:'mcp',
    en:'Query more than 40 web services, APIs, and databases (Postgres, MySQL, SQLite) using unified SQL commands.',
    zh:'使用统一的 SQL 命令直接查询 40 多个外部服务、API 以及各种关系型数据库。',
    pricing:'free', url:'https://anyquery.dev', github:'https://github.com/julien040/anyquery', rating:4.8, reviews:1420,
    badges:['free','hot'], cn:true, featured:true,
    features_en:['SQL queries for 40+ apps','Connects to databases','Private and local-first','Easy SQL setup'],
    features_zh:['支持40+应用的SQL查询','连接多种主流数据库','本地优先，数据隐私安全','简单的 SQL 结构配置'] },

  { id:40, name:'PersonalizationMCP', cat:'productivity', emoji:'🎮', domain:'github.com', type:'mcp',
    en:'Aggregate personal data from Steam, YouTube, Bilibili, Spotify, and Reddit. Features OAuth2 and 90+ personal integrations.',
    zh:'聚合来自 Steam、YouTube、Bilibili、Spotify 和 Reddit 的个人数据，支持 OAuth2 自动授权。',
    pricing:'free', url:'https://github.com/YangLiangwei/PersonalizationMCP', rating:4.7, reviews:650,
    badges:['free','new'], cn:true, featured:false,
    features_en:['Steam & YouTube integrations','Bilibili & Spotify support','OAuth2 automated tokens','90+ personal data tools'],
    features_zh:['Steam与YouTube集成','支持Bilibili与Spotify数据','OAuth2自动令牌管理','90多个个人数据访问工具'] },

  { id:41, name:'imagen3-mcp', cat:'api', emoji:'🎨', domain:'github.com', type:'mcp',
    en:'Generate high-quality images using Google\'s Imagen 3.0 API with professional photography and artistic controls.',
    zh:'使用谷歌 Imagen 3.0 API 生成高质量图像，支持专业摄影参数和艺术风格细节控制。',
    pricing:'free', url:'https://github.com/hamflx/imagen3-mcp', rating:4.8, reviews:840,
    badges:['free','new'], cn:false, featured:false,
    features_en:['Google Imagen 3.0 engine','Advanced photographic controls','Artistic style customization','HD image outputs'],
    features_zh:['谷歌 Imagen 3.0 图像引擎','先进的摄影级参数控制','艺术化风格定制','支持高清图像输出'] },

  { id:42, name:'bazi-mcp', cat:'productivity', emoji:'☯️', domain:'github.com', type:'mcp',
    en:'Provides comprehensive and highly accurate Bazi (Chinese Astrology) charting, calculations, and analysis.',
    zh:'提供全面、精准的八字（中国星象/命理）排盘、干支阴阳转换和命理分析工具。',
    pricing:'free', url:'https://github.com/cantian-ai/bazi-mcp', rating:4.9, reviews:1150,
    badges:['free','cn','new'], cn:true, featured:true,
    features_en:['Accurate Bazi charting','Chinese lunar calendar converter','Fiveline & zodiac analysis','Clean visual data'],
    features_zh:['精准八字排盘','中国农理干支转换','五行生克干支分析','简洁的可视化数据'] },

  { id:43, name:'OpenClaw', cat:'chatbots', emoji:'🦞', domain:'openclaw.ai', type:'agent',
    en:'An open-source autonomous AI agent framework that connects messaging apps (WhatsApp, Slack, Discord) to LLMs and local tools.',
    zh:'开源的自主 AI 智能体框架，将常用即时通讯软件（如微信、Discord、Slack）与大语言模型和本地工具库安全连接。',
    pricing:'free', url:'https://openclaw.ai', github:'https://github.com/openclaw/openclaw', rating:4.7, reviews:580,
    badges:['free','new'], cn:false, featured:false,
    features_en:['Connects to Slack & Discord','Executes local commands & code','Self-hosted & local-first','Custom skill extensions'],
    features_zh:['集成 Discord 与 Slack 消息','执行本地命令与代码运行','自主托管，本地优先','支持自定义技能扩展'],
    use_cases_en:['Chatbot system shell controller','WhatsApp personal command center','Automated local media downloader'],
    use_cases_zh:['即时通讯机器人系统控制台','微信/WhatsApp 个人指令中心','自动化本地媒体资源下载'],
    skills_en:['Messaging platforms bridge','Local shell command execution','TypeScript plugin extensions'],
    skills_zh:['多平台聊天机器人桥接','本地 Shell 命令行执行','TypeScript 插件技能自定义扩展'],
    walkthrough_en:['Link OpenClaw configuration file with a Slack/Discord bot token.', 'Register messaging handlers and local tools.', 'Start the local agent loop and send commands via chat apps.'],
    walkthrough_zh:['配置 Slack/Discord 机器人的 Token 证书。', '在本地注册消息钩子处理器和本地执行工具。', '启动本地智能体循环，通过聊天软件发送日常指令。'],
    matched_mcp:[35, 37],
    youtube_id: 'UrPuSAFd_Ss' },

  { id:44, name:'Hermes Agent', cat:'dev', emoji:'🧠', domain:'nousresearch.com', type:'agent',
    en:'Nous Research\'s open-source persistent agent. Features a self-improving memory loop that learns and saves new skills from tasks.',
    zh:'Nous Research 出品的开源持久化智能体。具备自我进化的记忆循环系统，能从日常任务中自主学习并沉淀新技能。',
    pricing:'free', url:'https://nousresearch.com', github:'https://github.com/NousResearch/hermes-agent', rating:4.8, reviews:1210,
    badges:['free','hot','new'], cn:false, featured:true,
    features_en:['Nous Research ecosystem','Self-improving memory loop','40+ built-in system tools','Persistent context memory'],
    features_zh:['Nous Research 生态支持','自我进化的技能学习环','内置40多个系统级工具','跨会话的持久上下文记忆'],
    use_cases_en:['Persistent codebase pairing helper','Error-feedback skill optimization','Automated unit test writers'],
    use_cases_zh:['持久化代码库结对助手','基于报错反馈的技能自我进化','单元测试自动化编写'],
    skills_en:['Skill evolutionary loop','40+ built-in core tools','Cross-session memory persistence'],
    skills_zh:['技能演化闭环机制','内置 40 多个核心开发工具','跨会话记忆持久化'],
    walkthrough_en:['Initialize the Hermes persistent session with a long-term goal.', 'Hermes plans tasks and invokes tools dynamically.', 'Hermes records successful execution loops into its memory and refines future tasks.'],
    walkthrough_zh:['启动 Hermes 持久化会话并配置长期目标。', 'Hermes 拆解任务并动态调用本地工具。', '将成功的技能演化逻辑沉淀至长期记忆中以优化未来执行。'],
    matched_mcp:[37, 40],
    youtube_id: 'mTYxpIRK7xA' },

  { id:45, name:'Antigravity', cat:'dev', emoji:'✦', domain:'antigravity.google', type:'agent',
    en:'Developed by Google DeepMind\'s Advanced Agentic Coding team. An autonomous AI coding agent designed to plan, write, debug, and execute code within workspaces.',
    zh:'由 Google DeepMind 的 Advanced Agentic Coding 团队研发。具备自主规划、文件读写、控制台运行 and 代码调试功能的专业 AI 编程智能体。',
    pricing:'free', url:'https://antigravity.google/', rating:4.9, reviews:2500,
    badges:['free','hot','new'], cn:true, featured:true,
    features_en:['Workspace file reading & writing','Autonomous planning & execution','Self-reflection error debugging','Terminal script execution'],
    features_zh:['工作区文件深度读写','自主任务规划与执行','自我纠错与代码调试','控制台脚本运行'],
    use_cases_en:['Autonomous coding tasks','Multi-file codebase refactoring','Self-debugging test scripts'],
    use_cases_zh:['自主工作区代码开发任务','跨多文件全局代码重构','测试脚本自动纠错与调试'],
    skills_en:['Workspace file operations','Terminal command execution','Sub-agent spawning & management'],
    skills_zh:['工作区文件深度操作','控制台脚本自动化执行','多线程子智能体生成与协同'],
    walkthrough_en:['Accept a coding prompt or bug report from the IDE editor.', 'Thoroughly research workspace files and outline a multi-file implementation plan.', 'Write, run tests, and refine the changes autonomously in the developer workspace.'],
    walkthrough_zh:['从 IDE 编辑器中接收代码编写或 Bug 修复指令。', '深入检索分析工作区文件并制定跨文件的设计与执行计划。', '在开发者工作区自主修改代码、运行验证脚本并迭代修复报错。'],
    matched_mcp:[35, 36, 37],
    youtube_id: 'MvN_t9K4u0Q' },

  { id:46, name:'Claude Code', cat:'dev', emoji:'🐚', domain:'anthropic.com', type:'agent',
    en:'Anthropic\'s official terminal-first agentic coding tool. It runs tests, executes changes, and explains code directly in your command line interface.',
    zh:'Anthropic 官方推出的命令行 AI 编程智能体。能够直接在终端中运行测试、修改代码并进行复杂的代码库级推理。',
    pricing:'free', url:'https://docs.anthropic.com/en/docs/agents-and-tools/claude-code/overview', github:'https://github.com/anthropics/claude-code', rating:4.9, reviews:3800,
    badges:['free','hot','new'], cn:false, featured:true,
    features_en:['Terminal-native execution','Git & codebase awareness','Run & debug tests automatically','Secure codebase reasoning'],
    features_zh:['终端原生运行','代码库与 Git 深度感知','自动运行与调试测试','安全的代码库推理'],
    use_cases_en:['Terminal-first bug fixing','Automated git commits & PR descriptions','Rapid library upgrade checks'],
    use_cases_zh:['终端原生 Bug 修复与调试','Git 自动提交与 PR 描述生成','第三方依赖库一键升级检查'],
    skills_en:['Git history & diff awareness','Interactive shell script running','Local workspace codebase indexing'],
    skills_zh:['Git 历史与 Diff 全局感知','交互式 Shell 脚本自动运行','本地工作区代码结构索引'],
    walkthrough_en:['Type `claude` in your project terminal to launch the interactive shell.', 'Ask Claude to find files, debug test suites, or explain architecture.', 'Approve proposed git commits or CLI tests directly in the terminal interface.'],
    walkthrough_zh:['在项目终端中输入 `claude` 启动交互式控制台。', '直接提问让 Claude 查找文件、调试测试套件或解析架构。', '在终端界面中一键同意其生成的 Git 提交与命令行测试指令。'],
    matched_mcp:[35, 36] },

  { id:47, name:'OpenHands', cat:'dev', emoji:'🙌', domain:'github.com', type:'agent',
    en:'An open-source autonomous agentic software developer (formerly OpenDevin). Capable of reading code, editing files, running terminal commands, and executing tasks in a sandbox.',
    zh:'开源的自主 AI 软件工程师（前身是 OpenDevin）。能够独立读取代码、修改文件、运行命令行并安全地在沙盒环境中执行任务。',
    pricing:'free', url:'https://all-hands.dev', github:'https://github.com/All-Hands-AI/OpenHands', rating:4.7, reviews:1850,
    badges:['free','new'], cn:false, featured:false,
    features_en:['Autonomous task execution','Sandboxed Docker workspace','VS Code & Web interface','Supports custom tools & LLMs'],
    features_zh:['自主任务执行','Docker 沙盒运行环境','内置 VS Code 与 Web 界面','支持自定义工具与各种大模型'],
    use_cases_en:['Open-source Devin alternative coding','Sandboxed software prototype runs','Collaborative coding via web UI'],
    use_cases_zh:['开源版 Devin 软件开发与调试','沙盒环境下的软件原型安全运行','基于 Web 界面的协同式代码开发'],
    skills_en:['Docker container sandbox control','Visual workspace workspace file browser','Custom agent role profiles'],
    skills_zh:['Docker 容器沙盒安全隔离','可视化工作区文件浏览器','自定义智能体角色配置'],
    walkthrough_en:['Create a task via OpenHands web interface or VS Code extension.', 'OpenHands boots a sandboxed Docker container containing the codebase.', 'OpenHands runs diagnostic tests, modifies files, and presents a PR diff for approval.'],
    walkthrough_zh:['通过 OpenHands 网页界面或 VS Code 插件创建新任务。', '系统自动启动隔离的 Docker 容器并挂载项目代码库。', '在沙盒内运行诊断测试、修改代码，并在 Web 界面呈现 diff 供人工审核。'],
    matched_mcp:[35, 36],
    youtube_id: '7fJ16bB1oJ0' },

  { id:48, name:'CrewAI', cat:'multi', emoji:'👥', domain:'crewai.com', type:'agent',
    en:'A leading framework for orchestrating role-playing, autonomous AI agents. Allows developers to create agent squads that collaborate to solve complex processes.',
    zh:'领先的多智能体协同框架，专为角色扮演 and 自主 AI 智能体编排而设计。允许开发者创建协同工作的智能体小组来解决复杂的业务流程。',
    pricing:'free', url:'https://www.crewai.com', github:'https://github.com/crewAIInc/crewAI', rating:4.8, reviews:2900,
    badges:['free','hot'], cn:true, featured:true,
    features_en:['Role-based agent design','Autonomous agent collaboration','Custom tool integrations','Supports local & cloud LLMs'],
    features_zh:['基于角色的智能体设计','自主多智能体协同','支持自定义工具集成','支持本地与云端大模型'],
    use_cases_en:['Collaborative SEO blog publishing crew','Financial report analyzer team','Software development agent squad'],
    use_cases_zh:['协同式 SEO 博客创作与发布小队','金融财报多维度分析小组','协同式软件开发智能体班子'],
    skills_en:['Role & task delegation','Hierarchical agent execution','Shared context memory pipelines'],
    skills_zh:['智能体角色与任务委派','层级式智能体流式执行','共享上下文的内存管道传输'],
    walkthrough_en:['Define specialized roles (e.g. Researcher, Writer) and tasks in Python code.', 'Assemble a Crew with memory pipelines and shared communication channels.', 'Execute the Crew process flow and output a structured document or run a code script.'],
    walkthrough_zh:['使用 Python 定义具有分工的角色（如调研员、文案）与具体任务。', '将这些角色组装成小队，配置共享内存与沟通通道。', '运行小队流程，使其协同输出结构化文档或执行自动化脚本。'],
    matched_mcp:[34, 37],
    youtube_id: 'Sb7_tFmN0O0' },

  { id:49, name:'Dify', cat:'creation', emoji:'🧩', domain:'dify.ai', type:'agent',
    en:'An open-source LLM app development platform. Visually design, build, and orchestrate AI agents, RAG engines, and conversational applications with ease.',
    zh:'开源的 LLM 应用开发平台。支持可视化地设计、构建和编排 AI 智能体、RAG 引擎和工作流。',
    pricing:'freemium', url:'https://dify.ai', github:'https://github.com/langgenius/dify', rating:4.9, reviews:4200,
    badges:['freemium','hot','cn'], cn:true, featured:true,
    features_en:['Visual workflow designer','Agentic workflow orchestration','Built-in RAG & vector DB','Ready-to-use API & App UI'],
    features_zh:['可视化工作流设计器','智能体工作流编排','内置 RAG 与向量数据库','开箱即用的 API 与 App 界面'],
    use_cases_en:['AI Customer service with advanced RAG','Visual automated business workflows','Multi-model agent assistants'],
    use_cases_zh:['基于高级 RAG 的 AI 智能客服','可视化业务自动化工作流','混合多模型协同智能助手'],
    skills_en:['Visual workflow orchestration','Vector DB & indexing tools','Agent skill package plugins'],
    skills_zh:['可视化工作流画布设计','向量数据库连接与索引检索','智能体技能包（Skill）外挂扩展'],
    walkthrough_en:['Open Dify visual canvas and select an Agent or Workflow blueprint.', 'Drag and drop custom plugins, LLM nodes, and knowledge databases (RAG).', 'Test locally and publish as a standalone web application or API.'],
    walkthrough_zh:['打开 Dify 可视化画布，选择智能体或工作流模板。', '拖拽配置自定义插件、LLM 节点 and 本地知识库（RAG）。', '在画布中调试运行并一键发布为独立的网页应用或 API 接口。'],
    matched_mcp:[34, 36, 38],
    youtube_id: 'f-rvwoywUgM' },

  { id:50, name:'Browser-use', cat:'creation', emoji:'🌐', domain:'browser-use.com', type:'agent',
    en:'An open-source library that enables AI agents to control a web browser. Makes web scraping, web automation, and browser-based tasks incredibly easy.',
    zh:'开源的 AI 智能体浏览器控制库。支持大语言模型直接操作网页浏览器，实现网页抓取、网页自动化以及基于浏览器的任务执行。',
    pricing:'free', url:'https://browser-use.com/', github:'https://github.com/browser-use/browser-use', rating:4.8, reviews:1350,
    badges:['free','new','hot'], cn:false, featured:false,
    features_en:['Visual browser navigation','Form filling & clicking','DOM tree serialization','Python & LangChain support'],
    features_zh:['可视化浏览器导航','自动表单填写与点击','DOM 树序列化解析','支持 Python 与 LangChain'],
    use_cases_en:['Automated flight & hotel price checks','Autonomous social media publisher','Deep website crawler for secure content'],
    use_cases_zh:['自动化机票酒店价格监控比价','自主化社交媒体内容自动分发','绕过验证的深层网页数据爬取'],
    skills_en:['Playwright browser control','Visual screenshot analysis','HTML DOM serialization'],
    skills_zh:['Playwright 网页浏览器底层接管','基于截图的视觉辅助解析','HTML DOM 结构高效序列化'],
    walkthrough_en:['Write a python script that instantiates Browser-use agent with a browser context.', 'Provide a goal such as booking a flight or scraping product list details.', 'Watch Playwright open a browser instance and autonomously click and navigate to finish the goal.'],
    walkthrough_zh:['编写 Python 脚本，用浏览器上下文实例化 Browser-use 智能体。', '输入诸如“预订机票”或“采集商品列表详情”等目标。', '运行后观察 Playwright 自动接管浏览器进行点击、翻页与表单填写直至完成。'],
    matched_mcp:[34],
    youtube_id: 'kfHwvJY0zEA' }
];

// ---------- STATE ----------
const hostname = window.location.hostname.toLowerCase();
let brandName = 'Copilots.top';
let brandLogoHtml = 'Copilots<span class="logo-dot">.top</span>';

if (hostname.includes('copilots.cc')) {
  brandName = 'Copilots.cc';
  brandLogoHtml = 'Copilots<span class="logo-dot">.cc</span>';
} else if (hostname.includes('imcopilot.com')) {
  brandName = 'Imcopilot.com';
  brandLogoHtml = 'Imcopilot<span class="logo-dot">.com</span>';
}

I18N.en.meta_title = `${brandName} — The #1 AI Tools Directory`;
I18N.zh.meta_title = `${brandName} — 全球AI工具中文导航第一站`;

let currentLang = 'en';
let currentPillar = 'tool'; // 'tool', 'agent', or 'mcp'
let currentCategory = 'all';
let currentFilter = 'all';
let currentSort = 'featured';
let searchQuery = '';
let displayCount = 12;
const PAGE_SIZE = 12;

let currentTutorialTab = 'all';
let activeModalPlaylist = [];
let activeModalVideoId = '';

// ---------- LANGUAGE ----------
function setLang(lang) {
  currentLang = lang;
  localStorage.setItem('copilots_lang', lang);

  // Update html lang attr
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';

  // Update meta
  document.getElementById('pageTitle').textContent = t('meta_title');
  document.getElementById('pageDesc').setAttribute('content', t('meta_desc'));

  // Update lang buttons
  document.getElementById('btnEn').classList.toggle('active', lang === 'en');
  document.getElementById('btnZh').classList.toggle('active', lang === 'zh');

  // Apply all i18n elements
  applyTranslations();

  // Apply dynamic domain branding
  applyDynamicBranding();

  // Re-render dynamic content
  renderCategories();
  renderScenes();
  renderTools();
  renderRanking();
  renderTutorialTabs();
  renderTutorials();
  updateSyncHeader();
  updateTotalCount();
}

function t(key) {
  return I18N[currentLang][key] || I18N['en'][key] || key;
}

function applyTranslations() {
  // Text content
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const val = t(key);
    if (val) el.textContent = val;
  });
  // Placeholders
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    const val = t(key);
    if (val) el.setAttribute('placeholder', val);
  });
  // Sort options
  document.querySelectorAll('#sortSelect option[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.textContent = t(key);
  });
}

function applyDynamicBranding() {
  document.querySelectorAll('.logo-text').forEach(el => {
    el.innerHTML = brandLogoHtml;
  });
  const copyrightBrand = document.querySelector('.footer-copyright-brand');
  if (copyrightBrand) {
    copyrightBrand.textContent = brandName;
  }
}

// ---------- INIT ----------
document.addEventListener('DOMContentLoaded', () => {
  // Detect language from URL param, localStorage, or browser
  const urlLang = new URLSearchParams(window.location.search).get('lang');
  const savedLang = localStorage.getItem('copilots_lang');
  const browserLang = navigator.language || navigator.userLanguage;
  const defaultLang = urlLang || savedLang || (browserLang.startsWith('zh') ? 'zh' : 'en');

  setLang(defaultLang);
  initScrollEffects();
  initSearch();
  initFilterTabs();
  initSortSelect();
  initMobileMenu();
});

// ---------- PILLARS & CATEGORIES ----------
function switchPillar(pillarId) {
  currentPillar = pillarId;
  currentCategory = 'all';
  displayCount = PAGE_SIZE;
  searchQuery = '';
  document.getElementById('searchInput').value = '';

  // Update active state on switcher buttons
  document.querySelectorAll('.pillar-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.pillar === pillarId);
  });

  // Update section title in the tools grid header
  const titleEl = document.getElementById('toolsSectionTitle');
  if (pillarId === 'tool') titleEl.textContent = t('nav_tools');
  else if (pillarId === 'agent') titleEl.textContent = t('nav_agents');
  else if (pillarId === 'mcp') titleEl.textContent = t('nav_mcp');

  renderCategories();
  renderTools();
}

function renderCategories() {
  const grid = document.getElementById('categoriesGrid');
  const counts = {};
  const currentPillarTools = TOOLS.filter(t => (t.type || 'tool') === currentPillar);
  
  currentPillarTools.forEach(tool => {
    counts[tool.cat] = (counts[tool.cat] || 0) + 1;
  });

  const categories = PILLAR_CATEGORIES[currentPillar];

  grid.innerHTML = categories.map(cat => {
    const label = t(cat.key);
    const count = cat.id === 'all' ? currentPillarTools.length : (counts[cat.id] || 0);
    const isActive = cat.id === currentCategory;
    return `
      <button class="cat-card ${isActive ? 'active' : ''}" data-cat="${cat.id}" onclick="selectCategory('${cat.id}')">
        <span class="cat-emoji">${label.slice(0,2)}</span>
        <span class="cat-name">${label.slice(2).trim()}</span>
        <span class="cat-count">${count} ${currentLang === 'zh' ? '款' : 'items'}</span>
      </button>`;
  }).join('');
}

function selectCategory(catId) {
  currentCategory = catId;
  displayCount = PAGE_SIZE;
  searchQuery = '';
  document.getElementById('searchInput').value = '';

  document.querySelectorAll('.cat-card').forEach(el => {
    el.classList.toggle('active', el.dataset.cat === catId);
  });

  const categories = PILLAR_CATEGORIES[currentPillar];
  const cat = categories.find(c => c.id === catId);
  const titleEl = document.getElementById('toolsSectionTitle');
  
  if (catId === 'all') {
    if (currentPillar === 'tool') titleEl.textContent = t('nav_tools');
    else if (currentPillar === 'agent') titleEl.textContent = t('nav_agents');
    else if (currentPillar === 'mcp') titleEl.textContent = t('nav_mcp');
  } else {
    titleEl.textContent = t(cat.key).slice(2).trim();
  }

  renderTools();
  document.getElementById('categories').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ---------- SCENES ----------
function renderScenes() {
  const scenes = I18N[currentLang].scenes;
  document.getElementById('sceneGrid').innerHTML = scenes.map(s => `
    <div class="scene-card ${s.color}" onclick="selectCategory('${s.cat}')">
      <span class="scene-icon">${s.icon}</span>
      <span class="scene-name">${s.name}</span>
      <p class="scene-desc">${s.desc}</p>
      <span class="scene-count">${s.count}</span>
    </div>
  `).join('');
}

// ---------- TOOLS ----------
function getFilteredTools() {
  let tools = [...TOOLS];
  // Filter by pillar type
  tools = tools.filter(t => (t.type || 'tool') === currentPillar);

  if (currentCategory !== 'all') tools = tools.filter(t => t.cat === currentCategory);
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    tools = tools.filter(t =>
      t.name.toLowerCase().includes(q) ||
      t[currentLang === 'zh' ? 'zh' : 'en'].toLowerCase().includes(q)
    );
  }
  if (currentFilter === 'cn') {
    tools = tools.filter(t => t.cn === true);
  } else if (currentFilter !== 'all') {
    tools = tools.filter(t => t.pricing === currentFilter);
  }
  if (currentSort === 'rating') tools.sort((a, b) => b.rating - a.rating);
  else if (currentSort === 'name') tools.sort((a, b) => a.name.localeCompare(b.name));
  else if (currentSort === 'newest') tools.sort((a, b) => b.id - a.id);
  else tools.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || b.rating - a.rating);
  return tools;
}

function renderTools() {
  const grid = document.getElementById('toolsGrid');
  const tools = getFilteredTools();
  const visible = tools.slice(0, displayCount);
  const countEl = document.getElementById('toolsCount');
  countEl.textContent = `${tools.length} ${currentLang === 'zh' ? '款' : 'items'}`;

  if (tools.length === 0) {
    grid.innerHTML = `<div class="empty-state">
      <span class="empty-state-icon">🔍</span>
      <h3>${t('empty_title')}</h3><p>${t('empty_desc')}</p>
    </div>`;
    document.getElementById('loadMoreBtn').style.display = 'none';
    return;
  }

  grid.innerHTML = visible.map((tool, i) => renderToolCard(tool, i)).join('');
  document.getElementById('loadMoreBtn').style.display = '';

  const loadBtn = document.getElementById('loadMoreBtn');
  if (displayCount >= tools.length) {
    loadBtn.textContent = currentLang === 'zh' ? '已加载全部' : 'All loaded';
    loadBtn.disabled = true;
  } else {
    loadBtn.textContent = `${t('load_more')} (${tools.length - displayCount})`;
    loadBtn.disabled = false;
  }
}

function getLogoUrl(tool) {
  return `https://www.google.com/s2/favicons?domain=${tool.domain}&sz=64`;
}

function renderToolCard(tool, index) {
  const desc = currentLang === 'zh' ? tool.zh : tool.en;
  const badges = tool.badges.map(b => renderBadge(b)).join('');
  const stars = renderStars(tool.rating);
  const categories = PILLAR_CATEGORIES[tool.type || 'tool'] || PILLAR_CATEGORIES.tool;
  const catLabel = t(categories.find(c => c.id === tool.cat)?.key || '').replace(/^\S+\s*/, '');
  const logoUrl = tool.domain ? getLogoUrl(tool) : null;
  const logoHtml = logoUrl
    ? `<img src="${logoUrl}" alt="${tool.name} logo" class="tool-logo-img"
         onerror="this.style.display='none';this.nextElementSibling.style.display='flex'" />
       <span class="tool-emoji-fallback" style="display:none">${tool.emoji}</span>`
    : `<span>${tool.emoji}</span>`;

  return `
    <article class="tool-row ${tool.featured ? 'featured' : ''}"
      onclick="openToolModal(${tool.id})" id="tool-${tool.id}">
      <div class="tool-row-main">
        <div class="tool-row-icon">${logoHtml}</div>
        <div class="tool-row-info">
          <div class="tool-row-title-wrap">
            <span class="tool-row-name">${tool.name}</span>
            <span class="tool-row-category">#${catLabel}</span>
          </div>
          <p class="tool-row-desc">${desc}</p>
        </div>
      </div>
      <div class="tool-row-meta">
        <div class="tool-row-badges">${badges}</div>
        <div class="tool-row-rating">
          <span class="stars">${stars}</span>
          <span class="rating-num">${tool.rating} (${fmtNum(tool.reviews)})</span>
        </div>
      </div>
      <div class="tool-row-action">
        ${(() => {
          const isGitUrl = tool.url.includes('github.com');
          const gitUrl = tool.github || (isGitUrl ? tool.url : '');
          const homepageUrl = isGitUrl ? '' : tool.url;
          
          if (homepageUrl && gitUrl) {
            return `
              <a href="${homepageUrl}" target="_blank" rel="noopener noreferrer"
                class="tool-row-visit-btn" onclick="event.stopPropagation()">
                ${t('tool_visit')}
              </a>
              <a href="${gitUrl}" target="_blank" rel="noopener noreferrer"
                class="tool-row-git-btn" onclick="event.stopPropagation()" title="GitHub">
                🐙 GitHub
              </a>
            `;
          } else if (gitUrl) {
            return `
              <a href="${gitUrl}" target="_blank" rel="noopener noreferrer"
                class="tool-row-git-btn" onclick="event.stopPropagation()" title="GitHub">
                🐙 GitHub
              </a>
            `;
          } else {
            return `
              <a href="${homepageUrl}" target="_blank" rel="noopener noreferrer"
                class="tool-row-visit-btn" onclick="event.stopPropagation()">
                ${t('tool_visit')}
              </a>
            `;
          }
        })()}
      </div>
    </article>`;
}

function renderBadge(type) {
  const labels = t('badge_labels');
  const cls = { free:'badge-free', paid:'badge-paid', freemium:'badge-freemium', new:'badge-new', hot:'badge-hot', cn:'badge-cn' };
  if (!labels[type]) return '';
  return `<span class="badge ${cls[type]}">${labels[type]}</span>`;
}

function renderStars(r) {
  return '★'.repeat(Math.floor(r)) + (r % 1 >= 0.5 ? '½' : '');
}

function getCatLabel(catId) {
  for (const pillar in PILLAR_CATEGORIES) {
    const cat = PILLAR_CATEGORIES[pillar].find(c => c.id === catId);
    if (cat) return t(cat.key).replace(/^\S+\s*/, '');
  }
  return catId;
}

function fmtNum(n) {
  if (n >= 10000) return (n / 10000).toFixed(1) + (currentLang === 'zh' ? 'w' : 'k');
  if (n >= 1000) return (n / 1000).toFixed(1) + 'k';
  return n.toString();
}

// Load More
document.getElementById('loadMoreBtn').addEventListener('click', () => {
  displayCount += PAGE_SIZE;
  renderTools();
  window.scrollBy({ top: 300, behavior: 'smooth' });
});

// ---------- RANKING ----------
function renderRanking() {
  const top = [...TOOLS].sort((a, b) => b.reviews - a.reviews).slice(0, 10);
  document.getElementById('rankingList').innerHTML = top.map((tool, i) => {
    const rank = i + 1;
    const medals = ['🥇','🥈','🥉'];
    const rankDisplay = rank <= 3 ? medals[rank-1] : rank;
    const rankClass = rank === 1 ? 'top1' : rank === 2 ? 'top2' : rank === 3 ? 'top3' : 'other';
    const pricing = t('detail_pricing')[tool.pricing] || tool.pricing;
    return `
      <div class="rank-item" onclick="openToolModal(${tool.id})">
        <span class="rank-num ${rankClass}">${rankDisplay}</span>
        <div class="rank-icon">${tool.emoji}</div>
        <div class="rank-info">
          <div class="rank-name">${tool.name}</div>
          <div class="rank-desc">${getCatLabel(tool.cat)} · ${pricing}</div>
        </div>
        <div class="rank-badge">⭐ ${tool.rating}<span class="rank-trend">↑</span></div>
      </div>`;
  }).join('');
}

// ---------- SEARCH ----------
function initSearch() {
  const input = document.getElementById('searchInput');
  let timer;
  input.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(() => doSearch(input.value), 300);
  });
  input.addEventListener('keydown', e => { if (e.key === 'Enter') doSearch(input.value); });
  document.getElementById('searchBtn').addEventListener('click', () => doSearch(input.value));
}

function doSearch(query) {
  searchQuery = query.trim();
  currentCategory = 'all';
  displayCount = PAGE_SIZE;
  document.getElementById('searchInput').value = query;
  document.querySelectorAll('.cat-card').forEach(el => el.classList.toggle('active', el.dataset.cat === 'all'));
  const titleEl = document.getElementById('toolsSectionTitle');
  
  let defaultTitle = t('nav_tools');
  if (currentPillar === 'agent') defaultTitle = t('nav_agents');
  else if (currentPillar === 'mcp') defaultTitle = t('nav_mcp');
  
  titleEl.textContent = searchQuery ? `"${searchQuery}"` : defaultTitle;
  renderTools();
  if (searchQuery) document.getElementById('categories').scrollIntoView({ behavior:'smooth', block:'start' });
}

// ---------- FILTERS ----------
function initFilterTabs() {
  document.querySelectorAll('.filter-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentFilter = tab.dataset.filter;
      displayCount = PAGE_SIZE;
      renderTools();
    });
  });
}

function initSortSelect() {
  document.getElementById('sortSelect').addEventListener('change', e => {
    currentSort = e.target.value;
    displayCount = PAGE_SIZE;
    renderTools();
  });
}

// ---------- MODAL ----------
function openToolModal(toolId) {
  const tool = TOOLS.find(t => t.id === toolId);
  if (!tool) return;
  const desc = currentLang === 'zh' ? tool.zh : tool.en;
  const features = (currentLang === 'zh' ? tool.features_zh : tool.features_en)
    .map(f => `<li>${f}</li>`).join('');
  const badges = tool.badges.map(b => renderBadge(b)).join('');

  let agentHtml = '';
  if (tool.type === 'agent') {
    const useCases = (currentLang === 'zh' ? tool.use_cases_zh : tool.use_cases_en) || [];
    const skills = (currentLang === 'zh' ? tool.skills_zh : tool.skills_en) || [];
    
    const useCasesList = useCases.map(uc => `<li>${uc}</li>`).join('');
    const skillsList = skills.map(sk => `<span class="agent-skill-pill">${sk}</span>`).join('');
    
    agentHtml = `
      <div class="agent-section-title">${t('detail_use_cases')}</div>
      <ul class="agent-use-cases">${useCasesList}</ul>
      
      <div class="agent-section-title">${t('detail_skills')}</div>
      <div class="agent-skills-wrap">${skillsList}</div>
    `;
  }

  document.getElementById('toolModalContent').innerHTML = `
    <div class="tool-detail-header">
      <div class="tool-detail-icon">${tool.emoji}</div>
      <div>
        <div class="tool-detail-name">${tool.name}</div>
        <div class="tool-detail-badges">${badges}</div>
      </div>
    </div>
    <p class="tool-detail-desc">${desc}</p>
    <div class="tool-features-title">${t('detail_features')}</div>
    <ul class="tool-features">${features}</ul>
    ${agentHtml}
    <div style="display:flex;align-items:center;gap:8px;margin-bottom:20px;margin-top:20px;">
      <span class="stars" style="color:#fbbf24">${renderStars(tool.rating)}</span>
      <span style="color:var(--text-secondary)">${tool.rating} · ${fmtNum(tool.reviews)} ${currentLang === 'zh' ? '条评价' : 'reviews'}</span>
    </div>
    <div class="tool-detail-actions">
      ${(() => {
        const isGitUrl = tool.url.includes('github.com');
        const gitUrl = tool.github || (isGitUrl ? tool.url : '');
        const homepageUrl = isGitUrl ? '' : tool.url;
        
        if (homepageUrl && gitUrl) {
          return `
            <a href="${homepageUrl}" target="_blank" rel="noopener noreferrer" class="btn-visit-full">${t('detail_visit')}</a>
            <a href="${gitUrl}" target="_blank" rel="noopener noreferrer" class="btn-git-full">🐙 GitHub</a>
          `;
        } else if (gitUrl) {
          return `
            <a href="${gitUrl}" target="_blank" rel="noopener noreferrer" class="btn-visit-full">🐙 GitHub</a>
          `;
        } else {
          return `
            <a href="${homepageUrl}" target="_blank" rel="noopener noreferrer" class="btn-visit-full">${t('detail_visit')}</a>
          `;
        }
      })()}
      <button class="btn-share" onclick="shareTool('${tool.name}','${tool.url}')">${t('detail_share')}</button>
    </div>`;

  document.getElementById('toolModal').style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function openSaleModal() {
  document.getElementById('saleModal').style.display = 'flex';
  document.body.style.overflow = 'hidden';
}
function closeSaleModal(e) {
  if (e.target === e.currentTarget || e.target.classList.contains('modal-close')) {
    closeModal('saleModal');
  }
}
function handleOfferSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('offerName').value;
  const email = document.getElementById('offerEmail').value;
  const price = document.getElementById('offerPrice').value;
  const message = document.getElementById('offerMessage').value;

  // Enforce price as a valid positive number
  const parsedPrice = parseFloat(price);
  if (isNaN(parsedPrice) || parsedPrice <= 0) {
    showToast(currentLang === 'zh' ? '请输入有效的意向价格' : 'Please enter a valid offer price.');
    return;
  }

  const offer = {
    name,
    email,
    price: parsedPrice,
    message,
    timestamp: new Date().toISOString()
  };

  // Save to localStorage
  let offers = [];
  try {
    offers = JSON.parse(localStorage.getItem('copilots_offers')) || [];
  } catch (err) {
    offers = [];
  }
  offers.push(offer);
  localStorage.setItem('copilots_offers', JSON.stringify(offers));

  // Send to Web3Forms (Optional: Get free access key at https://web3forms.com)
  const web3AccessKey = "738da6ec-1d86-4500-a973-6d3ca3fd2e2e"; 
  if (web3AccessKey && web3AccessKey !== "YOUR_WEB3FORMS_ACCESS_KEY") {
    fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({
        access_key: web3AccessKey,
        subject: `New Offer for AI Domain Portfolio from ${name}`,
        from_name: "AI Domain Sale Portal",
        name: name,
        email: email,
        offer_price_usd: parsedPrice,
        message: message
      })
    }).catch(err => console.error("Web3Forms submission failed:", err));
  }

  // Reset form and close modal
  document.getElementById('offerForm').reset();
  closeModal('saleModal');
  showToast(t('toast_offer_submitted'));
}

function closeToolModal(e) {
  if (e.target === e.currentTarget) { closeModal('toolModal'); closeModal('submitModal'); }
}
function closeModal(id) {
  document.getElementById(id).style.display = 'none';
  document.body.style.overflow = '';
}
function shareTool(name, url) {
  if (navigator.share) { navigator.share({ title: name, url }); }
  else { navigator.clipboard.writeText(url).then(() => showToast(t('toast_copied'))); }
}

// ---------- TUTORIALS ----------
const TUTORIALS = [
  {
    id: 1,
    youtube_id: "UrPuSAFd_Ss",
    cat: "chatbots",
    agent_name: "OpenClaw",
    part: 1,
    creator: "AI Agent Lab",
    title_en: "OpenClaw Masterclass: Build and Run Self-Hosted AI Agents Locally",
    title_zh: "OpenClaw 完全指南：在本地或 VPS 部署并运行专属 AI 智能体",
    solves_en: "Bridges messaging apps with local code execution and task schedules",
    solves_zh: "打通即时通讯软件，实现本地代码运行与定时任务自动化",
    pair_en: "Zapier MCP, Telegram/Discord Bot",
    pair_zh: "Zapier MCP, Telegram/Discord 机器人"
  },
  {
    id: 2,
    youtube_id: "Q3DyeIV96tY",
    cat: "chatbots",
    agent_name: "OpenClaw",
    part: 2,
    creator: "Prompt Engineer Pro",
    title_en: "Connect Slack & Discord to LLMs with OpenClaw in 10 Mins",
    title_zh: "10 分钟上手：使用 OpenClaw 快速桥接 Slack 和 Discord 机器人",
    solves_en: "No-code setup to interact with your private tools from mobile chat",
    solves_zh: "零代码部署，通过手机即时通讯软件自主操控本地工具箱",
    pair_en: "SQLite MCP, Slack API",
    pair_zh: "SQLite MCP 数据库服务, Slack API"
  },
  {
    id: 3,
    youtube_id: "0pgCBV8CTZY",
    cat: "chatbots",
    agent_name: "OpenClaw",
    part: 3,
    creator: "DevOps Academy",
    title_en: "Advanced OpenClaw Workflow: Custom Skills & Local Command Execution",
    title_zh: "OpenClaw 进阶：自定义 Skill 插件与本地 Shell 脚本自动化执行",
    solves_en: "Executes custom command line hooks and TypeScript plugins",
    solves_zh: "支持通过聊天指令触发本地命令行脚本与 TypeScript 插件技能",
    pair_en: "GitHub MCP, Local Shell Tools",
    pair_zh: "GitHub MCP, 本地 Shell 命令行工具"
  },
  {
    id: 4,
    youtube_id: "mTYxpIRK7xA",
    cat: "dev",
    agent_name: "Hermes Agent",
    part: 1,
    creator: "Nous Research",
    title_en: "Hermes Agent Tutorial: Setup Persistent 24/7 AI Workers on VPS",
    title_zh: "Hermes Agent 教程：在 VPS 部署 24 小时在线的持久化 AI 助手",
    solves_en: "Runs background competitor research and persistent workflows",
    solves_zh: "自主运行后台竞品分析、GitHub 仓库监控与跨会话长周期任务",
    pair_en: "Memory MCP, OpenRouter API",
    pair_zh: "Memory MCP 记忆服务, OpenRouter API"
  },
  {
    id: 5,
    youtube_id: "Q3DyeIV96tY",
    cat: "dev",
    agent_name: "Hermes Agent",
    part: 2,
    creator: "Nous Research",
    title_en: "Hermes Agent Memory Loop & Skill Evolution Deep Dive",
    title_zh: "Nous Research Hermes Agent 核心机制：记忆循环与技能演化深度剖析",
    solves_en: "Enables agents to learn and persist new capabilities from task failures",
    solves_zh: "支持智能体在失败中学习并沉淀为可重用的技能，实现自我进化",
    pair_en: "Brave Search MCP, SQLite MCP",
    pair_zh: "Brave Search MCP 联网搜索, SQLite MCP"
  },
  {
    id: 6,
    youtube_id: "AIVnZT5FWcs",
    cat: "dev",
    agent_name: "Manus AI",
    part: 1,
    creator: "Tech With Tim",
    title_en: "Manus AI: Complete Walkthrough of the Ultimate General Action Agent",
    title_zh: "Manus AI 深度测评：通用 Action 智能体的实战应用与操作",
    solves_en: "Automated web scraping, competitor analysis, and slide generation",
    solves_zh: "自动化网页数据抓取、竞品调研分析以及 PPT 幻灯片自动生成",
    pair_en: "Brave Search MCP, Google Workspace",
    pair_zh: "Brave Search MCP 联网搜索, Google Workspace 服务"
  },
  {
    id: 7,
    youtube_id: "kfHwvJY0zEA",
    cat: "dev",
    agent_name: "Manus AI",
    part: 2,
    creator: "AI Explorer",
    title_en: "Is Manus AI Really Better than Devin? (Real-World Test)",
    title_zh: "通用智能体对决：Manus AI 实测表现是否超越 Devin？",
    solves_en: "Performs complex multi-tab research and dynamic browser execution",
    solves_zh: "自主操控多标签页浏览器，执行深层网络调研与数据汇总",
    pair_en: "Brave Search MCP, Memory MCP",
    pair_zh: "Brave Search MCP, Memory MCP"
  },
  {
    id: 8,
    youtube_id: "fjHtjT7GO1c",
    cat: "dev",
    agent_name: "Devin",
    part: 1,
    creator: "Cognition Labs",
    title_en: "Introducing Devin, the First Autonomous AI Software Engineer",
    title_zh: "Devin 官方演示：全球首个自主 AI 软件工程师",
    solves_en: "Autonomous coding, legacy library migration, and automated bug fixing",
    solves_zh: "自主代码开发、老旧代码库版本迁移以及基于 Issue 的自动修复",
    pair_en: "GitHub MCP, SQLite MCP",
    pair_zh: "GitHub MCP, SQLite MCP 数据库服务"
  },
  {
    id: 9,
    youtube_id: "UrPuSAFd_Ss",
    cat: "dev",
    agent_name: "Devin",
    part: 2,
    creator: "Cognition Labs",
    title_en: "Devin Official Tutorial: Build and Deploy a Web App Independently",
    title_zh: "Devin 官方教程：如何让 AI 自主构建并一键部署 Web 应用",
    solves_en: "Guides you through VM sandbox usage and auto-deployment workflows",
    solves_zh: "自主运行沙盒虚拟机、调试全栈代码并在云端完成应用打包部署",
    pair_en: "SQLite MCP, GitHub MCP",
    pair_zh: "SQLite MCP, GitHub MCP 仓库接口"
  },
  {
    id: 10,
    youtube_id: "tCvsYMEk9ts",
    cat: "coding",
    agent_name: "Cursor",
    part: 1,
    creator: "Fireship",
    title_en: "Cursor AI Editor 2.0: 5 Things You Didn't Know It Can Do",
    title_zh: "Cursor AI 编辑器 2.0 完全使用指南与高级技巧",
    solves_en: "Multi-file codebase-level code generation and rapid debugging",
    solves_zh: "跨文件代码库级别代码生成、自动补全与极速调试",
    pair_en: "Composer Mode, Claude 3.5 Sonnet",
    pair_zh: "Composer 模式, Claude 3.5 Sonnet 模型"
  },
  {
    id: 11,
    youtube_id: "0pgCBV8CTZY",
    cat: "coding",
    agent_name: "Cursor",
    part: 2,
    creator: "Tech With Tim",
    title_en: "Cursor Composer Mode Tutorial: Zero-to-One Full-Stack App Build",
    title_zh: "Cursor Composer 模式教学：零基础开发并跑通全栈项目",
    solves_en: "Builds functional interactive applications from natural language prompts",
    solves_zh: "利用自然语言指令快速生成结构化多文件代码并完成运行测试",
    pair_en: "Claude 3.5 Sonnet, Live Preview",
    pair_zh: "Claude 3.5 Sonnet, 实时预览服务"
  },
  {
    id: 12,
    youtube_id: "f-rvwoywUgM",
    cat: "creation",
    agent_name: "Dify",
    part: 1,
    creator: "Leon van Zyl",
    title_en: "Dify.ai Full Tutorial: Build Custom AI Agents with Knowledge Bases",
    title_zh: "Dify.ai 完全教程：如何零基础搭建拥有本地知识库的智能体",
    solves_en: "No-code business workflow orchestration and advanced RAG customer service",
    solves_zh: "零代码业务工作流编排、企业级 RAG 知识库与智能客服搭建",
    pair_en: "SQLite MCP, Custom API Plugins",
    pair_zh: "SQLite MCP, 自定义 API 插件"
  }
];

const SYNC_POOL_TUTORIALS = [
  {
    id: 13,
    youtube_id: "Sb7_tFmN0O0",
    cat: "multi",
    agent_name: "CrewAI",
    part: 1,
    creator: "Brandon Hancock",
    title_en: "CrewAI Tutorial for Beginners: Build Multi-Agent Teams in Python",
    title_zh: "CrewAI 入门指南：如何使用 Python 搭建多智能体协同团队",
    solves_en: "Orchestrates collaborative role-playing AI agent squads for complex tasks",
    solves_zh: "设计并编排协同工作的智能体角色小组，实现复杂业务流程自动化",
    pair_en: "CrewAI Flows, LangChain",
    pair_zh: "CrewAI Flows 工作流, LangChain 框架"
  },
  {
    id: 14,
    youtube_id: "i672p1z70F4",
    cat: "multi",
    agent_name: "CrewAI",
    part: 2,
    creator: "Brandon Hancock",
    title_en: "CrewAI Flow Mode: Advanced Task Delegation and Shared Context",
    title_zh: "CrewAI 高级教程：流式任务委派与跨代理共享上下文管理",
    solves_en: "Handles complex conditional routing and memory persistence in teams",
    solves_zh: "实现多代理间复杂的条件路由传递、数据中转及持久化记忆共享",
    pair_en: "Memory MCP, OpenRouter API",
    pair_zh: "Memory MCP 记忆服务, OpenRouter API"
  },
  {
    id: 15,
    youtube_id: "7fJ16bB1oJ0",
    cat: "dev",
    agent_name: "OpenHands",
    part: 1,
    creator: "All Hands AI",
    title_en: "OpenHands Tutorial: Open Source Autonomous Software Development",
    title_zh: "OpenHands 完全使用指南：开源自主软件开发智能体",
    solves_en: "Read, writes, and debugs code in a secure sandboxed Docker environment",
    solves_zh: "在隔离的 Docker 容器沙盒中自主运行测试、修改代码并提交 PR",
    pair_en: "GitHub MCP, SQLite MCP",
    pair_zh: "GitHub MCP, SQLite MCP 数据库服务"
  },
  {
    id: 16,
    youtube_id: "MvN_t9K4u0Q",
    cat: "dev",
    agent_name: "Antigravity",
    part: 1,
    creator: "Google DeepMind",
    title_en: "Google DeepMind's Antigravity: Workspace-Native Agentic Coding",
    title_zh: "Google DeepMind Antigravity 智能体：工作区原生自主开发与调试",
    solves_en: "Workspace-native autonomous planning, error debugging, and command execution",
    solves_zh: "无缝嵌入开发者工作区，实现自主规划、多文件编写与控制台脚本自调试",
    pair_en: "GitHub MCP, SQLite MCP, Memory MCP",
    pair_zh: "GitHub MCP, SQLite MCP, Memory MCP"
  }
];

function getActiveTutorials() {
  const synced = localStorage.getItem('copilots_tutorials_synced') === 'true';
  if (synced) {
    const merged = [...TUTORIALS];
    SYNC_POOL_TUTORIALS.forEach(st => {
      if (!merged.some(t => t.id === st.id)) {
        merged.push(st);
      }
    });
    return merged;
  }
  return TUTORIALS;
}

function renderTutorialTabs() {
  const tabContainer = document.getElementById('tutorialTabs');
  if (!tabContainer) return;
  
  const activeTuts = getActiveTutorials();
  const agents = ['all', ...new Set(activeTuts.map(t => t.agent_name))];
  
  if (currentTutorialTab !== 'all' && !agents.includes(currentTutorialTab)) {
    currentTutorialTab = 'all';
  }
  
  tabContainer.innerHTML = agents.map(agent => {
    const isActive = agent === currentTutorialTab;
    const label = agent === 'all'
      ? (currentLang === 'zh' ? '🔥 全部专题' : '🔥 All Topics')
      : `${agent} ${currentLang === 'zh' ? '专题' : 'Series'}`;
      
    const count = agent === 'all' ? activeTuts.length : activeTuts.filter(t => t.agent_name === agent).length;
    
    return `
      <button class="tutorial-tab-btn ${isActive ? 'active' : ''}" onclick="selectTutorialTab('${agent}')">
        ${label} (${count})
      </button>
    `;
  }).join('');
}

function selectTutorialTab(agentName) {
  currentTutorialTab = agentName;
  renderTutorialTabs();
  renderTutorials();
}

function renderTutorials() {
  const grid = document.getElementById('tutorialsGrid');
  if (!grid) return;
  
  const activeTuts = getActiveTutorials();
  const filtered = currentTutorialTab === 'all'
    ? activeTuts
    : activeTuts.filter(t => t.agent_name === currentTutorialTab);
    
  grid.innerHTML = filtered.map(tut => {
    const title = currentLang === 'zh' ? tut.title_zh : tut.title_en;
    const solves = currentLang === 'zh' ? tut.solves_zh : tut.solves_en;
    const pairs = currentLang === 'zh' ? tut.pair_zh : tut.pair_en;
    const catLabel = getCatLabel(tut.cat);
    const totalParts = activeTuts.filter(t => t.agent_name === tut.agent_name).length;
    const partBadge = currentLang === 'zh' 
      ? `第 ${tut.part} 集 / 共 ${totalParts} 集` 
      : `Part ${tut.part} of ${totalParts}`;
      
    return `
      <div class="tutorial-card" onclick="openVideoModal('${tut.youtube_id}')">
        <div class="tutorial-thumb-wrap">
          <img src="https://img.youtube.com/vi/${tut.youtube_id}/mqdefault.jpg" class="tutorial-thumb" alt="${title} thumbnail" />
          <div class="tutorial-play-btn">
            <svg viewBox="0 0 24 24" width="36" height="36" fill="white">
              <path d="M8 5v14l11-7z"/>
            </svg>
          </div>
          <span class="tutorial-cat-badge">#${catLabel}</span>
        </div>
        <div class="tutorial-info">
          <div>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
              <span class="tutorial-agent-tag">${tut.agent_name}</span>
              <span style="font-size: 10px; color: var(--accent); font-weight:700;">${partBadge}</span>
            </div>
            <h3 class="tutorial-title">${title}</h3>
          </div>
          <div style="margin-top: 6px;">
            <div class="tutorial-meta-row" style="margin-bottom: 6px;">
              <span class="tutorial-creator">👤 ${tut.creator}</span>
            </div>
            <div class="tutorial-details">
              <div class="tutorial-problems">🎯 <strong>${currentLang === 'zh' ? '解决问题' : 'Solves'}:</strong> ${solves}</div>
              <div class="tutorial-pairings">🔌 <strong>${currentLang === 'zh' ? '搭配生态' : 'Pairs with'}:</strong> ${pairs}</div>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function openVideoModal(youtubeId) {
  const activeTuts = getActiveTutorials();
  const currentTut = activeTuts.find(t => t.youtube_id === youtubeId);
  if (!currentTut) return;
  
  activeModalPlaylist = activeTuts.filter(t => t.agent_name === currentTut.agent_name)
                                  .sort((a, b) => a.part - b.part);
  
  switchModalVideo(youtubeId);
  
  document.getElementById('videoModal').style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function switchModalVideo(youtubeId) {
  activeModalVideoId = youtubeId;
  const currentTut = activeModalPlaylist.find(t => t.youtube_id === youtubeId);
  if (!currentTut) return;
  
  // 1. Update player iframe
  const playerContainer = document.getElementById('videoModalContent');
  if (playerContainer) {
    playerContainer.innerHTML = `<iframe width="100%" height="100%" src="https://www.youtube.com/embed/${youtubeId}?autoplay=1" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen style="border:none; width:100%; height:100%;"></iframe>`;
  }
  
  // 2. Update info panel
  const infoContainer = document.getElementById('videoModalInfo');
  if (infoContainer) {
    const title = currentLang === 'zh' ? currentTut.title_zh : currentTut.title_en;
    const solves = currentLang === 'zh' ? currentTut.solves_zh : currentTut.solves_en;
    const pairs = currentLang === 'zh' ? currentTut.pair_zh : currentTut.pair_en;
    const totalParts = activeModalPlaylist.length;
    const partText = currentLang === 'zh' 
      ? `第 ${currentTut.part} 集 / 共 ${totalParts} 集` 
      : `Part ${currentTut.part} of ${totalParts}`;
      
    infoContainer.innerHTML = `
      <h4 class="modal-video-info-title">${title}</h4>
      <div class="modal-video-info-meta">
        <span>👤 ${currentTut.creator}</span>
        <span class="tutorial-agent-tag">${currentTut.agent_name}</span>
        <span style="font-weight:700; color:var(--accent);">${partText}</span>
      </div>
      <div class="modal-video-info-details">
        <div>🎯 <strong>${currentLang === 'zh' ? '解决问题' : 'Solves'}:</strong> ${solves}</div>
        <div>🔌 <strong>${currentLang === 'zh' ? '搭配生态' : 'Pairs with'}:</strong> ${pairs}</div>
      </div>
    `;
  }
  
  // 3. Render playlist sidebar items
  const sidebarContainer = document.getElementById('videoModalSidebar');
  if (sidebarContainer) {
    sidebarContainer.innerHTML = activeModalPlaylist.map(tut => {
      const isActive = tut.youtube_id === youtubeId;
      const title = currentLang === 'zh' ? tut.title_zh : tut.title_en;
      const partLabel = currentLang === 'zh' ? `${t('part_label')} ${tut.part} 集` : `Part ${tut.part}`;
      return `
        <div class="playlist-item ${isActive ? 'active' : ''}" onclick="switchModalVideo('${tut.youtube_id}')">
          <img src="https://img.youtube.com/vi/${tut.youtube_id}/mqdefault.jpg" class="playlist-item-thumb" alt="${title} thumbnail" />
          <div class="playlist-item-content">
            <span class="playlist-item-part">${partLabel}</span>
            <span class="playlist-item-title">${title}</span>
          </div>
        </div>
      `;
    }).join('');
    
    // Smooth scroll the active item into view
    setTimeout(() => {
      const activeEl = sidebarContainer.querySelector('.playlist-item.active');
      if (activeEl) {
        activeEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }, 100);
  }
}

function closeVideoModal(e) {
  if (e === undefined || e.target === e.currentTarget || e.target.classList.contains('modal-close')) {
    const content = document.getElementById('videoModalContent');
    if (content) content.innerHTML = '';
    closeModal('videoModal');
  }
}

function syncLatestTutorials() {
  const alreadySynced = localStorage.getItem('copilots_tutorials_synced') === 'true';
  if (alreadySynced) {
    showToast(t('toast_already_synced'));
    return;
  }
  
  const overlay = document.getElementById('syncLoadingOverlay');
  const btn = document.getElementById('syncBtn');
  if (!overlay || !btn) return;
  
  // Reset overlay steps
  const steps = ['syncStep1', 'syncStep2', 'syncStep3'];
  steps.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.classList.remove('done');
      el.querySelector('.sync-icon').textContent = '⏳';
    }
  });
  
  overlay.classList.add('active');
  btn.classList.add('loading');
  btn.disabled = true;
  
  setTimeout(() => {
    // Step 1 done
    const s1 = document.getElementById('syncStep1');
    if (s1) {
      s1.classList.add('done');
      s1.querySelector('.sync-icon').textContent = '✅';
    }
    
    setTimeout(() => {
      // Step 2 done
      const s2 = document.getElementById('syncStep2');
      if (s2) {
        s2.classList.add('done');
        s2.querySelector('.sync-icon').textContent = '✅';
      }
      
      setTimeout(() => {
        // Step 3 done
        const s3 = document.getElementById('syncStep3');
        if (s3) {
          s3.classList.add('done');
          s3.querySelector('.sync-icon').textContent = '✅';
        }
        
        setTimeout(() => {
          // Sync Complete
          localStorage.setItem('copilots_tutorials_synced', 'true');
          overlay.classList.remove('active');
          btn.classList.remove('loading');
          btn.disabled = false;
          
          // Update Sync UI Header
          updateSyncHeader();
          
          // Re-render tabs and tutorials list
          renderTutorialTabs();
          renderTutorials();
          
          showToast(t('toast_synced'));
        }, 600);
      }, 1000);
    }, 1000);
  }, 1000);
}

function updateSyncHeader() {
  const statusText = document.getElementById('syncStatusText');
  const synced = localStorage.getItem('copilots_tutorials_synced') === 'true';
  const statusWrap = document.getElementById('syncStatus');
  if (statusText) {
    statusText.textContent = synced ? t('sync_status_synced') : t('sync_status_idle');
  }
  if (statusWrap) {
    statusWrap.classList.toggle('active', !synced);
  }
  const syncBtn = document.getElementById('syncBtn');
  if (syncBtn) {
    if (synced) {
      syncBtn.style.opacity = '0.5';
      syncBtn.style.cursor = 'not-allowed';
      syncBtn.setAttribute('title', t('sync_status_synced'));
    } else {
      syncBtn.style.opacity = '1';
      syncBtn.style.cursor = 'pointer';
      syncBtn.removeAttribute('title');
    }
  }
}

// ---------- FORMS ----------
function handleNewsletter(e) {
  e.preventDefault();
  showToast(t('toast_subscribed'));
  document.getElementById('emailInput').value = '';
}
function handleSubmit(e) {
  e.preventDefault();
  showToast(t('toast_submitted'));
  closeModal('submitModal');
}

// ---------- TOAST ----------
function showToast(msg, ms = 3000) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), ms);
}

// ---------- SCROLL ----------
function initScrollEffects() {
  const header = document.getElementById('header');
  const backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
    backToTop.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
}

// ---------- MOBILE MENU ----------
function initMobileMenu() {
  const btn = document.getElementById('mobileMenuBtn');
  const menu = document.getElementById('mobileMenu');
  btn.addEventListener('click', () => menu.classList.toggle('open'));
  menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => menu.classList.remove('open')));
}

// ---------- COUNT ----------
function updateTotalCount() {
  const toolsCount = TOOLS.filter(t => (t.type || 'tool') === 'tool').length;
  const agentsCount = TOOLS.filter(t => t.type === 'agent').length;
  const mcpCount = TOOLS.filter(t => t.type === 'mcp').length;
  
  document.getElementById('statToolsCount').textContent = toolsCount + '+';
  document.getElementById('statAgentsCount').textContent = agentsCount + '+';
  document.getElementById('statMcpCount').textContent = mcpCount + '+';
  document.getElementById('totalCount').textContent = toolsCount + agentsCount + mcpCount;
}
