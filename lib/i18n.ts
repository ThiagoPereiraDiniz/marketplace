export const translations = {
  pt: {
    // Navbar
    browseProducts: "Ver Produtos",
    dashboard: "Painel",
    myOrders: "Meus Pedidos",
    signOut: "Sair",
    signIn: "Entrar",
    getStarted: "Começar",

    // Home Page
    heroTitle: "Compre e Venda Produtos Digitais com Confiança",
    heroDescription:
      "Junte-se a milhares de criadores e compradores no marketplace mais confiável para ativos digitais, templates e muito mais.",
    browseProductsBtn: "Ver Produtos",
    startSelling: "Começar a Vender",
    whyChoose: "Por Que Escolher o MarketHub?",
    securePayments: "Pagamentos Seguros",
    securePaymentsDesc: "Todas as transações são protegidas com a segurança líder do setor da Stripe.",
    easyToSell: "Fácil de Vender",
    easyToSellDesc: "Configure sua loja em minutos e comece a vender para um público global.",
    growBusiness: "Expanda Seu Negócio",
    growBusinessDesc: "Acesse análises e insights para otimizar sua estratégia de vendas.",
    readyToStart: "Pronto para Começar?",
    readyToStartDesc: "Junte-se à nossa comunidade de criadores e comece sua jornada hoje.",
    createAccount: "Criar Sua Conta",
    footerText: "MarketHub. Construído com Next.js, TypeScript e Stripe.",

    // Accessibility
    accessibility: "Acessibilidade",
    language: "Idioma",
    fontSize: "Tamanho da Fonte",
    contrast: "Contraste",
    textToSpeech: "Leitor de Voz",
    normal: "Normal",
    large: "Grande",
    extraLarge: "Extra Grande",
    highContrast: "Alto Contraste",
    startReading: "Iniciar Leitura",
    stopReading: "Parar Leitura",
  },
  en: {
    // Navbar
    browseProducts: "Browse Products",
    dashboard: "Dashboard",
    myOrders: "My Orders",
    signOut: "Sign Out",
    signIn: "Sign In",
    getStarted: "Get Started",

    // Home Page
    heroTitle: "Buy and Sell Digital Products with Confidence",
    heroDescription:
      "Join thousands of creators and buyers in the most trusted marketplace for digital assets, templates, and more.",
    browseProductsBtn: "Browse Products",
    startSelling: "Start Selling",
    whyChoose: "Why Choose MarketHub?",
    securePayments: "Secure Payments",
    securePaymentsDesc: "All transactions are protected with Stripe's industry-leading security.",
    easyToSell: "Easy to Sell",
    easyToSellDesc: "Set up your store in minutes and start selling to a global audience.",
    growBusiness: "Grow Your Business",
    growBusinessDesc: "Access analytics and insights to optimize your sales strategy.",
    readyToStart: "Ready to Get Started?",
    readyToStartDesc: "Join our community of creators and start your journey today.",
    createAccount: "Create Your Account",
    footerText: "MarketHub. Built with Next.js, TypeScript, and Stripe.",

    // Accessibility
    accessibility: "Accessibility",
    language: "Language",
    fontSize: "Font Size",
    contrast: "Contrast",
    textToSpeech: "Text to Speech",
    normal: "Normal",
    large: "Large",
    extraLarge: "Extra Large",
    highContrast: "High Contrast",
    startReading: "Start Reading",
    stopReading: "Stop Reading",
  },
  es: {
    // Navbar
    browseProducts: "Ver Productos",
    dashboard: "Panel",
    myOrders: "Mis Pedidos",
    signOut: "Cerrar Sesión",
    signIn: "Iniciar Sesión",
    getStarted: "Comenzar",

    // Home Page
    heroTitle: "Compra y Vende Productos Digitales con Confianza",
    heroDescription:
      "Únete a miles de creadores y compradores en el marketplace más confiable para activos digitales, plantillas y más.",
    browseProductsBtn: "Ver Productos",
    startSelling: "Comenzar a Vender",
    whyChoose: "¿Por Qué Elegir MarketHub?",
    securePayments: "Pagos Seguros",
    securePaymentsDesc: "Todas las transacciones están protegidas con la seguridad líder de la industria de Stripe.",
    easyToSell: "Fácil de Vender",
    easyToSellDesc: "Configura tu tienda en minutos y comienza a vender a una audiencia global.",
    growBusiness: "Haz Crecer Tu Negocio",
    growBusinessDesc: "Accede a análisis e información para optimizar tu estrategia de ventas.",
    readyToStart: "¿Listo para Comenzar?",
    readyToStartDesc: "Únete a nuestra comunidad de creadores y comienza tu viaje hoy.",
    createAccount: "Crear Tu Cuenta",
    footerText: "MarketHub. Construido con Next.js, TypeScript y Stripe.",

    // Accessibility
    accessibility: "Accesibilidad",
    language: "Idioma",
    fontSize: "Tamaño de Fuente",
    contrast: "Contraste",
    textToSpeech: "Lector de Voz",
    normal: "Normal",
    large: "Grande",
    extraLarge: "Extra Grande",
    highContrast: "Alto Contraste",
    startReading: "Iniciar Lectura",
    stopReading: "Detener Lectura",
  },
}

export type Language = keyof typeof translations
export type TranslationKey = keyof typeof translations.en
