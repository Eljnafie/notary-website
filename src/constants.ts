import type { Translations } from './types';

const CONTACT_INFO = {
  name: "Moad El Jayidi Notaire",
  address: "Quartier Administratif (WILAYA), complexe Wilaya Center, Bloc 3, Imm 3, n°B3, Tetouan 93000, Maroc",
  phone: "+212 5 39 99 82 99",
  whatsapp: "+212 7 07 73 73 73",
  email: "etude.eljayidi@gmail.com",
  whatsappLink: "https://wa.me/212707737373"
};

const REVIEWS_DATA = [
  {
    id: "1",
    name: "Karim Benjelloun",
    role: "Real Estate Investor",
    rating: 5,
    text: "Excellent service for my property purchase in Tetouan. Maître El Jayidi was professional and transparent throughout the process."
  },
  {
    id: "2",
    name: "Sarah Alami",
    role: "Business Owner",
    rating: 5,
    text: "Creation of my SARL was handled efficiently. The location in Wilaya Center is very convenient."
  },
  {
    id: "3",
    name: "Miguel Rodriguez",
    role: "International Client",
    rating: 5,
    text: "Great assistance for international clients. They speak Spanish fluently and handled my Apostille documents perfectly."
  }
];

const REVIEWS_DATA_FR = [
  {
    id: "1",
    name: "Karim Benjelloun",
    role: "Investisseur Immobilier",
    rating: 5,
    text: "Service excellent pour mon achat immobilier à Tétouan. Maître El Jayidi a été professionnel et transparent."
  },
  {
    id: "2",
    name: "Sarah Alami",
    role: "Chef d'Entreprise",
    rating: 5,
    text: "La création de ma SARL a été gérée efficacement. L'emplacement au Wilaya Center est très pratique."
  },
  {
    id: "3",
    name: "Miguel Rodriguez",
    role: "Client International",
    rating: 5,
    text: "Super assistance pour les clients internationaux. Ils parlent couramment espagnol et ont parfaitement géré mes documents."
  }
];

const REVIEWS_DATA_AR = [
  {
    id: "1",
    name: "كريم بنجلون",
    role: "مستثمر عقاري",
    rating: 5,
    text: "خدمة ممتازة لشراء عقاري في تطوان. كان الأستاذ الجايدي محترفًا وشفافًا طوال العملية."
  },
  {
    id: "2",
    name: "سارة العلمي",
    role: "صاحبة عمل",
    rating: 5,
    text: "تم التعامل مع إنشاء شركتي بكفاءة عالية. الموقع في مركز الولاية مريح للغاية."
  },
  {
    id: "3",
    name: "ميغيل رودريغيز",
    role: "عميل دولي",
    rating: 5,
    text: "مساعدة رائعة للعملاء الدوليين. يتحدثون الإسبانية بطلاقة وتعاملوا مع وثائقي بشكل مثالي."
  }
];

const REVIEWS_DATA_ES = [
  {
    id: "1",
    name: "Karim Benjelloun",
    role: "Inversor Inmobiliario",
    rating: 5,
    text: "Excelente servicio para mi compra de propiedad en Tetuán. Maître El Jayidi fue profesional y transparente."
  },
  {
    id: "2",
    name: "Sarah Alami",
    role: "Empresaria",
    rating: 5,
    text: "La creación de mi empresa fue manejada eficientemente. La ubicación en Wilaya Center es muy conveniente."
  },
  {
    id: "3",
    name: "Miguel Rodriguez",
    role: "Cliente Internacional",
    rating: 5,
    text: "Gran asistencia para clientes internacionales. Hablan español con fluidez y manejaron mis documentos perfectamente."
  }
];

const COMMON_BLOG_POSTS = [
    {
        id: "1",
        slug: "buying-property-morocco-guide",
        category: "Real Estate",
        image: "https://images.unsplash.com/photo-1531973576160-7125cd663d86?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        tags: ["Real Estate", "Investment", "Law"]
    },
    {
        id: "2",
        slug: "setting-up-company-morocco",
        category: "Business",
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        tags: ["Business", "Startup", "Corporate"]
    },
    {
        id: "3",
        slug: "marriage-contracts-morocco",
        category: "Family Law",
        image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        tags: ["Family", "Marriage", "Contracts"]
    }
];

