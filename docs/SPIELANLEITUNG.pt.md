# Exo-Manager – Guia do jogo e documentação

[English](SPIELANLEITUNG.en.md) · [Deutsch](SPIELANLEITUNG.md) · [Français](SPIELANLEITUNG.fr.md) · [Español](SPIELANLEITUNG.es.md) · [Türkçe](SPIELANLEITUNG.tr.md) · [العربية](SPIELANLEITUNG.ar.md) · [Русский](SPIELANLEITUNG.ru.md) · [中文](SPIELANLEITUNG.zh.md) · [日本語](SPIELANLEITUNG.ja.md) · [Esperanto](SPIELANLEITUNG.eo.md) · [Klingon](SPIELANLEITUNG.tlh.md) · [Italiano](SPIELANLEITUNG.it.md) · [Українська](SPIELANLEITUNG.uk.md) · [Ελληνικά](SPIELANLEITUNG.el.md) · [Latina](SPIELANLEITUNG.la.md) · [Kiswahili](SPIELANLEITUNG.sw.md) · [हिन्दी](SPIELANLEITUNG.hi.md) · [Hausa](SPIELANLEITUNG.ha.md) · [አማርኛ](SPIELANLEITUNG.am.md) · **Português** · [Tok Pisin](SPIELANLEITUNG.tpi.md) · [Vosa Vakaviti](SPIELANLEITUNG.fj.md) · [Gagana Samoa](SPIELANLEITUNG.sm.md) · [Te Reo Māori](SPIELANLEITUNG.mi.md) · [Bahasa Indonesia](SPIELANLEITUNG.id.md) · [বাংলা](SPIELANLEITUNG.bn.md) · [עברית](SPIELANLEITUNG.he.md) · [Svenska](SPIELANLEITUNG.sv.md) · [Suomi](SPIELANLEITUNG.fi.md) · [Polski](SPIELANLEITUNG.pl.md) · [Dansk](SPIELANLEITUNG.da.md) · [Nederlands](SPIELANLEITUNG.nl.md) · [Eesti](SPIELANLEITUNG.et.md) · [Latviešu](SPIELANLEITUNG.lv.md) · [Lietuvių](SPIELANLEITUNG.lt.md) · [Malti](SPIELANLEITUNG.mt.md) · [Slovenčina](SPIELANLEITUNG.sk.md) · [Slovenščina](SPIELANLEITUNG.sl.md) · [Čeština](SPIELANLEITUNG.cs.md) · [Magyar](SPIELANLEITUNG.hu.md) · [Български](SPIELANLEITUNG.bg.md) · [Gaeilge](SPIELANLEITUNG.ga.md) · [Română](SPIELANLEITUNG.ro.md) · [Hrvatski](SPIELANLEITUNG.hr.md)

Este guia descreve como jogar Exo-Manager, que regras se aplicam e como a interface está organizada.

![Imagem de capa: uma colónia noturna em Kepler-442 b](../images/titelbild.jpg)

## 1. Objetivo do jogo

Diriges uma colónia num planeta alienígena. A lutar contra a fome, a falta de água, a falta de oxigénio, a falta de energia, as doenças e os animais selvagens, o teu povoado cresce ronda após ronda.

- **Campanha:** três missões que se desbloqueiam uma após outra.
  - **Aterragem** (tutorial): objetivo de 60 habitantes, uma breve introdução ao terreno, aos depósitos e às ligações.
  - **Rutura:** objetivo de 75 habitantes, começa com edifícios preparados e uma vedação.
  - **Resistência:** objetivo de 90 habitantes, uma colónia grande em condições duras.
- **Jogo livre:** sandbox sem objetivo de missão. A partir de 100 habitantes o objetivo conta como alcançado, mas podes continuar a construir.
- **Multijogador:** 2–4 jogadores num planeta partilhado. O número de rondas vem do modo de jogo (Rápido 8, Padrão 16, Difícil 24) Depois jogam juntos e não há um único vencedor.

Uma missão ganha-se assim que a população-alvo é alcançada. Perde-se quando já não há nenhum habitante vivo.

## 2. Página inicial

