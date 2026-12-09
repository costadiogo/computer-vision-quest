# Roadmap Computer Vision

# 🤖 Computer Vision Quest

## 🧭 Roadmap de Computer Vision, Perception Engineering & Autonomous Robotics

**Objetivo:** construir uma base técnica sólida e um portfólio prático para buscar oportunidades em Computer Vision, Robotics Perception e Autonomous Systems, mantendo aplicações industriais, automotivas, máquinas pesadas e robótica como mercados possíveis.

- **Horizonte:** 24 meses
- **Dedicação planejada:** 20 horas por semana (segunda a sexta, 4h por dia)
- **Estratégia:** Fundamentos Matemáticos → Machine Learning e Deep Learning → Computer Vision → 3D Perception → Robotics → Especialização e portfólio
- **Prioridade:** competências transferíveis e projetos demonstráveis, sem depender de uma única indústria.

> O cronograma é uma referência, não uma corrida. Avançar de fase depende de conseguir explicar os conceitos e implementar os projetos, não apenas concluir aulas.
> 

## 🎯 1. Direção profissional

### Trilhas prioritárias

1. **Perception Engineering:** visão computacional, detecção, segmentação, tracking, geometria de câmeras, profundidade e percepção 3D.
2. **Robotics & Autonomous Systems:** SLAM, visual odometry, ROS 2, navegação, sensores e integração de sistemas.
3. **Industrial Computer Vision:** inspeção visual, detecção de anomalias, monitoramento de equipamentos e automação.
4. **Applied AI / GenAI como complemento:** agentes, RAG, VLMs e integração de sistemas inteligentes.

### Diferencial a explorar

Combinar experiência em software com a vivência anterior em manutenção eletroeletrônica industrial e equipamentos de teste. Conhecimentos de contexto industrial, PLCs e redes como Modbus, Profibus e Ethernet industrial podem ajudar a construir soluções que conectem percepção, equipamentos e software. Descrever sempre com precisão o que foi experiência prática e o que é conhecimento conceitual.

### Mercados e empresas para acompanhar

- **Autonomia e automotivo:** Tesla, Waymo, Mobileye, NVIDIA, Zoox, Aurora.
- **Máquinas agrícolas e pesadas:** John Deere / Blue River, Caterpillar, CNH / CASE IH, Komatsu, Volvo CE, AGCO / Fendt, PACCAR.
- **Robótica:** Boston Dynamics, Figure AI, Agility Robotics, ABB, FANUC, Universal Robots.
- **Automação e visão industrial:** Siemens, Rockwell Automation, Schneider Electric, Cognex, Keyence.

A lista é um radar de empresas e tecnologias, não uma afirmação de que todas tenham vagas abertas ou patrocinem vistos.

## Regras de progressão e desbloqueio

**A jornada deve ser sequencial.** A fase seguinte só deve ser iniciada depois que os critérios de saída da fase atual forem concluídos e revisados.

### Como funciona a trava

- **Fase atual:** é a única fase que você deve estudar e executar.
- **Fases futuras:** ficam marcadas como **BLOQUEADAS — NÃO INICIAR** até a aprovação da fase anterior.
- **Desbloqueio:** ao concluir todos os critérios de saída e a entrega prática, marque a fase como concluída. Só então considere liberada a fase seguinte.
- **Se houver lacunas:** permaneça na fase atual e revise os tópicos que faltam. Não avance apenas porque terminou os vídeos ou leu o material.
- **Revisão:** ao final de cada fase, podemos avaliar juntos os conceitos, o código, as métricas e o projeto antes de liberar a próxima.

**Limitação importante do Notion:** a página não consegue impedir tecnicamente que você clique ou leia o conteúdo das fases futuras com base em uma checkbox. A trava aqui é um controle de progressão visível e deliberado, não um bloqueio de permissão do Notion. Para um bloqueio técnico real, seria necessário montar um fluxo externo ou uma automação específica; não vou simular que uma simples checklist faz isso.

### Idioma dos materiais

**Prioridade obrigatória: português primeiro.** Para cada assunto, procurar e listar primeiro cursos, aulas, documentação ou tutoriais de qualidade em português (preferencialmente PT-BR). Se não houver um recurso adequado, ou se o material em português for superficial/desatualizado, usar o melhor recurso em inglês e identificá-lo como alternativa. Não deixar de usar uma boa referência técnica só por estar em inglês.

---

## 🗓️ 2. Cronograma integrado — 24 meses (104 semanas)

Este é o **plano único de execução**. O conteúdo está organizado em seis fases sequenciais. As semanas abaixo são o calendário de execução; os marcos de cada fase definem quando avançar. O período começa na semana 49 de 2026 (07/12/2026) e segue por 24 meses. Cada semana tem foco, recursos e tarefas de segunda a sexta.

- **Carga normal:** mínimo de 4 horas líquidas por dia útil (20h/semana).
- **Férias (04/01 a 18/04/2027):** 4h mínimas e 6h como meta por dia útil (até 30h/semana). As 2h extras são para aprofundamento/projeto, não para acelerar sem consolidar.
- **Sábado e domingo:** descanso e família; sem tarefas e sem compensação de horas.
- **Método diário:** 1h30 teoria/leitura ativa + 1h exercícios + 1h implementação + 30min revisão. Nas férias, acrescentar até 2h de laboratório/projeto.
- **Sexta-feira:** revisão, miniavaliação e atualização do caderno/GitHub.
- **Progressão:** os marcos ao fim de cada fase dependem de demonstração prática. Se houver lacunas, estenda a fase; o calendário não libera a próxima automaticamente.

### Cronograma integrado por fases

As semanas estão agrupadas dentro da fase correspondente. Cada fase apresenta sua identificação visual, os objetivos e conteúdos, seguida imediatamente pelo calendário semanal de execução.

> **Nota de organização:** a sequência das fases define a ordem conceitual e os pré-requisitos: matemática antes de ML/DL; ML/DL antes de Computer Vision; depois 3D Perception, Robotics e especialização. Cálculo e álgebra linear serão retomados de forma aplicada nas fases posteriores quando forem necessários.
> 

![Fase 1](https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=420&q=75)

Fase 1

### 🧮 Fase 1 — Fundamentos Matemáticos

**Conteúdo:** pré-álgebra e funções essenciais → álgebra linear aplicada → cálculo diferencial e multivariável essencial → probabilidade → estatística descritiva e inferencial básica → otimização matemática introdutória. Os assuntos são estudados em blocos consecutivos, concluindo um tópico antes de iniciar o próximo.

**Resumo:** construir a base matemática suficiente para iniciar ML e DL com compreensão, sem tentar cobrir disciplinas universitárias completas. O foco é dominar conceitos recorrentes em IA, resolver exercícios básicos/intermediários e interpretar seus resultados. Prioridade para recursos em PT-BR, com prática pontual em Python/NumPy.

**Objetivo de saída:** manipular vetores e matrizes, compreender derivadas parciais e gradientes, interpretar probabilidade e estatística básicas e explicar a ideia de otimização. Tópicos avançados ficam registrados para aprofundamento quando forem exigidos por ML, DL, CV ou Robótica.

**📚 Recursos principais da fase — prioridade PT-BR:**