export const RESOURCES: Record<string, Translations> = {
  en: {
    nav: { home: "Home", about: "About Us", services: "Services", documents: "Documents", blog: "Legal Blog", faq: "FAQ", contact: "Contact", bookAppointment: "Book Appointment" },
    hero: { title: "Your Legal Trust in Safe Hands", subtitle: `Official Notarial Services in Tetouan. Serving Tangier-Tetouan-Al Hoceima with precision and integrity.`, ctaPrimary: "Book Appointment", ctaSecondary: "WhatsApp Us" },
    home: { 
      stats: { yearsLabel: "Years of Experience", contractsLabel: "Contracts Notarized", clientsLabel: "International Clients" }, 
      blogPreview: { title: "Latest Legal Insights", subtitle: "Stay informed about Moroccan laws and regulations.", viewAll: "View All Articles" }, 
      reviews: { title: "Client Testimonials", subtitle: "What our clients say about our services in Tetouan.", items: REVIEWS_DATA },
      bookingSection: { title: "Ready to Secure Your Future?", subtitle: "Book your appointment online or chat with us directly.", ctaBook: "Book Your Appointment Now", ctaWhatsapp: "Chat on WhatsApp" }, 
      contactSection: { title: "Visit Our Office", subtitle: "Located in Wilaya Center, Tetouan." } 
    },
    about: { heroTitle: "Maître Moad EL JAYIDI", heroSubtitle: "Trust, Expertise, and Legal Excellence in Tetouan", introTitle: "Who We Are", introText: "Our notary office located in the heart of Tetouan (Wilaya Center) has been serving clients across the Tangier-Tetouan region with integrity. We specialize in real estate transactions, family law, and corporate contracts.", stats: { years: "Years of Experience", contracts: "Contracts Notarized", clients: "Satisfied Clients" }, bioTitle: "The Notary", bioName: "Maître Moad EL JAYIDI", bioText: "A distinguished graduate providing expert notarial services. Dedicated to modernizing legal services in Tetouan while upholding the highest ethical standards.", credentialsTitle: "Credentials & Memberships", credentialsText: "Proud member of the National Order of Notaries of Morocco.", valuesTitle: "Our Core Values", values: ["Trust", "Accuracy", "Confidentiality", "Integrity"], servicesTitle: "Our Areas of Expertise", ctaTitle: "Let’s secure your legal matters today.", ctaButton: "Book Your Appointment" },
    services: { title: "Our Expertise", subtitle: "Comprehensive legal solutions in Tetouan & Region.", introText: "We provide comprehensive legal and notarial services, ensuring security and trust for every client in Tetouan and abroad.", items: [ { id: 'real-estate', title: "Real Estate Transactions", description: "Comprehensive support for buying and selling property in Morocco.", iconName: "Building", fullContent: "Buying property in Morocco involves specific legal steps. We handle the preliminary sales agreement, verify the property title, and draft the final deed.", features: ["Sales Agreements", "Title Verification", "Mortgage Registration"] }, { id: 'corporate', title: "Corporate Law", description: "Company formation and statutes modification.", iconName: "Briefcase", fullContent: "We provide end-to-end corporate services from Negative Certificate to Commercial Court registration.", features: ["Company Formation", "Statutes", "Share Transfers"] }, { id: 'family', title: "Family Law", description: "Marriage contracts, wills, and inheritance.", iconName: "Users", fullContent: "We assist with marriage contracts, inheritance cases (Fridha), and donations.", features: ["Marriage Contracts", "Inheritance", "Wills"] }, { id: 'apostille', title: "International & Apostille", description: "Legalization of documents for international use.", iconName: "Globe", fullContent: "We facilitate Apostille processes and signature legalization for foreign documents.", features: ["Apostille", "Legalization", "Certified Copies"] }, { id: 'certification', title: "Certification", description: "Power of attorney and signature authentication.", iconName: "FileSignature", fullContent: "Standard notarial services for authenticating signatures and documents.", features: ["Power of Attorney", "Signature Auth", "Copy Certification"] } ], featured: { title: "Need a Power of Attorney?", text: "We can assist you quickly with drafting and authenticating Power of Attorney documents.", cta: "Contact via WhatsApp" }, ctaSection: { title: "Secure your legal matters with a trusted notary today!", button: "Book an Appointment" } },
    documents: { hero: { title: "Required Documents", subtitle: "Everything You Need to Prepare", cta: "Book an Appointment" }, intro: "To make your notary procedures smooth and efficient, we provide a clear list of required documents for each service.", items: [ { id: "real-estate", title: "Real Estate", iconName: "Building", list: ["Identity Card (CIN)", "Original Property Title", "Certificate of Ownership"] }, { id: "corporate", title: "Corporate", iconName: "Briefcase", list: ["Negative Certificate", "ID of Partners", "Bank Certificate"] }, { id: "family", title: "Family Law", iconName: "Users", list: ["Birth Certificates", "Medical Certificate", "Celibacy Certificate"] }, { id: "international", title: "International", iconName: "Globe", list: ["Passport", "Original Documents", "Apostille"] }, { id: "certification", title: "Certification", iconName: "FileSignature", list: ["Original Document", "Valid ID"] } ], tips: { title: "Helpful Tips", list: ["Ensure copies are clear", "Bring originals", "Check validity dates"] }, cta: { title: "Ensure your documents are ready!", button: "Book Appointment", whatsapp: "Ask on WhatsApp" } },
    blog: { hero: { title: "Legal News & Updates", subtitle: "Stay Informed About Legal Developments", cta: "Book an Appointment" }, intro: "Our legal news section keeps you updated with the latest regulations and notary tips.", featuredTitle: "Featured Updates", searchPlaceholder: "Search articles...", readMore: "Read More", categories: "Categories", latestPosts: "Latest Posts", noResults: "No articles found.", backToBlog: "Back to Blog", relatedPosts: "Related Articles", share: "Share this article", publishedOn: "Published on", readTime: "min read", articleCta: { title: "Need legal assistance?", button: "Contact Us Now" }, footerCta: { title: "Stay legally secure today!", button: "Book Appointment" }, posts: [ { ...COMMON_BLOG_POSTS[0], title: "Complete Guide to Buying Property", excerpt: "Everything you need to know about the legal process and taxes.", content: "Buying property in Morocco involves specific steps...", author: "Maître Moad EL JAYIDI", date: "2024-03-15", readTime: "5" }, { ...COMMON_BLOG_POSTS[1], title: "How to Set Up a SARL Company", excerpt: "A step-by-step guide to company formation.", content: "The SARL is the most common structure...", author: "Legal Team", date: "2024-02-28", readTime: "4" }, { ...COMMON_BLOG_POSTS[2], title: "Understanding Marriage Contracts", excerpt: "Protecting your assets before marriage.", content: "In Morocco, the default regime is separation...", author: "Maître Moad EL JAYIDI", date: "2024-01-10", readTime: "3" } ] },
    faq: { hero: { title: "Frequently Asked Questions", subtitle: "Answers to Common Legal Questions", cta: "Book an Appointment" }, intro: "Find answers to the most common questions about our notary services.", searchPlaceholder: "Search for your question...", categories: [ { id: "general", title: "General", items: [{ question: "What documents do I need?", answer: "It depends on the service. Check our Documents page." }] }, { id: "realestate", title: "Real Estate", items: [{ question: "How long does a sale take?", answer: "Usually 10-15 days after registration." }] } ], cta: { title: "Still have questions?", text: "We are here to assist you!", button: "Contact Us", whatsapp: "WhatsApp Us" } },
    contact: { hero: { title: "Get in Touch", subtitle: "We are here to assist you." }, infoTitle: "Contact Information", address: CONTACT_INFO.address, phone: CONTACT_INFO.phone, email: CONTACT_INFO.email, hours: "Mon - Fri: 9:00 AM - 6:00 PM, Sat: 9:00 AM - 1:00 PM", form: { title: "Send us a Message", name: "Full Name", email: "Email Address", phone: "Phone Number", subject: "Subject", message: "Your Message", submit: "Send Message", address: "Address" } },
    booking: { title: "Book an Appointment", subtitle: "Schedule a consultation.", steps: { service: "Service", datetime: "Date & Time", details: "Details", confirmation: "Confirmation" }, labels: { selectService: "Select Service", selectDate: "Select Date", selectTime: "Select Time", yourInfo: "Your Info", confirmBtn: "Confirm", backBtn: "Back", nextBtn: "Next", successMessage: "Confirmed!", successSub: "You will receive an email shortly." } },
    chat: { welcome: `Welcome to Maître Moad EL JAYIDI Notary.`, placeholder: "Type your message...", send: "Send", support: "Support", offline: "We are currently offline." },
    footer: { rights: "© 2025 Moad El Jayidi Notaire.", disclaimer: "Legal Disclaimer: Information is for general purpose only." }
  },
  fr: {
    nav: { home: "Accueil", about: "À propos", services: "Services", documents: "Documents", blog: "Blog Juridique", faq: "FAQ", contact: "Contact", bookAppointment: "Rendez-vous" },
    hero: { title: "Votre Confiance Juridique entre de Bonnes Mains", subtitle: "Services notariaux officiels à Tétouan. Au service de Tanger-Tétouan-Al Hoceima avec précision et intégrité.", ctaPrimary: "Prendre Rendez-vous", ctaSecondary: "WhatsApp" },
    home: { 
      stats: { yearsLabel: "Années d'Expérience", contractsLabel: "Actes Notariés", clientsLabel: "Clients Internationaux" }, 
      blogPreview: { title: "Dernières Actualités Juridiques", subtitle: "Restez informé des lois et réglementations marocaines.", viewAll: "Voir tous les articles" }, 
      reviews: { title: "Témoignages Clients", subtitle: "Ce que nos clients disent de nos services à Tétouan.", items: REVIEWS_DATA_FR },
      bookingSection: { title: "Prêt à Sécuriser Votre Avenir ?", subtitle: "Prenez rendez-vous en ligne ou discutez directement avec nous.", ctaBook: "Réservez Maintenant", ctaWhatsapp: "Discuter sur WhatsApp" }, 
      contactSection: { title: "Visitez Notre Bureau", subtitle: "Situé au Wilaya Center, Tétouan." } 
    },
    about: { heroTitle: "Maître Moad EL JAYIDI", heroSubtitle: "Confianza, Expertise et Excellence Juridique à Tétouan", introTitle: "Qui Sommes-Nous", introText: "Notre étude notariale, située au cœur de Tétouan (Wilaya Center), sert des clients à travers la région Tanger-Tétouan avec intégrité. Nous sommes spécialisés dans les transactions immobilières, le droit de la famille et les contrats d'entreprise.", stats: { years: "Années d'Expérience", contracts: "Actes Notariés", clients: "Clients Satisfaits" }, bioTitle: "Le Notaire", bioName: "Maître Moad EL JAYIDI", bioText: "Un notaire distingué fournissant des services experts. Dedié à la modernisation des services notariaux à Tétouan.", credentialsTitle: "Certifications", credentialsText: "Membre de l'Ordre National des Notaires du Maroc.", valuesTitle: "Nos Valeurs", values: ["Confiance", "Précision", "Confidentialité", "Intégrité"], servicesTitle: "Nos Domaines d'Expertise", ctaTitle: "Sécurisons vos affaires juridiques.", ctaButton: "Prendre Rendez-vous" },
    services: { title: "Notre Expertise", subtitle: "Des solutions juridiques complètes à Tétouan & Région.", introText: "Nous fournissons des services juridiques et notariaux complets, garantissant sécurité et confiance.", items: [ { id: 'real-estate', title: "Droit Immobilier", description: "Accompagnement complet pour achat et vente.", iconName: "Building", fullContent: "L'achat d'un bien immobilier au Maroc implique des étapes précises. Nous gérons le compromis et l'acte définitif.", features: ["Compromis de Vente", "Vérification de Titre", "Hypothèque"] }, { id: 'corporate', title: "Droit des Affaires", description: "Création d'entreprises et statuts.", iconName: "Briefcase", fullContent: "Services complets de la création au registre du commerce.", features: ["Création SARL", "Statuts", "Cession de parts"] }, { id: 'family', title: "Droit de la Famille", description: "Mariage, succession, testaments.", iconName: "Users", fullContent: "Assistance pour les contrats de mariage et les successions (Fridha).", features: ["Contrat de Mariage", "Succession", "Testament"] }, { id: 'apostille', title: "Clients Internationaux", description: "Légalisation et Apostille.", iconName: "Globe", fullContent: "Nous facilitons les procédures d'Apostille pour l'étranger.", features: ["Apostille", "Légalisation", "Copies Conformes"] }, { id: 'certification', title: "Certification", description: "Procurations et signatures.", iconName: "FileSignature", fullContent: "Services standards de certification de signature.", features: ["Procuration", "Certification", "Légalisation"] } ], featured: { title: "Besoin d'une Procuration ?", text: "Nous pouvons vous aider rapidement.", cta: "Contact via WhatsApp" }, ctaSection: { title: "Sécurisez vos affaires aujourd'hui !", button: "Prendre Rendez-vous" } },
    documents: { hero: { title: "Documents Requis", subtitle: "Tout ce dont vous avez besoin", cta: "Prendre Rendez-vous" }, intro: "Liste des documents requis pour chaque service.", items: [ { id: "real-estate", title: "Immobilier", iconName: "Building", list: ["CIN ou Passeport", "Titre Foncier", "Certificat de Propriété"] }, { id: "corporate", title: "Affaires", iconName: "Briefcase", list: ["Certificat Négatif", "Statuts", "Attestation Bancaire"] }, { id: "family", title: "Famille", iconName: "Users", list: ["Acte de naissance", "Certificat médical", "Certificat de célibat"] }, { id: "international", title: "International", iconName: "Globe", list: ["Passeport", "Documents originaux", "Apostille"] }, { id: "certification", title: "Certification", iconName: "FileSignature", list: ["Document original", "Pièce d'identité"] } ], tips: { title: "Conseils Utiles", list: ["Copies claires", "Documents originaux", "Validité"] }, cta: { title: "Préparez vos documents !", button: "Réserver", whatsapp: "WhatsApp" } },
    blog: { hero: { title: "Actualités Juridiques", subtitle: "Restez informé des évolutions", cta: "Prendre Rendez-vous" }, intro: "Dernières nouvelles et guides sur le droit marocain.", featuredTitle: "À la Une", searchPlaceholder: "Rechercher...", readMore: "Lire la Suite", categories: "Catégories", latestPosts: "Derniers Articles", noResults: "Aucun article trouvé.", backToBlog: "Retour au Blog", relatedPosts: "Articles Similaires", share: "Partager", publishedOn: "Publié le", readTime: "min", articleCta: { title: "Besoin d'assistance ?", button: "Contactez-nous" }, footerCta: { title: "Restez juridiquement protégé", button: "Réserver" }, posts: [ { ...COMMON_BLOG_POSTS[0], title: "Guide achat immobilier", excerpt: "Tout savoir sur le processus et les taxes.", content: "L'achat d'un bien...", author: "Maître Al-Adl", date: "15/03/2024", readTime: "5" }, { ...COMMON_BLOG_POSTS[1], title: "Créer une SARL au Maroc", excerpt: "Guide étape par étape.", content: "La SARL est la structure...", author: "Équipe Juridique", date: "28/02/2024", readTime: "4" }, { ...COMMON_BLOG_POSTS[2], title: "Contrats de Mariage", excerpt: "Protéger vos biens.", content: "Le régime par défaut...", author: "Maître Al-Adl", date: "10/01/2024", readTime: "3" } ] },
    faq: { hero: { title: "Foire Aux Questions", subtitle: "Réponses aux questions courantes", cta: "Prendre Rendez-vous" }, intro: "Réponses aux questions fréquentes.", searchPlaceholder: "Rechercher...", categories: [ { id: "general", title: "Général", items: [{ question: "Quels documents ?", answer: "Cela dépend du service. Voir la page Documents." }] }, { id: "realestate", title: "Immobilier", items: [{ question: "Durée d'une vente ?", answer: "10-15 jours après enregistrement." }] } ], cta: { title: "Encore des questions ?", text: "Contactez-nous !", button: "Contact", whatsapp: "WhatsApp" } },
    contact: { hero: { title: "Contactez-nous", subtitle: "Nous sommes là pour vous aider" }, infoTitle: "Informations", address: CONTACT_INFO.address, phone: CONTACT_INFO.phone, email: CONTACT_INFO.email, hours: "Lun - Ven: 9h00 - 18h00, Samedi: 09:00 - 13:00", form: { title: "Envoyez un message", name: "Nom Complet", email: "Email", phone: "Téléphone", subject: "Sujet", message: "Message", submit: "Envoyer", address: "Adresse" } },
    booking: { title: "Rendez-vous", subtitle: "Planifiez une consultation.", steps: { service: "Service", datetime: "Date", details: "Détails", confirmation: "Confirmation" }, labels: { selectService: "Service", selectDate: "Date", selectTime: "Heure", yourInfo: "Infos", confirmBtn: "Confirm", backBtn: "Retour", nextBtn: "Suivant", successMessage: "Confirmé !", successSub: "Email envoyé." } },
    chat: { welcome: "Bienvenue.", placeholder: "Écrivez...", send: "Envoyer", support: "Support", offline: "Hors ligne" },
    footer: { rights: "© 2025 Moad El Jayidi Notaire.", disclaimer: "Avis juridique : Information seulement." }
  },
  ar: {
    nav: { home: "الرئيسية", about: "من نحن", services: "خدماتنا", documents: "الوثائق", blog: "المدونة", faq: "أسئلة", contact: "اتصل بنا", bookAppointment: "حجز موعد" },
    hero: { title: "ثقتكم القانونية في أيد أمينة", subtitle: "خدمات توثيق رسمية في تطوان. نخدم جهة طنجة تطوان الحسيمة بكل دقة.", ctaPrimary: "حجز موعد", ctaSecondary: "واتساب" },
    home: { 
      stats: { yearsLabel: "سنوات خبرة", contractsLabel: "عقود موثقة", clientsLabel: "عملاء دوليون" }, 
      blogPreview: { title: "آخر المستجدات", subtitle: "ابق على اطلاع بالقوانين.", viewAll: "عرض الكل" }, 
      reviews: { title: "شهادات العملاء", subtitle: "ماذا يقول عملاؤنا في تطوان.", items: REVIEWS_DATA_AR },
      bookingSection: { title: "هل أنت مستعد؟", subtitle: "احجز موعدك الآن.", ctaBook: "احجز الآن", ctaWhatsapp: "واتساب" }, 
      contactSection: { title: "تفضلوا بزيارة مكتبنا", subtitle: "في مركز الولاية، تطوان." } 
    },
    about: { heroTitle: "الأستاذ معاد الجايدي", heroSubtitle: "الثقة والخبرة والتميز في تطوان", introTitle: "من نحن", introText: "يقع مكتبنا في قلب تطوان (مركز الولاية) ويخدم العملاء في جميع أنحاء المنطقة بنزاهة.", stats: { years: "سنوات خبرة", contracts: "عقود", clients: "عملاء" }, bioTitle: "الموثق", bioName: "الأستاذ معاد الجايدي", bioText: "موثق متميز يقدم خدمات متخصصة.", credentialsTitle: "اعتمادات", credentialsText: "عضو الهيئة الوطنية للموثقين.", valuesTitle: "قيمنا", values: ["ثقة", "دقة", "سرية", "نزاهة"], servicesTitle: "مجالاتنا", ctaTitle: "أمن معاملاتك اليوم.", ctaButton: "حجز موعد" },
    services: { title: "مجالات الخبرة", subtitle: "حلول قانونية شاملة في تطوان والمنطقة.", introText: "نقدم خدمات قانونية وتوثيقية شاملة لضمان الأمن والثقة.", items: [ { id: 'real-estate', title: "عقارات", description: "دعم شامل لبيع وشراء العقارات.", iconName: "Building", fullContent: "إجراءات شراء العقار والتحقق من الملكية.", features: ["وعد بالبيع", "تحقق ملكية", "رهن"] }, { id: 'corporate', title: "شركات", description: "تأسيس الشركات وتعديل الأنظمة.", iconName: "Briefcase", fullContent: "خدمات شاملة من الشهادة السلبية إلى السجل التجاري.", features: ["تأسيس", "أنظمة أساسية", "تفويت حصص"] }, { id: 'family', title: "أسرة", description: "عقود الزواج والتركات.", iconName: "Users", fullContent: "مساعدة في عقود الزواج والوصايا.", features: ["زواج", "تركة", "وصية"] }, { id: 'apostille', title: "دولي", description: "أبوستيل وتصديق.", iconName: "Globe", fullContent: "تسهيل إجراءات الوثائق الأجنبية.", features: ["أبوستيل", "تصديق", "نسخ مطابقة"] }, { id: 'certification', title: "توثيق", description: "وكالات وتصحيح إمضاء.", iconName: "FileSignature", fullContent: "خدمات توثيق التوقيعات.", features: ["وكالة", "تصديق", "نسخ"] } ], featured: { title: "تحتاج وكالة؟", text: "نساعدك بسرعة.", cta: "واتساب" }, ctaSection: { title: "أمن معاملاتك!", button: "حجز موعد" } },
    documents: { hero: { title: "الوثائق المطلوبة", subtitle: "كل ما تحتاج لتحضيره", cta: "حجز موعد" }, intro: "قائمة بالوثائق المطلوبة لتسهيل الإجراءات.", items: [ { id: "real-estate", title: "عقارات", iconName: "Building", list: ["بطاقة وطنية", "رسم عقاري"] }, { id: "corporate", title: "شركات", iconName: "Briefcase", list: ["شهادة سلبية", "هوية الشركاء"] }, { id: "family", title: "أسرة", iconName: "Users", list: ["عقد ازدياد", "شهادة خطوبة"] }, { id: "international", title: "دولي", iconName: "Globe", list: ["جواز سفر", "وثائق أصلية"] }, { id: "certification", title: "توثيق", iconName: "FileSignature", list: ["وثيقة أصلية", "هوية"] } ], tips: { title: "نصائح", list: ["نسخ واضحة", "أصول", "صلاحية"] }, cta: { title: "جهز وثائقك!", button: "حجز", whatsapp: "واتساب" } },
    blog: { hero: { title: "الأخبار القانونية", subtitle: "مستجدات القانون", cta: "حجز" }, intro: "آخر الأخبار والنصائح القانونية.", featuredTitle: "مميز", searchPlaceholder: "بحث...", readMore: "اقرأ المزيد", categories: "تصنيفات", latestPosts: "أحدث المقالات", noResults: "لا يوجد.", backToBlog: "العودة للمدونة", relatedPosts: "مقالات ذات صلة", share: "مشاركة", publishedOn: "نشر في", readTime: "دقيقة", articleCta: { title: "مساعدة؟", button: "اتصل بنا" }, footerCta: { title: "أمان قانوني", button: "حجز موعد" }, posts: [ { ...COMMON_BLOG_POSTS[0], title: "دليل شراء العقار", excerpt: "كل ما تحتاج معرفته.", content: "شراء العقار...", author: "الأستاذ معاد الجايدي", date: "15/03/2024", readTime: "5", tags: ["عقارات"] }, { ...COMMON_BLOG_POSTS[1], title: "تأسيس شركة", excerpt: "دليل خطوة بخطوة.", content: "الشركات...", author: "الفريق", date: "28/02/2024", readTime: "4", tags: ["أعمال"] }, { ...COMMON_BLOG_POSTS[2], title: "عقود الزواج", excerpt: "حماية الأصول.", content: "النظام المالي...", author: "الأستاذ معاد الجايدي", date: "10/01/2024", readTime: "3", tags: ["أسرة"] } ] },
    faq: { hero: { title: "أسئلة متكررة", subtitle: "إجابات شائعة", cta: "حجز" }, intro: "إجابات على تساؤلاتكم.", searchPlaceholder: "بحث...", categories: [ { id: "general", title: "عام", items: [{ question: "الوثائق؟", answer: "حسب الخدمة." }] }, { id: "realestate", title: "عقارات", items: [{ question: "المدة؟", answer: "10-15 يوم." }] } ], cta: { title: "أسئلة أخرى؟", text: "اتصل بنا!", button: "اتصل", whatsapp: "واتساب" } },
    contact: { hero: { title: "اتصل بنا", subtitle: "نحن هنا للمساعدة" }, infoTitle: "معلومات", address: "الحي الإداري (الولاية)، مجمع ولاية سنتر، بلوك 3، عمارة 3، رقم B3، تطوان 93000، المغرب", phone: "+212 5 39 99 82 99", email: "etude.eljayidi@gmail.com", hours: "الاثنين - الجمعة: 9:00 - 18:00، السبت: 09:00 - 13:00", form: { title: "راسلنا", name: "الاسم", email: "البريد", phone: "الهاتف", subject: "الموضوع", message: "الرسالة", submit: "إرسال", address: "العنوان" } },
    booking: { title: "حجز موعد", subtitle: "جدولة استشارة.", steps: { service: "خدمة", datetime: "وقت", details: "بيانات", confirmation: "تأكيد" }, labels: { selectService: "اختر خدمة", selectDate: "تاريخ", selectTime: "وقت", yourInfo: "معلوماتك", confirmBtn: "تأكيد", backBtn: "رجوع", nextBtn: "تالي", successMessage: "تم!", successSub: "تم الإرسال." } },
    chat: { welcome: "مرحباً بك عند الأستاذ معاد الجايدي.", placeholder: "اكتب...", send: "إرسال", support: "دعم", offline: "غير متصل" },
    footer: { rights: "جميع الحقوق محفوظة © 2025 الأستاذ معاد الجايدي.", disclaimer: "إشعار قانوني." }
  },
  es: {
    nav: { home: "Inicio", about: "Nosotros", services: "Servicios", documents: "Documentos", blog: "Blog", faq: "FAQ", contact: "Contacto", bookAppointment: "Cita" },
    hero: { title: "Su Confianza Legal en Buenas Manos", subtitle: "Servicios notariales oficiales en Tetuán. Sirviendo a Tánger-Tetuán-Alhucemas.", ctaPrimary: "Reservar", ctaSecondary: "WhatsApp" },
    home: { 
      stats: { yearsLabel: "Años de Experiencia", contractsLabel: "Contratos", clientsLabel: "Clientes" }, 
      blogPreview: { title: "Noticias Legales", subtitle: "Manténgase informado.", viewAll: "Ver todo" }, 
      reviews: { title: "Testimonios", subtitle: "Lo que dicen nuestros clientes en Tetuán.", items: REVIEWS_DATA_ES },
      bookingSection: { title: "¿Listo?", subtitle: "Reserve en línea.", ctaBook: "Reservar", ctaWhatsapp: "WhatsApp" }, 
      contactSection: { title: "Visítenos", subtitle: "En Wilaya Center, Tetuán." } 
    },
    about: { heroTitle: "Maître Moad EL JAYIDI", heroSubtitle: "Confianza y Excelencia en Tetuán", introTitle: "Quiénes Somos", introText: "Nuestra notaría ubicada en el corazón de Tetuán (Wilaya Center) sirve a clientes en toda la región.", stats: { years: "Años", contracts: "Contratos", clients: "Clientes" }, bioTitle: "El Notario", bioName: "Maître Moad EL JAYIDI", bioText: "Graduado distinguido. Dedicado a modernizar los servicios notariales.", credentialsTitle: "Credenciales", credentialsText: "Miembro de la Orden Nacional.", valuesTitle: "Valores", values: ["Confianza", "Precisión", "Integridad"], servicesTitle: "Experiencia", ctaTitle: "Asegure sus asuntos.", ctaButton: "Reservar" },
    services: { title: "Experiencia", subtitle: "Soluciones integrales en Tetuán.", introText: "Servicios legales completos.", items: [ { id: 'real-estate', title: "Inmobiliario", description: "Compraventa.", iconName: "Building", fullContent: "Gestión completa de propiedad.", features: ["Compraventa", "Títulos", "Hipoteca"] }, { id: 'corporate', title: "Corporativo", description: "Empresas.", iconName: "Briefcase", fullContent: "Creación de empresas.", features: ["Creación", "Estatutos", "Acciones"] }, { id: 'family', title: "Familia", description: "Matrimonio y herencia.", iconName: "Users", fullContent: "Contratos familiares.", features: ["Matrimonio", "Herencia", "Testamento"] }, { id: 'apostille', title: "Internacional", description: "Apostilla.", iconName: "Globe", fullContent: "Legalización internacional.", features: ["Apostilla", "Legalización", "Copias"] }, { id: 'certification', title: "Certificación", description: "Poderes.", iconName: "FileSignature", fullContent: "Firmas y copias.", features: ["Poder", "Firma", "Copia"] } ], featured: { title: "¿Poder Notarial?", text: "Ayuda rápida.", cta: "WhatsApp" }, ctaSection: { title: "¡Asegure sus asuntos!", button: "Reservar" } },
    documents: { hero: { title: "Documentos", subtitle: "Lo que necesita", cta: "Reservar" }, intro: "Lista de requisitos.", items: [ { id: "real-estate", title: "Inmobiliario", iconName: "Building", list: ["DNI", "Título"] }, { id: "corporate", title: "Corporativo", iconName: "Briefcase", list: ["Certificado", "Socios"] }, { id: "family", title: "Familia", iconName: "Users", list: ["Nacimiento", "Soltería"] }, { id: "international", title: "Internacional", iconName: "Globe", list: ["Pasaporte", "Originales"] }, { id: "certification", title: "Certificación", iconName: "FileSignature", list: ["Original", "ID"] } ], tips: { title: "Consejos", list: ["Copias claras", "Originales", "Validez"] }, cta: { title: "Prepare sus documentos.", button: "Reservar", whatsapp: "WhatsApp" } },
    blog: { hero: { title: "Noticias", subtitle: "Actualidad legal", cta: "Reservar" }, intro: "Últimas noticias y guías.", featuredTitle: "Destacado", searchPlaceholder: "Buscar...", readMore: "Leer", categories: "Categorías", latestPosts: "Últimos", noResults: "No encontrado.", backToBlog: "Volver", relatedPosts: "Relacionados", share: "Compartir", publishedOn: "Publicado", readTime: "min", articleCta: { title: "¿Ayuda?", button: "Contactar" }, footerCta: { title: "Seguridad legal", button: "Reservar" }, posts: [ { ...COMMON_BLOG_POSTS[0], title: "Guía Compra", excerpt: "Proceso legal.", content: "Comprar...", author: "Maître Al-Adl", date: "15/03/2024", readTime: "5", tags: ["Inmobiliario"] }, { ...COMMON_BLOG_POSTS[1], title: "Crear Empresa", excerpt: "Paso a paso.", content: "La SARL...", author: "Equipo", date: "28/02/2024", readTime: "4", tags: ["Negocios"] }, { ...COMMON_BLOG_POSTS[2], title: "Contratos Matrimonio", excerpt: "Bienes.", content: "Régimen...", author: "Maître Al-Adl", date: "10/01/2024", readTime: "3", tags: ["Familia"] } ] },
    faq: { hero: { title: "FAQ", subtitle: "Preguntas frecuentes", cta: "Reservar" }, intro: "Respuestas comunes.", searchPlaceholder: "Buscar...", categories: [ { id: "general", title: "General", items: [{ question: "¿Documentos?", answer: "Ver página." }] }, { id: "realestate", title: "Inmobiliario", items: [{ question: "¿Duración?", answer: "10-15 días." }] } ], cta: { title: "¿Preguntas?", text: "Contáctenos.", button: "Contacto", whatsapp: "WhatsApp" } },
    contact: { hero: { title: "Contacto", subtitle: "Estamos aquí" }, infoTitle: "Información", address: "Quartier Administratif (WILAYA), complexe Wilaya Center, Bloc 3, Imm 3, n°B3, Tetouan 93000, Maroc", phone: "+212 5 39 99 82 99", email: "etude.eljayidi@gmail.com", hours: "Lun - Vie: 9:00 - 18:00, Sáb: 09:00 - 13:00", form: { title: "Mensaje", name: "Nombre", email: "Email", phone: "Tel", subject: "Asunto", message: "Mensaje", submit: "Enviar", address: "Dirección" } },
    booking: { title: "Cita", subtitle: "Programe.", steps: { service: "Servicio", datetime: "Fecha", details: "Detalles", confirmation: "Confirmación" }, labels: { selectService: "Servicio", selectDate: "Fecha", selectTime: "Hora", yourInfo: "Info", confirmBtn: "Confirmar", backBtn: "Atrás", nextBtn: "Siguiente", successMessage: "¡Confirmado!", successSub: "Email enviado." } },
    chat: { welcome: "Bienvenido.", placeholder: "Escriba...", send: "Enviar", support: "Soporte", offline: "Desconectado" },
    footer: { rights: "© 2025 Moad El Jayidi Notaire.", disclaimer: "Aviso legal." }
  }
};