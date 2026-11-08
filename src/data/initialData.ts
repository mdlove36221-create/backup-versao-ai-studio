import { CalendarEvent, Ministry, Note, PrayerRequest, UserProfile } from '../types/church';

export const INITIAL_USER: UserProfile = {
  id: 'usr_pastor',
  name: 'Pr. Marcos & Pra. Raquel',
  role: 'admin',
  email: 'pastor@ministerioamordedeus.com.br',
  phone: '(11) 98765-4321',
};

export const INITIAL_MINISTRIES: Ministry[] = [
  {
    id: 'min_louvor',
    name: 'Ministério de Louvor',
    category: 'louvor',
    description: 'Escalas, cantores, músicos, ensaios, repertório e programações.',
    details: 'Responsável pela condução da adoração e louvor congregacional em todos os cultos e eventos solenes da igreja.',
    imageUrl: '/src/assets/images/worship_ministry_1794094433292.jpg',
    leaderName: 'Pr. Rafael Santos & Débora Lins',
    leaderPhone: '(11) 99123-4567',
    leaderRole: 'Ministro de Louvor & Regente',
    rehearsals: 'Sábados às 16:30 e Terças às 18:30 (pré-culto)',
    recentNotice: 'Ensaio geral para a Conferência de Avivamento neste sábado pontualmente às 16h30.',
    members: [
      { id: 'm1', name: 'Lucas Mendes', role: 'Tecladista / Diretor Musical', phone: '(11) 98111-2233', status: 'ativo' },
      { id: 'm2', name: 'Sara Costa', role: 'Vocal Soprano', phone: '(11) 98222-3344', status: 'ativo' },
      { id: 'm3', name: 'Gabriel Pires', role: 'Baterista', phone: '(11) 98333-4455', status: 'ativo' },
      { id: 'm4', name: 'Beatriz Moura', role: 'Violão & Vocal Contralto', phone: '(11) 98444-5566', status: 'ativo' },
      { id: 'm5', name: 'Felipe Andrade', role: 'Baixista', phone: '(11) 98555-6677', status: 'ativo' },
      { id: 'm6', name: 'Daniela Lima', role: 'Backing Vocal / Tenor', phone: '(11) 98666-7788', status: 'em_treinamento' },
    ],
    scales: [
      {
        id: 's_louvor_1',
        date: '2026-11-08',
        time: '19:00',
        title: 'Culto da Família & Santa Ceia',
        worshipLeader: 'Pr. Rafael Santos',
        musicians: ['Lucas Mendes (Teclado)', 'Gabriel Pires (Bateria)', 'Felipe Andrade (Baixo)'],
        singers: ['Débora Lins', 'Sara Costa', 'Beatriz Moura'],
        notes: 'Passar repertório às 17h45 no templo.'
      },
      {
        id: 's_louvor_2',
        date: '2026-11-10',
        time: '19:30',
        title: 'Culto de Doutrina e Ensino',
        worshipLeader: 'Beatriz Moura',
        musicians: ['Lucas Mendes (Teclado/Violão)'],
        singers: ['Sara Costa', 'Daniela Lima'],
        notes: 'Momento de adoração intimista (3 canções congregacionais).'
      }
    ],
    repertoire: [
      {
        id: 'rep_1',
        title: 'Bondade de Deus',
        artist: 'Isaías Saad',
        tone: 'G (Sol Maior)',
        bpm: 70,
        lyricsPreview: 'Te amo, Deus, Tua graça nunca falha...',
        fullLyrics: `Te amo, Deus\nTua graça nunca falha\nTodos os dias\nEu estou em Tuas mãos\n\nDesde quando me levanto\nAté eu me deitar\nEu cantarei da bondade de Deus\n\nÉs fiel em todo tempo\nEm todo tempo Tu és tão, tão bom\nCom todo fôlego que tenho\nEu cantarei da bondade de Deus`,
        chordsSnippet: `Intro: G  C  G  D\nG                      C\nTe amo, Deus, Tua graça nunca falha\nG                     D\nTodos os dias eu estou em Tuas mãos`,
        link: 'https://youtube.com'
      },
      {
        id: 'rep_2',
        title: 'Me Atraiu',
        artist: 'Gabriela Rocha',
        tone: 'E (Mi Maior)',
        bpm: 68,
        lyricsPreview: 'Eu não sei o que o Senhor viu em mim...',
        fullLyrics: `Eu não sei o que o Senhor viu em mim\nMas o que Ele viu eu não sei\nEu só sei que me atraiu\nE não me deixa ir embora\n\nEle me olhou nos olhos\nE disse: Filho, você é Meu\nE o Seu amor me conquistou\nPara todo o sempre`,
        chordsSnippet: `Intro: E  B  C#m  A\nE                     B\nEu não sei o que o Senhor viu em mim\nC#m                   A\nMas o que Ele viu eu não sei`,
        link: 'https://youtube.com'
      },
      {
        id: 'rep_3',
        title: 'Porque Ele Vive',
        artist: 'Harpa Cristã (Hino 545)',
        tone: 'A (Lá Maior)',
        bpm: 72,
        lyricsPreview: 'Deus enviou Seu Filho amado...',
        fullLyrics: `Deus enviou Seu Filho amado\nPara morrer em meu lugar\nNa cruz pagou por meus pecados\nMas ressurgiu e vivo com o Pai está\n\nPorque Ele vive, posso crer no amanhã\nPorque Ele vive, temor não há\nMas eu bem sei, eu sei que a minha vida\nEstá nas mãos do meu Jesus, que vivo está`,
        chordsSnippet: `Intro: A  D  A  E\nA                    D\nDeus enviou Seu Filho amado\nA                    E\nPara morrer em meu lugar`,
        link: 'https://youtube.com'
      }
    ]
  },
  {
    id: 'min_gestos',
    name: 'Ministério de Gestos',
    category: 'gestos',
    description: 'Coreografias, ensaios, integrantes, escalas e apresentações.',
    details: 'Adoração através de dança profética, louvor corporal, coreografias temáticas e ministração com bandeiras e véus nos cultos especiais.',
    imageUrl: '/src/assets/images/dance_ministry_1794094433340.jpg',
    leaderName: 'Camila Fernandes',
    leaderPhone: '(11) 97123-9988',
    leaderRole: 'Líder de Coreografia',
    rehearsals: 'Sábados às 14:30 e Domingos às 17:00',
    recentNotice: 'Vestimenta do próximo domingo: Túnica branca com echarpe laranja e dourada.',
    members: [
      { id: 'g1', name: 'Camila Fernandes', role: 'Coreógrafa / Líder', phone: '(11) 97123-9988', status: 'ativo' },
      { id: 'g2', name: 'Vitória Rocha', role: 'Dançarina / Porta-Bandeira', phone: '(11) 97222-1144', status: 'ativo' },
      { id: 'g3', name: 'Juliana Paes', role: 'Dançarina', phone: '(11) 97333-2255', status: 'ativo' },
      { id: 'g4', name: 'Aline Souza', role: 'Dançarina / Figurino', phone: '(11) 97444-3366', status: 'ativo' },
      { id: 'g5', name: 'Mariana Duarte', role: 'Integrante Júnior', phone: '(11) 97555-4477', status: 'em_treinamento' },
    ],
    scales: [
      {
        id: 's_gestos_1',
        date: '2026-11-08',
        time: '19:00',
        title: 'Culto da Família - Entrada com Bandeiras',
        dancers: ['Camila Fernandes', 'Vitória Rocha', 'Juliana Paes', 'Aline Souza'],
        notes: 'Canção de ministração: "Bondade de Deus". Bandeiras brancas e douradas.'
      },
      {
        id: 's_gestos_2',
        date: '2026-11-15',
        time: '19:00',
        title: 'Congresso da Primavera',
        dancers: ['Camila Fernandes', 'Vitória Rocha', 'Juliana Paes', 'Aline Souza', 'Mariana Duarte'],
        notes: 'Apresentação completa da coreografia nova.'
      }
    ]
  },
  {
    id: 'min_infantil',
    name: 'Ministério Infantil',
    category: 'infantil',
    description: 'Turmas, professores, aulas, atividades, eventos e controle de responsáveis.',
    details: 'Espaço seguro e acolhedor onde as crianças aprendem os caminhos do Senhor através de histórias bíblicas, dinâmicas e brincadeiras.',
    imageUrl: '/src/assets/images/kids_ministry_1794094435442.jpg',
    leaderName: 'Tia Fernanda & Priscila Martins',
    leaderPhone: '(11) 96123-1122',
    leaderRole: 'Coordenadora Pedagógica Infantil',
    rehearsals: 'Reunião pedagógica mensal: Primeiro sábado do mês às 09:30',
    recentNotice: 'Tema deste mês: "Davi e Golias - A Coragem que vem de Deus". Pedimos trazer garrafinhas com identificação.',
    members: [
      { id: 'i1', name: 'Fernanda Martins', role: 'Coordenadora Geral', phone: '(11) 96123-1122', status: 'ativo' },
      { id: 'i2', name: 'Priscila Silveira', role: 'Professora Cordeirinhos (2-4 anos)', phone: '(11) 96222-3344', status: 'ativo' },
      { id: 'i3', name: 'Letícia Ramos', role: 'Professora Soldadinhos (5-8 anos)', phone: '(11) 96333-4455', status: 'ativo' },
      { id: 'i4', name: 'Cláudia Vieira', role: 'Professora Vencedores (9-12 anos)', phone: '(11) 96444-5566', status: 'ativo' },
      { id: 'i5', name: 'Renata Castro', role: 'Apoio e Check-in de Segurança', phone: '(11) 96555-6677', status: 'ativo' },
    ],
    scales: [
      {
        id: 's_infantil_1',
        date: '2026-11-08',
        time: '19:00',
        title: 'Culto Noturno - Salas Abertas',
        teachers: ['Priscila Silveira (2-4)', 'Letícia Ramos (5-8)', 'Cláudia Vieira (9-12)', 'Renata Castro (Portaria e Check-in)'],
        notes: 'Recepção e check-in digital com crachás a partir das 18:40.'
      }
    ],
    kidsClasses: [
      {
        id: 'c1',
        name: 'Turma Cordeirinhos',
        ageRange: '2 a 4 anos',
        teacher: 'Tia Priscila Silveira',
        room: 'Sala 01 (Térreo)',
        studentsCount: 12,
        children: [
          { id: 'ch1', name: 'Samuel Oliveira', age: 3, guardianName: 'Rodrigo Oliveira', guardianPhone: '(11) 98711-0011', checkedIn: true, badgeCode: 'CRD-01', allergies: 'Sem restrições' },
          { id: 'ch2', name: 'Manuela Santos', age: 4, guardianName: 'Tatiane Santos', guardianPhone: '(11) 98722-0022', checkedIn: true, badgeCode: 'CRD-02', allergies: 'Intolerância a lactose' },
          { id: 'ch3', name: 'Davi Ferreira', age: 2, guardianName: 'Carla Ferreira', guardianPhone: '(11) 98733-0033', checkedIn: false, badgeCode: 'CRD-03' }
        ]
      },
      {
        id: 'c2',
        name: 'Turma Soldadinhos da Fé',
        ageRange: '5 a 8 anos',
        teacher: 'Tia Letícia Ramos',
        room: 'Sala 02 (1º Andar)',
        studentsCount: 18,
        children: [
          { id: 'ch4', name: 'Mateus Castro', age: 6, guardianName: 'Marcos Castro', guardianPhone: '(11) 98744-0044', checkedIn: true, badgeCode: 'SLD-10' },
          { id: 'ch5', name: 'Isabela Ribeiro', age: 7, guardianName: 'Juliana Ribeiro', guardianPhone: '(11) 98755-0055', checkedIn: true, badgeCode: 'SLD-11' }
        ]
      },
      {
        id: 'c3',
        name: 'Turma Vencedores de Cristo',
        ageRange: '9 a 12 anos',
        teacher: 'Tia Cláudia Vieira',
        room: 'Sala 03 (Auditório Infantil)',
        studentsCount: 15,
        children: [
          { id: 'ch6', name: 'Lucas Gabriel', age: 10, guardianName: 'Eduardo Gabriel', guardianPhone: '(11) 98766-0066', checkedIn: true, badgeCode: 'VNC-20' },
          { id: 'ch7', name: 'Ester Macedo', age: 11, guardianName: 'Silvia Macedo', guardianPhone: '(11) 98777-0077', checkedIn: true, badgeCode: 'VNC-21' }
        ]
      }
    ]
  },
  {
    id: 'min_mulheres',
    name: 'Ministério de Mulheres',
    category: 'mulheres',
    description: 'Encontros, reuniões, congressos, eventos e escalas.',
    details: 'Mulheres valorosas fundamentadas na Palavra, fortalecendo lares, discipulado mútuo, apoio em oração e congressos anuais inspiradores.',
    imageUrl: '/src/assets/images/women_ministry_1794094435491.jpg',
    leaderName: 'Pastora Raquel Bueno',
    leaderPhone: '(11) 95123-5566',
    leaderRole: 'Pastora e Presidente do Ministério',
    rehearsals: 'Tardes de Oração: Toda Terça-feira às 15:00',
    recentNotice: 'Chá com Propósito: Inscrições abertas para o encontro no próximo dia 21 com a Pra. Raquel.',
    members: [
      { id: 'w1', name: 'Pra. Raquel Bueno', role: 'Presidente / Ministradora', phone: '(11) 95123-5566', status: 'ativo' },
      { id: 'w2', name: 'Eliana Cardoso', role: 'Vice-Líder / Recepção', phone: '(11) 95222-7788', status: 'ativo' },
      { id: 'w3', name: 'Marise Albuquerque', role: 'Secretária & Intercessão', phone: '(11) 95333-8899', status: 'ativo' },
      { id: 'w4', name: 'Gisele Nogueira', role: 'Coordenadora de Eventos', phone: '(11) 95444-9900', status: 'ativo' },
      { id: 'w5', name: 'Tereza Cristina', role: 'Acolhimento e Visitação', phone: '(11) 95555-0011', status: 'ativo' },
    ],
    scales: [
      {
        id: 's_mulheres_1',
        date: '2026-11-10',
        time: '15:00',
        title: 'Tarde de Intercessão das Mulheres',
        generalMembers: ['Pra. Raquel Bueno', 'Eliana Cardoso', 'Marise Albuquerque'],
        notes: 'Oração especial pelas famílias e enfermos da igreja.'
      },
      {
        id: 's_mulheres_2',
        date: '2026-11-21',
        time: '16:00',
        title: 'Chá com Propósito - "Mulheres que Inspiram"',
        generalMembers: ['Toda a equipe do Ministério de Mulheres'],
        notes: 'Mesa de acolhimento e dinâmicas às 15h30.'
      }
    ]
  },
  {
    id: 'min_midia',
    name: 'Ministério de Mídia',
    category: 'midia',
    description: 'Fotografia, vídeos, transmissões, artes, redes sociais e comunicação.',
    details: 'Propagando a Palavra através da excelência técnica audiovisual, transmissão ao vivo nos cultos, mídias digitais, fotografia e design.',
    imageUrl: '/src/assets/images/media_ministry_1794094435128.jpg',
    leaderName: 'Guilherme Toledo',
    leaderPhone: '(11) 94123-8899',
    leaderRole: 'Diretor Audiovisual',
    rehearsals: 'Testes de transmissão e som: Domingos às 17:30',
    recentNotice: 'Novas câmeras e iluminação do estúdio configuradas para as transmissões no YouTube e Instagram.',
    members: [
      { id: 'md1', name: 'Guilherme Toledo', role: 'Direção Geral / Switcher', phone: '(11) 94123-8899', status: 'ativo' },
      { id: 'md2', name: 'Matheus Brandão', role: 'Operador de Câmera 1 (Principal)', phone: '(11) 94222-0011', status: 'ativo' },
      { id: 'md3', name: 'Larissa Fontes', role: 'Fotografia e Stories ao Vivo', phone: '(11) 94333-1122', status: 'ativo' },
      { id: 'md4', name: 'Thiago Valente', role: 'Mesa de Som / Áudio Broadcast', phone: '(11) 94444-2233', status: 'ativo' },
      { id: 'md5', name: 'Julio Cesar', role: 'Projeção / Letras e Telão (Holyrics)', phone: '(11) 94555-3344', status: 'ativo' },
    ],
    scales: [
      {
        id: 's_midia_1',
        date: '2026-11-08',
        time: '18:45',
        title: 'Transmissão do Culto da Família',
        mediaTeam: [
          { role: 'Corte e Transmissão (OBS)', person: 'Guilherme Toledo' },
          { role: 'Operador de Câmera', person: 'Matheus Brandão' },
          { role: 'Áudio Digital', person: 'Thiago Valente' },
          { role: 'Telão / Holyrics', person: 'Julio Cesar' },
          { role: 'Fotografia / Redes', person: 'Larissa Fontes' }
        ],
        notes: 'Iniciar link no YouTube às 18:50.'
      }
    ]
  }
];