- **Álgebra e funções:** [Khan Academy — Introdução à álgebra e equações](https://pt.khanacademy.org/math/algebra-home/alg-intro-to-algebra/alg-manipulating-expressions) · [Funções: domínio, imagem e gráficos](https://pt.khanacademy.org/math/algebra-home/alg-functions) · [Funções exponenciais e logarítmicas](https://pt.khanacademy.org/math/algebra/logarithms-tutorial). Estudar somente os itens essenciais indicados nas semanas 49–50.
- **Álgebra linear:** [Khan Academy — Vetores](https://pt.khanacademy.org/math/algebra-home/alg-vectors/alg-vector-basics) · [Khan Academy — Matrizes e sistemas lineares](https://pt.khanacademy.org/math/algebra-home/alg-matrices) · [3Blue1Brown — Essence of Linear Algebra (EN, visual)](https://www.3blue1brown.com/topics/linear-algebra). A ementa da [USP Aberta — SME0142](https://uspaberta.ime.usp.br/disciplinas/SME0142) serve como referência de tópicos, não como obrigação de cursar as 90 horas.
- **Cálculo:** [Khan Academy — Derivadas: definição e regras básicas](https://pt.khanacademy.org/math/differential-calculus/taking-derivatives) · [Regra da cadeia](https://pt.khanacademy.org/math/differential-calculus/dc-chain) · [Derivadas parciais e gradiente](https://pt.khanacademy.org/math/multivariable-calculus/multivariable-derivatives). Selecionar apenas derivadas, regra da cadeia, parciais e gradiente; ignorar tópicos avançados fora do escopo.
- **Probabilidade:** [UFES — slides de Probabilidade e Variáveis Aleatórias (PDF)](https://lecon.ufes.br/sites/lecon.ufes.br/files/field/anexo/slides_-_probabilidade.pdf) · [Khan Academy — Estatística e Probabilidade](https://pt.khanacademy.org/math/statistics-probability). Selecionar espaço amostral, regras, condicional, independência, Bayes, variáveis aleatórias e distribuições básicas.
- **Estatística:** [Khan Academy — Como resumir dados quantitativos](https://pt.khanacademy.org/math/probability/data-distributions-a1/summarizing-quantitative-data) · [Distribuições e dados bivariados](https://pt.khanacademy.org/math/statistics-probability) · [USP Aberta — ementa SME0123](https://uspaberta.ime.usp.br/disciplinas/SME0123) como referência complementar para covariância, correlação e inferência. Não é necessário percorrer a disciplina inteira.
- **Otimização matemática:** [Khan Academy — Otimização de funções multivariáveis](https://pt.khanacademy.org/math/multivariable-calculus/applications-of-multivariable-derivatives/optimizing-multivariable-functions) · [Método do gradiente e pontos críticos](https://pt.khanacademy.org/math/multivariable-calculus/applications-of-multivariable-derivatives). Usar exemplos de funções matemáticas simples; deixar funções de perda de modelos e otimizadores de redes neurais para a Fase 2.

**Como usar:** os recursos semanais são o roteiro principal. Não é necessário concluir cursos inteiros; selecione as aulas e capítulos correspondentes ao foco da semana.

**Trilha matemática — escopo e prioridade:**

- [ ]  **Álgebra e funções (essencial):** operações com reais e frações, potências/raízes, equações simples, função, domínio/imagem, leitura de gráficos, funções lineares/quadráticas, exponenciais e logaritmos. Produtos notáveis e fatoração apenas no nível necessário para manipular expressões.
- [ ]  **Álgebra linear (essencial):** escalares, vetores, operações, norma, distância, produto escalar, matrizes, transposta, matriz identidade, multiplicação matriz-vetor/matriz-matriz e sistemas lineares simples.
- [ ]  **Cálculo (essencial):** ideia de limite e continuidade, derivada e regras básicas, regra da cadeia, derivadas parciais, gradiente e interpretação geométrica. Integrais apenas como noção; técnicas de integração não são requisito nesta fase.
- [ ]  **Probabilidade (essencial):** espaço amostral, eventos, regras, probabilidade condicional, independência, Bayes, variáveis aleatórias, esperança, variância e distribuições básicas (Bernoulli, binomial e normal em nível conceitual).
- [ ]  **Estatística (essencial):** população/amostra, tipos de variáveis, média/mediana/quantis, variância/desvio-padrão, distribuição de dados, outliers, covariância/correlação e noções de amostragem e incerteza.
- [ ]  **Otimização (essencial):** funções objetivo, minimização/maximização, derivadas/gradientes, mínimos locais/globais, métodos de descida, tamanho do passo e convergência em funções simples.

**Complementar — compreender sem exigir domínio:** autovalores/autovetores, SVD, distribuições conjuntas/marginais, estimadores e viés, intervalos de confiança e testes de hipóteses em nível introdutório.

**Adiar — não estudar em profundidade na Fase 1:** demonstrações abstratas de álgebra linear, determinantes/inversas além do conceito, integrais múltiplas e técnicas avançadas, equações diferenciais, distribuições especializadas, inferência estatística avançada e otimizadores específicos de redes neurais (SGD aplicado a modelos, Momentum, Adam, RMSprop). Esses tópicos serão retomados quando houver necessidade nas fases seguintes.

**Metodologia:** esta fase não possui projeto final independente nem entrega de portfólio. Para cada assunto, priorize o nível **essencial**: entender o conceito, resolver exercícios básicos/intermediários e interpretar um exemplo. Os itens complementares exigem apenas familiaridade; os itens adiados não devem consumir o cronograma. Use cálculos à mão, visualizações e notebooks curtos como ferramentas de estudo. A matemática será aprofundada de forma aplicada em ML, DL e Computer Vision; geometria 3D será estudada na Fase 4.

### Semana 49/2026 — 07/12/2026 a 11/12/2026

**Tópicos — essencial:** operações com números reais e frações, potências e raízes, manipulação de expressões e equações simples. **Complementar:** produtos notáveis e fatoração somente quando ajudarem a simplificar expressões.

**Recursos:** [Khan Academy — Introdução à álgebra (expressões)](https://pt.khanacademy.org/math/algebra-home/alg-intro-to-algebra/alg-manipulating-expressions) · [Khan Academy — Equações lineares básicas](https://pt.khanacademy.org/math/algebra-home). Selecionar operações, frações, potências/raízes, simplificação e equações simples; não seguir a trilha completa de álgebra.

- [ ]  **Segunda (07/12/2026):** Revisar operações com números reais, sinais, frações e ordem das operações.
- [ ]  **Terça:** Praticar potências, raízes e simplificação de expressões; fatoração apenas se necessário.
- [ ]  **Quarta:** Resolver equações de 1º e 2º grau simples e isolar variáveis em fórmulas.
- [ ]  **Quinta:** Resolver problemas curtos de manipulação algébrica; conferir alguns resultados com Python.
- [ ]  **Sexta (11/12/2026):** Revisão ativa e lista de exercícios sem consulta; registrar somente as lacunas recorrentes.

### Semana 50/2026 — 14/12/2026 a 18/12/2026

**Tópicos — essencial:** conceito de função, variável independente/dependente, domínio e imagem, leitura de gráficos, funções lineares e quadráticas, exponenciais e logaritmos. **Complementar:** composição e inversa em nível conceitual; não aprofundar famílias extensas de funções.

**Recursos:** [Khan Academy — Funções: domínio, imagem e gráficos](https://pt.khanacademy.org/math/algebra-home/alg-functions) · [Equações, funções e gráficos lineares](https://pt.khanacademy.org/math/algebra-home/alg-linear-eq-func) · [Funções exponenciais e logarítmicas](https://pt.khanacademy.org/math/algebra/logarithms-tutorial). Focar em lineares, quadráticas, exponenciais e logaritmos; composição/inversa apenas conceitualmente.

- [ ]  **Segunda (14/12/2026):** Compreender função, variável, domínio, imagem e leitura de gráficos.
- [ ]  **Terça:** Interpretar funções lineares e quadráticas, inclinação, zeros e comportamento do gráfico.
- [ ]  **Quarta:** Entender exponenciais e logaritmos e suas aplicações como funções inversas.
- [ ]  **Quinta:** Plotar exemplos com NumPy/Matplotlib e relacionar fórmula e gráfico.
- [ ]  **Sexta (18/12/2026):** Resolver exercícios mistos e explicar o comportamento de cada função; configurar o ambiente se necessário.

### Semana 51/2026 — 21/12/2026 a 25/12/2026

**Tópicos — essencial:** escalares e vetores, componentes e dimensões, soma/subtração, multiplicação por escalar, norma, distância e produto escalar, com interpretação geométrica. **Não é necessário:** formalismo abstrato de espaços vetoriais.

**Recursos:** [Khan Academy — Vetores: componentes, magnitude e operações](https://pt.khanacademy.org/math/algebra-home/alg-vectors/alg-vector-basics) · [3Blue1Brown — Essence of Linear Algebra (EN, visual)](https://www.3blue1brown.com/topics/linear-algebra). Priorizar escalares, componentes, soma/subtração, norma, distância e produto escalar; não estudar espaços vetoriais abstratos.

- [ ]  **Segunda (21/12/2026):** Entender escalares, vetores, componentes, dimensões e notação.
- [ ]  **Terça:** Praticar soma, subtração, multiplicação por escalar, norma e distância.
- [ ]  **Quarta:** Estudar produto escalar, ângulo e interpretação geométrica básica.
- [ ]  **Quinta:** Implementar operações vetoriais com NumPy e conferir alguns cálculos manualmente.
- [ ]  **Sexta (25/12/2026):** Resolver exercícios e explicar o significado geométrico dos resultados.

### Semana 52/2026 — 28/12/2026 a 01/01/2027

**Tópicos — essencial:** matrizes, dimensões, linhas/colunas, transposta, matriz identidade, operações, multiplicação matriz-vetor e matriz-matriz e sistemas lineares simples. **Complementar:** interpretação geométrica e noção de matriz inversa; sem demonstrações ou técnicas avançadas.

**Recursos:** [Khan Academy — Matrizes e operações](https://pt.khanacademy.org/math/algebra-home/alg-matrices) · [NumPy — Linear algebra](https://numpy.org/doc/stable/reference/routines.linalg.html). Priorizar dimensões, transposta, identidade, operações, multiplicação e sistemas lineares simples; inversa e determinantes não são foco.

- [ ]  **Segunda (28/12/2026):** Estudar matrizes, dimensões, linhas, colunas, transposta e identidade.
- [ ]  **Terça:** Praticar soma, multiplicação por escalar e multiplicação matriz-vetor/matriz-matriz.
- [ ]  **Quarta:** Resolver sistemas lineares pequenos e entender o que significa uma solução.
- [ ]  **Quinta:** Conferir operações e sistemas com NumPy; observar dimensões e compatibilidade.
- [ ]  **Sexta (01/01/2027):** Revisão cumulativa de vetores, matrizes e sistemas; identificar dúvidas para retomar depois.

### Semana 1/2027 — 04/01/2027 a 08/01/2027

**Tópicos — essencial:** taxa de variação média e instantânea, ideia intuitiva de limite, continuidade e derivada como inclinação/taxa de mudança. **Objetivo:** compreender o significado, sem exigir formalismo epsilon-delta.

**Recursos:** [Khan Academy — Limites e continuidade](https://pt.khanacademy.org/math/differential-calculus) · [Derivada como taxa de variação](https://pt.khanacademy.org/math/differential-calculus/taking-derivatives). Estudar interpretação gráfica e conceitual de limite, continuidade, taxa média e derivada; sem formalismo avançado.

- [ ]  **Segunda (04/01/2027):** Interpretar limite como comportamento de uma função perto de um ponto.
- [ ]  **Terça:** Reconhecer continuidade e descontinuidade em gráficos e exemplos simples.
- [ ]  **Quarta:** Relacionar reta secante, taxa de variação média e inclinação.
- [ ]  **Quinta:** Visualizar a aproximação da reta tangente e a ideia de derivada com Python/NumPy.
- [ ]  **Sexta (08/01/2027):** Resolver exercícios conceituais e gráficos; não gastar tempo com demonstrações formais.

### Semana 2/2027 — 11/01/2027 a 15/01/2027

**Tópicos — essencial:** derivadas de funções constantes, lineares, polinomiais, exponenciais e logarítmicas; regras da soma, potência, produto e quociente; regra da cadeia. **Foco:** calcular e interpretar derivadas, não memorizar casos raros.

**Recursos:** [Khan Academy — Derivadas: definição e regras básicas](https://pt.khanacademy.org/math/differential-calculus/taking-derivatives) · [Regra da cadeia e derivadas exponenciais/logarítmicas](https://pt.khanacademy.org/math/differential-calculus/dc-chain). Priorizar regras da soma, potência, produto/quociente e cadeia; ignorar derivação implícita e tópicos especiais.

- [ ]  **Segunda (11/01/2027):** Revisar a derivada como taxa instantânea e inclinação da tangente.
- [ ]  **Terça:** Praticar regras da soma, potência e constante; introduzir produto e quociente.
- [ ]  **Quarta:** Calcular derivadas de exponenciais/logaritmos e aplicar a regra da cadeia.
- [ ]  **Quinta:** Comparar derivadas analíticas com diferenças finitas em Python.
- [ ]  **Sexta (15/01/2027):** Resolver exercícios de derivação e interpretar o sinal/magnitude da derivada.

### Semana 3/2027 — 18/01/2027 a 22/01/2027

**Tópicos — essencial:** funções de várias variáveis, derivadas parciais, gradiente e regra da cadeia multivariável em nível introdutório. **Complementar:** reconhecer integral como acumulação/área; técnicas de integração e integrais múltiplas ficam fora do escopo desta fase.

**Recursos:** [Khan Academy — Derivadas parciais e gradiente](https://pt.khanacademy.org/math/multivariable-calculus/multivariable-derivatives) · [Regra da cadeia multivariável](https://pt.khanacademy.org/math/multivariable-calculus/multivariable-derivatives/differentiating-vector-valued-functions/a/multivariable-chain-rule-simple-version). Estudar parciais, gradiente e cadeia multivariável; deixar divergência, rotacional, Jacobiano e integrais múltiplas para depois.

- [ ]  **Segunda (18/01/2027):** Entender funções de duas ou mais variáveis e visualizar superfícies simples.
- [ ]  **Terça:** Calcular derivadas parciais e interpretar a variação em cada direção.
- [ ]  **Quarta:** Estudar gradiente como vetor de derivadas parciais e regra da cadeia multivariável.
- [ ]  **Quinta:** Visualizar uma superfície e seu gradiente em notebook Python.
- [ ]  **Sexta (22/01/2027):** Resolver exercícios integradores de derivadas e gradientes; apenas reconhecer a ideia de integral, sem estudar técnicas.

### Semana 4/2027 — 25/01/2027 a 29/01/2027

**Tópicos — essencial:** experimento aleatório, espaço amostral, eventos, união/interseção/complemento e regras básicas de probabilidade. **Foco:** calcular e interpretar probabilidades simples.

**Recursos:** [UFES — slides: espaço amostral, eventos e regras de probabilidade (PDF)](https://lecon.ufes.br/sites/lecon.ufes.br/files/field/anexo/slides_-_probabilidade.pdf) · [Khan Academy — Estatística e Probabilidade](https://pt.khanacademy.org/math/statistics-probability). Focar nas seções de espaço amostral, eventos, probabilidade simples, união/interseção e regras básicas.

- [ ]  **Segunda (25/01/2027):** Entender experimento aleatório, espaço amostral e eventos.
- [ ]  **Terça:** Representar eventos com conjuntos e diagramas simples.
- [ ]  **Quarta:** Aplicar regras de união, interseção, complemento e probabilidade total em casos básicos.
- [ ]  **Quinta:** Simular eventos e frequências relativas em Python e comparar com a probabilidade teórica.
- [ ]  **Sexta (29/01/2027):** Resolver problemas básicos e explicar o raciocínio utilizado.

### Semana 5/2027 — 01/02/2027 a 05/02/2027

**Tópicos — essencial:** probabilidade condicional, independência, teorema de Bayes, variáveis aleatórias, esperança e variância. Conhecer as distribuições Bernoulli, binomial e normal em nível introdutório. **Não aprofundar:** famílias avançadas de distribuições.

**Recursos:** [UFES — slides: probabilidade condicional, Bayes e variáveis aleatórias (PDF)](https://lecon.ufes.br/sites/lecon.ufes.br/files/field/anexo/slides_-_probabilidade.pdf) · [Khan Academy — Estatística e Probabilidade](https://pt.khanacademy.org/math/statistics-probability) · [SciPy — distribuições estatísticas (referência prática)](https://docs.scipy.org/doc/scipy/reference/stats.html). Selecionar condicional, independência, Bayes, esperança, variância e distribuições básicas.

- [ ]  **Segunda (01/02/2027):** Entender probabilidade condicional e distinguir eventos independentes de dependentes.
- [ ]  **Terça:** Resolver problemas com árvores de probabilidade e teorema de Bayes.
- [ ]  **Quarta:** Compreender variável aleatória, esperança e variância; diferenciar casos discretos e contínuos.
- [ ]  **Quinta:** Conhecer Bernoulli, binomial e normal e simular exemplos simples em Python.
- [ ]  **Sexta (05/02/2027):** Resolver problemas integradores e interpretar o que uma distribuição representa.

### Semana 6/2027 — 08/02/2027 a 12/02/2027

**Tópicos — essencial:** população e amostra, tipos de variáveis, média/mediana/quantis, variância/desvio-padrão, leitura de distribuições, outliers, covariância e correlação. Introdução à análise exploratória de dados (EDA).

**Recursos:** [Khan Academy — Como resumir dados quantitativos](https://pt.khanacademy.org/math/probability/data-distributions-a1/summarizing-quantitative-data) · [Como explorar dados numéricos bivariados: dispersão e correlação](https://pt.khanacademy.org/math/statistics-probability/describing-relationships-quantitative-data) · [Pandas — Getting started](https://pandas.pydata.org/docs/getting_started/index.html). Focar média, mediana, quantis, variância, desvio-padrão, histogramas, boxplots e outliers; correlação como leitura introdutória.

- [ ]  **Segunda (08/02/2027):** Distinguir população, amostra, observação e tipos de variáveis.
- [ ]  **Terça:** Calcular e interpretar média, mediana, quantis, variância e desvio-padrão.
- [ ]  **Quarta:** Ler histogramas/boxplots, reconhecer assimetria e outliers; compreender covariância e correlação.
- [ ]  **Quinta:** Fazer EDA simples com Pandas/Matplotlib e registrar conclusões sobre um conjunto pequeno de dados.
- [ ]  **Sexta (12/02/2027):** Revisar medidas e explicar quando cada resumo estatístico é útil e suas limitações.

### Semana 7/2027 — 15/02/2027 a 19/02/2027

**Tópicos — essencial:** noções de amostragem, variabilidade amostral, estimador e viés, erro padrão e interpretação de intervalos de confiança. **Complementar:** ideia de teste de hipótese, p-valor e erros tipo I/II; sem cálculos ou formalismo aprofundados.

**Recursos:** [Khan Academy — Distribuições amostrais](https://pt.khanacademy.org/math/statistics-probability/sampling-distributions-library/sample-proportions) · [Intervalos de confiança e margem de erro](https://pt.khanacademy.org/math/statistics-probability/confidence-intervals-one-sample/estimating-population-mean) · [Testes de hipóteses (introdução)](https://pt.khanacademy.org/math/probability/statistics-inferential/hypothesis-testing) · [USP Aberta — ementa SME0123](https://uspaberta.ime.usp.br/disciplinas/SME0123). Esses conteúdos são complementares: estudar amostragem, estimador/viés e intervalo de confiança conceitualmente; testes de hipóteses apenas como introdução.

- [ ]  **Segunda (15/02/2027):** Entender amostragem e por que amostras diferentes produzem resultados diferentes.
- [ ]  **Terça:** Compreender estimativa, estimador, viés e erro padrão de forma intuitiva.
- [ ]  **Quarta:** Interpretar intervalos de confiança sem confundi-los com probabilidade de um parâmetro fixo.
- [ ]  **Quinta:** Conhecer a lógica de teste de hipótese, p-valor e erros tipo I/II apenas conceitualmente.
- [ ]  **Sexta (19/02/2027):** Resolver exercícios de interpretação e revisar limitações de conclusões baseadas em amostras.

### Semana 8/2027 — 22/02/2027 a 26/02/2027

**Tópicos — essencial:** funções objetivo, problemas de minimização/maximização, derivada e gradiente, mínimos locais/globais, métodos de descida, tamanho do passo e convergência em funções matemáticas simples. **Fora do escopo:** treinamento de modelos, funções de perda de redes neurais e otimizadores como Adam.

**Recursos:** [Khan Academy — Otimização de funções multivariáveis](https://pt.khanacademy.org/math/multivariable-calculus/applications-of-multivariable-derivatives/optimizing-multivariable-functions) · [Khan Academy — Aplicações de derivadas multivariáveis](https://pt.khanacademy.org/math/multivariable-calculus/applications-of-multivariable-derivatives) · [NumPy — documentação](https://numpy.org/doc/stable/). Usar funções matemáticas simples para máximos/mínimos, gradiente, tamanho do passo e convergência; não estudar loss de redes, Adam ou backpropagation.

- [ ]  **Segunda (22/02/2027):** Identificar funções objetivo e formular problemas simples de minimização/maximização.
- [ ]  **Terça:** Interpretar derivadas e gradientes como informação sobre a direção de crescimento/decrescimento.
- [ ]  **Quarta:** Compreender mínimos locais/globais, métodos de descida e tamanho do passo.
- [ ]  **Quinta:** Implementar um método de descida para uma função matemática simples em Python/NumPy e visualizar os passos.
- [ ]  **Sexta (26/02/2027):** Analisar convergência e critérios de parada; deixar a aplicação a treinamento de modelos para a Fase 2.

### Semana 9/2027 — 01/03/2027 a 05/03/2027

**Tópicos:** Síntese e diagnóstico dos conteúdos essenciais: funções, vetores/matrizes, derivadas/gradientes, probabilidade, estatística e otimização. A conexão com ML/DL será apenas conceitual; a aplicação prática será estudada nas fases seguintes.

**Recursos:** [Khan Academy — revisão de Álgebra Linear](https://pt.khanacademy.org/math/algebra-home/alg-vectors/alg-vector-basics) · [Khan Academy — revisão de Estatística e Probabilidade](https://pt.khanacademy.org/math/statistics-probability) · [NumPy — Linear algebra](https://numpy.org/doc/stable/reference/routines.linalg.html). Usar somente para revisar os fundamentos essenciais estudados; materiais de otimização aplicada a redes neurais ficam para a Fase 2.

- [ ]  **Segunda (01/03/2027):** Fazer diagnóstico dos conteúdos essenciais e separar lacunas reais de tópicos apenas complementares.
- [ ]  **Terça:** Resolver exercícios integradores de funções, vetores/matrizes e derivadas/gradientes.
- [ ]  **Quarta:** Resolver exercícios de probabilidade e interpretar resumos estatísticos de um conjunto de dados.
- [ ]  **Quinta:** Revisar um notebook curto com operações matriciais, derivadas numéricas, simulação probabilística e visualização de otimização; não é projeto de portfólio.
- [ ]  **Sexta (05/03/2027):** Avaliação cumulativa dos fundamentos essenciais, plano de revisão pontual e decisão de prontidão para ML.

---

![Fase 2](https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=420&q=75)

Fase 2

### 🤖 Fase 2 — Machine Learning e Deep Learning

**Conteúdo:** workflow de ML; preparação de dados; regressão e classificação; modelos supervisionados e não supervisionados; árvores e ensembles; validação cruzada; métricas; viés-variância; regularização; fundamentos de redes neurais; perceptron e MLP; backpropagation; funções de perda; otimizadores; PyTorch; CNNs e transfer learning.

**Resumo:** sair da análise de dados e dos algoritmos clássicos de ML até redes neurais treinadas com PyTorch, entendendo avaliação, generalização e otimização.

**Objetivo de saída:** treinar, avaliar e explicar modelos, comparar abordagens e construir experimentos reprodutíveis.

**📚 Recursos principais da fase:**

- **Machine Learning:** [Introduction to Statistical Learning with Python (ISLP)](https://www.statlearning.com/) e seus [laboratórios em Python](https://islp.readthedocs.io/en/main/labs.html).
- **Aprofundamento teórico:** [Stanford CS229 — materiais](https://cs229.stanford.edu/materials.html).
- **Deep Learning:** [Dive into Deep Learning](https://d2l.ai/), com teoria, código e exercícios.
- **Implementação:** [PyTorch — Learn the Basics](https://docs.pytorch.org/tutorials/beginner/basics/intro.html) e [PyTorch Tutorials](https://docs.pytorch.org/tutorials/).
- **Visão geral de redes para CV:** [Stanford CS231n](https://cs231n.stanford.edu/2026/), especialmente fundamentos de redes neurais e CNNs.

### Semana 10/2027 — 08/03/2027 a 12/03/2027

**Tópicos:** Introdução ao Statistical Learning, tipos de problema, workflow de ML e preparação de dados.

**Recursos:** [ISLP — Statistical Learning with Python](https://www.statlearning.com/) · [ISLP — laboratórios Python](https://islp.readthedocs.io/en/main/labs.html) · [Scikit-learn — User Guide](https://scikit-learn.org/stable/user_guide.html).

- [ ]  **Segunda (08/03/2027):** introdução e estudo guiado de islp: introdução ao statistical learning, tipos de problema e workflow.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de islp: introdução ao statistical learning, tipos de problema e workflow.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar islp: introdução ao statistical learning, tipos de problema e workflow em um notebook ou experimento.
- [ ]  **Sexta (12/03/2027):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 11/2027 — 15/03/2027 a 19/03/2027

**Tópicos:** Regressão linear simples e múltipla; interpretação de coeficientes.

**Recursos:** [ISLP — Statistical Learning with Python](https://www.statlearning.com/) · [ISLP — laboratórios Python](https://islp.readthedocs.io/en/main/labs.html) · [Scikit-learn — User Guide](https://scikit-learn.org/stable/user_guide.html).

- [ ]  **Segunda (15/03/2027):** introdução e estudo guiado de regressão linear simples e múltipla; interpretação de coeficientes.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de regressão linear simples e múltipla; interpretação de coeficientes.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar regressão linear simples e múltipla; interpretação de coeficientes em um notebook ou experimento.
- [ ]  **Sexta (19/03/2027):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 12/2027 — 22/03/2027 a 26/03/2027

**Tópicos:** Classificação, regressão logística e métricas de classificação.

**Recursos:** [ISLP — Statistical Learning with Python](https://www.statlearning.com/) · [ISLP — laboratórios Python](https://islp.readthedocs.io/en/main/labs.html) · [Scikit-learn — User Guide](https://scikit-learn.org/stable/user_guide.html).

- [ ]  **Segunda (22/03/2027):** introdução e estudo guiado de classificação, regressão logística e métricas de classificação.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de classificação, regressão logística e métricas de classificação.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar classificação, regressão logística e métricas de classificação em um notebook ou experimento.
- [ ]  **Sexta (26/03/2027):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 13/2027 — 29/03/2027 a 02/04/2027

**Tópicos:** Reamostragem, validação cruzada e bootstrap.

**Recursos:** [Cibele Russo — SME0123 e SME0221 (PT-BR)](https://www.youtube.com/@CibeleRussoUSP/playlists) · [USP Aberta — SME0123](https://uspaberta.ime.usp.br/disciplinas/SME0123) · [REA-MECC — materiais de estatística](https://www.rea-mecc.ufscar.br/acervo).

- [ ]  **Segunda (29/03/2027):** introdução e estudo guiado de reamostragem, validação cruzada e bootstrap.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de reamostragem, validação cruzada e bootstrap.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar reamostragem, validação cruzada e bootstrap em um notebook ou experimento.
- [ ]  **Sexta (02/04/2027):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 14/2027 — 05/04/2027 a 09/04/2027

**Tópicos:** Seleção de modelos, seleção de variáveis e trade-off viés-variância.

**Recursos:** [Cibele Russo — playlists da USP (PT-BR)](https://www.youtube.com/@CibeleRussoUSP/playlists) · [UFES — Probabilidade para não estatísticos](https://mooc.ufes.br/cursos/probabilidade-para-nao-estatisticos/) · [REA-MECC — acervo de probabilidade](https://www.rea-mecc.ufscar.br/acervo).

- [ ]  **Segunda (05/04/2027):** introdução e estudo guiado de seleção de modelos, seleção de variáveis e trade-off viés-variância.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de seleção de modelos, seleção de variáveis e trade-off viés-variância.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar seleção de modelos, seleção de variáveis e trade-off viés-variância em um notebook ou experimento.
- [ ]  **Sexta (09/04/2027):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 15/2027 — 12/04/2027 a 16/04/2027

**Tópicos:** Regularização (Ridge/Lasso), introdução a redes neurais, MLP, backpropagation e primeiro experimento com PyTorch.

**Recursos:** [ISLP — Statistical Learning with Python](https://www.statlearning.com/) · [ISLP — laboratórios Python](https://islp.readthedocs.io/en/main/labs.html) · [Scikit-learn — User Guide](https://scikit-learn.org/stable/user_guide.html).

- [ ]  **Segunda (12/04/2027):** introdução e estudo guiado de regularização: ridge, lasso e controle de overfitting.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de regularização: ridge, lasso e controle de overfitting.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar regularização: ridge, lasso e controle de overfitting em um notebook ou experimento.
- [ ]  **Sexta (16/04/2027):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.
- [ ]  **Marco da Fase 1:** demonstrar compreensão funcional de álgebra e funções, álgebra linear, cálculo, probabilidade, estatística e otimização, resolvendo exercícios e interpretando implementações curtas. Não há projeto final nem entrega de portfólio nesta fase; os notebooks são apenas instrumentos de estudo. Só então iniciar a Fase 2.

---

![Fase 3](https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&w=420&q=75)

Fase 3

### 👁️ Fase 3 — Computer Vision

**Conteúdo:** imagens digitais e espaços de cor; OpenCV; filtros e convolução; bordas e morfologia; thresholding e contornos; segmentação; features e keypoints; datasets e anotações; classificação de imagens; detecção de objetos; YOLO; métricas IoU e mAP; tracking; transformers para visão.

**Resumo:** aprender a transformar imagens e vídeos em dados utilizáveis por algoritmos, dominar o processamento clássico e desenvolver modelos de classificação, detecção, segmentação e tracking.

**Objetivo de saída:** desenvolver uma aplicação de inspeção visual com dataset, treinamento, inferência, métricas e análise de erros.

**📚 Recursos principais da fase:**

- **Processamento de imagens e OpenCV:** [OpenCV Bootcamp gratuito](https://opencv.org/university/free-opencv-course/) e [tutoriais oficiais](https://docs.opencv.org/4.x/d9/df8/tutorial_root.html).
- **Fundamentos de Deep Learning para visão:** [Stanford CS231n](https://cs231n.stanford.edu/2026/).
- **Detecção e segmentação:** [Ultralytics — guias YOLO](https://docs.ultralytics.com/guides/) e [PyTorch — fine-tuning de detecção](https://docs.pytorch.org/tutorials/intermediate/torchvision_tutorial.html).
- **Tracking:** [Ultralytics — Track Mode](https://docs.ultralytics.com/modes/track/) e [OpenCV — motion analysis](https://docs.opencv.org/4.x/d7/df3/group__imgproc__motion.html).

### Semana 16/2027 — 19/04/2027 a 23/04/2027

**Tópicos:** Python científico: NumPy, Pandas, Matplotlib e preparação de datasets.

**Recursos:** [Python — tutorial oficial](https://docs.python.org/3/tutorial/) · [NumPy — Learn](https://numpy.org/learn/) · [pandas — getting started](https://pandas.pydata.org/docs/getting_started/index.html) · [Matplotlib — tutorials](https://matplotlib.org/stable/tutorials/index.html).

- [ ]  **Segunda (19/04/2027):** introdução e estudo guiado de python científico: numpy, pandas, matplotlib e preparação de datasets.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de python científico: numpy, pandas, matplotlib e preparação de datasets.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar python científico: numpy, pandas, matplotlib e preparação de datasets em um notebook ou experimento.
- [ ]  **Sexta (23/04/2027):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 17/2027 — 26/04/2027 a 30/04/2027

**Tópicos:** Fundamentos de imagens digitais: pixels, canais, resolução e formatos.

**Recursos:** [OpenCV Bootcamp — curso gratuito](https://opencv.org/university/free-opencv-course/) · [OpenCV — tutoriais oficiais](https://docs.opencv.org/4.x/d9/df8/tutorial_root.html) · [OpenCV — Image Processing](https://docs.opencv.org/4.x/d7/dbd/group__imgproc.html).

- [ ]  **Segunda (26/04/2027):** introdução e estudo guiado de fundamentos de imagens digitais: pixels, canais, resolução e formatos.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de fundamentos de imagens digitais: pixels, canais, resolução e formatos.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar fundamentos de imagens digitais: pixels, canais, resolução e formatos em um notebook ou experimento.
- [ ]  **Sexta (30/04/2027):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 18/2027 — 03/05/2027 a 07/05/2027

**Tópicos:** OpenCV: leitura, escrita, visualização e operações básicas.

**Recursos:** [OpenCV Bootcamp — curso gratuito](https://opencv.org/university/free-opencv-course/) · [OpenCV — tutoriais oficiais](https://docs.opencv.org/4.x/d9/df8/tutorial_root.html) · [OpenCV — Image Processing](https://docs.opencv.org/4.x/d7/dbd/group__imgproc.html).

- [ ]  **Segunda (03/05/2027):** introdução e estudo guiado de opencv: leitura, escrita, visualização e operações básicas.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de opencv: leitura, escrita, visualização e operações básicas.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar opencv: leitura, escrita, visualização e operações básicas em um notebook ou experimento.
- [ ]  **Sexta (07/05/2027):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 19/2027 — 10/05/2027 a 14/05/2027

**Tópicos:** Espaços de cor, conversões, histogramas e equalização.

**Recursos:** [OpenCV Bootcamp — curso gratuito](https://opencv.org/university/free-opencv-course/) · [OpenCV — tutoriais oficiais](https://docs.opencv.org/4.x/d9/df8/tutorial_root.html) · [OpenCV — Image Processing](https://docs.opencv.org/4.x/d7/dbd/group__imgproc.html).

- [ ]  **Segunda (10/05/2027):** introdução e estudo guiado de espaços de cor, conversões, histogramas e equalização.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de espaços de cor, conversões, histogramas e equalização.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar espaços de cor, conversões, histogramas e equalização em um notebook ou experimento.
- [ ]  **Sexta (14/05/2027):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 20/2027 — 17/05/2027 a 21/05/2027

**Tópicos:** Filtros espaciais, convolução, blur e redução de ruído.

**Recursos:** [OpenCV Bootcamp — curso gratuito](https://opencv.org/university/free-opencv-course/) · [OpenCV — tutoriais oficiais](https://docs.opencv.org/4.x/d9/df8/tutorial_root.html) · [OpenCV — Image Processing](https://docs.opencv.org/4.x/d7/dbd/group__imgproc.html).

- [ ]  **Segunda (17/05/2027):** introdução e estudo guiado de filtros espaciais, convolução, blur e redução de ruído.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de filtros espaciais, convolução, blur e redução de ruído.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar filtros espaciais, convolução, blur e redução de ruído em um notebook ou experimento.
- [ ]  **Sexta (21/05/2027):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 21/2027 — 24/05/2027 a 28/05/2027

**Tópicos:** Bordas, gradientes, Sobel, Canny e operações morfológicas.

**Recursos:** [Khan Academy — Cálculo (PT-BR)](https://pt.khanacademy.org/math/calculus-1) · [REA-MECC — acervo de Cálculo](https://www.rea-mecc.ufscar.br/acervo) · [MIT OCW — Single Variable Calculus (complemento)](https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/).

- [ ]  **Segunda (24/05/2027):** introdução e estudo guiado de bordas, gradientes, sobel, canny e operações morfológicas.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de bordas, gradientes, sobel, canny e operações morfológicas.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar bordas, gradientes, sobel, canny e operações morfológicas em um notebook ou experimento.
- [ ]  **Sexta (28/05/2027):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 22/2027 — 31/05/2027 a 04/06/2027

**Tópicos:** Thresholding, contornos, componentes conectados e segmentação clássica.

**Recursos:** [OpenCV Bootcamp — curso gratuito](https://opencv.org/university/free-opencv-course/) · [OpenCV — tutoriais oficiais](https://docs.opencv.org/4.x/d9/df8/tutorial_root.html) · [OpenCV — Image Processing](https://docs.opencv.org/4.x/d7/dbd/group__imgproc.html).

- [ ]  **Segunda (31/05/2027):** introdução e estudo guiado de thresholding, contornos, componentes conectados e segmentação clássica.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de thresholding, contornos, componentes conectados e segmentação clássica.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar thresholding, contornos, componentes conectados e segmentação clássica em um notebook ou experimento.
- [ ]  **Sexta (04/06/2027):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 23/2027 — 07/06/2027 a 11/06/2027

**Tópicos:** Geometria de imagens: resize, crop, warp, affine e perspectiva.

**Recursos:** [OpenCV — Geometric Image Transformations](https://docs.opencv.org/4.x/da/d6e/tutorial_py_geometric_transformations.html) · [OpenCV — Features2D](https://docs.opencv.org/4.x/d5/d0f/tutorial_py_root.html) · [Stanford CS231A](https://web.stanford.edu/class/cs231a/).

- [ ]  **Segunda (07/06/2027):** introdução e estudo guiado de geometria de imagens: resize, crop, warp, affine e perspectiva.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de geometria de imagens: resize, crop, warp, affine e perspectiva.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar geometria de imagens: resize, crop, warp, affine e perspectiva em um notebook ou experimento.
- [ ]  **Sexta (11/06/2027):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 24/2027 — 14/06/2027 a 18/06/2027

**Tópicos:** Features locais, keypoints, descritores e matching.

**Recursos:** [OpenCV — Geometric Image Transformations](https://docs.opencv.org/4.x/da/d6e/tutorial_py_geometric_transformations.html) · [OpenCV — Features2D](https://docs.opencv.org/4.x/d5/d0f/tutorial_py_root.html) · [Stanford CS231A](https://web.stanford.edu/class/cs231a/).

- [ ]  **Segunda (14/06/2027):** introdução e estudo guiado de features locais, keypoints, descritores e matching.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de features locais, keypoints, descritores e matching.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar features locais, keypoints, descritores e matching em um notebook ou experimento.
- [ ]  **Sexta (18/06/2027):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 25/2027 — 21/06/2027 a 25/06/2027

**Tópicos:** Introdução a datasets de visão: anotação, split e data leakage.

**Recursos:** [OpenCV — Geometric Image Transformations](https://docs.opencv.org/4.x/da/d6e/tutorial_py_geometric_transformations.html) · [OpenCV — Features2D](https://docs.opencv.org/4.x/d5/d0f/tutorial_py_root.html) · [Stanford CS231A](https://web.stanford.edu/class/cs231a/).

- [ ]  **Segunda (21/06/2027):** introdução e estudo guiado de introdução a datasets de visão: anotação, split e data leakage.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de introdução a datasets de visão: anotação, split e data leakage.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar introdução a datasets de visão: anotação, split e data leakage em um notebook ou experimento.
- [ ]  **Sexta (25/06/2027):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 26/2027 — 28/06/2027 a 02/07/2027

**Tópicos:** Redes neurais: perceptron, MLP, ativações e funções de perda.

**Recursos:** [Stanford CS231n — Deep Learning for CV](https://cs231n.stanford.edu/2026/) · [Dive into Deep Learning](https://d2l.ai/) · [PyTorch — Learn the Basics](https://docs.pytorch.org/tutorials/beginner/basics/intro.html).

- [ ]  **Segunda (28/06/2027):** introdução e estudo guiado de redes neurais: perceptron, mlp, ativações e funções de perda.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de redes neurais: perceptron, mlp, ativações e funções de perda.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar redes neurais: perceptron, mlp, ativações e funções de perda em um notebook ou experimento.
- [ ]  **Sexta (02/07/2027):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 27/2027 — 05/07/2027 a 09/07/2027

**Tópicos:** Backpropagation, gradientes, otimizadores e treinamento.

**Recursos:** [Khan Academy — Cálculo (PT-BR)](https://pt.khanacademy.org/math/calculus-1) · [REA-MECC — acervo de Cálculo](https://www.rea-mecc.ufscar.br/acervo) · [MIT OCW — Single Variable Calculus (complemento)](https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/).

- [ ]  **Segunda (05/07/2027):** introdução e estudo guiado de backpropagation, gradientes, otimizadores e treinamento.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de backpropagation, gradientes, otimizadores e treinamento.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar backpropagation, gradientes, otimizadores e treinamento em um notebook ou experimento.
- [ ]  **Sexta (09/07/2027):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 28/2027 — 12/07/2027 a 16/07/2027

**Tópicos:** CNNs: convolução, padding, stride, pooling e receptive field.

**Recursos:** [Stanford CS231n — Deep Learning for CV](https://cs231n.stanford.edu/2026/) · [Dive into Deep Learning](https://d2l.ai/) · [PyTorch — Learn the Basics](https://docs.pytorch.org/tutorials/beginner/basics/intro.html).

- [ ]  **Segunda (12/07/2027):** introdução e estudo guiado de cnns: convolução, padding, stride, pooling e receptive field.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de cnns: convolução, padding, stride, pooling e receptive field.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar cnns: convolução, padding, stride, pooling e receptive field em um notebook ou experimento.
- [ ]  **Sexta (16/07/2027):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 29/2027 — 19/07/2027 a 23/07/2027

**Tópicos:** Arquiteturas CNN clássicas e transfer learning.

**Recursos:** [Stanford CS231n — Deep Learning for CV](https://cs231n.stanford.edu/2026/) · [Dive into Deep Learning](https://d2l.ai/) · [PyTorch — Learn the Basics](https://docs.pytorch.org/tutorials/beginner/basics/intro.html).

- [ ]  **Segunda (19/07/2027):** introdução e estudo guiado de arquiteturas cnn clássicas e transfer learning.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de arquiteturas cnn clássicas e transfer learning.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar arquiteturas cnn clássicas e transfer learning em um notebook ou experimento.
- [ ]  **Sexta (23/07/2027):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 30/2027 — 26/07/2027 a 30/07/2027

**Tópicos:** Treinamento de classificação de imagens com PyTorch.

**Recursos:** [Stanford CS231n — Deep Learning for CV](https://cs231n.stanford.edu/2026/) · [Dive into Deep Learning](https://d2l.ai/) · [PyTorch — Learn the Basics](https://docs.pytorch.org/tutorials/beginner/basics/intro.html).

- [ ]  **Segunda (26/07/2027):** introdução e estudo guiado de treinamento de classificação de imagens com pytorch.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de treinamento de classificação de imagens com pytorch.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar treinamento de classificação de imagens com pytorch em um notebook ou experimento.
- [ ]  **Sexta (30/07/2027):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 31/2027 — 02/08/2027 a 06/08/2027

**Tópicos:** Data augmentation, regularização e desbalanceamento de classes.

**Recursos:** [ISLP — Statistical Learning with Python](https://www.statlearning.com/) · [ISLP — laboratórios Python](https://islp.readthedocs.io/en/main/labs.html) · [Scikit-learn — User Guide](https://scikit-learn.org/stable/user_guide.html).

- [ ]  **Segunda (02/08/2027):** introdução e estudo guiado de data augmentation, regularização e desbalanceamento de classes.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de data augmentation, regularização e desbalanceamento de classes.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar data augmentation, regularização e desbalanceamento de classes em um notebook ou experimento.
- [ ]  **Sexta (06/08/2027):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 32/2027 — 09/08/2027 a 13/08/2027

**Tópicos:** Avaliação de classificação: confusion matrix, precision, recall, F1 e ROC.

**Recursos:** [Scikit-learn — model evaluation](https://scikit-learn.org/stable/modules/model_evaluation.html) · [ISLP — Statistical Learning with Python](https://www.statlearning.com/) · [Stanford CS229 — materiais](https://cs229.stanford.edu/materials.html).

- [ ]  **Segunda (09/08/2027):** introdução e estudo guiado de avaliação de classificação: confusion matrix, precision, recall, f1 e roc.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de avaliação de classificação: confusion matrix, precision, recall, f1 e roc.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar avaliação de classificação: confusion matrix, precision, recall, f1 e roc em um notebook ou experimento.
- [ ]  **Sexta (13/08/2027):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 33/2027 — 16/08/2027 a 20/08/2027

**Tópicos:** Detecção de objetos: bounding boxes, IoU e NMS.

**Recursos:** [Stanford CS231n — detecção e segmentação](https://cs231n.stanford.edu/2026/) · [Ultralytics — guias YOLO](https://docs.ultralytics.com/guides/) · [PyTorch — fine-tuning de detecção](https://docs.pytorch.org/tutorials/intermediate/torchvision_tutorial.html).

- [ ]  **Segunda (16/08/2027):** introdução e estudo guiado de detecção de objetos: bounding boxes, iou e nms.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de detecção de objetos: bounding boxes, iou e nms.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar detecção de objetos: bounding boxes, iou e nms em um notebook ou experimento.
- [ ]  **Sexta (20/08/2027):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 34/2027 — 23/08/2027 a 27/08/2027

**Tópicos:** YOLO: arquitetura, treinamento e inferência.

**Recursos:** [Cibele Russo — SME0123 e SME0221 (PT-BR)](https://www.youtube.com/@CibeleRussoUSP/playlists) · [USP Aberta — SME0123](https://uspaberta.ime.usp.br/disciplinas/SME0123) · [REA-MECC — materiais de estatística](https://www.rea-mecc.ufscar.br/acervo).

- [ ]  **Segunda (23/08/2027):** introdução e estudo guiado de yolo: arquitetura, treinamento e inferência.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de yolo: arquitetura, treinamento e inferência.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar yolo: arquitetura, treinamento e inferência em um notebook ou experimento.
- [ ]  **Sexta (27/08/2027):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 35/2027 — 30/08/2027 a 03/09/2027

**Tópicos:** Detecção: mAP, análise de erros e ajuste de thresholds.

**Recursos:** [Stanford CS231n — detecção e segmentação](https://cs231n.stanford.edu/2026/) · [Ultralytics — guias YOLO](https://docs.ultralytics.com/guides/) · [PyTorch — fine-tuning de detecção](https://docs.pytorch.org/tutorials/intermediate/torchvision_tutorial.html).

- [ ]  **Segunda (30/08/2027):** introdução e estudo guiado de detecção: map, análise de erros e ajuste de thresholds.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de detecção: map, análise de erros e ajuste de thresholds.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar detecção: map, análise de erros e ajuste de thresholds em um notebook ou experimento.
- [ ]  **Sexta (03/09/2027):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 36/2027 — 06/09/2027 a 10/09/2027

**Tópicos:** Segmentação semântica e por instância: conceitos e modelos.

**Recursos:** [Stanford CS231n — detecção e segmentação](https://cs231n.stanford.edu/2026/) · [Ultralytics — guias YOLO](https://docs.ultralytics.com/guides/) · [PyTorch — fine-tuning de detecção](https://docs.pytorch.org/tutorials/intermediate/torchvision_tutorial.html).

- [ ]  **Segunda (06/09/2027):** introdução e estudo guiado de segmentação semântica e por instância: conceitos e modelos.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de segmentação semântica e por instância: conceitos e modelos.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar segmentação semântica e por instância: conceitos e modelos em um notebook ou experimento.
- [ ]  **Sexta (10/09/2027):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 37/2027 — 13/09/2027 a 17/09/2027

**Tópicos:** Projeto Industrial Visual Inspection: integração, avaliação e documentação.

**Recursos:** [OpenCV — documentação](https://docs.opencv.org/) · [Ultralytics — guias](https://docs.ultralytics.com/guides/) · [GitHub Docs — documentação de projetos](https://docs.github.com/en).

- [ ]  **Segunda (13/09/2027):** introdução e estudo guiado de projeto industrial visual inspection: integração, avaliação e documentação.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de projeto industrial visual inspection: integração, avaliação e documentação.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar projeto industrial visual inspection: integração, avaliação e documentação em um notebook ou experimento.
- [ ]  **Sexta (17/09/2027):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.
- [ ]  **Marco da Fase 2:** explicar e implementar modelos clássicos de ML, compreender redes neurais, backpropagation, funções de perda, otimização e avaliação. Entrega: experimentos reprodutíveis com ML/DL. Só então iniciar a Fase 3.

---

![Fase 4](https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=420&q=75)

Fase 4

### 🛰️ Fase 4 — 3D Computer Vision e Perception Engineering

**Conteúdo:** tracking avançado; filtros de Kalman; optical flow; modelo pinhole; parâmetros intrínsecos e extrínsecos; calibração; geometria epipolar; stereo vision; depth estimation; homografia e pose; visual odometry; triangulação; point clouds; Open3D; LiDAR; ICP; ViT, DETR e CLIP; sensor fusion.

**Resumo:** avançar de imagens 2D para a compreensão geométrica do ambiente: câmeras, profundidade, movimento, nuvens de pontos, LiDAR e fusão de sensores.

**Objetivo de saída:** construir um pipeline de percepção 2D/3D com calibração, tracking e integração de sensores.

**📚 Recursos principais da fase:**

- **Geometria de câmera e visão 3D:** [Stanford CS231A](https://web.stanford.edu/class/cs231a/) e [OpenCV — calibração e reconstrução](https://docs.opencv.org/4.x/d9/d0c/group__calib3d.html).
- **Visual odometry e SLAM:** [MIT Visual Navigation for Autonomous Vehicles](https://vnav.mit.edu/lectures.html) e [Cyrill Stachniss — aulas de robótica e SLAM](https://www.ipb.uni-bonn.de/teaching/).
- **Point clouds e registro:** [Open3D — documentação e tutoriais](https://www.open3d.org/docs/latest/), incluindo [ICP registration](https://www.open3d.org/docs/latest/tutorial/pipelines/icp_registration.html).
- **Datasets:** [KITTI](https://www.cvlibs.net/datasets/kitti/) e [nuScenes](https://www.nuscenes.org/).

### Semana 38/2027 — 20/09/2027 a 24/09/2027

**Tópicos:** Tracking em vídeo: detecção, associação e identidade de objetos.

**Recursos:** [Ultralytics — Track Mode](https://docs.ultralytics.com/modes/track/) · [OpenCV — análise de movimento](https://docs.opencv.org/4.x/d7/df3/group__imgproc__motion.html) · [MIT VNAV — tracking e estimação](https://vnav.mit.edu/lectures.html).

- [ ]  **Segunda (20/09/2027):** introdução e estudo guiado de tracking em vídeo: detecção, associação e identidade de objetos.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de tracking em vídeo: detecção, associação e identidade de objetos.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar tracking em vídeo: detecção, associação e identidade de objetos em um notebook ou experimento.
- [ ]  **Sexta (24/09/2027):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 39/2027 — 27/09/2027 a 01/10/2027

**Tópicos:** Tracking: Kalman Filter, IoU tracking e métricas de avaliação.

**Recursos:** [Stanford CS231n — detecção e segmentação](https://cs231n.stanford.edu/2026/) · [Ultralytics — guias YOLO](https://docs.ultralytics.com/guides/) · [PyTorch — fine-tuning de detecção](https://docs.pytorch.org/tutorials/intermediate/torchvision_tutorial.html).

- [ ]  **Segunda (27/09/2027):** introdução e estudo guiado de tracking: kalman filter, iou tracking e métricas de avaliação.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de tracking: kalman filter, iou tracking e métricas de avaliação.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar tracking: kalman filter, iou tracking e métricas de avaliação em um notebook ou experimento.
- [ ]  **Sexta (01/10/2027):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 40/2027 — 04/10/2027 a 08/10/2027

**Tópicos:** Optical flow: movimento aparente e métodos clássicos.

**Recursos:** [Ultralytics — Track Mode](https://docs.ultralytics.com/modes/track/) · [OpenCV — análise de movimento](https://docs.opencv.org/4.x/d7/df3/group__imgproc__motion.html) · [MIT VNAV — tracking e estimação](https://vnav.mit.edu/lectures.html).

- [ ]  **Segunda (04/10/2027):** introdução e estudo guiado de optical flow: movimento aparente e métodos clássicos.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de optical flow: movimento aparente e métodos clássicos.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar optical flow: movimento aparente e métodos clássicos em um notebook ou experimento.
- [ ]  **Sexta (08/10/2027):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 41/2027 — 11/10/2027 a 15/10/2027

**Tópicos:** Modelos de câmera: pinhole, projeção e coordenadas.

**Recursos:** [Docker — Get Started](https://docs.docker.com/get-started/) · [pytest](https://docs.pytest.org/en/stable/) · [GitHub Docs](https://docs.github.com/en).

- [ ]  **Segunda (11/10/2027):** introdução e estudo guiado de modelos de câmera: pinhole, projeção e coordenadas.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de modelos de câmera: pinhole, projeção e coordenadas.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar modelos de câmera: pinhole, projeção e coordenadas em um notebook ou experimento.
- [ ]  **Sexta (15/10/2027):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 42/2027 — 18/10/2027 a 22/10/2027

**Tópicos:** Parâmetros intrínsecos, extrínsecos e transformação de coordenadas.

**Complemento específico:** [OpenCV — calibração e reconstrução 3D (calib3d)](https://docs.opencv.org/4.x/d9/d0c/group__calib3d.html) · [Stanford CS231A — notas de geometria de câmera](https://web.stanford.edu/class/cs231a/).

**Recursos:** [OpenCV Bootcamp — curso gratuito](https://opencv.org/university/free-opencv-course/) · [OpenCV — tutoriais oficiais](https://docs.opencv.org/4.x/d9/df8/tutorial_root.html) · [OpenCV — documentação](https://docs.opencv.org/).

- [ ]  **Segunda (18/10/2027):** introdução e estudo guiado de parâmetros intrínsecos, extrínsecos e transformação de coordenadas.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de parâmetros intrínsecos, extrínsecos e transformação de coordenadas.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar parâmetros intrínsecos, extrínsecos e transformação de coordenadas em um notebook ou experimento.
- [ ]  **Sexta (22/10/2027):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 43/2027 — 25/10/2027 a 29/10/2027

**Tópicos:** Calibração de câmera e distorção de lente.

**Recursos:** [Stanford CS231A — geometria e visão 3D](https://web.stanford.edu/class/cs231a/) · [OpenCV — calibração e reconstrução 3D](https://docs.opencv.org/4.x/d9/d0c/group__calib3d.html) · [MIT VNAV — aulas](https://vnav.mit.edu/lectures.html).

- [ ]  **Segunda (25/10/2027):** introdução e estudo guiado de calibração de câmera e distorção de lente.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de calibração de câmera e distorção de lente.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar calibração de câmera e distorção de lente em um notebook ou experimento.
- [ ]  **Sexta (29/10/2027):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 44/2027 — 01/11/2027 a 05/11/2027

**Tópicos:** Geometria epipolar, fundamental matrix e essential matrix.

**Recursos:** [Stanford CS231A — geometria e visão 3D](https://web.stanford.edu/class/cs231a/) · [OpenCV — calibração e reconstrução 3D](https://docs.opencv.org/4.x/d9/d0c/group__calib3d.html) · [MIT VNAV — aulas](https://vnav.mit.edu/lectures.html).

- [ ]  **Segunda (01/11/2027):** introdução e estudo guiado de geometria epipolar, fundamental matrix e essential matrix.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de geometria epipolar, fundamental matrix e essential matrix.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar geometria epipolar, fundamental matrix e essential matrix em um notebook ou experimento.
- [ ]  **Sexta (05/11/2027):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 45/2027 — 08/11/2027 a 12/11/2027

**Tópicos:** Stereo vision: disparidade e profundidade.

**Recursos:** [Stanford CS231A — geometria e visão 3D](https://web.stanford.edu/class/cs231a/) · [OpenCV — calibração e reconstrução 3D](https://docs.opencv.org/4.x/d9/d0c/group__calib3d.html) · [MIT VNAV — aulas](https://vnav.mit.edu/lectures.html).

- [ ]  **Segunda (08/11/2027):** introdução e estudo guiado de stereo vision: disparidade e profundidade.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de stereo vision: disparidade e profundidade.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar stereo vision: disparidade e profundidade em um notebook ou experimento.
- [ ]  **Sexta (12/11/2027):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 46/2027 — 15/11/2027 a 19/11/2027

**Tópicos:** Depth estimation monocular e stereo; avaliação de resultados.

**Recursos:** [Stanford CS231A — geometria e visão 3D](https://web.stanford.edu/class/cs231a/) · [OpenCV — calibração e reconstrução 3D](https://docs.opencv.org/4.x/d9/d0c/group__calib3d.html) · [MIT VNAV — aulas](https://vnav.mit.edu/lectures.html).

- [ ]  **Segunda (15/11/2027):** introdução e estudo guiado de depth estimation monocular e stereo; avaliação de resultados.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de depth estimation monocular e stereo; avaliação de resultados.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar depth estimation monocular e stereo; avaliação de resultados em um notebook ou experimento.
- [ ]  **Sexta (19/11/2027):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 47/2027 — 22/11/2027 a 26/11/2027

**Tópicos:** Feature matching, homografia e estimativa de pose.

**Recursos:** [OpenCV — Geometric Image Transformations](https://docs.opencv.org/4.x/da/d6e/tutorial_py_geometric_transformations.html) · [OpenCV — Features2D](https://docs.opencv.org/4.x/d5/d0f/tutorial_py_root.html) · [Stanford CS231A](https://web.stanford.edu/class/cs231a/).

- [ ]  **Segunda (22/11/2027):** introdução e estudo guiado de feature matching, homografia e estimativa de pose.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de feature matching, homografia e estimativa de pose.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar feature matching, homografia e estimativa de pose em um notebook ou experimento.
- [ ]  **Sexta (26/11/2027):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 48/2027 — 29/11/2027 a 03/12/2027

**Tópicos:** Visual odometry: fundamentos e pipeline.

**Recursos:** [MIT VNAV — visual odometry e SLAM](https://vnav.mit.edu/lectures.html) · [Cyrill Stachniss — aulas de SLAM](https://www.ipb.uni-bonn.de/teaching/) · [ORB-SLAM3 — implementação de referência](https://github.com/UZ-SLAMLab/ORB_SLAM3).

- [ ]  **Segunda (29/11/2027):** introdução e estudo guiado de visual odometry: fundamentos e pipeline.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de visual odometry: fundamentos e pipeline.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar visual odometry: fundamentos e pipeline em um notebook ou experimento.
- [ ]  **Sexta (03/12/2027):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 49/2027 — 06/12/2027 a 10/12/2027

**Tópicos:** Reconstrução 3D e triangulação.

**Complemento específico:** [Stanford CS231A — stereo, triangulação e reconstrução](https://web.stanford.edu/class/cs231a/) · [OpenCV — calib3d](https://docs.opencv.org/4.x/d9/d0c/group__calib3d.html).

**Recursos:** [Stanford CS231A — geometria e visão 3D](https://web.stanford.edu/class/cs231a/) · [MIT VNAV — aulas de geometria, VO e SLAM](https://vnav.mit.edu/lectures.html) · [OpenCV — calibração e reconstrução](https://docs.opencv.org/4.x/d9/d0c/group__calib3d.html).

- [ ]  **Segunda (06/12/2027):** introdução e estudo guiado de reconstrução 3d e triangulação.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de reconstrução 3d e triangulação.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar reconstrução 3d e triangulação em um notebook ou experimento.
- [ ]  **Sexta (10/12/2027):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 50/2027 — 13/12/2027 a 17/12/2027

**Tópicos:** Point clouds: representação, filtros e operações com Open3D.

**Complemento específico:** [Open3D — Point Cloud tutorials](https://www.open3d.org/docs/latest/tutorial/geometry/pointcloud.html) · [Open3D — Point Cloud outlier removal](https://www.open3d.org/docs/latest/tutorial/geometry/pointcloud_outlier_removal.html).

**Recursos:** [Stanford CS231A — geometria e visão 3D](https://web.stanford.edu/class/cs231a/) · [MIT VNAV — aulas de geometria, VO e SLAM](https://vnav.mit.edu/lectures.html) · [OpenCV — calibração e reconstrução](https://docs.opencv.org/4.x/d9/d0c/group__calib3d.html).

- [ ]  **Segunda (13/12/2027):** introdução e estudo guiado de point clouds: representação, filtros e operações com open3d.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de point clouds: representação, filtros e operações com open3d.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar point clouds: representação, filtros e operações com open3d em um notebook ou experimento.
- [ ]  **Sexta (17/12/2027):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 51/2027 — 20/12/2027 a 24/12/2027

**Tópicos:** LiDAR: princípios, representação e pré-processamento de nuvens.

**Complemento específico:** [KITTI — datasets e benchmark](https://www.cvlibs.net/datasets/kitti/) · [nuScenes — dados LiDAR e sensores](https://www.nuscenes.org/) · [Open3D — point clouds](https://www.open3d.org/docs/latest/).

**Recursos:** [Stanford CS231A — geometria e visão 3D](https://web.stanford.edu/class/cs231a/) · [MIT VNAV — aulas de geometria, VO e SLAM](https://vnav.mit.edu/lectures.html) · [OpenCV — calibração e reconstrução](https://docs.opencv.org/4.x/d9/d0c/group__calib3d.html).

- [ ]  **Segunda (20/12/2027):** introdução e estudo guiado de lidar: princípios, representação e pré-processamento de nuvens.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de lidar: princípios, representação e pré-processamento de nuvens.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar lidar: princípios, representação e pré-processamento de nuvens em um notebook ou experimento.
- [ ]  **Sexta (24/12/2027):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 52/2027 — 27/12/2027 a 31/12/2027

**Tópicos:** 3D geometry: ICP, alinhamento e registro de point clouds.

**Complemento específico:** [Open3D — ICP registration](https://www.open3d.org/docs/latest/tutorial/pipelines/icp_registration.html) · [Open3D — Reconstruction System](https://www.open3d.org/html/tutorial/reconstruction_system/index.html).

**Recursos:** [Stanford CS231A — geometria e visão 3D](https://web.stanford.edu/class/cs231a/) · [MIT VNAV — aulas de geometria, VO e SLAM](https://vnav.mit.edu/lectures.html) · [OpenCV — calibração e reconstrução](https://docs.opencv.org/4.x/d9/d0c/group__calib3d.html).

- [ ]  **Segunda (27/12/2027):** introdução e estudo guiado de 3d geometry: icp, alinhamento e registro de point clouds.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de 3d geometry: icp, alinhamento e registro de point clouds.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar 3d geometry: icp, alinhamento e registro de point clouds em um notebook ou experimento.
- [ ]  **Sexta (31/12/2027):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 1/2028 — 03/01/2028 a 07/01/2028

**Tópicos:** Transformers para visão: atenção e Vision Transformer (ViT).

**Recursos:** [Stanford CS231n — Transformers e Vision & Language](https://cs231n.stanford.edu/2026/) · [Hugging Face — Transformers](https://huggingface.co/docs/transformers/index) · [Dive into Deep Learning](https://d2l.ai/).

- [ ]  **Segunda (03/01/2028):** introdução e estudo guiado de transformers para visão: atenção e vision transformer (vit).
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de transformers para visão: atenção e vision transformer (vit).
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar transformers para visão: atenção e vision transformer (vit) em um notebook ou experimento.
- [ ]  **Sexta (07/01/2028):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 2/2028 — 10/01/2028 a 14/01/2028

**Tópicos:** DETR e detecção baseada em transformers.

**Recursos:** [Stanford CS231n — Transformers e Vision & Language](https://cs231n.stanford.edu/2026/) · [Hugging Face — Transformers](https://huggingface.co/docs/transformers/index) · [Dive into Deep Learning](https://d2l.ai/).

- [ ]  **Segunda (10/01/2028):** introdução e estudo guiado de detr e detecção baseada em transformers.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de detr e detecção baseada em transformers.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar detr e detecção baseada em transformers em um notebook ou experimento.
- [ ]  **Sexta (14/01/2028):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 3/2028 — 17/01/2028 a 21/01/2028

**Tópicos:** CLIP e alinhamento imagem-texto; embeddings multimodais.

**Recursos:** [Stanford CS231n — Transformers e Vision & Language](https://cs231n.stanford.edu/2026/) · [Hugging Face — Transformers](https://huggingface.co/docs/transformers/index) · [Dive into Deep Learning](https://d2l.ai/).

- [ ]  **Segunda (17/01/2028):** introdução e estudo guiado de clip e alinhamento imagem-texto; embeddings multimodais.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de clip e alinhamento imagem-texto; embeddings multimodais.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar clip e alinhamento imagem-texto; embeddings multimodais em um notebook ou experimento.
- [ ]  **Sexta (21/01/2028):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 4/2028 — 24/01/2028 a 28/01/2028

**Tópicos:** Segmentação avançada e modelos foundation para visão.

**Recursos:** [Stanford CS231n — detecção e segmentação](https://cs231n.stanford.edu/2026/) · [Ultralytics — guias YOLO](https://docs.ultralytics.com/guides/) · [PyTorch — fine-tuning de detecção](https://docs.pytorch.org/tutorials/intermediate/torchvision_tutorial.html).

- [ ]  **Segunda (24/01/2028):** introdução e estudo guiado de segmentação avançada e modelos foundation para visão.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de segmentação avançada e modelos foundation para visão.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar segmentação avançada e modelos foundation para visão em um notebook ou experimento.
- [ ]  **Sexta (28/01/2028):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 5/2028 — 31/01/2028 a 04/02/2028

**Tópicos:** Sensor fusion: motivação, sensores e sincronização.

**Recursos:** [MIT VNAV — estimação e fusão sensorial](https://vnav.mit.edu/lectures.html) · [nuScenes — dados multissensores](https://www.nuscenes.org/) · [ROS 2 Jazzy — tutoriais](https://docs.ros.org/en/jazzy/Tutorials.html).

- [ ]  **Segunda (31/01/2028):** introdução e estudo guiado de sensor fusion: motivação, sensores e sincronização.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de sensor fusion: motivação, sensores e sincronização.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar sensor fusion: motivação, sensores e sincronização em um notebook ou experimento.
- [ ]  **Sexta (04/02/2028):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 6/2028 — 07/02/2028 a 11/02/2028

**Tópicos:** Projeto Autonomous Machine Perception: pipeline 2D/3D.

**Recursos:** [Open3D — documentação](https://www.open3d.org/docs/latest/) · [KITTI](https://www.cvlibs.net/datasets/kitti/) · [nuScenes](https://www.nuscenes.org/).

- [ ]  **Segunda (07/02/2028):** introdução e estudo guiado de projeto autonomous machine perception: pipeline 2d/3d.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de projeto autonomous machine perception: pipeline 2d/3d.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar projeto autonomous machine perception: pipeline 2d/3d em um notebook ou experimento.
- [ ]  **Sexta (11/02/2028):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 7/2028 — 14/02/2028 a 18/02/2028

**Tópicos:** Projeto de percepção: testes, métricas, visualização e documentação.

**Recursos:** [pytest — documentação](https://docs.pytest.org/en/stable/) · [Python logging](https://docs.python.org/3/library/logging.html) · [Docker — Get Started](https://docs.docker.com/get-started/).

- [ ]  **Segunda (14/02/2028):** introdução e estudo guiado de projeto de percepção: testes, métricas, visualização e documentação.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de projeto de percepção: testes, métricas, visualização e documentação.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar projeto de percepção: testes, métricas, visualização e documentação em um notebook ou experimento.
- [ ]  **Sexta (18/02/2028):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.
- [ ]  **Marco da Fase 3:** entregar Industrial Visual Inspection com métricas, análise de erros e README reproduzível. Só então iniciar a Fase 4.

---

![Fase 5](https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=420&q=75)

Fase 5

### 🦾 Fase 5 — Robotics e Autonomous Systems

**Conteúdo:** C++ moderno; STL e CMake; frames e transformações; rotações e quaternions; cinemática; ROS 2; nodes, topics, services e actions; TF; Gazebo; RViz; encoders e IMU; odometria; localização probabilística; SLAM e Visual SLAM; Navigation2; planejamento e controle.

**Resumo:** integrar percepção e software com sistemas robóticos reais ou simulados, aprendendo C++, ROS 2, cinemática, localização, SLAM e navegação autônoma.

**Objetivo de saída:** simular um robô móvel que use sensores, localização, percepção e navegação.

**📚 Recursos principais da fase:**

- **Robótica e cinemática:** [Modern Robotics — livro, vídeos e exercícios](https://modernrobotics.northwestern.edu/).
- **C++ moderno:** [LearnCpp](https://www.learncpp.com/) e [CMake Tutorial](https://cmake.org/cmake/help/latest/guide/tutorial.html).
- **ROS 2:** [tutoriais oficiais ROS 2 Jazzy](https://docs.ros.org/en/jazzy/Tutorials.html).
- **Simulação e visualização:** [Gazebo — documentação](https://gazebosim.org/docs/) e tutoriais ROS 2 para RViz.
- **SLAM e navegação:** [Cyrill Stachniss — aulas](https://www.ipb.uni-bonn.de/teaching/) e [Nav2 — documentação](https://docs.nav2.org/).

### Semana 8/2028 — 21/02/2028 a 25/02/2028

**Tópicos:** C++ moderno: tipos, funções, classes e gerenciamento de memória.

**Recursos:** [LearnCpp — curso de C++](https://www.learncpp.com/) · [cppreference](https://en.cppreference.com/w/) · [CMake — tutorial](https://cmake.org/cmake/help/latest/guide/tutorial.html).

- [ ]  **Segunda (21/02/2028):** introdução e estudo guiado de c++ moderno: tipos, funções, classes e gerenciamento de memória.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de c++ moderno: tipos, funções, classes e gerenciamento de memória.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar c++ moderno: tipos, funções, classes e gerenciamento de memória em um notebook ou experimento.
- [ ]  **Sexta (25/02/2028):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 9/2028 — 28/02/2028 a 03/03/2028

**Tópicos:** C++: STL, templates básicos, referências e smart pointers.

**Recursos:** [LearnCpp — curso de C++](https://www.learncpp.com/) · [cppreference](https://en.cppreference.com/w/) · [CMake — tutorial](https://cmake.org/cmake/help/latest/guide/tutorial.html).

- [ ]  **Segunda (28/02/2028):** introdução e estudo guiado de c++: stl, templates básicos, referências e smart pointers.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de c++: stl, templates básicos, referências e smart pointers.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar c++: stl, templates básicos, referências e smart pointers em um notebook ou experimento.
- [ ]  **Sexta (03/03/2028):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 10/2028 — 06/03/2028 a 10/03/2028

**Tópicos:** CMake, compilação, debugging e integração Python/C++.

**Recursos:** [LearnCpp — curso de C++](https://www.learncpp.com/) · [cppreference](https://en.cppreference.com/w/) · [CMake — tutorial](https://cmake.org/cmake/help/latest/guide/tutorial.html).

- [ ]  **Segunda (06/03/2028):** introdução e estudo guiado de cmake, compilação, debugging e integração python/c++.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de cmake, compilação, debugging e integração python/c++.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar cmake, compilação, debugging e integração python/c++ em um notebook ou experimento.
- [ ]  **Sexta (10/03/2028):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 11/2028 — 13/03/2028 a 17/03/2028

**Tópicos:** Fundamentos de robótica: referenciais, frames e transformações.

**Recursos:** [Modern Robotics — livro e vídeos](https://modernrobotics.northwestern.edu/) · [Modern Robotics — conteúdo online](https://modernrobotics.northwestern.edu/nu-gm-book-resource/) · [ROS 2 Jazzy — tutoriais](https://docs.ros.org/en/jazzy/Tutorials.html).

- [ ]  **Segunda (13/03/2028):** introdução e estudo guiado de fundamentos de robótica: referenciais, frames e transformações.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de fundamentos de robótica: referenciais, frames e transformações.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar fundamentos de robótica: referenciais, frames e transformações em um notebook ou experimento.
- [ ]  **Sexta (17/03/2028):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 12/2028 — 20/03/2028 a 24/03/2028

**Tópicos:** Álgebra de transformações, rotações, quaternions e poses.

**Recursos:** [Stanford CS231A — geometria e visão 3D](https://web.stanford.edu/class/cs231a/) · [OpenCV — calibração e reconstrução 3D](https://docs.opencv.org/4.x/d9/d0c/group__calib3d.html) · [MIT VNAV — aulas](https://vnav.mit.edu/lectures.html).

- [ ]  **Segunda (20/03/2028):** introdução e estudo guiado de álgebra de transformações, rotações, quaternions e poses.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de álgebra de transformações, rotações, quaternions e poses.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar álgebra de transformações, rotações, quaternions e poses em um notebook ou experimento.
- [ ]  **Sexta (24/03/2028):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 13/2028 — 27/03/2028 a 31/03/2028

**Tópicos:** Cinemática de robôs móveis e sistemas de coordenadas.

**Recursos:** [Modern Robotics — livro e vídeos](https://modernrobotics.northwestern.edu/) · [Modern Robotics — conteúdo online](https://modernrobotics.northwestern.edu/nu-gm-book-resource/) · [ROS 2 Jazzy — tutoriais](https://docs.ros.org/en/jazzy/Tutorials.html).

- [ ]  **Segunda (27/03/2028):** introdução e estudo guiado de cinemática de robôs móveis e sistemas de coordenadas.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de cinemática de robôs móveis e sistemas de coordenadas.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar cinemática de robôs móveis e sistemas de coordenadas em um notebook ou experimento.
- [ ]  **Sexta (31/03/2028):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 14/2028 — 03/04/2028 a 07/04/2028

**Tópicos:** ROS 2: arquitetura, workspace, packages e nodes.

**Recursos:** [ROS 2 Jazzy — tutoriais oficiais](https://docs.ros.org/en/jazzy/Tutorials.html) · [ROS 2 — concepts](https://docs.ros.org/en/jazzy/Concepts.html) · [Gazebo — documentação](https://gazebosim.org/docs/).

- [ ]  **Segunda (03/04/2028):** introdução e estudo guiado de ros 2: arquitetura, workspace, packages e nodes.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de ros 2: arquitetura, workspace, packages e nodes.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar ros 2: arquitetura, workspace, packages e nodes em um notebook ou experimento.
- [ ]  **Sexta (07/04/2028):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 15/2028 — 10/04/2028 a 14/04/2028

**Tópicos:** ROS 2: topics, publishers, subscribers e mensagens.

**Recursos:** [ROS 2 Jazzy — tutoriais oficiais](https://docs.ros.org/en/jazzy/Tutorials.html) · [ROS 2 — concepts](https://docs.ros.org/en/jazzy/Concepts.html) · [Gazebo — documentação](https://gazebosim.org/docs/).

- [ ]  **Segunda (10/04/2028):** introdução e estudo guiado de ros 2: topics, publishers, subscribers e mensagens.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de ros 2: topics, publishers, subscribers e mensagens.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar ros 2: topics, publishers, subscribers e mensagens em um notebook ou experimento.
- [ ]  **Sexta (14/04/2028):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 16/2028 — 17/04/2028 a 21/04/2028

**Tópicos:** ROS 2: services, actions, parameters e launch.

**Recursos:** [ROS 2 Jazzy — tutoriais oficiais](https://docs.ros.org/en/jazzy/Tutorials.html) · [ROS 2 — concepts](https://docs.ros.org/en/jazzy/Concepts.html) · [Gazebo — documentação](https://gazebosim.org/docs/).

- [ ]  **Segunda (17/04/2028):** introdução e estudo guiado de ros 2: services, actions, parameters e launch.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de ros 2: services, actions, parameters e launch.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar ros 2: services, actions, parameters e launch em um notebook ou experimento.
- [ ]  **Sexta (21/04/2028):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 17/2028 — 24/04/2028 a 28/04/2028

**Tópicos:** ROS 2 TF: árvore de transformações e integração de sensores.

**Recursos:** [ROS 2 Jazzy — tutoriais oficiais](https://docs.ros.org/en/jazzy/Tutorials.html) · [ROS 2 — concepts](https://docs.ros.org/en/jazzy/Concepts.html) · [Gazebo — documentação](https://gazebosim.org/docs/).

- [ ]  **Segunda (24/04/2028):** introdução e estudo guiado de ros 2 tf: árvore de transformações e integração de sensores.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de ros 2 tf: árvore de transformações e integração de sensores.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar ros 2 tf: árvore de transformações e integração de sensores em um notebook ou experimento.
- [ ]  **Sexta (28/04/2028):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 18/2028 — 01/05/2028 a 05/05/2028

**Tópicos:** Gazebo: mundo simulado, modelos e sensores.

**Recursos:** [Gazebo — documentação](https://gazebosim.org/docs/) · [ROS 2 Jazzy — tutoriais](https://docs.ros.org/en/jazzy/Tutorials.html) · [RViz — tutoriais ROS 2](https://docs.ros.org/en/jazzy/Tutorials.html).

- [ ]  **Segunda (01/05/2028):** introdução e estudo guiado de gazebo: mundo simulado, modelos e sensores.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de gazebo: mundo simulado, modelos e sensores.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar gazebo: mundo simulado, modelos e sensores em um notebook ou experimento.
- [ ]  **Sexta (05/05/2028):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 19/2028 — 08/05/2028 a 12/05/2028

**Tópicos:** RViz: visualização de dados, frames e sensores.

**Recursos:** [Gazebo — documentação](https://gazebosim.org/docs/) · [ROS 2 Jazzy — tutoriais](https://docs.ros.org/en/jazzy/Tutorials.html) · [RViz — tutoriais ROS 2](https://docs.ros.org/en/jazzy/Tutorials.html).

- [ ]  **Segunda (08/05/2028):** introdução e estudo guiado de rviz: visualização de dados, frames e sensores.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de rviz: visualização de dados, frames e sensores.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar rviz: visualização de dados, frames e sensores em um notebook ou experimento.
- [ ]  **Sexta (12/05/2028):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 20/2028 — 15/05/2028 a 19/05/2028

**Tópicos:** Robótica móvel: odometria, encoders e IMU.

**Recursos:** [Cyrill Stachniss — aulas de localização e SLAM](https://www.ipb.uni-bonn.de/teaching/) · [MIT VNAV — estimação e navegação](https://vnav.mit.edu/lectures.html) · [ROS 2 Jazzy](https://docs.ros.org/en/jazzy/).

- [ ]  **Segunda (15/05/2028):** introdução e estudo guiado de robótica móvel: odometria, encoders e imu.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de robótica móvel: odometria, encoders e imu.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar robótica móvel: odometria, encoders e imu em um notebook ou experimento.
- [ ]  **Sexta (19/05/2028):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 21/2028 — 22/05/2028 a 26/05/2028

**Tópicos:** Localização probabilística e filtros Bayesianos.

**Recursos:** [Cyrill Stachniss — aulas de localização e SLAM](https://www.ipb.uni-bonn.de/teaching/) · [MIT VNAV — estimação e navegação](https://vnav.mit.edu/lectures.html) · [ROS 2 Jazzy](https://docs.ros.org/en/jazzy/).

- [ ]  **Segunda (22/05/2028):** introdução e estudo guiado de localização probabilística e filtros bayesianos.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de localização probabilística e filtros bayesianos.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar localização probabilística e filtros bayesianos em um notebook ou experimento.
- [ ]  **Sexta (26/05/2028):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 22/2028 — 29/05/2028 a 02/06/2028

**Tópicos:** SLAM: conceitos, mapas e localização simultânea.

**Recursos:** [Stanford CS231n — detecção e segmentação](https://cs231n.stanford.edu/2026/) · [Ultralytics — guias YOLO](https://docs.ultralytics.com/guides/) · [PyTorch — fine-tuning de detecção](https://docs.pytorch.org/tutorials/intermediate/torchvision_tutorial.html).

- [ ]  **Segunda (29/05/2028):** introdução e estudo guiado de slam: conceitos, mapas e localização simultânea.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de slam: conceitos, mapas e localização simultânea.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar slam: conceitos, mapas e localização simultânea em um notebook ou experimento.
- [ ]  **Sexta (02/06/2028):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 23/2028 — 05/06/2028 a 09/06/2028

**Tópicos:** Visual SLAM e visual odometry: integração e limitações.

**Recursos:** [MIT VNAV — visual odometry e SLAM](https://vnav.mit.edu/lectures.html) · [Cyrill Stachniss — aulas de SLAM](https://www.ipb.uni-bonn.de/teaching/) · [ORB-SLAM3 — implementação de referência](https://github.com/UZ-SLAMLab/ORB_SLAM3).

- [ ]  **Segunda (05/06/2028):** introdução e estudo guiado de visual slam e visual odometry: integração e limitações.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de visual slam e visual odometry: integração e limitações.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar visual slam e visual odometry: integração e limitações em um notebook ou experimento.
- [ ]  **Sexta (09/06/2028):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 24/2028 — 12/06/2028 a 16/06/2028

**Tópicos:** Navigation2: mapas, costmaps e planejamento.

**Recursos:** [Stanford CS231n — detecção e segmentação](https://cs231n.stanford.edu/2026/) · [Ultralytics — guias YOLO](https://docs.ultralytics.com/guides/) · [PyTorch — fine-tuning de detecção](https://docs.pytorch.org/tutorials/intermediate/torchvision_tutorial.html).

- [ ]  **Segunda (12/06/2028):** introdução e estudo guiado de navigation2: mapas, costmaps e planejamento.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de navigation2: mapas, costmaps e planejamento.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar navigation2: mapas, costmaps e planejamento em um notebook ou experimento.
- [ ]  **Sexta (16/06/2028):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 25/2028 — 19/06/2028 a 23/06/2028

**Tópicos:** Planejamento de trajetórias, controle básico e obstáculos.

**Recursos:** [Nav2 — documentação e tutoriais](https://docs.nav2.org/) · [Gazebo — documentação](https://gazebosim.org/docs/) · [ROS 2 Jazzy](https://docs.ros.org/en/jazzy/Tutorials.html).

- [ ]  **Segunda (19/06/2028):** introdução e estudo guiado de planejamento de trajetórias, controle básico e obstáculos.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de planejamento de trajetórias, controle básico e obstáculos.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar planejamento de trajetórias, controle básico e obstáculos em um notebook ou experimento.
- [ ]  **Sexta (23/06/2028):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 26/2028 — 26/06/2028 a 30/06/2028

**Tópicos:** Projeto Autonomous Mobile Robot: integração ROS 2 e percepção.

**Recursos:** [ROS 2 Jazzy — tutoriais oficiais](https://docs.ros.org/en/jazzy/Tutorials.html) · [ROS 2 — concepts](https://docs.ros.org/en/jazzy/Concepts.html) · [Gazebo — documentação](https://gazebosim.org/docs/).

- [ ]  **Segunda (26/06/2028):** introdução e estudo guiado de projeto autonomous mobile robot: integração ros 2 e percepção.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de projeto autonomous mobile robot: integração ros 2 e percepção.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar projeto autonomous mobile robot: integração ros 2 e percepção em um notebook ou experimento.
- [ ]  **Sexta (30/06/2028):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 27/2028 — 03/07/2028 a 07/07/2028

**Tópicos:** Projeto robótico: testes, avaliação e documentação.

**Recursos:** [pytest — documentação](https://docs.pytest.org/en/stable/) · [Python logging](https://docs.python.org/3/library/logging.html) · [Docker — Get Started](https://docs.docker.com/get-started/).

- [ ]  **Segunda (03/07/2028):** introdução e estudo guiado de projeto robótico: testes, avaliação e documentação.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de projeto robótico: testes, avaliação e documentação.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar projeto robótico: testes, avaliação e documentação em um notebook ou experimento.
- [ ]  **Sexta (07/07/2028):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.
- [ ]  **Marco da Fase 4:** demonstrar pipeline Autonomous Machine Perception com tracking, calibração e componente de visão 3D. Só então iniciar a Fase 5.

---

![Fase 6](https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=420&q=75)

Fase 6

### 🚀 Fase 6 — Especialização e Engenharia de Sistemas de Percepção

**Conteúdo:** 3D object detection; LiDAR perception; tracking 3D; sensor fusion avançada; datasets e benchmarks; robustez; profiling; CUDA; ONNX; TensorRT; Edge AI; NVIDIA Jetson; Docker; testes e logging; VLMs/VLAs como complemento; integração e documentação de sistemas.

**Resumo:** consolidar a percepção autônoma em uma plataforma de engenharia: modelos 3D, fusão sensorial, otimização de inferência, GPU, edge deployment, testes e integração multimodal.

**Objetivo de saída:** entregar a Autonomous Perception Platform otimizada, reproduzível e apresentada como projeto de portfólio.

**📚 Recursos principais da fase:**

- **Percepção 3D e benchmarks:** [KITTI](https://www.cvlibs.net/datasets/kitti/) e [nuScenes](https://www.nuscenes.org/).
- **CUDA e GPU:** [NVIDIA CUDA C++ Programming Guide](https://docs.nvidia.com/cuda/cuda-c-programming-guide/) e [PyTorch Performance Tuning Guide](https://docs.pytorch.org/tutorials/recipes/recipes/tuning_guide.html).
- **ONNX e TensorRT:** [ONNX](https://onnx.ai/) e [NVIDIA TensorRT — Getting Started](https://developer.nvidia.com/tensorrt-getting-started).
- **Edge AI:** [NVIDIA Jetson — Getting Started](https://developer.nvidia.com/embedded/learn/get-started-jetson) e [NVIDIA Isaac](https://developer.nvidia.com/isaac).
- **VLMs e modelos multimodais:** [Hugging Face — Transformers](https://huggingface.co/docs/transformers/index).
- **Engenharia:** [Docker — Get Started](https://docs.docker.com/get-started/) e [pytest](https://docs.pytest.org/en/stable/).

### Semana 28/2028 — 10/07/2028 a 14/07/2028

**Tópicos:** Percepção 3D avançada: 3D object detection e representação de cenas.

**Recursos:** [Docker — Get Started](https://docs.docker.com/get-started/) · [pytest](https://docs.pytest.org/en/stable/) · [GitHub Docs](https://docs.github.com/en).

- [ ]  **Segunda (10/07/2028):** introdução e estudo guiado de percepção 3d avançada: 3d object detection e representação de cenas.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de percepção 3d avançada: 3d object detection e representação de cenas.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar percepção 3d avançada: 3d object detection e representação de cenas em um notebook ou experimento.
- [ ]  **Sexta (14/07/2028):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 29/2028 — 17/07/2028 a 21/07/2028

**Tópicos:** LiDAR perception: detecção e segmentação em point clouds.

**Recursos:** [Open3D — Point Cloud tutorials](https://www.open3d.org/docs/latest/tutorial/geometry/pointcloud.html) · [Open3D — outlier removal](https://www.open3d.org/docs/latest/tutorial/geometry/pointcloud_outlier_removal.html) · [Open3D — ICP registration](https://www.open3d.org/docs/latest/tutorial/pipelines/icp_registration.html).

- [ ]  **Segunda (17/07/2028):** introdução e estudo guiado de lidar perception: detecção e segmentação em point clouds.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de lidar perception: detecção e segmentação em point clouds.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar lidar perception: detecção e segmentação em point clouds em um notebook ou experimento.
- [ ]  **Sexta (21/07/2028):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 30/2028 — 24/07/2028 a 28/07/2028

**Tópicos:** Multi-sensor fusion: câmera, LiDAR, IMU e sincronização.

**Recursos:** [KITTI — datasets e benchmark](https://www.cvlibs.net/datasets/kitti/) · [nuScenes — LiDAR e sensores](https://www.nuscenes.org/) · [Open3D — point clouds](https://www.open3d.org/docs/latest/).

- [ ]  **Segunda (24/07/2028):** introdução e estudo guiado de multi-sensor fusion: câmera, lidar, imu e sincronização.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de multi-sensor fusion: câmera, lidar, imu e sincronização.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar multi-sensor fusion: câmera, lidar, imu e sincronização em um notebook ou experimento.
- [ ]  **Sexta (28/07/2028):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 31/2028 — 31/07/2028 a 04/08/2028

**Tópicos:** Tracking 3D e associação temporal de objetos.

**Recursos:** [Ultralytics — Track Mode](https://docs.ultralytics.com/modes/track/) · [OpenCV — análise de movimento](https://docs.opencv.org/4.x/d7/df3/group__imgproc__motion.html) · [MIT VNAV — tracking e estimação](https://vnav.mit.edu/lectures.html).

- [ ]  **Segunda (31/07/2028):** introdução e estudo guiado de tracking 3d e associação temporal de objetos.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de tracking 3d e associação temporal de objetos.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar tracking 3d e associação temporal de objetos em um notebook ou experimento.
- [ ]  **Sexta (04/08/2028):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 32/2028 — 07/08/2028 a 11/08/2028

**Tópicos:** Datasets e benchmarks de autonomia: KITTI, nuScenes e métricas.

**Recursos:** [KITTI — benchmark](https://www.cvlibs.net/datasets/kitti/) · [nuScenes — dataset e benchmark](https://www.nuscenes.org/) · [Open3D — documentação](https://www.open3d.org/docs/latest/).

- [ ]  **Segunda (07/08/2028):** introdução e estudo guiado de datasets e benchmarks de autonomia: kitti, nuscenes e métricas.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de datasets e benchmarks de autonomia: kitti, nuscenes e métricas.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar datasets e benchmarks de autonomia: kitti, nuscenes e métricas em um notebook ou experimento.
- [ ]  **Sexta (11/08/2028):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 33/2028 — 14/08/2028 a 18/08/2028

**Tópicos:** Modelos robustos: domínio, iluminação, clima e condições adversas.

**Recursos:** [nuScenes — benchmark e cenários](https://www.nuscenes.org/) · [KITTI — benchmark](https://www.cvlibs.net/datasets/kitti/) · [Hugging Face — datasets](https://huggingface.co/docs/datasets/index).

- [ ]  **Segunda (14/08/2028):** introdução e estudo guiado de modelos robustos: domínio, iluminação, clima e condições adversas.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de modelos robustos: domínio, iluminação, clima e condições adversas.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar modelos robustos: domínio, iluminação, clima e condições adversas em um notebook ou experimento.
- [ ]  **Sexta (18/08/2028):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 34/2028 — 21/08/2028 a 25/08/2028

**Tópicos:** Eficiência de inferência: profiling, latência e throughput.

**Recursos:** [Cibele Russo — SME0123 e SME0221 (PT-BR)](https://www.youtube.com/@CibeleRussoUSP/playlists) · [USP Aberta — SME0123](https://uspaberta.ime.usp.br/disciplinas/SME0123) · [REA-MECC — materiais de estatística](https://www.rea-mecc.ufscar.br/acervo).

- [ ]  **Segunda (21/08/2028):** introdução e estudo guiado de eficiência de inferência: profiling, latência e throughput.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de eficiência de inferência: profiling, latência e throughput.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar eficiência de inferência: profiling, latência e throughput em um notebook ou experimento.
- [ ]  **Sexta (25/08/2028):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 35/2028 — 28/08/2028 a 01/09/2028

**Tópicos:** CUDA: arquitetura GPU, memória e modelo de execução.

**Recursos:** [NVIDIA CUDA — Programming Guide](https://docs.nvidia.com/cuda/cuda-c-programming-guide/) · [NVIDIA DLI](https://learn.nvidia.com/) · [PyTorch — performance tuning](https://docs.pytorch.org/tutorials/recipes/recipes/tuning_guide.html).

- [ ]  **Segunda (28/08/2028):** introdução e estudo guiado de cuda: arquitetura gpu, memória e modelo de execução.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de cuda: arquitetura gpu, memória e modelo de execução.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar cuda: arquitetura gpu, memória e modelo de execução em um notebook ou experimento.
- [ ]  **Sexta (01/09/2028):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 36/2028 — 04/09/2028 a 08/09/2028

**Tópicos:** CUDA: kernels introdutórios e experimentos de desempenho.

**Recursos:** [NVIDIA CUDA — Programming Guide](https://docs.nvidia.com/cuda/cuda-c-programming-guide/) · [NVIDIA DLI](https://learn.nvidia.com/) · [PyTorch — performance tuning](https://docs.pytorch.org/tutorials/recipes/recipes/tuning_guide.html).

- [ ]  **Segunda (04/09/2028):** introdução e estudo guiado de cuda: kernels introdutórios e experimentos de desempenho.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de cuda: kernels introdutórios e experimentos de desempenho.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar cuda: kernels introdutórios e experimentos de desempenho em um notebook ou experimento.
- [ ]  **Sexta (08/09/2028):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 37/2028 — 11/09/2028 a 15/09/2028

**Tópicos:** ONNX: exportação, interoperabilidade e validação.

**Recursos:** [ONNX — documentação](https://onnx.ai/) · [NVIDIA TensorRT — Getting Started](https://developer.nvidia.com/tensorrt-getting-started) · [NVIDIA CUDA — Programming Guide](https://docs.nvidia.com/cuda/cuda-c-programming-guide/).

- [ ]  **Segunda (11/09/2028):** introdução e estudo guiado de onnx: exportação, interoperabilidade e validação.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de onnx: exportação, interoperabilidade e validação.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar onnx: exportação, interoperabilidade e validação em um notebook ou experimento.
- [ ]  **Sexta (15/09/2028):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 38/2028 — 18/09/2028 a 22/09/2028

**Tópicos:** TensorRT: otimização, precisão e inferência acelerada.

**Recursos:** [Cibele Russo — SME0123 e SME0221 (PT-BR)](https://www.youtube.com/@CibeleRussoUSP/playlists) · [USP Aberta — SME0123](https://uspaberta.ime.usp.br/disciplinas/SME0123) · [REA-MECC — materiais de estatística](https://www.rea-mecc.ufscar.br/acervo).

- [ ]  **Segunda (18/09/2028):** introdução e estudo guiado de tensorrt: otimização, precisão e inferência acelerada.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de tensorrt: otimização, precisão e inferência acelerada.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar tensorrt: otimização, precisão e inferência acelerada em um notebook ou experimento.
- [ ]  **Sexta (22/09/2028):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 39/2028 — 25/09/2028 a 29/09/2028

**Tópicos:** Edge AI: implantação e restrições de hardware.

**Recursos:** [NVIDIA Jetson — Getting Started](https://developer.nvidia.com/embedded/learn/get-started-jetson) · [NVIDIA Isaac](https://developer.nvidia.com/isaac) · [NVIDIA TensorRT](https://developer.nvidia.com/tensorrt-getting-started).

- [ ]  **Segunda (25/09/2028):** introdução e estudo guiado de edge ai: implantação e restrições de hardware.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de edge ai: implantação e restrições de hardware.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar edge ai: implantação e restrições de hardware em um notebook ou experimento.
- [ ]  **Sexta (29/09/2028):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 40/2028 — 02/10/2028 a 06/10/2028

**Tópicos:** NVIDIA Jetson: arquitetura, deploy e medição de desempenho.

**Recursos:** [NVIDIA Jetson — Getting Started](https://developer.nvidia.com/embedded/learn/get-started-jetson) · [NVIDIA Isaac](https://developer.nvidia.com/isaac) · [NVIDIA TensorRT](https://developer.nvidia.com/tensorrt-getting-started).

- [ ]  **Segunda (02/10/2028):** introdução e estudo guiado de nvidia jetson: arquitetura, deploy e medição de desempenho.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de nvidia jetson: arquitetura, deploy e medição de desempenho.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar nvidia jetson: arquitetura, deploy e medição de desempenho em um notebook ou experimento.
- [ ]  **Sexta (06/10/2028):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 41/2028 — 09/10/2028 a 13/10/2028

**Tópicos:** Docker, ambientes reproduzíveis e empacotamento de aplicações.

**Recursos:** [Docker — Get Started](https://docs.docker.com/get-started/) · [pytest — documentação](https://docs.pytest.org/en/stable/) · [Python logging](https://docs.python.org/3/library/logging.html).

- [ ]  **Segunda (09/10/2028):** introdução e estudo guiado de docker, ambientes reproduzíveis e empacotamento de aplicações.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de docker, ambientes reproduzíveis e empacotamento de aplicações.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar docker, ambientes reproduzíveis e empacotamento de aplicações em um notebook ou experimento.
- [ ]  **Sexta (13/10/2028):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 42/2028 — 16/10/2028 a 20/10/2028

**Tópicos:** Testes, logging, monitoramento e tratamento de falhas.

**Recursos:** [pytest — documentação](https://docs.pytest.org/en/stable/) · [Python logging](https://docs.python.org/3/library/logging.html) · [Docker — Get Started](https://docs.docker.com/get-started/).

- [ ]  **Segunda (16/10/2028):** introdução e estudo guiado de testes, logging, monitoramento e tratamento de falhas.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de testes, logging, monitoramento e tratamento de falhas.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar testes, logging, monitoramento e tratamento de falhas em um notebook ou experimento.
- [ ]  **Sexta (20/10/2028):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 43/2028 — 23/10/2028 a 27/10/2028

**Tópicos:** VLMs: visão e linguagem como complemento para percepção.

**Recursos:** [Hugging Face — Transformers](https://huggingface.co/docs/transformers/index) · [Stanford CS231n — Vision & Language / Robot Learning](https://cs231n.stanford.edu/2026/) · [Dive into Deep Learning](https://d2l.ai/).

- [ ]  **Segunda (23/10/2028):** introdução e estudo guiado de vlms: visão e linguagem como complemento para percepção.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de vlms: visão e linguagem como complemento para percepção.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar vlms: visão e linguagem como complemento para percepção em um notebook ou experimento.
- [ ]  **Sexta (27/10/2028):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 44/2028 — 30/10/2028 a 03/11/2028

**Tópicos:** VLA e modelos de ação: conceitos, possibilidades e limitações.

**Recursos:** [Hugging Face — Transformers](https://huggingface.co/docs/transformers/index) · [Stanford CS231n — Vision & Language / Robot Learning](https://cs231n.stanford.edu/2026/) · [Dive into Deep Learning](https://d2l.ai/).

- [ ]  **Segunda (30/10/2028):** introdução e estudo guiado de vla e modelos de ação: conceitos, possibilidades e limitações.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de vla e modelos de ação: conceitos, possibilidades e limitações.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar vla e modelos de ação: conceitos, possibilidades e limitações em um notebook ou experimento.
- [ ]  **Sexta (03/11/2028):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 45/2028 — 06/11/2028 a 10/11/2028

**Tópicos:** Projeto Autonomous Perception Platform: arquitetura integrada.

**Recursos:** [Docker — Get Started](https://docs.docker.com/get-started/) · [pytest](https://docs.pytest.org/en/stable/) · [GitHub Docs](https://docs.github.com/en).

- [ ]  **Segunda (06/11/2028):** introdução e estudo guiado de projeto autonomous perception platform: arquitetura integrada.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de projeto autonomous perception platform: arquitetura integrada.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar projeto autonomous perception platform: arquitetura integrada em um notebook ou experimento.
- [ ]  **Sexta (10/11/2028):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 46/2028 — 13/11/2028 a 17/11/2028

**Tópicos:** Projeto final: integração dos módulos e avaliação ponta a ponta.

**Recursos:** [Docker — Get Started](https://docs.docker.com/get-started/) · [pytest](https://docs.pytest.org/en/stable/) · [GitHub Docs](https://docs.github.com/en).

- [ ]  **Segunda (13/11/2028):** introdução e estudo guiado de projeto final: integração dos módulos e avaliação ponta a ponta.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de projeto final: integração dos módulos e avaliação ponta a ponta.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar projeto final: integração dos módulos e avaliação ponta a ponta em um notebook ou experimento.
- [ ]  **Sexta (17/11/2028):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 47/2028 — 20/11/2028 a 24/11/2028

**Tópicos:** Portfólio: documentação técnica, demonstrações e vídeos.

**Recursos:** [Docker — Get Started](https://docs.docker.com/get-started/) · [pytest](https://docs.pytest.org/en/stable/) · [GitHub Docs](https://docs.github.com/en).

- [ ]  **Segunda (20/11/2028):** introdução e estudo guiado de portfólio: documentação técnica, demonstrações e vídeos.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de portfólio: documentação técnica, demonstrações e vídeos.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar portfólio: documentação técnica, demonstrações e vídeos em um notebook ou experimento.
- [ ]  **Sexta (24/11/2028):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.

### Semana 48/2028 — 27/11/2028 a 01/12/2028

**Tópicos:** Portfólio: revisão de código, testes, reprodutibilidade e apresentação.

**Recursos:** [pytest — documentação](https://docs.pytest.org/en/stable/) · [Python logging](https://docs.python.org/3/library/logging.html) · [Docker — Get Started](https://docs.docker.com/get-started/).

- [ ]  **Segunda (27/11/2028):** introdução e estudo guiado de portfólio: revisão de código, testes, reprodutibilidade e apresentação.
- [ ]  **Terça:** aprofundar os conceitos, exemplos e exercícios de portfólio: revisão de código, testes, reprodutibilidade e apresentação.
- [ ]  **Quarta:** matemática/fundamentos relacionados e implementação curta em Python/NumPy ou C++.
- [ ]  **Quinta:** laboratório prático: aplicar portfólio: revisão de código, testes, reprodutibilidade e apresentação em um notebook ou experimento.
- [ ]  **Sexta (01/12/2028):** revisão ativa, exercícios sem consulta, miniavaliação e registro das dúvidas/resultados.
- [ ]  **Marco final:** consolidar Autonomous Perception Platform, portfólio e avaliação técnica dos resultados.## Marcos das fases e critérios de desbloqueio

Os conteúdos e tarefas estão no cronograma semanal acima. Esta seção serve apenas como painel de progressão, sem repetir o currículo.

- [ ]  **Fase 1 — Fundamentos Matemáticos:** álgebra e funções, álgebra linear, cálculo, probabilidade, estatística e otimização, estudados em blocos consecutivos. Critério: resolver exercícios e interpretar exemplos computacionais; sem projeto final ou entrega de portfólio. Só então liberar Fase 2.
- [ ]  **Fase 2 — Machine Learning e Deep Learning:** ML supervisionado e não supervisionado, regressão, classificação, validação, métricas, redes neurais MLP, backpropagation, funções de perda, otimizadores e PyTorch. CNNs e arquiteturas profundas serão aplicadas na Fase 3. Entrega: experimentos reprodutíveis e rede neural treinada. Só então liberar Fase 3.
- [ ]  **Fase 3 — Computer Vision:** processamento de imagens, OpenCV, filtros, segmentação, classificação, detecção, YOLO, tracking e transformers de visão. Entrega: Industrial Visual Inspection documentado. Só então liberar Fase 4.
- [ ]  **Fase 4 — 3D Computer Vision e Perception Engineering:** geometria de câmera, calibração, stereo/depth, tracking, point clouds, LiDAR, visual odometry e sensor fusion. Entrega: Autonomous Machine Perception. Só então liberar Fase 5.
- [ ]  **Fase 5 — Robotics e Autonomous Systems:** C++, ROS 2, Gazebo/RViz, sensores, SLAM, localização e navegação. Entrega: Autonomous Mobile Robot simulado. Só então liberar Fase 6.
- [ ]  **Fase 6 — Especialização e Engenharia de Sistemas de Percepção:** 3D detection, sensor fusion, otimização, CUDA/ONNX/TensorRT, Edge AI, Jetson, VLM/VLA complementar e engenharia de software. Entrega: Autonomous Perception Platform.

**Regra:** saber explicar, implementar sem copiar integralmente, avaliar com métricas adequadas, analisar erros e documentar. Se algum critério não estiver atendido, planejar semanas extras antes de avançar.

## 🧪 3. Portfólio: entregas que devem existir no GitHub

| Projeto | Competências demonstradas | Resultado esperado |
| --- | --- | --- |
| Industrial Visual Inspection | OpenCV, CNN, YOLO, avaliação de modelos | Inspeção visual de peças/defeitos |
| Autonomous Machine Perception | Tracking, geometria de câmeras, depth/3D | Pipeline de percepção com visualização |
| Autonomous Mobile Robot | C++, ROS 2, SLAM, navegação | Robô simulado com percepção e localização |
| Autonomous Perception Platform | Integração, otimização e engenharia | Demonstração integrada e documentada |

**Padrão mínimo de cada repositório:** problema, dataset e licença, arquitetura, ambiente, como executar, métricas, exemplos visuais, limitações e próximos passos. Não apresentar projetos de estudo como experiência profissional em produção.

## ⏰ 4. Rotina de estudos — segunda a sexta, mínimo de 4 horas por dia

- **Carga mínima:** 4 horas líquidas por dia útil, de segunda a sexta (20h por semana).
- **Durante as férias, de 04/01 a 18/04/2027:** meta recomendada de 6 horas por dia útil (30h por semana), mantendo 4h como mínimo obrigatório.
- **Sábado e domingo:** descanso e tempo com a família. Não são dias de estudo e não há compensação de horas.
- **Distribuição das 4h essenciais:** 1h30 de aula/teoria, 1h de exercícios, 1h de implementação e 30min de revisão ativa.
- **Duas horas extras nas férias:** aprofundamento, matemática de apoio, laboratório ou projeto. Não usar esse tempo apenas para assistir mais aulas.
- **Fechamento semanal:** fazer a revisão, a miniavaliação e o planejamento na sexta-feira.
- **Controle:** registrar as horas líquidas de segunda a sexta e marcar as tarefas concluídas no cronograma diário acima.

O cronograma integrado de 104 semanas detalha o foco de cada semana útil. A carga horária não substitui os critérios de aprendizagem: se um assunto não estiver consolidado, ajustar o calendário em vez de avançar automaticamente.

## 🎓 5. Recursos gratuitos para estudar enquanto o PC não chega

**Ordem de idioma:** procurar primeiro opções gratuitas em português. Quando não houver material suficiente ou equivalente, usar inglês. A lista deve seguir essa prioridade nas próximas revisões.

A ideia neste intervalo é acumular fundamentos e materiais, sem transformar isso em uma segunda obrigação pesada.

- [Viam 103 — Introduction to Computer Vision](https://www.viam.com/education/viam-103): introdução a visão aplicada à robótica, calibração e percepção.
- [LTU — Introduction to the Application of Robotic Tools](https://www.ltu.se/en/education/skills-development-for-professionals/search-moocs/mooc-introduction-to-the-application-of-robotic-tools): introdução a ferramentas robóticas, sensores e visão.
- [OpenCV Bootcamp](https://opencv.org/university/free-opencv-course/): revisão prática de OpenCV.
- [University of Tübingen — Computer Vision](https://uni-tuebingen.de/en/180158): conteúdo universitário sobre visão, stereo e reconstrução.
- [Open-Source Robotics](https://osrobotics.org/osr/): material aberto de robótica.
- [Robotics Corner — Computer Vision I](https://www.roboticscorner.tech/interactive-courses/vision/index.html): lições interativas de visão computacional.

**Ordem sugerida para esse período:** OpenCV Bootcamp → Viam 103 → fundamentos de câmera pinhole e calibração → introdução a stereo/depth → explorar o material de Tübingen. Não é necessário concluir todos antes de começar a fase prática.

## 💻 6. Ambiente técnico e hardware

### Computador atual para os estudos

- CPU: AMD Ryzen 7 5700X.
- GPU: NVIDIA GeForce RTX 3060 12 GB VRAM.
- RAM inicial: 16 GB DDR4.
- Upgrade planejado: 32 GB em maio de 2027, usando o PLR.
- Armazenamento: SSDs reaproveitados.

### Estratégia para trabalhar com 12 GB de VRAM e 16 GB de RAM

- Começar com datasets e modelos menores.
- Usar transfer learning e batch sizes reduzidos.
- Monitorar RAM, VRAM e tempo de treinamento.
- Usar mixed precision quando compatível.
- Não tentar treinar modelos gigantes localmente; recorrer a ambientes em nuvem quando necessário.
- Manter datasets organizados e evitar duplicações desnecessárias.

### Ambiente de desenvolvimento sugerido

- Ubuntu 24.04 LTS como ambiente principal; Windows em dual boot se for conveniente.
- VS Code e Git.
- Python, PyTorch, CUDA e OpenCV.
- Open3D para visão 3D.
- C++ e CMake.
- ROS 2 Jazzy, Gazebo e RViz.
- Docker para ambientes reproduzíveis.

Validar versões compatíveis de driver NVIDIA, CUDA, PyTorch e ROS 2 no momento da instalação; não fixar versões antigas sem necessidade.

## 🧑‍💻 7. Como usar o Codex durante a jornada

Reservar o Codex principalmente para programação e prática, não para consumir créditos com a manutenção deste documento.

Usar como:

- Tutor: explicar conceitos antes de apresentar soluções.
- Revisor: analisar código, sugerir melhorias e explicar trade-offs.
- Parceiro de laboratório: ajudar a montar experimentos, testes e benchmarks.
- Orientador de projeto: dividir entregas em etapas pequenas e verificáveis.
- Apoio para dados de teste: gerar scripts, cenários sintéticos e recursos visuais quando apropriado.

**Regra de aprendizagem:** não aceitar código pronto sem compreender o que faz. Para cada implementação, registrar o problema, a hipótese, a solução, os resultados e o que ainda não está claro.

## 🔓 8. Critérios para avançar de fase

**A fase seguinte permanece bloqueada até todos os critérios abaixo estarem atendidos.** Marcar apenas o que foi realmente demonstrado, não apenas assistido.

- [ ]  Consigo explicar os conceitos essenciais da fase sem depender integralmente das anotações.
- [ ]  **Na Fase 1:** resolvo exercícios básicos/intermediários de álgebra, álgebra linear, cálculo, probabilidade, estatística e otimização; interpreto exemplos e identifico quando usar cada conceito. Não é necessário dominar os tópicos complementares ou adiados.
- [ ]  **Nas fases práticas:** consigo implementar um exemplo funcional sem copiar integralmente um tutorial e avaliar resultados com métricas adequadas ao problema.
- [ ]  Consigo explicar erros, limitações e decisões técnicas no nível correspondente à fase.
- [ ]  Quando a fase incluir um projeto, ele está documentado e reproduzível no GitHub. Na Fase 1, exercícios e notebooks de estudo são suficientes; não há projeto de portfólio.

## 📌 9. Próximas ações

### Enquanto aguarda o retorno aos estudos no PC novo

- [ ]  Guardar os cursos gratuitos e materiais indicados.
- [ ]  Assistir ao OpenCV Bootcamp.
- [ ]  Estudar geometria de câmera e calibração.
- [ ]  Explorar Viam 103.
- [ ]  Organizar a sequência de estudos e evitar acumular cursos sem praticar.

### Quando retomar com o PC

- [ ]  Configurar Ubuntu, driver NVIDIA, CUDA e PyTorch.
- [ ]  Validar GPU e ambiente com um treinamento pequeno.
- [ ]  Retomar a Fase 1 conforme o nível atual de matemática e ML.
- [ ]  Criar o repositório de estudos e registrar experimentos desde o início.

---

**Nota de posicionamento profissional:** este roadmap busca construir competências e evidências de trabalho para posições de entrada e intermediárias em áreas aplicadas. A experiência industrial e de software é um diferencial de contexto, mas não deve ser confundida com anos de experiência profissional em Computer Vision ou Robotics Perception.