A tela inicial abre com um pequeno “Bem-vindo”. Em seguida, escolha seu idioma com os botões de idioma (English, Deutsch, Français, Español, Türkçe, العربية, Русский, 中文, 日本語, Esperanto, Klingon, Italiano, Українська, Ελληνικά, Latina, Kiswahili, हिन्दी, Hausa, አማርኛ, Português, Tok Pisin, Vosa Vakaviti, Gagana Samoa, Te Reo Māori, Bahasa Indonesia, বাংলা, עברית, Svenska, Suomi, Polski, Dansk, Nederlands, Eesti, Latviešu, Lietuvių, Malti, Slovenčina, Slovenščina, Čeština, Magyar, Български, Gaeilge, Română, Hrvatski). Com o árabe e o hebraico, a interface funciona da direita para a esquerda. Se o navegador não informar nenhum idioma suportado, o inglês será selecionado por padrão.

Depois escolhes uma de três opções:

- **Novo jogo individual:** abre a configuração de uma nova colónia. Aí defines o teu nome e o nome da colónia, escolhes um planeta e um modo de jogo para o jogo livre, e começas a campanha ou o jogo livre. Sem conta, aparece primeiro o início de sessão ou a criação de conta.
- **Continuar jogo individual:** abre os teus jogos guardados com a gravação automática e até 10 espaços de gravação próprios por conta. O jogo guarda-se automaticamente após quase todas as ações. Com «Guardar» crias o teu próprio espaço. Sem conta, aparece primeiro o início de sessão.
- **Modo multijogador:** abre a página do multijogador. Aí crias uma sala ou entras com um código de sala. O anfitrião escolhe o modo de jogo ao criar a sala. No site publicado, o multijogador funciona sem servidor próprio; localmente precisas de `node server.js`.

Mais informações:

- **Contas:** cria uma conta ou inicia sessão com nome de utilizador e código. O código é mostrado uma vez e funciona como palavra-passe. Guarda-o bem. As contas e os jogos guardados existem apenas no navegador (localStorage). Se apagares os dados do navegador, desaparecem. O multijogador não precisa de conta.
- **Campanha:** lista de missões com progresso. Uma missão só desbloqueia depois de a anterior ser ganha.
- **Modo de jogo:** no jogo livre e no multijogador escolhes Rápido, Padrão ou Difícil. O modo define os recursos iniciais e o consumo, e no multijogador também o número de rondas; a campanha tem valores fixos.
- **Guia na página inicial:** o botão «Ler o guia do jogo» entre a escolha de idioma e as três opções de jogo abre o guia no idioma escolhido sem iniciar um jogo.
- **Guia no jogo:** o botão «Guia» no topo do cabeçalho abre o guia do jogo no idioma escolhido sem sair do jogo. Fecha-o com «Fechar», `Esc` ou um clique ao lado.
- **Idioma:** a página inicial mostra 44 botões de idioma; com o árabe e o hebraico, a interface funciona da direita para a esquerda. No jogo mudas o idioma no canto superior direito. «Voltar» leva-te de qualquer subjanela de volta à página inicial.

## 3. Os planetas

Cada planeta tem o seu próprio terreno, os seus próprios depósitos e a sua própria fonte de água.

| Planeta | Atmosfera | Água | Animais | Particularidades |
| --- | --- | --- | --- | --- |
| Kepler-442 b | fina, com oxigénio | gelo | sim | as turbinas eólicas funcionam, é precisa vedação, depósitos equilibrados |
| Gaia-7 | respirável | lagoas | sim | bombas de lagoa nas células de lagoa, depósitos um pouco mais ricos, menos crateras |
| Erebus-9 | densa, sem oxigénio | poços profundos | não | bombas de poço profundo, muitas crateras, ricos depósitos de minério, não é precisa vedação |
| Nyx-4 | nenhuma | gelo | não | turbinas eólicas bloqueadas, a energia vem só da base e dos painéis solares, ricos depósitos de silício, não é precisa vedação |

Tipos de terreno: **rocha**, **regolito**, **areia**, **cratera** e, em Gaia-7, **lagoa**. As crateras estão sempre bloqueadas. Os depósitos são **minério**, **silício** e **gelo** (só em planetas de gelo). Só se pode construir uma vez em cada depósito; o número de depósitos no mapa é limitado.

## 4. Controlos