export const INITIAL_EVENTS: CalendarEvent[] = [
  {
    id: 'ev_1',
    title: 'Culto da Família & Celebração',
    type: 'culto',
    date: '2026-11-08',
    time: '19:00',
    endTime: '21:00',
    location: 'Templo Principal',
    description: 'Grande celebração com louvor, adoração, ministração da Palavra e Ministério Infantil aberto.',
    recurring: 'semanal',
    reminder: true,
    speaker: 'Pr. Marcos Bueno'
  },
  {
    id: 'ev_2',
    title: 'Escola Bíblica Dominical (EBD)',
    type: 'culto',
    date: '2026-11-08',
    time: '09:00',
    endTime: '10:30',
    location: 'Salas Anexas e Templo',
    description: 'Aprofundamento na Palavra de Deus para todas as faixas etárias, dos pequeninos aos adultos.',
    recurring: 'semanal',
    reminder: true,
    speaker: 'Equipe de Professores EBD'
  },
  {
    id: 'ev_3',
    title: 'Ensaio Geral do Ministério de Louvor',
    type: 'ensaio',
    date: '2026-11-07',
    time: '16:30',
    endTime: '18:30',
    location: 'Nave do Templo',
    description: 'Alinhamento das escalas musicais, arranjos vocais e repertório do fim de semana.',
    ministryId: 'min_louvor',
    recurring: 'semanal',
    reminder: true
  },
  {
    id: 'ev_4',
    title: 'Culto de Doutrina e Ensino da Palavra',
    type: 'culto',
    date: '2026-11-10',
    time: '19:30',
    endTime: '21:00',
    location: 'Templo Principal',
    description: 'Estudo bíblico expositivo verso a verso com oração congregacional.',
    recurring: 'semanal',
    reminder: true,
    speaker: 'Pr. Marcos Bueno'
  },
  {
    id: 'ev_5',
    title: 'Tarde de Intercessão das Mulheres',
    type: 'reuniao',
    date: '2026-11-10',
    time: '15:00',
    endTime: '16:30',
    location: 'Sala de Oração',
    description: 'Momento de clamor pelas famílias, cura de enfermos e projetos da igreja.',
    ministryId: 'min_mulheres',
    recurring: 'semanal',
    reminder: false,
    speaker: 'Pra. Raquel Bueno'
  },
  {
    id: 'ev_6',
    title: 'Reunião de Liderança Geral da Igreja',
    type: 'reuniao',
    date: '2026-11-14',
    time: '09:00',
    endTime: '11:30',
    location: 'Salão Nobre',
    description: 'Alinhamento dos líderes de ministérios, planejamento do fim de ano e relatórios ministeriais.',
    recurring: 'mensal',
    reminder: true,
    speaker: 'Conselho Pastoral'
  },
  {
    id: 'ev_7',
    title: 'Vigília de Clamor e Avivamento',
    type: 'evento_especial',
    date: '2026-11-20',
    time: '23:00',
    endTime: '03:00',
    location: 'Templo Principal',
    description: 'Madrugada na presença de Deus com busca do Espírito Santo e louvor ininterrupto.',
    recurring: 'nenhuma',
    reminder: true,
    speaker: 'Preletor Convidado'
  },
  {
    id: 'ev_8',
    title: 'Dia Nacional de Ação de Graças',
    type: 'data_comemorativa',
    date: '2026-11-26',
    time: '19:30',
    endTime: '21:30',
    location: 'Templo Principal',
    description: 'Culto de gratidão por todas as vitórias concedidas pelo Senhor neste ano.',
    recurring: 'nenhuma',
    reminder: true
  }
];

