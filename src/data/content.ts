// =====================================================
// ARQUIVO DE CONFIGURAÇÃO - EDITE AQUI SEUS DADOS
// =====================================================

export const siteConfig = {
  // Informações básicas
  name: "PetVida Itajaí",
  slogan: "Cuidado completo para seu melhor amigo",
  
  // Contato - EDITE O NÚMERO DO WHATSAPP AQUI
  whatsapp: "5547999999999", // Formato: 55 + DDD + número (sem espaços ou traços)
  phone: "(47) 99999-9999",
  email: "contato@petvidaitajai.com.br",
  
  // Endereço
  address: {
    street: "Rua Uruguai, 1234",
    neighborhood: "Centro",
    city: "Itajaí",
    state: "SC",
    zip: "88301-000",
    googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14198.099999999999!2d-48.6500!3d-26.9000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDU0JzAwLjAiUyA0OMKwMzknMDAuMCJX!5e0!3m2!1spt-BR!2sbr!4v1600000000000!5m2!1spt-BR!2sbr"
  },
  
  // Horários de funcionamento
  hours: {
    weekdays: "08:00 às 19:00",
    saturday: "08:00 às 17:00",
    sunday: "Fechado"
  },
  
  // Links sociais
  social: {
    instagram: "https://instagram.com/petvidaitajai",
    google: "https://g.page/petvidaitajai"
  },
  
  // CNPJ
  cnpj: "00.000.000/0001-00"
};

// Bairros atendidos - ADICIONE OU REMOVA BAIRROS
export const neighborhoods = [
  "Centro",
  "Fazenda",
  "Cordeiros",
  "São Vicente",
  "Ressacada",
  "Dom Bosco",
  "Vila Operária",
  "Cidade Nova",
  "São João",
  "Praia Brava",
  "Cabeçudas",
  "Barra do Rio"
];

// Serviços oferecidos
export const services = [
  {
    id: "banho",
    name: "Banho Completo",
    description: "Banho com shampoo especial, secagem e escovação",
    icon: "bath",
    price: "A partir de R$ 45"
  },
  {
    id: "tosa",
    name: "Tosa Higiênica",
    description: "Tosa das áreas íntimas, patas e focinho",
    icon: "scissors",
    price: "A partir de R$ 35"
  },
  {
    id: "banho-tosa",
    name: "Banho + Tosa",
    description: "Combo completo de banho e tosa personalizada",
    icon: "sparkles",
    price: "A partir de R$ 70"
  },
  {
    id: "tosa-tesoura",
    name: "Tosa na Tesoura",
    description: "Tosa artística e modelagem com tesoura",
    icon: "wand",
    price: "A partir de R$ 90"
  },
  {
    id: "spa",
    name: "Spa Premium",
    description: "Tratamento completo com hidratação e massagem",
    icon: "heart",
    price: "A partir de R$ 120"
  },
  {
    id: "higienizacao",
    name: "Higienização",
    description: "Limpeza de ouvidos, corte de unhas e glândulas",
    icon: "shield",
    price: "A partir de R$ 40"
  }
];

// Planos de preços
export const pricingPlans = [
  {
    id: "banho-basico",
    name: "Banho Básico",
    description: "Ideal para manutenção regular",
    featured: false,
    basePrice: {
      small: 45,
      medium: 55,
      large: 70
    },
    includes: [
      "Banho com shampoo premium",
      "Secagem completa",
      "Escovação",
      "Perfume suave",
      "Laço ou bandana"
    ]
  },
  {
    id: "banho-tosa",
    name: "Banho + Tosa",
    description: "O mais escolhido pelos tutores",
    featured: true,
    basePrice: {
      small: 70,
      medium: 90,
      large: 120
    },
    includes: [
      "Tudo do Banho Básico",
      "Tosa higiênica",
      "Tosa à máquina ou tesoura",
      "Corte de unhas",
      "Limpeza de ouvidos"
    ]
  },
  {
    id: "spa-premium",
    name: "Premium Spa",
    description: "Experiência completa de bem-estar",
    featured: false,
    basePrice: {
      small: 120,
      medium: 150,
      large: 190
    },
    includes: [
      "Tudo do Banho + Tosa",
      "Hidratação profunda",
      "Massagem relaxante",
      "Aromaterapia",
      "Tratamento de pelos",
      "Escovação dental"
    ]
  }
];

// Extras disponíveis
export const extras = [
  { id: "hidratacao", name: "Hidratação", price: 25 },
  { id: "unhas", name: "Corte de unhas", price: 15 },
  { id: "ouvido", name: "Limpeza de ouvido", price: 15 },
  { id: "leva-traz", name: "Leva e traz", price: 30 }
];

// Tipos de atendimento para o wizard
export const serviceTypes = [
  { id: "banho", label: "Banho" },
  { id: "banho-tosa", label: "Banho + Tosa" },
  { id: "tosa-tesoura", label: "Tosa na Tesoura" },
  { id: "higienizacao", label: "Higienização" },
  { id: "spa-premium", label: "Spa Premium" },
  { id: "outro", label: "Outro" }
];

