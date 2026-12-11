/* Trilha Agêntica: conteúdo didático. Edite aqui para adicionar módulos. */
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
      id: "despertar", numero: 1, icone: "DES", cor: "#e6007e",
      titulo: "O que um agente pessoal faz",
      promessa: "A diferença entre responder perguntas e cuidar de um assunto até o fim.",
      badge: { nome: "Primeiro Contato", icone: "CARIMBO" },
      licoes: [
        {
          titulo: "Responder é só o começo",
          analogia: "Um balcão de informações responde sua pergunta e você sai de lá com o trabalho todo nas costas. Um agente pessoal funciona mais como alguém da sua confiança a quem você entrega um assunto: ele sabe do que você gosta, tem acesso ao que você liberou e só volta quando tem resultado ou quando precisa do seu ok.",
          texto: "O Muse, agente pessoal da Meta, tem computador e navegador próprios, guarda memória entre conversas e consegue trabalhar enquanto você faz outra coisa. Na prática, isso muda o tipo de pedido. Em vez de pedir um roteiro de viagem, você pode pedir para ele acompanhar preços toda semana, conferir o valor real de um resgate com pontos antes de qualquer transferência e só te chamar quando aparecer algo que caiba no orçamento.",
          exemplo: "Você diz: me avise quando der para usar meus pontos numa viagem para a Europa sem desperdiçar. Ele agenda a checagem, pesquisa, confere o preço na fonte e, se achar algo, te manda valores, datas e o prazo da promoção.",
          prompt: "Cuide de um assunto meu por alguns dias e só me chame quando tiver algo concreto para eu decidir."
        },
        {
          titulo: "Memória que presta",
          analogia: "Conversar com alguém sem memória é repetir a mesma apresentação toda vez. Com memória, a conversa continua de onde parou.",
          texto: "Memória útil não é guardar tudo o que foi dito. É guardar o que afeta a próxima decisão: seu saldo de pontos, as datas em que você pode viajar, uma preferência que você já declarou, um erro que já foi corrigido. E quando um fato muda, o registro muda junto. Agente que repete um erro antigo depois de corrigido não tem memória, tem teimosia.",
          exemplo: "Você avisa uma vez que não tem certo clube de pontos. Daí em diante, as contas de bônus já saem com o percentual certo, sem você precisar lembrar ninguém.",
          prompt: "Me mostre o que você guardou sobre mim e sobre o que estamos fazendo. Quero corrigir o que estiver errado."
        },
        {
          titulo: "Até onde ele pode ir sozinho",
          analogia: "Entregar autonomia a um agente lembra entregar o cartão a um assistente. Você combina o limite, o tipo de compra e em que situação ele liga antes de passar no caixa.",
          texto: "Um arranjo que funciona separa o trabalho em três faixas. Pesquisar, comparar e preparar rascunho ele faz sozinho, porque dá para desfazer. Comprar, enviar mensagem em seu nome e transferir pontos só depois do seu sim. E tem o que não entra em negociação, como expor uma senha ou passar por cima de um limite que você definiu.",
          exemplo: "Comparar voos entre três programas de pontos: ele faz e te mostra a conta. Transferir 230 mil pontos para aproveitar um bônus que vence amanhã: ele mostra a conta primeiro e espera você aprovar.",
          prompt: "Antes de comprar, enviar ou transferir qualquer coisa em meu nome, me mostre o resumo e espere meu ok."
        }
      ],
      quiz: [
        { pergunta: "O que separa um agente pessoal de um chatbot comum?", opcoes: ["Ele usa mais emojis", "Ele leva uma tarefa até o fim, com memória e ferramentas, respeitando os limites que você deu", "Ele responde mais rápido", "Nada, é só o nome"], correta: 1, explica: "Responder bem é a parte fácil. O trabalho do agente é planejar, executar em segundo plano e entregar o assunto resolvido." },
        { pergunta: "Para que serve a memória entre conversas?", opcoes: ["Para enfeitar a conversa", "Para você não precisar repetir contexto e para as próximas decisões já nascerem certas", "Para guardar suas senhas", "Para substituir o histórico do navegador"], correta: 1, explica: "Memória boa guarda o que muda a próxima decisão. Senha fica em cofre, longe da conversa." },
        { pergunta: "Num arranjo seguro, o que o agente pode fazer sem te perguntar?", opcoes: ["Comprar o que achar melhor", "Transferir seus pontos", "Pesquisar, comparar preços e preparar rascunhos", "Nada, ele pergunta tudo"], correta: 2, explica: "O que dá para desfazer, ele faz. O que mexe com dinheiro ou com seu nome espera sua aprovação." },
        { pergunta: "Apareceu um bônus de transferência que vence hoje, mas o agente ainda não conferiu quanto custa a passagem em pontos. Qual é a conduta certa?", opcoes: ["Transferir correndo para não perder o bônus", "Te avisar que achou uma oportunidade imperdível", "Conferir o preço real antes de te chamar, ou te chamar deixando claro o que ainda falta conferir", "Esperar a próxima promoção sem falar nada"], correta: 2, explica: "Bônus alto com passagem caríssima continua sendo mau negócio. Sem preço conferido, não existe oportunidade para anunciar." }
      ]
    },
    {
      id: "mcp", numero: 2, icone: "MCP", cor: "#0a9d58",
      titulo: "MCP, a tomada que faltava",
      promessa: "Como um agente passa a usar sistemas de verdade, sem gambiarra para cada um.",
      badge: { nome: "Eletricista de Agentes", icone: "CARIMBO" },
      licoes: [
        {
          titulo: "Cada sistema com seu plugue",
          analogia: "Já houve um tempo em que cada aparelho tinha um plugue próprio e a gaveta vivia cheia de adaptadores. Ligar uma IA a um sistema era parecido: cada combinação de modelo e ferramenta pedia uma integração feita à mão.",
          texto: "O Model Context Protocol, o MCP, foi criado pela Anthropic e virou um padrão aberto. A ideia é simples de explicar. Um sistema publica um servidor MCP dizendo o que sabe fazer, e qualquer agente compatível consegue usar aquilo sem integração sob medida. O Muse usa MCP, e outros agentes e editores de código também.",
          exemplo: "Um servidor MCP do GitHub oferece operações como listar repositórios, ler um arquivo e abrir um pull request. O agente chama a operação com parâmetros organizados, em vez de tentar clicar numa página feita para gente.",
          prompt: "Liste meus repositórios no GitHub e analise o README de um deles."
        },
        {
          titulo: "Ferramenta, dado e receita",
          analogia: "Numa oficina, tem a chave que aperta o parafuso, tem o manual na prateleira e tem aquela receita anotada que todo mundo usa para o serviço de sempre. O MCP separa as coisas do mesmo jeito.",
          texto: "Ferramentas executam: buscar, criar, atualizar. Recursos são dados que o agente pode ler, como arquivos e registros. Prompts são fluxos prontos para tarefas repetidas. Essa separação importa na hora da permissão. Você pode deixar o agente ler bastante e só escrever quando você autorizar, caso a caso.",
          exemplo: "Ler seus arquivos e suas issues, liberado. Abrir um pull request pedindo sua revisão, com seu ok. Fazer merge direto na branch principal, nem pensar sem você ver antes.",
          prompt: "Leia o arquivo principal do meu projeto e me diga o que dá para melhorar. Não altere nada ainda."
        },
        {
          titulo: "Padrão aberto muda a conta",
          analogia: "Quando a tomada vira padrão, qualquer fabricante entra no mercado. Com protocolo aberto acontece o mesmo: a empresa expõe o serviço uma vez e todos os agentes conseguem usar.",
          texto: "Isso cria um ciclo. Quanto mais sistemas publicam servidores MCP, mais útil fica para um agente saber falar MCP. E quanto mais agentes falam MCP, mais vale a pena publicar. Para o comércio, o efeito é bem concreto: catálogo, carrinho e pedido viram operações que o agente chama de forma estruturada, sem precisar raspar página nem fingir clique.",
          exemplo: "Uma loja publica operações de buscar produto, montar carrinho e consultar pedido. Seu agente compra por essa via, com preço e estoque vindos da fonte.",
          prompt: "Se uma loja oferecesse operações próprias para agentes, o que você precisaria para comprar em meu nome com segurança?"
        }
      ],
      quiz: [
        { pergunta: "Qual problema o MCP resolve?", opcoes: ["A aparência das interfaces", "Conectar agentes a ferramentas e dados sem uma integração artesanal para cada sistema", "Treinar modelos maiores", "Acelerar a internet"], correta: 1, explica: "É a camada que liga o agente ao mundo real: sistemas publicam o que sabem fazer e o agente usa." },
        { pergunta: "Num servidor MCP, uma ferramenta é...", opcoes: ["Um texto de ajuda", "Uma ação que o agente pode executar, com parâmetros definidos", "Um tipo de senha", "Um modelo de IA menor"], correta: 1, explica: "Ferramenta executa. Recurso é dado para leitura. Prompt é fluxo reutilizável." },
        { pergunta: "Por que separar permissão de leitura e de escrita?", opcoes: ["Para deixar tudo mais lento", "Para o agente poder investigar à vontade e só alterar algo com sua aprovação", "Porque ler é proibido", "Não faz diferença nenhuma"], correta: 1, explica: "É o que permite autonomia sem susto: explorar é livre, mexer no que importa passa por você." },
        { pergunta: "Com MCP bem feito, uma loja permite que o agente...", opcoes: ["Raspe o HTML escondido", "Busque produtos e monte o carrinho por operações próprias para isso", "Ignore o preço final", "Pague sem limite"], correta: 1, explica: "Compra por agente pede estrutura: preço, estoque e condições vindos direto do sistema da loja." }
      ]
    },
    {
      id: "poppy", numero: 3, icone: "POP", cor: "#f29900",
      titulo: "Poppy, o crachá do agente",
      promessa: "Como seu agente se apresenta a uma empresa e prova até onde pode ir.",
      badge: { nome: "Diplomata Agêntico", icone: "CARIMBO" },
      licoes: [
        {
          titulo: "Quem está falando em seu nome?",
          analogia: "Quando alguém chega a uma empresa dizendo que representa você, a recepção quer saber quem é a pessoa, quem ela representa e o que ela pode resolver ali. Sem essas respostas, a empresa só tem duas saídas ruins: barrar todo mundo ou deixar qualquer um entrar.",
          texto: "O Poppy, sigla de Personal Agent Protocol, foi criado pela Sierra junto com a Meta e chegou à versão 1.0 em novembro de 2026. Ele organiza essa apresentação. O agente se identifica de forma verificável, declara os limites que você deu e a empresa responde com as regras dela. O Muse procura suporte a Poppy logo que visita um site, e a Shopify já ligou o protocolo para as lojas da plataforma.",
          exemplo: "Seu agente chega a uma companhia aérea e se apresenta mais ou menos assim: trabalho para o Jean, posso consultar a reserva dele e procurar upgrade, mas pagamento só com a aprovação dele.",
          prompt: "Quando você entra num site em meu nome, como se identifica? E o que pode fazer sem me perguntar?"
        },
        {
          titulo: "Permissão com limite escrito",
          analogia: "Procuração boa não diz faça o que quiser. Ela diz o que pode, o que não pode e até que valor pode.",
          texto: "No Poppy, as permissões são detalhadas e quem manda nelas é você. Dá para liberar consulta e bloquear cancelamento, liberar busca de upgrade e segurar o pagamento, tudo com OAuth por baixo e com a opção de revogar quando quiser. A empresa também entra no acordo: ela declara o que aceita de agentes e em que ponto exige uma pessoa confirmando.",
          exemplo: "Num banco que já usa o protocolo, o agente consulta saldo e organiza os gastos do mês. Se ele preparar uma transferência, ela só sai depois de passar pela regra de aprovação da conta.",
          prompt: "Vamos combinar agora: o que você pode consultar sozinho, o que precisa do meu ok e o que não deve fazer de jeito nenhum?"
        },
        {
          titulo: "A porta não é a loja",
          analogia: "Crachá de visitante abre a porta e diz onde você pode circular. Ele não processa pagamento nem entrega mercadoria. Misturar as duas coisas só gera confusão.",
          texto: "O Poppy cuida do encontro entre agente e empresa: identidade, permissão e confirmação. A compra em si fica com protocolos de comércio, como o UCP, que você vai ver na próxima estação. Por baixo, o Poppy reaproveita peças conhecidas. MCP para ferramentas, OpenAPI para descrever APIs e OAuth para autenticação.",
          exemplo: "Numa companhia aérea com Poppy, o agente pesquisa tarifa e upgrade em seu nome. Quem decide e paga é você. A porta abriu do jeito certo e a venda continuou sendo da empresa.",
          prompt: "Me explique, com um exemplo do dia a dia, a diferença entre se apresentar a uma empresa e comprar nela."
        }
      ],
      quiz: [
        { pergunta: "O Poppy serve principalmente para...", opcoes: ["Montar o carrinho de compras", "Apresentar o agente à empresa, com identidade e limites verificáveis", "Emitir cartão de crédito", "Treinar o modelo"], correta: 1, explica: "É a parte da confiança no encontro: quem é o agente, quem ele representa e até onde pode ir." },
        { pergunta: "O que são os escopos de permissão?", opcoes: ["Cupons de desconto", "Os limites detalhados do que o agente pode fazer, definidos e revogáveis por você", "Categorias de produto", "Senhas que você compartilha com a loja"], correta: 1, explica: "Consultar pode, cancelar não. Buscar pode, pagar só com seu ok. Limite escrito, não promessa vaga." },
        { pergunta: "Quem cuida de catálogo, carrinho e fechamento da compra?", opcoes: ["O Poppy, sozinho", "Protocolos de comércio, como o UCP", "O navegador", "Ninguém, o agente improvisa"], correta: 1, explica: "O Poppy abre a porta com confiança. A compra acontece na camada de comércio." },
        { pergunta: "Por que a confirmação humana continua existindo nesse desenho?", opcoes: ["Por costume", "Porque pagar, cancelar e transferir são atos que precisam do seu sim explícito", "Para atrasar o agente", "Ela não continua"], correta: 1, explica: "É justamente saber onde parar que torna o resto da autonomia aceitável." }
      ]
    },
    {
      id: "comercio", numero: 4, icone: "COM", cor: "#2d2d7a",
      titulo: "Comprando por agente",
      promessa: "UCP e ACP na jornada completa, da busca ao pedido entregue.",
      badge: { nome: "Comprador Profissional", icone: "CARIMBO" },
      licoes: [
        {
          titulo: "Um comprador com briefing",
          analogia: "Comprar por agente lembra mandar um comprador profissional com sua lista na mão. Ele sabe seu tamanho, seu teto de preço e suas manias. Não passeia pela loja. Volta com as opções comparadas e espera você escolher.",
          texto: "Comércio agêntico é isso levado para a internet inteira. O agente procura, compara, monta o carrinho, fecha a compra e acompanha a entrega, sempre dentro dos limites que você definiu. Para funcionar em milhares de lojas sem virar bagunça, agente e comerciante precisam falar a mesma língua. É aí que entram os protocolos desta estação.",
          exemplo: "Você pede um tênis de corrida tamanho 42, até 600 reais, de preferência com troca grátis. Ele compara o total com frete em várias lojas e te mostra a melhor opção antes de qualquer pagamento.",
          prompt: "Compare opções de um produto que eu quero, com preço total e prazo de entrega, e me mostre antes de comprar."
        },
        {
          titulo: "UCP cobre a compra inteira",
          analogia: "Se o Poppy é a recepção, o UCP é a loja funcionando: prateleira, carrinho, caixa e rastreio falando a mesma língua com qualquer agente que apareça.",
          texto: "O Universal Commerce Protocol foi anunciado pelo Google junto com a Shopify e varejistas como Etsy, Target, Walmart e Wayfair. Ele cobre a busca de produtos, o carrinho, o fechamento, o vínculo com sua conta na loja e o acompanhamento do pedido. Um detalhe prático: ele não prende ninguém a um transporte só. Pode rodar sobre REST, sobre MCP ou sobre A2A, e já conversa com o AP2 na hora de autorizar o pagamento.",
          exemplo: "Seu agente acha o produto no catálogo, monta o carrinho, vincula sua conta com sua permissão e depois acompanha a entrega, sem você abrir o site da loja.",
          prompt: "Monte um carrinho para mim e me mostre o total com frete e taxas antes de fechar."
        },
        {
          titulo: "ACP e o checkout delegado",
          analogia: "No ACP, a loja continua dona da venda. O agente é o mensageiro autorizado: leva o pedido fechado e uma credencial de pagamento que não expõe seu cartão.",
          texto: "O Agentic Commerce Protocol, da OpenAI com a Stripe, define como o agente cria e atualiza um checkout direto com o comerciante e como a credencial de pagamento viaja com segurança. É a base de compras fechadas dentro de uma conversa. Você aprova, o agente conclui na loja e a loja entrega.",
          exemplo: "Você aprova a compra na conversa. O agente fecha o pedido na loja usando um token de pagamento. O número do seu cartão nunca chega ao comerciante.",
          prompt: "Quando eu aprovar uma compra, feche o pedido sem expor meus dados de cartão."
        }
      ],
      quiz: [
        { pergunta: "Comércio agêntico é...", opcoes: ["Comprar por impulso com ajuda de robô", "O agente procurar, comparar e comprar dentro dos limites que você definiu", "Um programa de desconto", "Algo só para empresas"], correta: 1, explica: "O agente executa o briefing. Os limites e a palavra final continuam com você." },
        { pergunta: "O UCP cobre...", opcoes: ["Só o pagamento", "A compra inteira: catálogo, carrinho, fechamento, conta e pedidos", "Só a entrega", "A divulgação da loja"], correta: 1, explica: "Ele define o significado de cada etapa da compra e aceita vários transportes por baixo." },
        { pergunta: "No ACP, quem é o comerciante oficial da venda?", opcoes: ["O agente", "A loja, que define os produtos e cumpre o pedido", "O modelo de IA", "A rede social onde a conversa aconteceu"], correta: 1, explica: "O agente delega o fechamento com credencial segura. A venda segue sendo da loja." },
        { pergunta: "Antes de fechar uma compra por você, o agente precisa te mostrar...", opcoes: ["Nada, ele já sabe", "O produto, o total com frete e taxas, o prazo e as condições de troca", "Só o preço do produto", "Uma foto bonita do produto"], correta: 1, explica: "Aprovação sem total e sem condições não vale muita coisa. É o mínimo para você decidir bem." }
      ]
    },
    {
      id: "confianca", numero: 5, icone: "CON", cor: "#7b2ff7",
      titulo: "Prova de autorização e negociação",
      promessa: "AP2 e A2A: como provar que você aprovou e como agentes conversam entre si.",
      badge: { nome: "Guardião da Confiança", icone: "CARIMBO" },
      licoes: [
        {
          titulo: "Ele disse que podia não é prova",
          analogia: "Se um assistente aparece com uma compra cara feita em seu nome, a loja e o banco vão querer saber quem autorizou, até quanto e para quê. A palavra dele não basta. Assinatura basta.",
          texto: "O Agent Payments Protocol, o AP2, foi apresentado pelo Google e depois doado à FIDO Alliance. Ele trabalha com mandatos, que são registros assinados digitalmente do que você aprovou. Um mandato cobre o fechamento da compra e outro cobre o pagamento. Com isso, a loja e a rede de pagamento conseguem verificar se o agente ficou dentro do combinado.",
          exemplo: "Você autoriza um tênis de corrida até 600 reais, válido nesta semana. O mandato guarda exatamente isso. Se o agente tentar passar do valor, a compra não se sustenta.",
          prompt: "Para compras acima do valor que eu definir, peça minha aprovação e guarde o registro do que eu autorizei."
        },
        {
          titulo: "Seu agente conversando com o agente da loja",
          analogia: "Hoje é você quem fala com o atendente. O passo seguinte é o seu agente falar com o agente da empresa. Um defende seu orçamento e seu prazo, o outro defende estoque e margem, e o acordo fica registrado.",
          texto: "O protocolo Agent2Agent, o A2A, organiza essa conversa entre agentes de lados diferentes. Ele não substitui os outros protocolos. Cada um responde a uma pergunta. MCP liga o agente às ferramentas, Poppy cuida da apresentação, UCP e ACP conduzem a compra, AP2 prova a autorização e o A2A deixa os dois lados negociarem.",
          exemplo: "Seu agente negocia um upgrade com o agente da companhia aérea dentro do teto que você deu. Você só entra na conversa para aprovar o pagamento.",
          prompt: "Negocie por mim dentro do meu teto e só me chame para aprovar o resultado."
        },
        {
          titulo: "Juntando as peças",
          analogia: "Vale pensar num prédio. O MCP é a fiação, o Poppy é a portaria que confere o crachá, as lojas do térreo funcionam com UCP e ACP, o AP2 é o cartório que registra sua autorização e o A2A é o interfone entre os apartamentos.",
          texto: "Numa compra completa, a ordem fica mais ou menos assim. O Poppy apresenta seu agente à loja. Com MCP e UCP ele busca, compara e monta o carrinho. Você olha o total e aprova. O AP2 registra essa aprovação num mandato assinado. O fechamento acontece via ACP ou UCP, e o acompanhamento do pedido pode seguir em conversa entre agentes pelo A2A. Quem enxerga as camadas para de tratar protocolo como time de futebol e começa a desenhar sistema.",
          exemplo: "Repare que nenhuma camada faz tudo sozinha. É a combinação que permite comprar sem você abrir o site e sem a loja precisar confiar no escuro.",
          prompt: "Me mostre, etapa por etapa, como uma compra feita por agente aconteceria com segurança."
        }
      ],
      quiz: [
        { pergunta: "Para que serve o AP2?", opcoes: ["Para achar produtos mais baratos", "Para provar, com mandatos assinados, que você autorizou aquela compra e aquele pagamento", "Para entregar pacotes", "Para traduzir páginas"], correta: 1, explica: "Autorização que dá para verificar é o que separa um agente confiável de um agente solto." },
        { pergunta: "Um mandato bem feito guarda...", opcoes: ["Sua senha do banco", "O que você aprovou, com item, limite de valor e condições", "Seu histórico inteiro de compras", "Nada, é só um nome bonito"], correta: 1, explica: "Mandato é autorização específica e assinada. Carta branca é outra coisa, e bem mais perigosa." },
        { pergunta: "O A2A organiza...", opcoes: ["A conversa entre agentes de lados diferentes, como o seu e o da loja", "O visual da loja", "O cálculo do frete", "A senha do Wi-Fi"], correta: 0, explica: "Negociação entre agentes, com o acordo registrado para os dois lados." },
        { pergunta: "Na pilha de protocolos, qual pergunta o Poppy responde?", opcoes: ["Quanto custa o frete?", "Quem é esse agente e o que ele pode fazer?", "Qual o tamanho do produto?", "Quando o pedido chega?"], correta: 1, explica: "Identidade e permissão vêm primeiro. Compra, pagamento e negociação moram nas outras camadas." }
      ]
    },
    {
      id: "missao", numero: 6, icone: "MIS", cor: "#1e1e5a",
      titulo: "Missão final: desenhe o seu",
      promessa: "Hora de juntar tudo num plano que caiba na sua rotina. Depois, o certificado.",
      badge: { nome: "Arquiteto da Própria Vida", icone: "CARIMBO" },
      licoes: [
        {
          titulo: "Comece por um incômodo real",
          analogia: "Ninguém contrata ajuda só para dizer que tem ajuda. Contrata porque alguma parte da semana está pesando. Com agente é igual.",
          texto: "Escolha uma tarefa que se repete e te cansa: acompanhar preço de passagem, organizar reembolso, preparar reunião, rastrear entrega. Descreva como seria o resultado bom, até onde o agente pode ir sozinho e em que ponto ele te chama. Ferramenta e protocolo vêm depois, para sustentar esse desenho. Inverter a ordem costuma gerar um agente impressionante que não resolve nada seu.",
          exemplo: "Incômodo: perder promoção de pontos por falta de tempo de olhar. Desenho: checagem toda semana, preço conferido na fonte e alerta só quando houver oportunidade de verdade, com prazo.",
          prompt: "Me ajude a transformar uma tarefa chata e repetida minha num trabalho seu, com limites claros."
        },
        {
          titulo: "Antes de entregar a chave",
          analogia: "Antes de entregar a chave de casa para alguém, você combina quem entra, quando, para fazer o quê e como você fica sabendo. A chave digital pede o mesmo cuidado.",
          texto: "Vale conferir alguns pontos antes de liberar autonomia. O agente se identifica com clareza quando age por você. As permissões são as menores possíveis para a tarefa. O que é consequente passa pela sua aprovação. Senha e chave ficam em cofre, nunca soltas na conversa. Existe registro do que foi feito, um jeito simples de revogar o acesso e um jeito de corrigir a memória quando ela errar. Faltando um desses itens, melhor segurar a autonomia mais um pouco.",
          exemplo: "Para compras: permissão por categoria e valor, aprovação acima do teto, autorização registrada e revogação em poucos toques.",
          prompt: "Revise comigo os limites, as aprovações e as revogações de tudo o que você faz por mim."
        },
        {
          titulo: "O hábito vale mais que o protocolo",
          analogia: "Protocolo é encanamento: importante, mas ninguém admira o encanamento. O que muda o dia a dia é o hábito de delegar bem.",
          texto: "Você já sabe separar chatbot de agente e compra de autorização. O passo seguinte é prática. Delegue uma tarefa de verdade nesta semana, veja o resultado, ajuste os limites e repita. Confiança em agente se constrói assim, em ciclos curtos com evidência, e não numa promessa grande feita no primeiro dia.",
          exemplo: "Nesta semana, uma delegação pequena com limite claro. Na próxima, se correu bem, um pouco mais de autonomia.",
          prompt: "Qual é a primeira tarefa de verdade que você pode tirar da minha lista hoje?"
        }
      ],
      quiz: [
        { pergunta: "Um bom projeto de agente começa por...", opcoes: ["A tecnologia mais recente", "Um incômodo concreto e repetido, com resultado esperado e limites claros", "Comprar equipamento novo", "Criar um nome e um logo"], correta: 1, explica: "Primeiro o problema, depois o desenho, por último a escolha de ferramenta e protocolo." },
        { pergunta: "Senha e chave de acesso devem ficar...", opcoes: ["Na conversa, para facilitar", "Num cofre seguro, fora da conversa", "Num arquivo que qualquer um abre", "Na memória do agente, em texto puro"], correta: 1, explica: "Cofre com entrada protegida. Na conversa, nem a sua senha nem a de ninguém." },
        { pergunta: "Confiança num agente cresce...", opcoes: ["Com uma promessa bem feita", "Em ciclos curtos: delegar, observar o resultado, ajustar os limites e repetir", "Ignorando os erros", "Liberando acesso total logo no primeiro dia"], correta: 1, explica: "Autonomia se amplia com evidência. Entusiasmo não é evidência." },
        { pergunta: "Qual frase resume o que você aprendeu?", opcoes: ["Um protocolo resolve tudo", "MCP conecta, Poppy apresenta, UCP e ACP compram, AP2 autoriza, A2A negocia", "Agente bom não precisa de limite", "Chatbot e agente são a mesma coisa"], correta: 1, explica: "Cada camada responde a uma pergunta. Juntas, elas fazem a compra por agente funcionar." }
      ]
    }
  ]
};
