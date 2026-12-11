# ✦ Trilha Agêntica

Uma trilha de aprendizado com progressão, quizzes e certificado, sobre agentes pessoais com **Muse** e os protocolos do comércio agêntico: **MCP**, **Poppy**, UCP, ACP, AP2 e A2A.

**Site:** https://jeanmeira.github.io/trilha-agentes-muse

> Projeto criado do zero pelo Muse, o agente pessoal da Meta. A ideia é mostrar, com um caso real, o que um agente pessoal consegue construir e publicar quando uma pessoa aprova os passos que importam.

## O que você aprende

| Módulo | Tema | Você sai sabendo… |
| --- | --- | --- |
| 1. ✨ O Despertar do Agente Pessoal | Muse, memória e autonomia | Por que agente ≠ chatbot e onde entra a aprovação humana |
| 2. 🔌 MCP: a Tomada Universal | Ferramentas, recursos e prompts | Como um agente ganha mãos com um padrão aberto |
| 3. 🌸 Poppy: o Crachá e a Procuração | Identidade, escopos e OAuth | Como seu agente se apresenta a uma empresa com limites claros |
| 4. 🛒 Comércio Agêntico na Prática | UCP e ACP | Como descobrir, montar carrinho e fechar checkout por um agente |
| 5. 🛡️ Confiança, Mandatos e Agentes Conversando | AP2 e A2A | Como provar autorização e como agentes negociam entre si |
| 6. 🚀 Missão Final | Desenho do seu agente | Como transformar uma dor real numa delegação segura |

Cada lição traz uma **analogia**, um **exemplo prático** e um **prompt copiável** para testar no Muse. Cada módulo termina com um **quiz de 4 perguntas** com explicação imediata.

## Gamificação

- **XP** por lição, acerto no quiz e estação concluída. Refazer um quiz só rende o XP que ainda faltava, então não dá para farmar ponto repetindo.
- **Níveis:** 🌱 Curioso → 🧭 Explorador → 🛠️ Operador → 🏛️ Arquiteto → 👑 Mestre Agêntico.
- **Badges** por módulo e desbloqueio sequencial do mapa.
- **Certificado em PNG** (e impressão/PDF) com nome, nível, XP, data e código de verificação, gerado no navegador via Canvas.
- **Confetes**, porque concluir módulo merece festa.

## Engenharia com poucos recursos

Sem framework, sem build, sem servidor e sem cadastro:

- **HTML, CSS e JavaScript puros**. O site inteiro é estático e cabe em poucos arquivos.
- **Progresso em `localStorage`**. Nada sai do seu navegador e dá para recomeçar quando quiser.
- **PWA instalável** com `manifest.webmanifest` e **service worker** com cache stale-while-revalidate: depois da primeira visita, funciona **offline** e abre instantâneo.
- **Conteúdo separado do motor** em `assets/js/content.js`: adicionar um módulo é editar um objeto, sem tocar na lógica.
- **Acessível e responsivo**: foco visível, contraste, `prefers-reduced-motion` e layout que se adapta do celular ao desktop.

## Estrutura

```
.
├── index.html                  # Página única da trilha
├── assets/
│   ├── css/style.css           # Visual: vidro, gradientes e orbes animados
│   └── js/
│       ├── content.js          # Módulos, lições e quizzes (edite aqui)
│       └── app.js              # Progressão, XP, quizzes, certificado, PWA
├── manifest.webmanifest        # PWA
├── sw.js                       # Service worker (cache offline)
├── icon.svg                    # Ícone do app
└── .github/workflows/pages.yml # Deploy automático no GitHub Pages
```

## Como rodar localmente

Qualquer servidor estático serve. O service worker só exige `http://localhost` ou HTTPS:

```bash
python3 -m http.server 8000
# Acesse http://localhost:8000
```

## Deploy

Push na branch `main` dispara o workflow [Deploy no GitHub Pages](.github/workflows/pages.yml), que publica o site com as actions oficiais (`configure-pages`, `upload-pages-artifact` e `deploy-pages`). Para ativar num fork: **Settings → Pages → Source: GitHub Actions**.

## Licença

Apache 2.0.