- **Rato ou dedo:** na barra de construção escolhe uma categoria, depois clica numa carta de edifício e depois numa célula do mapa. Clicar num edifício existente abre a informação do edifício.
- **Cancelar:** `Esc` ou outro clique na mesma carta de edifício.
- **Teclas de atalho:** `1` a `6` selecionam as cartas de edifício da categoria aberta. `N` inicia a ronda seguinte.
- **Mapa com o teclado:** prime `Tab` para focar o mapa, usa as setas para mover o cursor e `Enter` ou `Espaço` para construir ou selecionar a célula. Prime `M` ou usa o botão «Ir para o mapa» para voltares ao mapa a partir de qualquer sítio.
- **Leitor de ecrã e foco:** `Tab` alcança todos os botões, campos e o mapa; o primeiro foco é «Saltar para o conteúdo principal». Contornos de foco visíveis mostram a posição atual. Barras de progresso, mensagens de estado e a célula sob o cursor do mapa estão etiquetadas para leitores de ecrã. Quando o mapa recebe foco e em cada movimento do cursor, a célula é lida através de um anúncio separado. O planeta e as categorias de edifícios podem ser mudados com as setas.
- **Telemóvel:** em ecrãs estreitos a barra de construção fica diretamente por baixo do mapa; o balanço e a barra lateral vêm a seguir. O texto e os botões são maiores para melhor legibilidade e controlo ao toque. No tutorial (missão Aterragem), o assistente do tutorial fica em ecrãs estreitos diretamente por baixo do mapa, entre o mapa e a barra de construção; em ecrãs grandes permanece na barra lateral.
- As teclas de atalho só funcionam durante um jogo em curso e não enquanto escreves num campo de texto.
- **Zoom e deslocamento do mapa:** O mapa tem 22 × 18 células; a 100 % vês 16 × 12 células e tens de te deslocar pelo mapa. Usa a roda do mouse, um gesto de pinça ou as teclas `+` e `−` para ampliar e reduzir o mapa (até 300 %). Arrasta o mapa com o botão esquerdo, direito ou do meio do mouse (ou com um dedo) para mover a vista, também a 100 %. Os botões de seta transparentes no topo, em baixo, à esquerda e à direita da borda do mapa movem o mapa uma célula cada. Os botões no canto inferior direito do mapa mostram o zoom e redefinem-no para 100 % com um clique (tecla `0`).

## 5. Sequência de uma ronda

Uma ronda corre numa ordem fixa assim que primes «Próxima ronda» ou escreves `N`:

1. Os edifícios produzem e consomem matérias-primas, energia e água.
2. A comida e o oxigénio são consumidos; as faltas baixam a satisfação e a saúde. Os medicamentos só são consumidos durante infeções.
3. Podem acontecer eventos (ataques de animais, infeções, golpes de sorte).
4. Nascimentos e maioridade: as crianças tornam-se adultas ao fim de 3 rondas e depois formam famílias.
5. Manutenção: cada edifício paga 1 metal a cada duas rondas, de forma escalonada: metade dos edifícios paga nesta ronda, a outra metade na seguinte. Sem metal, o edifício desgasta-se e fica em ruínas a 0 %.
6. A ronda aumenta em um.

A **previsão** e o **balanço** à direita mostram o que vai acontecer antes da ronda. A linha de dicas por baixo do mapa explica erros e consequências.

## 6. Matérias-primas e indicadores

**Modos de jogo (jogo livre e multijogador):** o modo escala os recursos iniciais e o consumo por pessoa. O número de rondas aplica-se apenas no multijogador; o jogo livre não tem limite de rondas. A campanha usa valores fixos.

| Modo | Rondas (multijogador) | Recursos iniciais | Consumo por pessoa |
| --- | --- | --- | --- |
| Rápido | 8 | ×1,5 (270 O₂, 390 comida, 360 água, 120 energia, 90 metal, 12 semicondutores) | ×1,0 |
| Padrão | 16 | ×1,0 (180 O₂, 260 comida, 240 água, 80 energia, 60 metal, 8 semicondutores) | ×0,6 |
| Difícil | 24 | ×0,8 (144 O₂, 208 comida, 192 água, 64 energia, 48 metal, 6 semicondutores) | ×0,6 |