// Portes
export const petSizes = [
  { id: "small", label: "Pequeno", description: "Até 10kg" },
  { id: "medium", label: "Médio", description: "10 a 25kg" },
  { id: "large", label: "Grande", description: "Acima de 25kg" }
];

// Períodos
export const periods = [
  { id: "manha", label: "Manhã", time: "08:00 - 12:00" },
  { id: "tarde", label: "Tarde", time: "12:00 - 17:00" },
  { id: "noite", label: "Noite", time: "17:00 - 19:00" }
];

// Depoimentos
export const testimonials = [
  {
    name: "Maria Clara",
    neighborhood: "Centro",
    rating: 5,
    text: "Meu Thor adora ir ao PetVida! A equipe é super carinhosa e ele sempre volta cheiroso e lindo.",
    petName: "Thor",
    petType: "Golden Retriever"
  },
  {
    name: "João Pedro",
    neighborhood: "Fazenda",
    rating: 5,
    text: "Serviço impecável! A tosa ficou perfeita e o atendimento é muito atencioso. Recomendo demais!",
    petName: "Mel",
    petType: "Shih Tzu"
  },
  {
    name: "Ana Beatriz",
    neighborhood: "Cordeiros",
    rating: 5,
    text: "Ambiente super limpo e organizado. A Luna sempre fica calma lá, o que é raro para ela!",
    petName: "Luna",
    petType: "Poodle"
  },
  {
    name: "Carlos Eduardo",
    neighborhood: "São Vicente",
    rating: 5,
    text: "O leva e traz é uma mão na roda! Muito prático e o serviço sempre excelente.",
    petName: "Bob",
    petType: "Labrador"
  },
  {
    name: "Fernanda Lima",
    neighborhood: "Ressacada",
    rating: 5,
    text: "Minha gata é muito medrosa, mas a equipe conseguiu fazer tudo com muito cuidado. Amei!",
    petName: "Mimi",
    petType: "Persa"
  },
  {
    name: "Roberto Santos",
    neighborhood: "Dom Bosco",
    rating: 5,
    text: "Preço justo e qualidade excelente. O Max fica lindo depois do banho! Melhor pet shop de Itajaí.",
    petName: "Max",
    petType: "Bulldog Francês"
  }
];

// FAQ
export const faqItems = [
  {
    question: "Como funciona o agendamento?",
    answer: "Você pode agendar pelo nosso formulário online, que envia uma mensagem para nosso WhatsApp. Confirmamos a disponibilidade e valores em até 30 minutos durante o horário comercial."
  },
  {
    question: "Vocês fazem leva e traz?",
    answer: "Sim! Atendemos diversos bairros de Itajaí. O valor do leva e traz é de R$ 30,00 (ida e volta) para a maioria dos bairros. Consulte disponibilidade."
  },
  {
    question: "Meu pet precisa estar com vacinas em dia?",
    answer: "Sim, para a segurança de todos os pets, pedimos que as vacinas estejam atualizadas. Principalmente V10 e antirrábica."
  },
  {
    question: "Quanto tempo demora o banho e tosa?",
    answer: "Em média, o banho leva de 1 a 2 horas e o combo banho + tosa de 2 a 3 horas, dependendo do porte e condição do pelo."
  },
  {
    question: "Atendem gatos?",
    answer: "Sim! Temos profissionais especializados em felinos, com ambiente separado para garantir o conforto e reduzir o estresse do seu gatinho."
  },
  {
    question: "Os produtos são seguros?",
    answer: "Utilizamos apenas produtos profissionais, hipoalergênicos e específicos para cada tipo de pelo e pele. Temos opções para pets com sensibilidades."
  },
  {
    question: "Posso acompanhar o serviço?",
    answer: "Por questões de segurança e para manter o pet calmo, pedimos que aguarde na recepção. Mas enviamos fotos durante o processo!"
  },
  {
    question: "Quais formas de pagamento vocês aceitam?",
    answer: "Aceitamos Pix, dinheiro, cartões de débito e crédito (até 3x sem juros). Também temos pacotes mensais com desconto."
  }
];

// Diferenciais para a seção Hero
export const highlights = [
  {
    icon: "clock",
    title: "Hora Marcada",
    description: "Sem filas, atendimento pontual"
  },
  {
    icon: "users",
    title: "Equipe Especializada",
    description: "Profissionais certificados"
  },
  {
    icon: "shield",
    title: "Higienização Total",
    description: "Ambiente sempre limpo"
  }
];

// Sobre a empresa
export const about = {
  title: "Sobre o PetVida",
  subtitle: "Mais de 5 anos cuidando dos pets de Itajaí",
  description: `O PetVida nasceu do amor pelos animais e da vontade de oferecer um serviço de excelência em Itajaí. 
  
Nossa equipe é formada por profissionais apaixonados e qualificados, que tratam cada pet como se fosse seu próprio.

Investimos constantemente em equipamentos modernos, produtos de alta qualidade e capacitação da equipe para garantir o melhor cuidado para seu melhor amigo.`,
  differentials: [
    "Ambiente climatizado e aconchegante",
    "Produtos premium e hipoalergênicos",
    "Equipe treinada para lidar com pets ansiosos",
    "Protocolos rígidos de higiene",
    "Fotos e vídeos durante o atendimento",
    "Estacionamento próprio"
  ]
};