export const INITIAL_NOTES: Note[] = [
  {
    id: 'note_1',
    title: 'O Amor que Vence o Medo',
    category: 'pregacao',
    date: '2026-11-01',
    preacherOrSpeaker: 'Pr. Marcos Bueno',
    scriptureRef: '1 João 4:18-19, Romanos 8:37-39',
    tags: ['Amor de Deus', 'Fé', 'Vitória'],
    content: `Pontos principais da ministração de domingo:

1. O amor de Deus não é baseado no nosso mérito, mas na Sua fidelidade eterna.
2. No perfeito amor não há temor; o amor lança fora todo medo e ansiedade.
3. Somos chamados para amar ativamente o nosso próximo e edificar a comunhão da igreja.

Aplicação prática:
- Dedicar momentos de oração diária pelas pessoas difíceis.
- Lembrar que Deus começou a boa obra e Ele mesmo vai aperfeiçoá-la até o Dia de Cristo Jesus.`,
    isPrivate: false,
    updatedAt: '2026-11-01T21:15:00.000Z'
  },
  {
    id: 'note_2',
    title: 'Planejamento da Conferência de Fim de Ano',
    category: 'planejamento',
    date: '2026-11-05',
    preacherOrSpeaker: 'Conselho Ministerial',
    tags: ['Eventos', 'Logística', 'Mídia', 'Louvor'],
    content: `Pautas e Metas para a Grande Conferência:

- Mídia: Criar identidade visual e artes para telão e feed do Instagram até 18/11.
- Louvor: Definir lista de 10 músicas de exaltação e preparar medley de louvor.
- Gestos: Organizar figurinos em tons dourado e branco com bandeiras de cetim.
- Infantil: Estruturar as salas temáticas para as crianças durante as ministrações.
- Recepção: Escalar 12 voluntários com crachás de boas-vindas.`,
    isPrivate: false,
    updatedAt: '2026-11-05T18:40:00.000Z'
  },
  {
    id: 'note_3',
    title: 'Reunião de Alinhamento com a Liderança dos Ministérios',
    category: 'reuniao',
    date: '2026-11-03',
    preacherOrSpeaker: 'Pastores Marcos & Raquel',
    tags: ['Liderança', 'Escalas', 'Pastoreio'],
    content: `Decisões tomadas na reunião pastoral:
- Todas as escalas mensais deverão ser cadastradas até o dia 25 de cada mês no aplicativo.
- Cuidar da vida devocional dos voluntários: antes de qualquer atividade técnica, haverá 10 minutos de oração em cada ministério.
- Apoio especial ao Ministério Infantil com compra de novos materiais pedagógicos.`,
    isPrivate: false,
    updatedAt: '2026-11-03T11:20:00.000Z'
  },
  {
    id: 'note_4',
    title: 'Devocional Pessoal: O Pastor que me Conduz',
    category: 'particular',
    date: '2026-11-06',
    scriptureRef: 'Salmos 23',
    tags: ['Devocional', 'Oração Pessoal', 'Salmos'],
    content: `Anotação particular de oração:
"O Senhor é o meu pastor, nada me faltará."
Mesmo nas horas de cansaço ou quando a correria parece maior, a paz de Cristo é a minha âncora.
Agradecer hoje pela saúde da minha família, pela salvação e pelo sustento de cada dia.`,
    isPrivate: true,
    updatedAt: '2026-11-06T08:00:00.000Z'
  }
];