O fator de recursos iniciais aplica-se também a medicamentos, minério, silício e gelo (Padrão: 4 / 2 / 2 / 2). O consumo por pessoa aplica-se a comida, água e oxigénio e é arredondado para cima; a manutenção dos edifícios e o consumo dos habitats ficam iguais. A campanha usa ×1,0.

- **O₂ (oxigénio):** cada habitante respira 1 O₂ por ronda (vezes o fator do modo), e cada habitat precisa de mais 1 O₂. Se a reserva chegar a 0, morre um habitante.
- **Comida:** os adultos comem 2, as crianças 1 comida por ronda (vezes o fator do modo). Uma falta baixa a satisfação e a saúde.
- **Água:** os adultos precisam de 2, as crianças de 1 água por ronda (vezes o fator do modo). A água só chega aos habitantes na base e nos habitats ligados. Cada habitat precisa de 1 água, e as estufas e clínicas também consomem água. Se a água não chegar, as pessoas são abastecidas primeiro, depois as habitações, depois as estufas e clínicas.
- **Energia:** a base fornece 20 energia por ronda. Durante uma falta de energia, as instalações funcionam a meia potência.
- **Medicamentos e saúde:** a clínica produz medicamentos e aumenta a saúde. Os medicamentos protegem contra infeções.
- **Minério, silício, gelo:** extraídos nas minas e no extrator de gelo e processados na fundição, na fábrica de semicondutores e na estação de água.
- **Metal e semicondutores:** material de construção para quase todos os edifícios e para reparações.
- **Águas residuais e resíduos:** as águas residuais vêm das pessoas e das habitações, os resíduos vêm das pessoas e das instalações em funcionamento. Demasiadas águas residuais aumentam o risco de infeção, demasiados resíduos baixam a higiene.

## 7. Edifícios

Os edifícios desbloqueiam-se a jogar: no início só está livre o habitat de oxigénio (mais as casas de ligação). A primeira construção desbloqueia os edifícios seguintes; uma ruína não volta a bloquear. Habitat de Oxigénio → Habitat, Estufa, Vedação de Segurança, Painel Solar, Estação de Água, Extrator de Gelo/Bomba de Poço Profundo/Bomba de Lagoa; Painel Solar → Turbina Eólica; Habitat → Mina de Minério; Mina de Minério → Pedreira de Silício, Fundição; Pedreira de Silício + Fundição → Fábrica de Semicondutores; Habitat + Estufa → Clínica e Laboratório; Estação de Água + Habitat → Estação de Águas Residuais; Estufa + Estação de Água → Estação de Reciclagem; Fábrica de Semicondutores + Clínica e Laboratório → Laboratório de investigação.

Todos os edifícios precisam de uma ligação à base, exceto a própria base. Edifícios diretamente ao lado da base ou de um edifício ligado ficam ligados automaticamente. Para espaços vazios colocas **células de ligação** (2 metal). Uma célula de ligação transporta estrada, cabo elétrico e conduta de água em conjunto. Os edifícios transmitem a ligação. Os edifícios nunca são demolidos; a 0 % de condição são ruínas e podem ser reparados.

Os valores aplicam-se por ronda. «Falta» significa falta de energia (meia potência).

