/* ------------------------------------------------------------------
   Todo o conteúdo editável do convite mora aqui.
   Trocar foto, texto, horário ou link: só mexa neste arquivo.

   Fotos: informe o caminho SEM extensão. Cada foto precisa existir em
   .webp e .jpg (ex.: assets/img/mira/1.webp e assets/img/mira/1.jpg),
   na proporção 4:5 (ideal: 1080 x 1350).
   Textos "sobre" e "porque": no máximo 324 caracteres.
------------------------------------------------------------------- */
window.JORNADA = {
  evento: {
    titulo: "Nosso encontro — A Jornada de 22/12",
    inicioISO: "2026-12-22T14:00:00-03:00",
    inicioAgenda: "20261222T140000",
    fimAgenda: "20261222T220000",
    fuso: "America/Sao_Paulo",
    local: "Estação Brás, São Paulo"
  },

  party: [
    {
      nome: "Maria Luiza",
      classe: "Biomédica · Futura Perita",
      atributos: [
        ["Organização", 95],
        ["Risada contagiante", 100],
        ["Rock, rap e samba", 92],
        ["Bom humor", 96]
      ]
    },
    {
      nome: "João Luz",
      classe: "Designer · Estrategista",
      atributos: [
        ["Curiosidade", 96],
        ["Rap nacional", 94],
        ["Filosofia e cinema", 88],
        ["Observação", 92]
      ]
    }
  ],

  /* tipo: "parada" (liga no card pelo id) ou "metro" (deslocamento) */
  mapa: [
    { tipo: "parada", hora: "14h00", fase: "Fase 0", titulo: "Estação Brás", detalhe: "O ponto de encontro", id: "bras" },
    { tipo: "metro", hora: "14h05 – 14h35", titulo: "A viagem", detalhe: "Linha 3-Vermelha até República, baldeação na Linha 4-Amarela até Fradique Coutinho" },
    { tipo: "parada", hora: "~14h45", fase: "Fase 1", titulo: "Sebo Desculpe a Poeira", detalhe: "O garimpo, a pé desde o metrô", id: "sebo" },
    { tipo: "parada", hora: "~15h15", fase: "Fase 2", titulo: "Mirá Padaria", detalhe: "A forja do koji, a pé", id: "mira" },
    { tipo: "parada", hora: "~16h10", fase: "Fase 3", titulo: "Studios Coffee", detalhe: "A pausa, a pé", id: "studios" },
    { tipo: "metro", hora: "~17h50", titulo: "A travessia", detalhe: "Linha 4-Amarela direto, de Fradique Coutinho até Higienópolis-Mackenzie" },
    { tipo: "parada", hora: "~18h15", fase: "Fase 4", titulo: "Holy Burger", detalhe: "O banquete final, a pé desde a estação", id: "holy" }
  ],

  lugares: [
    {
      id: "bras",
      fase: "Fase 0",
      titulo: "O ponto de encontro",
      nome: "Estação Brás",
      endereco: "Estação Brás – Brás, São Paulo",
      horario: "14h em ponto",
      instagram: null,
      sobre: "Nosso ponto de partida. Uma das estações mais movimentadas de São Paulo, onde a Linha 3-Vermelha encontra os trens da CPTM. É aqui que a party se forma: 14h em ponto.",
      porque: "Fica no meio do caminho entre o seu lado da cidade e o meu. Começar no Brás é começar juntos desde o primeiro passo: de lá, Linha 3 até a República e baldeação na Amarela rumo a Pinheiros.",
      fotos: [
        { src: "assets/img/bras/1", alt: "Trem vermelho parado na plataforma da Estação Brás" },
        { src: "assets/img/bras/2", alt: "Plataformas da Estação Brás vistas de cima" },
        { src: "assets/img/bras/3", alt: "Mural colorido no espaço cultural da Estação Brás" }
      ]
    },
    {
      id: "sebo",
      fase: "Fase 1",
      titulo: "O garimpo",
      nome: "Sebo Desculpe a Poeira",
      endereco: "R. Sebastião Velho, 28A – Pinheiros, São Paulo",
      horario: "Previsão: ~14h45",
      instagram: "https://www.instagram.com/desculpeapoeira/",
      sobre: "Um sebo minúsculo numa garagem em Pinheiros, com curadoria do jornalista Ricardo Lombardi. Só entram livros, revistas e discos em ótimo estado, escolhidos a dedo. Cabe pouca gente por vez, o que deixa tudo mais íntimo.",
      porque: "Missão de garimpo: eu procuro um livro de filosofia, você procura um disco para começar (ou crescer) a sua coleção de vinil. Ninguém sai de mãos vazias, e garimpar junto vale mais que achar.",
      fotos: [
        { src: "assets/img/sebo/1", alt: "Fachada do sebo iluminada ao entardecer, com mesas de livros na calçada" },
        { src: "assets/img/sebo/2", alt: "Pessoas garimpando livros na entrada do sebo" },
        { src: "assets/img/sebo/3", alt: "Interior do sebo com estantes cheias e tapete vermelho" }
      ]
    },
    {
      id: "mira",
      fase: "Fase 2",
      titulo: "A forja do koji",
      nome: "Mirá Padaria",
      endereco: "R. Francisco Leitão, 265, loja 01 – Pinheiros, São Paulo",
      horario: "Previsão: ~15h15",
      instagram: "https://www.instagram.com/mira.spp/",
      sobre: "Padaria autoral de Leo Akira e Júlia Fraga que fermenta pães com koji, o mesmo fungo do saquê e do missô. Cozinha nipo-latina, poucos lugares, shokupan, torrada de missô com mel e maritozzo de matcha com morango.",
      porque: "Um pedacinho do Japão antes da viagem de verdade. Você estuda micro-organismos no laboratório; aqui eles viram pão. E como você manda bem em doce, a missão é achar o melhor da vitrine.",
      fotos: [
        { src: "assets/img/mira/1", alt: "Pães e doces da Mirá servidos em pratos de metal" },
        { src: "assets/img/mira/2", alt: "Salão da Mirá com luminárias de papel e balcão de pães" },
        { src: "assets/img/mira/3", alt: "Croissant recheado recém-assado" },
        { src: "assets/img/mira/4", alt: "Pães doces com cobertura na assadeira" }
      ]
    },
    {
      id: "studios",
      fase: "Fase 3",
      titulo: "A pausa",
      nome: "Studios Coffee",
      endereco: "Praça Benedito Calixto, 100 – Pinheiros, São Paulo",
      horario: "Previsão: ~16h10",
      instagram: "https://www.instagram.com/studioscoffee/",
      sobre: "Cafeteria do universo da Your ID, na Praça Benedito Calixto. Ambiente com cara de estúdio, música boa, doces, toasts e lanches leves, no coração de Pinheiros, a poucos passos da praça mais charmosa do bairro.",
      porque: "A parada para respirar antes do chefão final. Música, conversa sem pressa e um doce para recarregar a barra de energia. Fica perto do metrô, então dá para fechar Pinheiros com calma e seguir para Higienópolis.",
      fotos: [
        { src: "assets/img/studios/2", alt: "DJ tocando vinil de perto, com a estante de discos atrás" },
        { src: "assets/img/studios/3", alt: "Salão do Studios com toca-discos, plantas e tapete vermelho" },
        { src: "assets/img/studios/1", alt: "Balcão do Studios com DJ, caixas de som e a estante de discos inteira" },
        { src: "assets/img/studios/4", alt: "Cookies de chocolate com frutas vermelhas e bebida gelada" }
      ]
    },
    {
      id: "holy",
      fase: "Fase 4",
      titulo: "O banquete final",
      nome: "Holy Burger",
      endereco: "R. Dr. Cesário Mota Júnior, 527 – Vila Buarque, São Paulo",
      horario: "Previsão: ~18h15",
      instagram: "https://www.instagram.com/holyburgersp/",
      sobre: "Uma das hamburguerias mais cultuadas de São Paulo, do chef Fih Fernandes. Casa pequena, luz baixa, decoração industrial e boa música. Blend da casa, pão e molhos próprios e batata fina crocante. Pertinho do metrô Higienópolis-Mackenzie.",
      porque: "Todo RPG termina num banquete. Rock no ambiente, um dos melhores burgers do país no prato e a gente fechando o dia contando qual foi a melhor fase. Pudim? O famoso da casa fica de fora: sei que não é seu boss favorito.",
      fotos: [
        { src: "assets/img/holy/1", alt: "Hambúrguer com queijo, bacon, alface e cebola roxa, com batata frita" },
        { src: "assets/img/holy/2", alt: "Salão da Holy Burger com luz baixa e piso de ladrilho com a letra H" },
        { src: "assets/img/holy/3", alt: "Molho caindo de uma colher sobre o hambúrguer" },
        { src: "assets/img/holy/4", alt: "Hambúrguer com cebola caramelizada e queijo derretido" }
      ]
    }
  ],

  /* A chave vai na URL: confirmado.html?r=1 */
  respostas: {
    1: "mal posso esperar!",
    2: "não vejo a hora",
    3: "ansiosa para te ver, meu bem"
  }
};