export const INITIAL_PRAYERS: PrayerRequest[] = [
  {
    id: 'pr_1',
    authorName: 'Irmã Maria Aparecida',
    isAnonymous: false,
    request: 'Peço oração pela recuperação da saúde da minha mãe que fará exames cardiológicos nesta quinta-feira.',
    date: '2026-11-06',
    prayersCount: 28,
    prayedByMe: true,
    category: 'saude'
  },
  {
    id: 'pr_2',
    authorName: 'Membro da Igreja',
    isAnonymous: true,
    request: 'Por uma porta de emprego aberta para meu esposo e restauração da paz no nosso lar.',
    date: '2026-11-05',
    prayersCount: 34,
    prayedByMe: false,
    category: 'financeiro'
  },
  {
    id: 'pr_3',
    authorName: 'Carlos Eduardo (Jovens)',
    isAnonymous: false,
    request: 'Pela aprovação no vestibular e para que Deus conduza cada passo dos jovens da nossa igreja.',
    date: '2026-11-04',
    prayersCount: 19,
    prayedByMe: false,
    category: 'espiritual'
  },
  {
    id: 'pr_4',
    authorName: 'Família Silva',
    isAnonymous: false,
    request: 'Agradecimento ao Senhor pela cura do nosso filho e livramento de acidente!',
    date: '2026-11-02',
    prayersCount: 42,
    prayedByMe: true,
    category: 'agradecimento'
  }
];

