# Computer Vision Quest

Aplicação web interativa para acompanhar um roadmap de estudos em inteligência artificial, machine learning e visão computacional. A jornada utiliza a temática do Santuário e dos Cavaleiros do Zodíaco para representar mundos, casas, missões e progresso.

## Funcionalidades

- Mapa com seis mundos do roadmap.
- Mundo 01 desbloqueado com as casas da fase de Fundamentos Matemáticos.
- Checklists de atividades e missões.
- Cálculo automático do progresso por casa e por mundo.
- Anotações pessoais por casa.
- Personalização das imagens dos cards.
- Persistência local do progresso no navegador.
- Backup e restauração dos dados em JSON.
- Interface responsiva, animações cósmicas e cards temáticos.

## Tecnologias

- HTML5
- CSS3
- JavaScript com módulos ES
- JSON para os dados do roadmap
- Tailwind CSS via CDN
- Lucide Icons via CDN
- `localStorage` para persistência

## Estrutura

```text
.
├── index.html
├── Roadmap.md
├── src/
│   └── assets/
│       ├── css/
│       │   ├── animations.css
│       │   ├── components.css
│       │   ├── main.css
│       │   └── theme.css
│       ├── data/
│       │   ├── worlds.json
│       │   └── world-01.json ... world-06.json
│       ├── img/
│       └── js/
│           ├── animations.js
│           ├── app.js
│           ├── navigation.js
│           ├── progress.js
│           ├── render.js
│           ├── storage.js
│           └── utils.js
└── tests/
    └── e2e.mjs
```

## Como executar

Os módulos JavaScript carregam os arquivos JSON com `fetch`. Por isso, execute o projeto por um servidor HTTP local em vez de abrir o `index.html` diretamente com `file://`.

Com Python:

```bash
python -m http.server 8000
```

Depois acesse:

```text
http://localhost:8000/
```

Também é possível usar extensões como Live Server no VS Code.

## Dados e progresso

O progresso é salvo no navegador com a chave:

```text
cv_quest_santuario_v1
```

Essa estrutura preserva:

- missões concluídas;
- anotações das casas;
- imagens personalizadas dos cards.

O botão **Backup** permite exportar e restaurar esses dados em JSON.

> O `localStorage` é vinculado à origem da página. Para manter o mesmo progresso, utilize sempre o mesmo endereço e a mesma porta ao executar a aplicação.

## Conteúdo dos mundos

- `worlds.json` contém o resumo dos seis mundos.
- `world-01.json` contém as casas, semanas, recursos e missões da primeira fase.
- `world-02.json` a `world-06.json` estão preparados para receber conteúdo futuramente.

As fases 2 a 6 não possuem conteúdo pedagógico inventado.

## Desenvolvimento

Ao adicionar novas missões, mantenha identificadores únicos e estáveis para preservar a compatibilidade com o progresso já salvo.

Ao incluir imagens, utilize caminhos relativos dentro de `src/assets/img/`. Evite caminhos absolutos do computador local.

## Créditos

Projeto educacional inspirado visualmente no universo de Cavaleiros do Zodíaco. As marcas e personagens citados pertencem aos seus respectivos proprietários.