| Edifício | Custo | Trabalhadores | Efeito | Consumo | Terreno |
| --- | --- | --- | --- | --- | --- |
| Habitat | 6 metal, 1 semicondutor | 0 | +15 energia, +10 habitação, +2 satisfação | 1 O₂, 1 água | rocha, regolito |
| Habitat de Oxigénio | 6 metal, 2 semicondutores | 2 | +40 O₂ (falta: +20) | 6 energia | rocha |
| Estufa | 5 metal, 1 semicondutor | 2 | +40 comida, +3 O₂ (falta: +20, +0) | 10 água, 6 energia | regolito, areia |
| Clínica e Laboratório | 8 metal, 2 semicondutores | 2 | +2 medicamentos, +3 saúde (falta: +0) | 4 água, 4 energia | rocha, regolito |
| Painel Solar | 4 metal, 2 semicondutores | 1 | +25 energia | – | areia, regolito |
| Turbina Eólica | 5 metal, 1 semicondutor | 1 | +20 energia (só com atmosfera) | – | rocha, regolito |
| Mina de Minério | 6 metal | 2 | +8 minério (falta: +4) | 6 energia | rocha, regolito com minério |
| Pedreira de Silício | 6 metal | 2 | +3 silício (falta: +2) | 6 energia | areia, regolito com silício |
| Extrator de Gelo | 5 metal | 2 | +4 gelo (falta: +2) | 6 energia | rocha, regolito com gelo |
| Fundição | 6 metal | 2 | até 5 ciclos: 4 minério → 6 metal (falta: 2 minério → 3 metal) | 6 energia | rocha, regolito |
| Fábrica de Semicondutores | 8 metal | 2 | até 5 ciclos: 4 silício → 1 semicondutor | 6 energia | rocha, regolito |
| Estação de Água | 6 metal, 1 semicondutor | 2 | até 5 ciclos: +20 água por ciclo (falta: +10); gelo: 2 gelo por ciclo; planetas líquidos: 1 ciclo por bomba | 6 energia | rocha, regolito |
| Bomba de Poço Profundo | 5 metal | 2 | fornece 1 ciclo de água bruta para uma Estação de Água | 6 energia | rocha, regolito, areia (Erebus-9) |
| Bomba de Lagoa | 5 metal | 2 | fornece 1 ciclo de água bruta para uma Estação de Água | 6 energia | só célula de lagoa (Gaia-7) |
| Estação de Águas Residuais | 8 metal, 1 semicondutor | 2 | limpa 120 águas residuais → 80 água (falta: 60 → 40) | 6 energia | rocha |
| Estação de Reciclagem | 8 metal, 1 semicondutor | 2 | limpa 60 resíduos → 2 metal (falta: 30 resíduos → 0 metal) | 6 energia | rocha, regolito |
| Ligação | 2 metal | 0 | estrada, cabo e conduta numa célula | – | sem cratera, sem lagoa |
| Vedação de Segurança | 4 metal | 0 | fecha a colónia com células de vedação, edifícios e margem do campo | – | célula livre (sem cratera, sem lagoa) ou edifício (também numa lagoa) |

Manutenção: cada edifício operacional paga 1 metal a cada duas rondas. Sem metal, o desgaste aumenta. A reparação custa 1 metal por cada 20 % iniciados de condição em falta, no máximo 5 metal.

### Regras da vedação

- As células de vedação ligam-se às células de vedação vizinhas e aos edifícios.
- É permitida uma vedação num edifício e um edifício numa célula de vedação. Ambos contam como parede.
- Uma vedação que termina na margem do campo fecha aí.
- A colónia está segura quando a base e todos os edifícios ficam dentro de uma área fechada e ainda há terreno livre fora. Uma única vedação num canto não fecha nada.
- Nos planetas sem animais (Erebus-9, Nyx-4) não é precisa vedação.

## 8. População e trabalhadores

- **Habitação:** a base oferece 50 lugares, cada habitat +10. O indicador mostra a ocupação e a higiene. 80–100 % da capacidade abastecida contam como ótimo e dão satisfação. Acima disso há sobrelotação e baixa a satisfação, a saúde e a higiene.
- **Água e habitação:** um habitat sem ligação não conta como abastecido. A procura de água dos habitantes depende das pessoas abastecidas.
- **Crianças, idade e nascimentos:** os adultos envelhecem 1 por ronda e morrem de velhice ao fim de 30 rondas (a população inicial está distribuída por igual). Os nascimentos continuam mesmo sem habitação livre e causam sobrelotação: isso custa satisfação, saúde e higiene. Uma política como o Controlo da natalidade ajuda contra a superpopulação. As crianças tornam-se adultas ao fim de 3 rondas.
- **Trabalhadores:** cada edifício precisa de trabalhadores (ver tabela). Se os adultos não chegarem para todos os postos, todas as instalações funcionam proporcionalmente mais fracas (eficiência = adultos ÷ postos). A informação do edifício mostra o rendimento real e a percentagem.
- **Resíduos e higiene:** as pessoas e as instalações em funcionamento produzem resíduos. A estação de reciclagem limpa-os. Acima de 100 resíduos, a higiene cai; com muito resíduos, a saúde também cai.

## 9. Políticas

Escolhes uma política em qualquer momento. Aplica-se de imediato à ronda seguinte.