export const CHURCH_CONFIG = {
  name: 'MINISTÉRIO AMOR DE DEUS',
  tagline: 'Aplicativo oficial da igreja',
  address: 'Av. Esperança, 1500 - Bairro da Fé, São Paulo - SP',
  phone: '(11) 98765-4321',
  email: 'contato@ministerioamordedeus.com.br',
  pixKey: 'pix@ministerioamordedeus.com.br',
  pixRecipient: 'Ministério Amor de Deus - CNPJ: 12.345.678/0001-90',
  pixQrCodeUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=00020126360014BR.GOV.BCB.PIX0114123456780001905204000053039865802BR5924MINISTERIO+AMOR+DE+DEUS6009SAO+PAULO62070503***6304E8A2',
  socials: {
    whatsapp: 'https://wa.me/5511987654321?text=Olá!%20Paz%20do%20Senhor,%20estou%20entrando%20em%20contato%20pelo%20aplicativo%20da%20igreja.',
    instagram: 'https://instagram.com/ministerioamordedeus',
    facebook: 'https://facebook.com/ministerioamordedeus',
    youtube: 'https://youtube.com/@ministerioamordedeus',
    tiktok: 'https://tiktok.com/@ministerioamordedeus'
  },
  scheduleSummary: [
    { day: 'Domingo 09h00', title: 'Escola Bíblica Dominical (EBD)' },
    { day: 'Domingo 19h00', title: 'Culto da Família & Celebração' },
    { day: 'Terça 19h30', title: 'Culto de Doutrina e Ensino' },
    { day: 'Quinta 19h30', title: 'Culto de Oração, Libertação e Milagres' },
    { day: 'Sábado 19h00', title: 'Culto de Jovens / Redes de Ministérios' }
  ]
};
