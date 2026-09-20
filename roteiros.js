// ROTEIROS DO CT GUTO DULINSKI  -  ESTE E O UNICO ARQUIVO QUE PRECISA SER EDITADO.
//
// Para mudar um roteiro: altere o texto entre aspas.  Para incluir um novo: copie um bloco
// { id: ..., ... } inteiro, cole no fim da lista "roteiros", troque o id (numero novo) e o texto.
// Regras: sempre aspas duplas nos textos; virgula entre os itens; **texto** vira negrito.
//
//   pilar   -> id de um dos "pilares" abaixo (p1, p2, p3...). Para criar pilar novo, inclua em "pilares".
//   status  -> "a gravar", "gravado", "editado" ou "postado" (aparece como etiqueta e filtro).
//   blocos  -> lista de secoes; cada uma tem "titulo" e ou "itens" (passo a passo) ou "texto" (fala/texto na tela).
//   cta     -> chamada final.   obs -> observacao (opcional, pode apagar).
//   atualizado -> data no formato AAAA-MM-DD, aparece no rodape.
//
// Depois de salvar, a pagina se atualiza sozinha em ate 1 a 2 minutos (recarregue o navegador).
window.ROTEIROS = {
  "config": {
    "eyebrow": "CT Guto Dulinski · Conteúdo orgânico",
    "titulo": "roteiros pra gravar na areia",
    "intro": "Esqueleto pronto pra gravar — não decore a fala, use como guia. Cada card diz quem grava, quanto tempo, o gancho, o passo a passo e o CTA. Marcados **[CONFIRMAR]** os pontos que dependem de um dado que ainda não existe (ex.: data de inauguração) — nunca inventar isso na hora de falar.",
    "antes_de_gravar": "vertical 9:16, celular parado ou estabilizado, luz natural de frente pro rosto (não de costas pro sol), grava um pouco a mais no início/fim de cada corte (sobra pra editar), e repete a fala 2x se rolar tempo — dá opção na edição.",
    "atualizado": "2026-09-20"
  },
  "pilares": [
    {
      "id": "p1",
      "nome": "Antecipação"
    },
    {
      "id": "p2",
      "nome": "Aula grátis"
    },
    {
      "id": "p3",
      "nome": "Diferencial"
    }
  ],
  "roteiros": [
    {
      "id": 1,
      "pilar": "p1",
      "titulo": "Teaser mudo — detalhes da obra",
      "quem": "Guto solo",
      "duracao": "15–20s",
      "gatilho": "Novidade",
      "status": "a gravar",
      "gancho": "Sem fala nenhuma — só imagem + texto na tela.",
      "blocos": [
        {
          "titulo": "Roteiro (planos)",
          "itens": [
            "Close na areia sendo nivelada/rastelada (mão ou rastelo em quadro).",
            "Close numa rede sendo esticada ou amarrada.",
            "Plano aberto da quadra vazia, de preferência começo/fim de dia (luz mais bonita).",
            "Corta pra tela preta com o texto do overlay."
          ]
        },
        {
          "titulo": "Texto na tela",
          "texto": "\"Tem algo grande vindo pro vôlei de praia em Copacabana.\""
        }
      ],
      "cta": "Overlay final: **\"Segue aqui pra saber primeiro.\"**",
      "obs": "**Cuidado:** nenhuma data, nenhum \"em breve dia X\" — não temos data ainda [CONFIRMAR]. A ideia é curiosidade, não promessa de prazo."
    },
    {
      "id": 2,
      "pilar": "p1",
      "titulo": "Guto fala direto pra câmera",
      "quem": "Guto solo",
      "duracao": "30–40s",
      "gatilho": "Novidade + Autoridade",
      "status": "a gravar",
      "gancho": "\"Eu tô construindo o lugar que eu sempre quis pro vôlei de praia.\"",
      "blocos": [
        {
          "titulo": "Roteiro",
          "itens": [
            "Plano médio, Guto na própria areia/obra, olhando pra câmera.",
            "Fala o gancho acima como abertura.",
            "Desenvolve: por que decidiu construir isso agora, o que representa pra ele (pode puxar da própria história real dele, sem inventar número).",
            "Fecha olhando pra câmera, tom pessoal, quase confidência."
          ]
        },
        {
          "titulo": "Fala sugerida (guia, não decoreba)",
          "texto": "\"Eu tô construindo o lugar que eu sempre quis pro vôlei de praia. Um espaço que junta tudo que eu aprendi em mais de 25 anos de quadra com o cuidado que qualquer aluno merece ter, seja ele iniciante ou profissional. Em breve eu conto tudo com calma.\""
        }
      ],
      "cta": "Fala: **\"Comenta aqui 'eu quero saber' que eu te aviso primeiro.\"**",
      "obs": "**Por quê funciona:** comentário vira lista de interessados sem precisar de ferramenta nenhuma."
    },
    {
      "id": 3,
      "pilar": "p1",
      "titulo": "Bastidor — Guto e Edu junto na obra",
      "quem": "Guto + Edu",
      "duracao": "20–30s",
      "gatilho": "Bastidor/Autenticidade",
      "status": "a gravar",
      "gancho": "Conversa solta entre os dois, câmera \"documental\" (não roteirizado palavra por palavra).",
      "blocos": [
        {
          "titulo": "Roteiro",
          "itens": [
            "Os dois andando pelo espaço, apontando coisas, comentando o que ainda falta/o que já ficou pronto.",
            "Um pergunta pro outro \"o que você mais tá ansioso pra ver funcionando aqui?\" — resposta espontânea de cada um.",
            "Fecha os dois olhando pra câmera juntos."
          ]
        }
      ],
      "cta": "Fala (qualquer um dos dois): **\"Segue pra acompanhar de perto.\"**",
      "obs": "Esse é o mais solto dos 3 de antecipação — não precisa de fala decorada, é pra parecer real."
    },
    {
      "id": 4,
      "pilar": "p2",
      "titulo": "Convite direto — estrutura PAS",
      "quem": "Guto solo",
      "duracao": "40–50s",
      "gatilho": "Reciprocidade",
      "status": "a gravar",
      "gancho": "\"Você já quis jogar vôlei de praia mas achou que precisava saber jogar antes de começar?\"",
      "blocos": [
        {
          "titulo": "Roteiro (Problema → Agitação → Solução)",
          "itens": [
            "**Problema:** fala o gancho acima, olhando pra câmera.",
            "**Agitação:** \"Isso trava muita gente. A pessoa quer, mas fica esperando 'ficar boa o suficiente' pra aparecer — e nunca aparece.\"",
            "**Solução:** \"Aqui não precisa. Sua primeira aula é por nossa conta, exatamente pra você experimentar sem esse medo.\""
          ]
        }
      ],
      "cta": "Fala: **\"Agenda sua aula experimental, o link tá na bio.\"**",
      "obs": "Aponta pro **/servicos/** do site, que já tem o fluxo de aula experimental funcionando."
    },
    {
      "id": 5,
      "pilar": "p2",
      "titulo": "\"Um dia de aula experimental\"",
      "quem": "Guto solo",
      "duracao": "45–60s",
      "gatilho": "Redução de fricção",
      "status": "a gravar",
      "gancho": "Reels mostrando a experiência real, sem fala — ou narração curta por cima.",
      "blocos": [
        {
          "titulo": "Roteiro (sequência de cenas)",
          "itens": [
            "Chegada/recepção na areia (aperto de mão, \"bem-vindo\").",
            "Aquecimento leve.",
            "Guto ensinando 1 fundamento básico pra alguém (pode ser o próprio Edu fazendo o papel de \"aluno estreante\").",
            "Um rally/jogada simples dando certo — reação de comemoração."
          ]
        },
        {
          "titulo": "Texto na tela (se for sem narração)",
          "texto": "\"Isso é o que rola na sua aula experimental — de graça, sem compromisso.\""
        }
      ],
      "cta": "Overlay final: **\"Quer sentir isso? Link na bio.\"**"
    },
    {
      "id": 6,
      "pilar": "p2",
      "titulo": "1 fundamento em 30 segundos",
      "quem": "Guto solo",
      "duracao": "30s",
      "gatilho": "Reciprocidade explícita",
      "status": "a gravar",
      "gancho": "\"Toque de defesa: 3 detalhes que fazem toda diferença.\"",
      "blocos": [
        {
          "titulo": "Roteiro",
          "itens": [
            "Guto demonstra o fundamento na prática, explicando 2-3 pontos técnicos rápidos.",
            "Repete o movimento em câmera lenta ou de outro ângulo."
          ]
        }
      ],
      "cta": "Fala: **\"Isso foi só uma prévia. Quer aprender o resto? Sua primeira aula aqui é grátis.\"**",
      "obs": "Entrega valor de verdade antes de pedir qualquer coisa — é o que dá credibilidade ao CTA."
    },
    {
      "id": 7,
      "pilar": "p2",
      "titulo": "Guto + Edu — \"por que eu vim experimentar\"",
      "quem": "Guto + Edu",
      "duracao": "45–60s",
      "gatilho": "Prova social / identificação",
      "status": "a gravar",
      "gancho": "Edu no papel de \"adulto que nunca jogou sério\" contando por que topou experimentar.",
      "blocos": [
        {
          "titulo": "Roteiro",
          "itens": [
            "Edu fala pra câmera por que decidiu experimentar (trabalho corrido, queria um esporte, achava que ia se sentir ridículo por não saber jogar).",
            "Guto entra: \"e foi isso que eu quis resolver quando montei a aula experimental.\"",
            "Os dois fecham juntos, tom leve/bem-humorado."
          ]
        }
      ],
      "cta": "Fala: **\"Se você também tá adiando por vergonha ou medo, a aula experimental é exatamente pra isso.\"**",
      "obs": "Fala diretamente com o público \"iniciante adulto\" sem precisar segmentar em posts separados."
    },
    {
      "id": 8,
      "pilar": "p3",
      "titulo": "Diferencial — versão A",
      "quem": "Guto solo",
      "duracao": "30–40s",
      "gatilho": "Autoridade",
      "status": "a gravar",
      "gancho": "\"Aqui não importa se você é atleta profissional ou nunca pegou numa bola.\"",
      "blocos": [
        {
          "titulo": "Roteiro",
          "itens": [
            "Guto andando pela estrutura enquanto fala (mostra quadra, rede, bola oficial — prova visual do que ele afirma).",
            "Fala o gancho + desenvolve: \"você treina com a mesma estrutura, o mesmo cuidado, o mesmo padrão que eu uso pra formar atleta de alto rendimento.\""
          ]
        },
        {
          "titulo": "Fecho (tagline em teste)",
          "texto": "\"Onde amador e profissional treinam com a mesma estrutura, o mesmo cuidado, o mesmo padrão.\""
        }
      ],
      "cta": "Fala: **\"Vem sentir esse padrão de perto.\"**"
    },
    {
      "id": 9,
      "pilar": "p3",
      "titulo": "Diferencial — versão B",
      "quem": "Guto solo",
      "duracao": "30–40s",
      "gatilho": "Autoridade (credencial real)",
      "status": "a gravar",
      "gancho": "Mesmo roteiro do Vídeo 8, mas puxando a credencial real do Guto antes do fecho.",
      "blocos": [
        {
          "titulo": "Roteiro",
          "itens": [
            "Guto fala rapidamente sua trajetória real: Revelação do Ano 2001 pela CBV, mais de 20 títulos brasileiros, 2 Sul-Americanos, Rei dos Reis 2003 (dado já usado na página Quem Somos do site — não precisa exagerar nem inventar mais que isso).",
            "\"Hoje eu trago tudo isso pra cá — pra quem tá começando e pra quem já compete.\""
          ]
        },
        {
          "titulo": "Fecho (tagline em teste)",
          "texto": "\"O mesmo CT do Rei da Praia — pra quem joga por paixão e pra quem vive do esporte.\""
        }
      ],
      "cta": "Fala: **\"Vem treinar com quem já viveu o auge do esporte.\"**"
    },
    {
      "id": 10,
      "pilar": "p3",
      "titulo": "Diferencial — versão C (visual, sem fala)",
      "quem": "Guto solo",
      "duracao": "20–30s",
      "gatilho": "Prova visual (sem superlativo)",
      "status": "a gravar",
      "gancho": "Corte alternado: um fundamento treinado por alguém iniciante e o mesmo fundamento em nível avançado — mesma quadra, mesmo material.",
      "blocos": [
        {
          "titulo": "Roteiro",
          "itens": [
            "Cena 1: alguém treinando um toque/saque básico, ritmo mais lento.",
            "Cena 2 (corte seco): o mesmo fundamento em nível avançado/mais potente, mesma quadra/rede/bola visível.",
            "Repete o corte alternado 2x pra reforçar o \"mesmo lugar, dois níveis\"."
          ]
        },
        {
          "titulo": "Texto na tela (fecho, tagline em teste)",
          "texto": "\"Vôlei de praia de alto rendimento, para qualquer nível de jogo.\""
        }
      ],
      "cta": "Overlay final: **\"Seu nível também cabe aqui.\"**"
    }
  ]
};
