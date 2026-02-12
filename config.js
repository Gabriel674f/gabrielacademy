// ============================================
// CONFIGURAÇÕES DO SITE
// ============================================
// Edite este arquivo para customizar seu site facilmente!

const CONFIG = {
    // 🏢 INFORMAÇÕES DA EMPRESA
    siteName: "Gabriel Academy",
    siteDomain: "gabrielacademy.com",
    siteTagline: "Sua Academia de Cursos Online Premium",
    logo: "Gabriel Academy",
    
    // 📞 CONTATO
    contact: {
        email: "bielzindo033@gmail.com",
        phone: "(11) 94587-62241",
        whatsapp: "55119458762241"
    },

    // 🎨 CORES (customize aqui!)
    colors: {
        primary: "#6366f1",      // Cor principal (roxo)
        secondary: "#a855f7",    // Cor secundária (mais claro)
        accent: "#f59e0b",       // Cor de destaque (ouro)
        dark: "#1f2937",         // Texto escuro
        light: "#f9fafb",        // Fundo claro
        danger: "#dc2626"        // Cor de erro
    },

    // 💳 PAGAMENTOS
    payments: {
        mercadoPago: {
            publicKey: "SEU_PUBLIC_KEY_AQUI",
            enabled: true
        },
        methods: ["pix", "creditcard"]
    },

    // 📊 CONFIGURAÇÕES DE LOJA
    store: {
        currency: "BRL",
        currencySymbol: "R$",
        decimals: 2,
        language: "pt-BR"
    },

    // 🎓 CURSOS
    defaultCourseIcon: "📚",
    coursesPerPage: 12,

    // 🛒 CARRINHO
    cart: {
        enableDiscount: true,
        discountCodes: {
            "DESCONTO10": 0.10,
            "DESCONTO20": 0.20,
            "PROMO30": 0.30,
            "BLACKFRIDAY": 0.50,
            "WELCOME": 0.15
        }
    },

    // 📧 EMAIL (para enviar confirmações)
    email: {
        enabled: false,
        service: "sendgrid", // sendgrid, mailchimp, etc
        apiKey: "SEU_API_KEY_AQUI"
    },

    // 🌐 REDES SOCIAIS
    social: {
        facebook: "https://facebook.com",
        instagram: "https://instagram.com",
        twitter: "https://twitter.com",
        linkedin: "https://linkedin.com",
        whatsapp: "https://wa.me/55119458762241"
    },

    // 📱 OPÇÕES DO SITE
    features: {
        newsletter: true,
        reviews: true,
        ratings: true,
        searchCourses: true,
        filterByCategory: true,
        filterByPrice: true,
        adminPanel: true
    }
};

// ============================================
// FUNÇÃO PARA APLICAR CONFIGURAÇÕES
// ============================================

function applyConfig() {
    // Aplicar nome do site
    document.querySelectorAll('.logo h1').forEach(el => {
        el.textContent = CONFIG.siteName;
    });

    // Atualizar email no footer
    const emailElements = document.querySelectorAll('[data-email]');
    emailElements.forEach(el => {
        el.textContent = CONFIG.contact.email;
    });

    // Atualizar telefone no footer
    const phoneElements = document.querySelectorAll('[data-phone]');
    phoneElements.forEach(el => {
        el.textContent = CONFIG.contact.phone;
    });
}

// Aplicar configurações ao carregar a página
document.addEventListener('DOMContentLoaded', applyConfig);
