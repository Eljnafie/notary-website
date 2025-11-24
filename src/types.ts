export type Language = 'en' | 'fr' | 'ar' | 'es';

export interface ReviewItem {
  id: string;
  name: string;
  role: string;
  text: string;
  rating: number;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  fullContent?: string;
  features?: string[];
}

export interface DocumentCategory {
  id: string;
  title: string;
  iconName: string;
  list: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQCategory {
  id: string;
  title: string;
  items: FAQItem[];
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: string;
  image: string;
  readTime: string;
  tags: string[];
}

export interface Translations {
  nav: {
    home: string;
    about: string;
    services: string;
    documents: string;
    blog: string;
    faq: string;
    contact: string;
    bookAppointment: string;
  };
  hero: {
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  home: {
    stats: {
      yearsLabel: string;
      contractsLabel: string;
      clientsLabel: string;
    };
    blogPreview: {
      title: string;
      subtitle: string;
      viewAll: string;
    };
    reviews: {
      title: string;
      subtitle: string;
      items: ReviewItem[];
    };
    bookingSection: {
      title: string;
      subtitle: string;
      ctaBook: string;
      ctaWhatsapp: string;
    };
    contactSection: {
        title: string;
        subtitle: string;
    }
  };
  about: {
    heroTitle: string;
    heroSubtitle: string;
    introTitle: string;
    introText: string;
    stats: {
      years: string;
      contracts: string;
      clients: string;
    };
    bioTitle: string;
    bioName: string;
    bioText: string;
    credentialsTitle: string;
    credentialsText: string;
    valuesTitle: string;
    values: string[];
    servicesTitle: string;
    ctaTitle: string;
    ctaButton: string;
  };
  services: {
    title: string;
    subtitle: string;
    introText: string;
    items: ServiceItem[];
    featured: {
        title: string;
        text: string;
        cta: string;
    };
    ctaSection: {
        title: string;
        button: string;
    };
  };
  documents: {
    hero: {
        title: string;
        subtitle: string;
        cta: string;
    };
    intro: string;
    items: DocumentCategory[];
    tips: {
        title: string;
        list: string[];
    };
    cta: {
        title: string;
        button: string;
        whatsapp: string;
    };
  };
  blog: {
    hero: {
      title: string;
      subtitle: string;
      cta: string;
    };
    intro: string;
    featuredTitle: string;
    searchPlaceholder: string;
    readMore: string;
    categories: string;
    latestPosts: string;
    noResults: string;
    backToBlog: string;
    relatedPosts: string;
    share: string;
    publishedOn: string;
    readTime: string;
    articleCta: {
      title: string;
      button: string;
    };
    footerCta: {
      title: string;
      button: string;
    };
    posts: BlogPost[];
  };
  faq: {
    hero: {
      title: string;
      subtitle: string;
      cta: string;
    };
    intro: string;
    searchPlaceholder: string;
    categories: FAQCategory[];
    cta: {
      title: string;
      text: string;
      button: string;
      whatsapp: string;
    };
  };
  contact: {
    hero: {
      title: string;
      subtitle: string;
    };
    infoTitle: string;
    address: string;
    phone: string;
    email: string;
    hours: string;
    form: {
      title: string;
      name: string;
      email: string;
      phone: string;
      subject: string;
      message: string;
      submit: string;
      address: string;
    };
  };
  booking: {
    title: string;
    subtitle: string;
    steps: {
      service: string;
      datetime: string;
      details: string;
      confirmation: string;
    };
    labels: {
      selectService: string;
      selectDate: string;
      selectTime: string;
      yourInfo: string;
      confirmBtn: string;
      backBtn: string;
      nextBtn: string;
      successMessage: string;
      successSub: string;
    };
  };
  chat: {
    welcome: string;
    placeholder: string;
    send: string;
    support: string;
    offline: string;
  };
  footer: {
    rights: string;
    disclaimer: string;
  };
}