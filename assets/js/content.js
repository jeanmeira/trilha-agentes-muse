/* Trilha Agêntica — conteúdo didático. Edite aqui para adicionar módulos. */
window.TRILHA = {
  titulo: "Trilha Agêntica",
  subtitulo: "Agentes pessoais com Muse, MCP, Poppy e comércio agêntico",
  niveis: [
    { xp: 0, nome: "Curioso", icone: "I" },
    { xp: 200, nome: "Explorador", icone: "II" },
    { xp: 450, nome: "Operador", icone: "III" },
    { xp: 750, nome: "Arquiteto", icone: "IV" },
    { xp: 1050, nome: "Mestre Agêntico", icone: "V" }
  ],
  modulos: [
    {
      id: "despertar", numero: 1, icone: "DES", cor: "#e2001a",
      titulo: "O Despertar do Agente Pessoal",
      promessa: "Entenda por que um agente pessoal não é só um chatbot com outro nome.",
      badge: { nome: "Primeiro Contato", icone: "CARIMBO" },
      licoes: [
        {
          titulo: "Chatbot responde. Agente resolve.",
          analogia: "Um chatbot é como um balcão de informações: você pergunta, ele responde, e o trabalho continua seu. Um agente pessoal é como um mordomo de confiança: ele conhece suas preferências, tem as chaves que você autorizou, executa a tarefa inteira e volta com o resultado — pedindo sua aprovação só no que importa.",
          texto: "O Muse é o agente pessoal da Meta: tem computador próprio, navegador, memória persistente e trabalha em segundo plano. Ele não só sugere um roteiro de viagem — ele monitora preços toda semana, confere o award ao vivo antes de você transferir pontos e te avisa só quando aparece algo que realmente cabe no seu orçamento.",
          exemplo: "“Me avise quando surgir uma oportunidade real de usar meus pontos para a Europa.” O agente agenda a verificação, pesquisa, confere ao vivo e só interrompe você com valores, datas e prazo.",
          prompt: "Planeje algo para mim usando o que você já sabe sobre mim e me avise quando aparecer uma oportunidade real."
        },
        {
          titulo: "Memória é o superpoder silencioso",
          analogia: "Sem memória, cada conversa é um primeiro encontro. Com memória, é uma relação: o agente lembra do seu saldo, das suas datas, do que você já tentou e do que deu errado.",
          texto: "Memória boa não é gravar tudo — é guardar o que muda a próxima decisão: preferências, restrições, compromissos e correções. E ela precisa ser corrigível: quando um fato muda, o agente atualiza o registro em vez de repetir o erro.",
          exemplo: "Você corrigiu uma informação uma vez. Na próxima conversa, o agente já parte do fato corrigido, sem você precisar repetir.",
          prompt: "O que você lembra sobre mim e sobre o que estamos fazendo juntos?"
        },
        {
          titulo: "Autonomia com coleira inteligente",
          analogia: "Dar autonomia a um agente é como dar o cartão para um assistente: você define limite, categoria e quando ele deve ligar antes de passar. Liberdade sem limite é risco; limite sem liberdade é só um formulário.",
          texto: "O desenho certo separa três zonas: o agente faz sozinho o reversível (pesquisar, comparar, rascunhar), pede aprovação para o consequente (comprar, enviar, transferir) e nunca faz o proibido (expor segredos, ignorar um limite seu).",
          exemplo: "Pesquisar voos e comparar preços: sozinho. Transferir 230 mil pontos: só com seu sim, depois de conferir o preço ao vivo.",
          prompt: "Antes de qualquer compra ou envio em meu nome, me mostre o resumo e peça minha aprovação."
        }
      ],
      quiz: [
        { pergunta: "Qual é a diferença central entre chatbot e agente pessoal?", opcoes: ["O agente usa emojis", "O agente executa tarefas inteiras, com memória e ferramentas, dentro dos seus limites", "O agente responde mais rápido", "Não há diferença"], correta: 1, explica: "Resposta é só a superfície. O agente planeja, usa ferramentas, trabalha em segundo plano e entrega o resultado." },
        { pergunta: "Para que serve a memória persistente?", opcoes: ["Decorar a conversa", "Guardar o que muda a próxima decisão e não fazer você repetir contexto", "Substituir o histórico do navegador", "Armazenar senhas"], correta: 1, explica: "Memória boa é seletiva, corrigível e orientada à decisão. Senha, nunca: isso vai para cofre seguro." },
        { pergunta: "Num desenho seguro, o que o agente faz sozinho?", opcoes: ["Comprar qualquer coisa", "Transferir pontos", "Pesquisar, comparar e rascunhar — o reversível", "Nada, sempre pergunta tudo"], correta: 2, explica: "Autonomia no reversível, aprovação no consequente. É assim que se ganha velocidade sem perder controle." },
        { pergunta: "O agente achou uma promoção que termina hoje, mas não conferiu o preço final. O que ele deve fazer?", opcoes: ["Transferir rápido para não perder", "Avisar como oportunidade confirmada", "Conferir o preço ao vivo antes de alertar, ou alertar deixando claro o que falta verificar", "Ignorar para sempre"], correta: 2, explica: "Bônus sozinho não é oportunidade. Sem preço ao vivo que caiba no seu limite, não há o que comemorar." }
      ]
    },
    {
      id: "mcp", numero: 2, icone: "MCP", cor: "#007a3d",
      titulo: "MCP: a Tomada Universal",
      promessa: "Como um agente ganha mãos: ferramentas, dados e contexto com um padrão só.",
      badge: { nome: "Eletricista de Agentes", icone: "CARIMBO" },
      licoes: [
        {
          titulo: "O problema das mil tomadas",
          analogia: "Imagine que cada eletrodoméstico tivesse um plugue diferente e você precisasse de um adaptador artesanal para cada um. Era assim conectar IA a sistemas: uma integração sob medida para cada ferramenta, para cada modelo.",
          texto: "O Model Context Protocol (MCP), criado pela Anthropic e hoje um padrão aberto, é a tomada universal: um servidor MCP expõe ferramentas, recursos e prompts de um sistema; qualquer cliente compatível — Muse, outros agentes, IDEs — consegue usar sem integração artesanal.",
          exemplo: "Um servidor MCP do GitHub expõe “listar repositórios”, “ler arquivo” e “abrir PR”. O agente chama a ferramenta certa, com parâmetros estruturados, em vez de fingir que clicou num site.",
          prompt: "Liste meus repositórios no GitHub e analise o README de um deles."
        },
        {
          titulo: "Ferramentas, recursos e prompts",
          analogia: "Pense numa oficina bem organizada: ferramentas são as chaves que executam; recursos são os manuais e peças na prateleira; prompts são receitas prontas de tarefas comuns.",
          texto: "No MCP, tools executam ações (buscar, criar, atualizar), resources expõem dados para leitura (arquivos, registros, documentos) e prompts oferecem fluxos reutilizáveis. Separar leitura de escrita permite dar permissão fina: ler tudo, escrever só com aprovação.",
          exemplo: "Ler seus arquivos e issues: liberado. Abrir um pull request ou fazer merge: cada escrita pede seu sim.",
          prompt: "Leia o arquivo principal do meu projeto e me diga o que dá para melhorar, sem alterar nada ainda."
        },
        {
          titulo: "Por que padrão aberto muda o jogo",
          analogia: "Quando a tomada vira padrão, qualquer fabricante pode fazer o aparelho. Quando o protocolo é aberto, qualquer empresa pode expor suas capacidades uma vez e ser usada por todos os agentes.",
          texto: "É o efeito rede dos protocolos: mais servidores MCP atraem mais clientes, e vice-versa. Para o comércio, isso significa que catálogo, carrinho e pedidos podem virar ferramentas que o agente chama com segurança, em vez de raspar páginas feitas para olhos humanos.",
          exemplo: "Uma loja expõe via MCP: buscar_produto, montar_carrinho, consultar_pedido. O agente compra pela API, não pelo HTML.",
          prompt: "Se uma loja expusesse ferramentas para agentes, quais você usaria para comprar em meu nome?"
        }
      ],
      quiz: [
        { pergunta: "O MCP resolve principalmente o quê?", opcoes: ["A cor da interface", "Conectar agentes a ferramentas e dados com um padrão comum", "Treinar modelos maiores", "Substituir a internet"], correta: 1, explica: "MCP é a camada de ferramentas e contexto: uma tomada universal entre agentes e sistemas." },
        { pergunta: "Num servidor MCP, uma tool é…", opcoes: ["Um texto decorativo", "Uma ação executável com parâmetros estruturados", "Um tipo de senha", "Um modelo de IA"], correta: 1, explica: "Tools executam. Resources expõem dados para leitura. Prompts são fluxos reutilizáveis." },
        { pergunta: "Por que separar leitura de escrita nas permissões?", opcoes: ["Para deixar mais lento", "Para o agente ler livremente e só escrever com aprovação", "Porque leitura é proibida", "Não faz diferença"], correta: 1, explica: "Permissão fina é o que permite autonomia segura: explorar sem medo, alterar com controle." },
        { pergunta: "Uma loja com MCP bem feito permite ao agente…", opcoes: ["Raspar HTML escondido", "Chamar buscar_produto e montar_carrinho pela API", "Ignorar preços", "Pagar sem limite"], correta: 1, explica: "Comércio para agentes é API estruturada, não automação frágil de página." }
      ]
    },
    {
      id: "poppy", numero: 3, icone: "POP", cor: "#e67e00",
      titulo: "Poppy: o Crachá e a Procuração",
      promessa: "Como seu agente se apresenta a uma empresa, prova quem representa e respeita seus limites.",
      badge: { nome: "Diplomata Agêntico", icone: "CARIMBO" },
      licoes: [
        {
          titulo: "Quem é você, agente?",
          analogia: "Quando um mensageiro bate à porta de uma empresa em seu nome, a recepção precisa saber três coisas: quem ele é, quem ele representa e o que ele está autorizado a fazer. Sem isso, ou barram todo mundo, ou deixam qualquer um entrar.",
          texto: "O Poppy — Personal Agent Protocol, criado pela Sierra em parceria com a Meta e lançado na versão 1.0 em novembro de 2026 — é esse protocolo de apresentação: um handshake estruturado entre o agente pessoal e a empresa, com identidade verificável, escopos de permissão e sinais de autorização. O Muse procura Poppy primeiro em cada site que visita, e a Shopify já o habilitou para todas as suas lojas.",
          exemplo: "Seu agente chega a uma companhia aérea e se apresenta: “Sou o agente de Jean, posso consultar reservas e buscar upgrades; pagar, só com aprovação dele.”",
          prompt: "Quando você visita um site em meu nome, como você se identifica e o que você pode fazer sem me perguntar?"
        },
        {
          titulo: "Escopo é a procuração em código",
          analogia: "Uma procuração boa não diz “faça tudo”. Ela diz: consultar sim, cancelar não; buscar upgrade sim, pagar não; até certo valor sim, acima disso me ligue.",
          texto: "No Poppy, permissões são granulares e controladas por você, com OAuth por baixo: você concede, reduz ou revoga acessos a qualquer momento. A empresa, por sua vez, declara suas regras no mesmo protocolo — o que aceita de agentes, o que exige confirmação humana e como quer receber feedback.",
          exemplo: "No banco Mercury, o agente consulta saldo e categoriza gastos, e pode até iniciar uma transferência — mas ela só sai depois de passar pela política de aprovação da conta.",
          prompt: "Defina comigo: o que você pode consultar sozinho, o que precisa da minha aprovação e o que nunca deve fazer?"
        },
        {
          titulo: "Poppy é a porta, não a loja",
          analogia: "Poppy é a recepção e o crachá. A prateleira, o carrinho e o caixa continuam sendo da loja. Confundir os dois é como achar que o crachá de visitante deveria processar o pagamento.",
          texto: "O Poppy cuida do encontro: identidade, permissão e confirmação. A compra em si — catálogo, carrinho, checkout — fica com protocolos de comércio como o UCP. Por baixo, o Poppy se apoia em padrões que você já viu: MCP para ferramentas, OpenAPI para APIs e OAuth para autenticação.",
          exemplo: "Na Turkish Airlines via Poppy, o agente busca tarifas e upgrades; quem paga é você, aprovando antes. A porta abriu, a loja vendeu, você decidiu.",
          prompt: "Explique com uma analogia a diferença entre se apresentar a uma empresa e comprar nela."
        }
      ],
      quiz: [
        { pergunta: "O Poppy é, principalmente…", opcoes: ["Um carrinho de compras", "Um protocolo de apresentação: identidade, permissão e autorização do agente pessoal", "Um cartão de crédito", "Um modelo de linguagem"], correta: 1, explica: "Poppy é a porta e o crachá: quem o agente é, quem representa e o que pode fazer." },
        { pergunta: "O que são escopos de permissão?", opcoes: ["Descontos", "Limites granulares do que o agente pode fazer, controlados por você", "Tipos de produto", "Senhas compartilhadas"], correta: 1, explica: "Consultar sim, cancelar não; buscar sim, pagar só com aprovação. Procuração em código." },
        { pergunta: "Quem cuida de catálogo, carrinho e checkout?", opcoes: ["O Poppy sozinho", "Protocolos de comércio como o UCP", "O navegador", "Ninguém"], correta: 1, explica: "Poppy abre a porta com confiança; UCP e similares conduzem a compra." },
        { pergunta: "Por que a confirmação humana continua no desenho?", opcoes: ["Por nostalgia", "Porque ação consequente — pagar, cancelar, transferir — precisa do seu sim explícito", "Para travar o agente", "Não continua"], correta: 1, explica: "Autonomia boa sabe onde parar e te chamar. É isso que torna o resto confiável." }
      ]
    },
    {
      id: "comercio", numero: 4, icone: "COM", cor: "#005ca9",
      titulo: "Comércio Agêntico na Prática",
      promessa: "UCP, ACP e a jornada completa: descobrir, montar o carrinho e fechar a compra.",
      badge: { nome: "Comprador Profissional", icone: "CARIMBO" },
      licoes: [
        {
          titulo: "A jornada sem vitrine",
          analogia: "Comprar por um agente é como mandar um comprador profissional com sua lista, seu orçamento e suas manias: ele não passeia pela loja, ele executa o briefing — e volta com opções comparadas, não com sacolas surpresa.",
          texto: "Comércio agêntico é a compra conduzida por agentes dentro de limites definidos: descobrir produtos, comparar ofertas, montar carrinho, fechar checkout e acompanhar o pedido. Para isso funcionar entre milhares de lojas, os protocolos padronizam a conversa entre agente e comerciante.",
          exemplo: "“Ache um tênis de corrida tamanho 42 até R$ 600, de preferência com troca grátis.” O agente busca em várias lojas, compara o total com frete e te apresenta a melhor opção para aprovar.",
          prompt: "Compare opções de um produto que eu quero, com preço total e prazo, e me mostre antes de comprar."
        },
        {
          titulo: "UCP: o ciclo completo",
          analogia: "Se o Poppy é a recepção, o UCP é o balcão completo da loja: catálogo, carrinho, caixa e rastreio, todos falando a mesma língua com qualquer agente.",
          texto: "O Universal Commerce Protocol, anunciado pelo Google com Shopify e varejistas como Etsy, Target, Walmart e Wayfair, cobre descoberta, carrinho, checkout, vínculo de conta e pedidos. Ele é flexível no transporte: pode rodar sobre REST, MCP ou A2A, e já nasce conversando com AP2 para autorização de pagamento.",
          exemplo: "Seu agente descobre o produto no catálogo UCP, monta o carrinho, vincula sua conta com OAuth e acompanha a entrega — tudo sem abrir a loja no navegador.",
          prompt: "Monte um carrinho para mim e me mostre o total com frete antes de fechar."
        },
        {
          titulo: "ACP: checkout delegado",
          analogia: "No ACP, a loja continua sendo a dona da venda; o agente é o mensageiro autorizado que leva o pedido e uma credencial de pagamento que não expõe seu cartão.",
          texto: "O Agentic Commerce Protocol, da OpenAI com a Stripe, padroniza como o agente cria e atualiza um checkout com o comerciante e transmite a credencial de pagamento com segurança. É a base de experiências como o checkout instantâneo dentro de uma conversa: você aprova, o agente fecha, a loja cumpre.",
          exemplo: "Você aprova a compra na conversa; o agente conclui o checkout na loja com um token de pagamento, e seu número de cartão nunca aparece para o comerciante.",
          prompt: "Quando eu aprovar uma compra, feche o checkout sem expor meus dados de cartão."
        }
      ],
      quiz: [
        { pergunta: "Comércio agêntico é…", opcoes: ["Comprar sem pensar", "Agentes descobrindo, comparando e comprando dentro de limites definidos por você", "Um tipo de desconto", "Só para empresas"], correta: 1, explica: "O agente executa o briefing; os limites e a aprovação final continuam seus." },
        { pergunta: "O UCP cobre principalmente…", opcoes: ["Só o pagamento", "O ciclo completo: catálogo, carrinho, checkout, conta e pedidos", "Só a entrega", "Redes sociais"], correta: 1, explica: "UCP é a semântica completa da compra, com transporte flexível: REST, MCP ou A2A." },
        { pergunta: "No ACP, quem continua sendo o comerciante oficial?", opcoes: ["O agente", "A loja, que controla produtos e cumpre o pedido", "O modelo de IA", "Ninguém"], correta: 1, explica: "O agente delega o checkout com credencial segura; a venda continua sendo da loja." },
        { pergunta: "Antes de fechar uma compra por você, o agente deve mostrar…", opcoes: ["Nada", "Produto, total com frete e taxas, prazo e condições — para sua aprovação", "Só o preço do produto", "Um emoji"], correta: 1, explica: "Preço total e condições claras são o mínimo para uma aprovação que vale alguma coisa." }
      ]
    },
    {
      id: "confianca", numero: 5, icone: "CON", cor: "#6c3483",
      titulo: "Confiança, Mandatos e Agentes Conversando",
      promessa: "AP2 e A2A: como provar que você autorizou e como agentes negociam entre si.",
      badge: { nome: "Guardião da Confiança", icone: "CARIMBO" },
      licoes: [
        {
          titulo: "“Ele disse que podia” não basta",
          analogia: "Se um assistente compra algo caro em seu nome, a loja e o banco vão perguntar: quem autorizou, até quanto, para quê? “Confia” não é prova. Assinatura, sim.",
          texto: "O Agent Payments Protocol (AP2), apresentado pelo Google e depois doado à FIDO Alliance, resolve isso com mandatos: credenciais assinadas criptograficamente que registram o que você aprovou — um mandato para o checkout e outro para o pagamento. Assim, comerciante e rede de pagamento verificam se o agente respeitou seus limites.",
          exemplo: "Você autoriza: “até R$ 600, tênis de corrida, nesta semana”. O mandato carrega exatamente isso. Fora disso, a compra não se sustenta.",
          prompt: "Para compras acima de um valor que eu definir, peça minha aprovação explícita e registre o que eu autorizei."
        },
        {
          titulo: "A2A: seu agente falando com o agente da loja",
          analogia: "Hoje você fala com o atendente. Amanhã, seu agente fala com o agente da empresa: um defende seu orçamento e prazo, o outro defende estoque e margem — e os dois registram o acordo.",
          texto: "O protocolo Agent2Agent (A2A) padroniza essa conversa entre agentes de lados diferentes. Combinado com MCP (ferramentas), Poppy (identidade e permissão) e UCP/ACP (compra), ele completa a pilha: cada protocolo responde a uma pergunta diferente, e eles se encaixam em camadas.",
          exemplo: "Seu agente negocia com o agente da companhia aérea um upgrade dentro do seu teto; você só entra para aprovar o pagamento.",
          prompt: "Negocie por mim dentro do meu teto e só me chame para aprovar o resultado."
        },
        {
          titulo: "A pilha inteira, numa frase por camada",
          analogia: "Pense num prédio: MCP é a fiação e as tomadas, Poppy é a portaria com crachá, UCP/ACP são as lojas, AP2 é o cartório que registra sua autorização, e A2A é o interfone entre apartamentos.",
          texto: "MCP: como o agente chama ferramentas e lê dados. Poppy: quem o agente é e o que pode fazer. UCP/ACP: como a compra acontece. AP2: como provar que você autorizou. A2A: como agentes conversam entre si. Quem entende a pilha para de tratar protocolo como torcida e passa a desenhar sistema.",
          exemplo: "Numa compra completa: Poppy apresenta, MCP/UCP busca e monta, você aprova, AP2 registra o mandato, ACP/UCP fecha, A2A acompanha com o agente da loja.",
          prompt: "Desenhe para mim, camada por camada, como uma compra por agente aconteceria com segurança."
        }
      ],
      quiz: [
        { pergunta: "O AP2 serve para…", opcoes: ["Achar produtos", "Provar, com mandatos assinados, que você autorizou aquela compra e pagamento", "Entregar pacotes", "Traduzir páginas"], correta: 1, explica: "Autorização verificável é o que separa agente confiável de agente solto." },
        { pergunta: "Um mandato bem feito registra…", opcoes: ["Sua senha", "O que você aprovou: item, limite de valor e condições", "Seu histórico inteiro", "Nada"], correta: 1, explica: "Mandato é procuração específica e assinada, não carta branca." },
        { pergunta: "O A2A padroniza…", opcoes: ["A conversa entre agentes de lados diferentes", "O design da loja", "O frete", "A senha do Wi-Fi"], correta: 0, explica: "Seu agente negociando com o agente da empresa, com registro do acordo." },
        { pergunta: "Na pilha de protocolos, o Poppy responde a qual pergunta?", opcoes: ["Quanto custa o frete?", "Quem é o agente e o que ele pode fazer?", "Qual o tamanho do produto?", "Quando chega?"], correta: 1, explica: "Identidade e permissão primeiro; compra, pagamento e negociação vêm nas outras camadas." }
      ]
    },
    {
      id: "missao", numero: 6, icone: "MIS", cor: "#141414",
      titulo: "Missão Final: Projete Seu Agente",
      promessa: "Junte tudo num desenho prático — e conquiste seu certificado.",
      badge: { nome: "Arquiteto da Própria Vida", icone: "CARIMBO" },
      licoes: [
        {
          titulo: "Comece por uma dor, não pela tecnologia",
          analogia: "Ninguém contrata um mordomo para “usar mordomo”. Contrata porque a agenda, as compras ou as viagens estavam comendo a semana. Agente bom nasce de uma dor concreta.",
          texto: "Escolha uma tarefa recorrente e chata: monitorar preços, organizar reembolsos, preparar reuniões, acompanhar entregas. Defina o resultado ideal, o limite de autonomia e o ponto de aprovação. Só depois escolha as ferramentas e protocolos que sustentam esse desenho.",
          exemplo: "Dor: perder promoções de pontos. Desenho: monitoramento semanal, conferência ao vivo, alerta só com oportunidade real e prazo.",
          prompt: "Me ajude a transformar uma tarefa chata e recorrente minha num trabalho seu, com limites claros."
        },
        {
          titulo: "O checklist do agente confiável",
          analogia: "Antes de entregar a chave de casa, você confere: quem entra, quando, para quê, e como você fica sabendo. Com agente é igual, só que a chave é digital.",
          texto: "Confira: identidade clara do agente, escopos mínimos, aprovação no consequente, segredos em cofre (nunca no chat), registro do que foi feito, forma fácil de revogar e um jeito de corrigir a memória quando ela errar. Se um item falta, o desenho ainda não está pronto para autonomia.",
          exemplo: "Comprar: escopo por categoria e valor, aprovação acima do teto, mandato registrado, revogação em um toque.",
          prompt: "Revise comigo os limites, aprovações e revogações do que você faz por mim."
        },
        {
          titulo: "Você é o produto final da trilha",
          analogia: "Protocolos são encanamento. O que muda sua vida é o hábito novo: delegar com clareza, aprovar com critério e deixar o agente carregar o peso repetitivo.",
          texto: "Você agora sabe distinguir chatbot de agente, MCP de Poppy, compra de autorização. O próximo passo é prática: delegue uma tarefa real esta semana, observe o resultado, ajuste os limites e repita. É assim que confiança se constrói — em ciclos curtos, não em promessas.",
          exemplo: "Esta semana: uma delegação pequena, um limite claro, uma aprovação consciente. Semana que vem, um pouco mais de autonomia.",
          prompt: "Qual é a primeira tarefa real que você pode tirar da minha lista hoje?"
        }
      ],
      quiz: [
        { pergunta: "Um bom projeto de agente começa por…", opcoes: ["A tecnologia mais nova", "Uma dor concreta e recorrente, com resultado e limites claros", "Comprar hardware", "Um logo"], correta: 1, explica: "Dor primeiro, desenho depois, protocolo por último." },
        { pergunta: "Segredos como senhas e chaves devem ficar…", opcoes: ["No chat, para facilitar", "Num cofre seguro, nunca expostos na conversa", "Num arquivo público", "Na memória do agente"], correta: 1, explica: "Cofre seguro e entrada protegida. No chat, nem a sua, nem a de ninguém." },
        { pergunta: "Confiança num agente se constrói…", opcoes: ["Com uma promessa grande", "Em ciclos curtos: delegar, observar, ajustar limites e repetir", "Ignorando erros", "Dando acesso total no primeiro dia"], correta: 1, explica: "Autonomia cresce com evidência, não com entusiasmo." },
        { pergunta: "Qual frase resume a pilha que você aprendeu?", opcoes: ["Um protocolo resolve tudo", "MCP conecta, Poppy apresenta, UCP/ACP compra, AP2 autoriza, A2A negocia", "Agente não precisa de limite", "Chatbot e agente são iguais"], correta: 1, explica: "Cada camada responde a uma pergunta. Juntas, elas fazem o comércio agêntico funcionar." }
      ]
    }
  ]
};