| Política | Efeito |
| --- | --- |
| Equilibrado | Sem vantagens nem desvantagens |
| Abastecimento | +2 comida, +2 água, +1 O₂ por ronda |
| Expansão | +25 % minério, silício, gelo, metal e semicondutores (arredondado para cima) |
| Segurança | +2 saúde, ataques de animais 2 níveis mais fracos, infeções precisam de menos 1 medicamento (pelo menos 1) |
| Família | +50 % progresso de natalidade, +1 satisfação por ronda |
| Segregação de Género | −50 % progresso de natalidade, −2 satisfação por ronda (contrapartida de Família) |
| Controlo da natalidade | −75 % nascimentos · −3 satisfação |
| Quarentena | −55 % de produção, −4 satisfação; trava pandemias e encurta surtos |

## 10. Eventos

Nos planetas com animais, os animais podem atacar. Uma vedação fechada mantém-nos de fora. As infeções custam medicamentos e saúde; as clínicas e a higiene ajudam. As missões têm eventos fixos em certas rondas; a previsão mostra o que ameaça na ronda atual.

Pequenas histórias podem atingir a colónia a qualquer momento: um acidente de trabalho, um jogo perigoso, um assassino, um edifício que explode ou uma fuga de oxigénio. Algumas matam habitantes. A política Segurança reduz o risco de incidentes e os guardas apanham um assassino. Uma pandemia rebenta sem vacina e dura várias rondas. Sem isolamento, mata habitantes em cada ronda. A política Quarentena trava a propagação, encurta o surto e reduz as mortes a uma fração – mas todas as instalações trabalham então apenas a 45 % da produção (−55 % de produtividade) e a satisfação desce 4 por ronda. Os nascimentos ficam em pausa durante uma pandemia.

Um impacto de cometa escurece o céu durante 3 rondas: os painéis solares não produzem eletricidade e só as turbinas eólicas e os habitats continuam a alimentar a colónia (em planetas sem atmosfera, só a base e os habitats). Um terramoto danifica muitos edifícios de uma vez; alguns ficam em ruínas e têm de ser reparados. A política Segurança reduz o risco de ambos.

Os golpes de sorte são eventos positivos, o contraponto dos incidentes. Há no máximo um golpe de sorte por ronda, e nunca na mesma ronda de um incidente, um ataque de animais, uma infeção ou uma pandemia. Um cargueiro da Terra traz comida, água e doces – a satisfação sobe. Uma bênção da colheita traz mais comida. Uma chuva de meteoros fornece metal e semicondutores. Um boom de casamentos faz subir a satisfação e o progresso dos nascimentos. Um festival espontâneo faz subir a satisfação e custa alguma comida. Uma equipa médica da Terra traz medicamentos e melhora a saúde. O painel de ameaças mostra a probabilidade numa entrada própria; no tutorial não há golpes de sorte.

## 11. Multijogador

1. Abre o site publicado <https://exo-manager.freebuff.site>. O servidor de multijogador já vem incluído. Localmente, inicia-o com `node server.js` e abre o jogo através do endereço do servidor (p. ex. `http://localhost:3000`).
2. Na página inicial, em «Multijogador», introduz o teu nome, escolhe o planeta, o número de jogadores (2–4) e o modo de jogo e prime «Criar sala». Recebes um código de sala de 5 caracteres.
3. Os outros jogadores entram com o código da sala.
4. O anfitrião inicia o jogo.

Regras no multijogador:

- Todos jogam no mesmo planeta. Cada célula e cada depósito só podem ser usados por um jogador. Os depósitos têm uma reserva partilhada e são explorados por todos os jogadores em conjunto.
- Cada jogador tem a sua própria base e o seu próprio estado de jogo. Construis na tua zona; o servidor verifica cada ação.
- **Negociação:** oferece matérias-primas ou aceita uma oferta. São possíveis até 5 ofertas abertas por jogador. Trocas justas dão +3 de satisfação aos dois lados; ofertas unilaterais custam 5 de satisfação a quem as faz.
- **Rondas:** quando terminares, prime «Pronto para a próxima ronda». A ronda começa assim que todos estiverem prontos. Um jogador que não dê sinal de vida durante mais de 15 segundos (p. ex. porque o navegador foi fechado) conta como pronto e não bloqueia a ronda. Se todos os jogadores estiverem ausentes, nenhuma ronda continua.
- O número de rondas vem do modo de jogo: Rápido 8, Padrão 16, Difícil 24. Após a última rodada, as colónias são avaliadas em conjunto; não há um único vencedor.
- Não é precisa conta: o multijogador recorda o teu lugar no navegador. Após recarregar (F5) voltas automaticamente à mesma sala e ao teu lugar enquanto o jogo estiver a decorrer.
- **Ligação da sessão:** no lobby e durante o jogo, «Copiar ligação da sessão» copia uma ligação que contém o código da sala e o teu acesso pessoal. Abre-a no mesmo navegador ou noutro (p. ex. outro separador ou dispositivo) para continuares como o mesmo jogador. O acesso fica no fragmento do URL depois do `#` e não é enviado ao servidor como parte do endereço; o jogo envia-o apenas no cabeçalho `Authorization` ou no corpo do pedido. Não partilhes a ligação com outros jogadores, senão eles tomam o teu lugar.

## 12. Guardar e contas

- O jogo guarda-se automaticamente no navegador após cada ação.
- Com «Guardar» crias também o teu próprio jogo guardado (até 10).
- As contas estão ligadas localmente ao navegador: nome de utilizador e código de 8 caracteres (formato `XXXX-XXXX`). O código é tratado como palavra-passe e mostrado apenas uma vez.
- As salas e os estados de jogo do multijogador são guardados no servidor (localmente na pasta `data/`, no site na base de dados D1); o navegador só recorda o teu lugar e a tua sessão.

## 13. Dicas para o início

1. Constrói primeiro um habitat para mais habitação e satisfação.
2. Fornece energia (painel solar ou turbina eólica) e uma fonte de água com uma estação de água.
3. Constrói uma estufa para comida e um habitat de oxigénio antes de as reservas baixarem.
4. Liga os edifícios em cadeia ou coloca-os diretamente lado a lado.
5. Guarda metal para manutenção e reparações.
6. Nos planetas com animais, constrói uma vedação fechada em volta da base e de todos os edifícios antes dos primeiros ataques de animais.
7. Verifica a previsão e a linha de dicas antes de cada ronda.

## 14. Estrutura técnica (para programadores)

- `js/logic.js` contém as regras e os cálculos e também corre em Node (para servidor e testes).
- `js/render.js` desenha o mapa. As animações lentas correm através de um temporizador em vez de em cada fotograma.
- `js/main.js` liga a interface, a entrada, o estado do jogo e o multijogador.
- `server.js` usa apenas módulos nativos do Node (`http`, `fs`, `path`, `crypto`, `zlib`) e entrega cabeçalhos de segurança, incluindo Content Security Policy. Destina-se a jogo local e testes.
- `worker.js` leva o mesmo jogo e a mesma API de multijogador para Freebuff Sites (Cloudflare Worker). As salas são guardadas aí na base de dados D1 `DB`.
- Pontos finais do multijogador: `/api/mp/ping`, `/api/mp/rooms`, `/api/mp/rooms/<CODE>/join|start|action|leave|state|events`. As mensagens para atualizações em direto correm via Server-Sent Events (stream), o token vai no cabeçalho `Authorization`.
- Localização dos dados locais do multijogador: `data/multiplayer.json` (alterável via `EXO_DATA_DIR`).
- `scripts/build.js` junta os scripts de `js/` sem dependências em `js/app.bundle.js`. Os pacotes de idioma em `js/lang/` não são juntos no bundle; são carregados um a um no arranque e ao mudar de idioma. Depois de qualquer alteração a scripts ou textos, executar `node scripts/build.js`.
- O guia no jogo e o botão «Ler o guia do jogo» na página inicial (entre a escolha de idioma e as opções de jogo) carregam os ficheiros Markdown de `docs/` (no site em `/docs/`); um pequeno renderizador em `js/main.js` transforma-os em HTML seguro.
- Versionagem: `VERSION`, `CHANGELOG.md` e etiquetas Git `vMAJOR.MINOR.PATCH` (ver README).

## 15. Licença

Exo-Manager – Copyright © 2026 Digiseb. Software livre sob a GNU General Public License, versão 3 (`GPL-3.0-only`). Ver [`LICENSE`](../LICENSE).
