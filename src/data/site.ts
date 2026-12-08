import type { ConfigSite } from './tipos';

/**
 * ================================================================
 *  CONFIGURAÇÃO DO CLIENTE — o único arquivo que muda por projeto
 * ================================================================
 *  Tudo marcado com [PENDENTE] é conteúdo de DEMONSTRAÇÃO.
 *  Substitua por dados confirmados pelo cliente (veja o briefing).
 *  `npm run check:conteudo` lista o que ainda falta e bloqueia o
 *  build de produção (PUBLIC_INDEXAVEL=true) enquanto houver pendências.
 *
 *  Regras (docs 01, 02 e 05):
 *  - Não inventar preços, avaliações, anos de experiência, prêmios.
 *  - Depoimentos só reais e com autorização registrada.
 *  - Dados de NAP (nome, endereço, telefone) iguais aos perfis oficiais.
 */
export const site: ConfigSite = {
  negocio: {
    nome: '[PENDENTE] Oficina Exemplo',
    tipoSchema: 'AutoRepair',
    descricaoCurta:
      '[PENDENTE] Oficina mecânica para carros de passeio, com diagnóstico explicado antes de qualquer serviço.',
    telefone: '[PENDENTE] (11) 0000-0000',
    whatsapp: '5511000000000',
    mensagemWhatsapp: 'Olá! Vim pelo site e gostaria de um orçamento.',
    email: 'contato@exemplo.com.br',
    endereco: {
      rua: '[PENDENTE] Rua Exemplo, 123',
      bairro: 'Centro',
      cidade: 'São Paulo',
      uf: 'SP',
      cep: '00000-000',
      pais: 'BR',
    },
    horarios: [
      { dias: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], abre: '08:00', fecha: '18:00' },
      { dias: ['Saturday'], abre: '08:00', fecha: '12:00' },
    ],
    areaAtendida: ['[PENDENTE] Centro', 'Bairro A', 'Bairro B'],
    perfisOficiais: [],
  },

  seo: {
    titulo: '[PENDENTE] Oficina mecânica no Centro de São Paulo | Oficina Exemplo',
    descricao:
      '[PENDENTE] Revisão, freios e suspensão com diagnóstico explicado antes do serviço. Atendemos o Centro de São Paulo. Peça seu orçamento pelo WhatsApp.',
    imagemOg: '/og-image.png',
    idioma: 'pt-BR',
  },

  conteudo: {
    hero: {
      titulo: '[PENDENTE] Oficina mecânica no Centro de São Paulo',
      subtitulo:
        '[PENDENTE] Revisão, freios e suspensão para carros de passeio. Você recebe o diagnóstico explicado e aprova o orçamento antes de começarmos.',
      ctaPrincipal: 'Pedir orçamento pelo WhatsApp',
      altImagem: '[PENDENTE] Fachada da oficina',
    },
    servicos: {
      titulo: 'Serviços',
      intro: '[PENDENTE] O que fazemos, com foco no que os clientes mais procuram.',
      itens: [
        { titulo: '[PENDENTE] Revisão preventiva', descricao: 'Descrição real do serviço, do que está incluso e para quem é indicado.' },
        { titulo: '[PENDENTE] Freios', descricao: 'Descrição real do serviço.' },
        { titulo: '[PENDENTE] Suspensão', descricao: 'Descrição real do serviço.' },
      ],
    },
    diferenciais: {
      titulo: 'Por que escolher a gente',
      itens: [
        { titulo: '[PENDENTE] Diferencial verificável', descricao: 'Algo que o cliente comprova, por exemplo "orçamento por escrito antes do serviço".' },
        { titulo: '[PENDENTE] Diferencial verificável', descricao: 'Evite superlativos sem prova ("o melhor da cidade").' },
      ],
    },
    processo: {
      titulo: 'Como funciona',
      passos: [
        { titulo: 'Você chama no WhatsApp', descricao: '[PENDENTE] Conte o que está acontecendo com o carro.' },
        { titulo: 'Diagnóstico', descricao: '[PENDENTE] Avaliamos e explicamos o problema.' },
        { titulo: 'Orçamento aprovado', descricao: '[PENDENTE] Só começamos depois da sua aprovação.' },
      ],
    },
    faq: {
      titulo: 'Perguntas frequentes',
      itens: [
        { pergunta: '[PENDENTE] Preciso agendar?', resposta: 'Resposta real confirmada com o cliente.' },
        { pergunta: '[PENDENTE] Quais formas de pagamento vocês aceitam?', resposta: 'Resposta real confirmada com o cliente.' },
      ],
    },
    depoimentos: [],
    ctaFinal: {
      titulo: 'Fale com a gente',
      texto: '[PENDENTE] Chame no WhatsApp ou ligue. Respondemos em horário comercial.',
    },
  },

  legal: {
    razaoSocial: '[PENDENTE] Razão Social Ltda.',
    cnpj: '',
    emailPrivacidade: 'privacidade@exemplo.com.br',
    privacidadeAtualizadaEm: '2026-12-08',
  },
};
