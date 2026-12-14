## 0.2.69 — cores de variação

O widget Ativos usa #F7114E para variação negativa e #A4FC00 para positiva. A cor acompanha o percentual, a curva e a cápsula do preço. Zero segue amarelo e indisponível, cinza. As cotações e a ordenação não mudaram.

## 2026-11-26 — Recuperação do coletor econômico

- Corrige o início do histórico de Diesel S10 com dados oficiais e preserva a rejeição de séries desatualizadas em falhas parciais.
- Isola o teste de Brent spot dos dados publicados, sem alterar a regra de atualidade.
- 23 testes Python e validação econômica JS passaram. Dados publicados, interface e Brent futuro não foram alterados.

## 0.2.68 — quatro ativos ordenados pela variação

Ibovespa, Dow Jones, Dólar e Brent futuro continuam no widget. A ordem agora vai da maior para a menor variação percentual com sinal nas últimas 24 horas negociadas. Empates exatos mantêm a ordem original; sem variação válida, o ativo fica no fim e não vira zero. Cotações, janelas, cores, gráficos e recuperação permanecem inalterados.

## 0.2.65 — Brent escolhido individualmente

- Aplica imagem enviada por Marcos: barril cinza/gota amarela no círculo coral, sem redesenhar. Exclui apenas margem clara externa ao círculo e ajusta proporcionalmente, sem borda adicional.
- Contém os novos Dow e Ibovespa 0.2.64; USD/BRL, Dow e Ibovespa preservados byte a byte nesta etapa. Layout e dados intactos. iPhone físico não verificado.

## 0.2.64 — Dow Jones e Ibovespa escolhidos individualmente

- Substitui Dow Jones e Ibovespa pelas imagens enviadas por Marcos: símbolo Dow branco/ciano e B3 branco/azul. Imagem fonte mantida integralmente; exportação proporcional com máscara circular, sem borda.
- USD/BRL e Brent preservados byte a byte. Layout e dados intactos. Verificação visual e testes locais; iPhone físico não verificado.

## 0.2.63 — USD/BRL escolhido individualmente

- Substitui somente USD/BRL pela imagem enviada e escolhida por Marcos: bandeiras EUA à esquerda e Brasil à direita.
- Preserva proporção 354x351 e transparência. Sem fundo branco adicional, contorno ou redesenho. Demais três ícones preservados byte a byte; layout e dados intactos.
- Verificação visual da exportação e testes locais; iPhone físico ainda não verificado.

## 0.2.62 — Imagens prontas aprovadas

- Aplicada aprovação “Ok. Implante elas”: B3, Dow Jones, barril de petróleo e câmbio Google Material. Fontes, licenças e limites de marcas registrados em artwork/ready-made-icons/SOURCES.md.
- Fundo circular branco sem contorno para contraste; transparência externa; logotipos originais proporcionais. Câmbio usa SVG real, sem o quadriculado da prévia JPEG. Sem desenho de novos símbolos.
- Preserva layout, fontes e dados. Marcas B3/Dow são referências institucionais, não logos oficiais dos índices; detalhes textuais ficam pequenos no slot de 26pt. Renderização física no iPhone não verificada.

## 0.2.61 — Ícones simples e circulares

- Substitui as quatro imagens detalhadas por pictogramas originais: índices com gráfico, dólar com símbolo monetário e Brent com gota. Mesma silhueta circular sem borda, traço branco interno, peso e margem; cores distinguem os ativos.
- Gerador reproduzível e fontes SVG em artwork/simple-icons; PNGs transparentes incorporados em 156px para o slot de 26pt. Exportações individuais 624px entregues na Library.
- Preserva nomes, geometria, dados, fontes e atualização. Teste automatizado confere dimensões, transparência, prioridade e renderização estrutural em sete tamanhos; inspeção visual do conjunto. iPhone físico não verificado.

## 0.2.60 — Nome do ativo em uma linha

- Permite ajuste nativo da fonte do nome até 50% antes de truncar nomes extraordinariamente longos; normaliza quebras de linha. Preserva coluna, ícones, preços e dados.
- Regressões cobrem nomes longos e quebras em small/medium/large. Renderização física no iPhone ainda não verificada.

## 0.2.59

- Fixa a proporção 1:1 / fit dos ícones para impedir alongamento independente dos eixos.
- Preserva os quatro PNGs aprovados e o slot quadrado existente.
- Inclui regressão de proporção dos ícones na suíte principal, em sete tamanhos de widget.
- Validação nativa no iPhone não executada.

## 0.2.56 — Fundo acompanha a curva

A captura nativa de Marcos mostrou o fundo vermelho quase invisível no Brent. A opacidade anterior dependia da altura absoluta no quadro; curvas próximas à base recebiam quase zero alpha. Agora o degradê parte da própria curva, igual para verde/vermelho, sem unir lacunas. Áreas aninhadas evitam costuras subpixel. Dados, cache, logs, textos e cápsulas preservados.

## 0.2.55 — Remoção da legenda temporal

Pedido de Marcos: remover apenas a legenda ≈24h/data abaixo do gráfico. Preservados gráfico, cobertura temporal na acessibilidade, horários das cotações, cápsulas e demais funções.

## 0.2.54 — contorno das cápsulas e duas linhas proporcionais

- Corrige o preenchimento diagonal observado no iPhone na .53: o fundo agora usa um contorno fechado com segmentos explícitos, sem depender da composição de arcos elípticos do Canvas nativo.
- Nomes e preços ocupam a metade superior dos ícones; sigla/data e variação ocupam a metade inferior. Faixas de 13 pt para ícones de 26 pt, com topo/base alinhados. Só o preço tem fundo colorido.
- Aumenta a fonte nominal dos nomes e da segunda linha para 10,5 pt. Nomes longos usam reticências na coluna existente; sigla/data e variação ajustam proporcionalmente para preservar conteúdo.
- Mantém largura de cápsula, cores, motor, fontes de dados, cache e diagnóstico privado. [Validação](VALIDACAO-0.2.54.md). A correção ainda precisa de confirmação visual no iPhone.

## 0.2.53 — cápsulas nas cotações

- Cada cotação recebe uma cápsula sólida de 36 × 13 pt, com metade da altura dos ícones de 26 pt, topo alinhado e largura igual em todos os ativos. A escala do widget preserva essas proporções.
- Cápsula e gráfico usam a mesma cor de alta, baixa ou movimento neutro. O preço fica centralizado em negrito, com margens internas e texto escuro para contraste; variação, nomes, ícones e curvas mantêm suas posições.
- Motor `2026.11.11.101`, fontes, valores, cache e logs técnicos privados da .52 permanecem sem alteração. Sem mudança no Worker ou nas credenciais.
- [Validação e limites](VALIDACAO-0.2.53.md): suíte completa, 18 módulos e prévias do JSX/Canvas aprovados. Renderização nativa no iPhone ainda não verificada.

## 0.2.52 — logs técnicos privados do processamento

- Integra fila e envio de diagnóstico ao serviço privado existente, no mesmo caminho `/v1/market`. Reutiliza somente o token já configurado no Keychain; não cria, exporta ou modifica credenciais.
- Registra etapas, ativo, código técnico, HTTP, cache, contagens e horários. Não envia preços, preferências, corpos HTTP, URLs, mensagens livres ou segredos. Histórico privado separado do cache de mercado, limitado a 64 lotes e sete dias.
- Tela do app informa o estado do envio. A fila local suporta 32 eventos/24h, tenta no máximo a cada cinco minutos e permanece em falhas. O widget conclui a tentativa limitada a 1,2s antes de apresentar a interface, pois a apresentação pode encerrar o contexto nativo.
- Motor `2026.11.11.101` mantém a correção do relógio e acrescenta somente a distinção interna entre resposta nova, cache TTL e fallback. Layout do widget, fontes, valores e dados econômicos preservados.
- [Validação e limites](VALIDACAO-0.2.52.md). O envio real do iPhone permanece pendente até atualizar e executar a versão; teste sintético ou consulta administrativa não prova entrega nativa.

## 0.2.51 — relógio da fonte para dólar e Dow

- Corrige rejeição de cotações válidas quando o relógio local está alguns segundos atrás do servidor. Usa o HTTP Date da mesma resposta Yahoo validada, sem alterar o relógio do aparelho. Cotações posteriores à própria fonte continuam rejeitadas.
- Preserva a referência de relógio no filtro da curva e cache; preço, base percentual, instrumentos, fontes, layout e dados econômicos permanecem iguais. Motor `2026.11.11.100`.
- Preparo isolado de diagnóstico remoto em `scripts/remote-diagnostics`: sanitização, fila/cliente e handler privado com testes. **Sem envio ativo ou acesso remoto implantado**; depende da conexão do executor que administra o Worker e da configuração de acesso aplicável.
- [Validação e limites](VALIDACAO-0.2.51.md). Testes locais não substituem confirmação no iPhone.

## 0.2.50 — textos maiores e alinhados aos ícones

- Após a confirmação do usuário de que dados e gráficos funcionam, altera somente apresentação: nomes IBOVESPA, DOW JONES, DÓLAR e BRENT em caixa alta e negrito; cotações maiores; código/horário e variação na mesma fonte inferior.
- Nomes e preços alinhados ao topo dos círculos, código e variação à base, com o mesmo intervalo entre as duas linhas. Gráficos ocupam a altura dos ícones. Coluna de preço maior evita reduzir excessivamente os números; ícones permanecem circulares em todos os tamanhos.
- Motor `2026.11.09.99`, fontes, valores, cache, 24 horas cotadas e diagnóstico preservados. BRENT é apenas o rótulo curto; detalhes e acessibilidade continuam identificando Brent futuro.

## 0.2.49 — dólar e diagnóstico da falha restante

- A resposta atual de `BRL=X` usa o nome canônico `USDBRL=X`. Aceita somente esse alias do mesmo par, preservando moeda/tipo/intervalo, fonte e cache.
- A .48 não resolveu os dois indicadores no iPhone. Dow passa na nova captura, mas sua falha no aparelho permanece sem causa confirmada. A tela agora mostra o motivo específico de rejeição/rede e horários seguros, perto de Atualizar, para evitar novas correções por suposição.
- Motor `2026.11.09.99`. Sem tolerância arbitrária para cotações futuras, troca de fonte, credenciais ou mudança de layout do widget. [Validação e limites](VALIDACAO-0.2.49.md).

## 0.2.48 — horário da resposta para Dow e dólar

- Reproduz e corrige o descarte de cotações de Dow/dólar atualizadas durante a consulta. A validação intradiária passa a usar a hora do recebimento, não o início da execução. Dados realmente futuros continuam rejeitados; o cache por instrumento e a janela de horas cotadas permanecem.
- A foto real da 0.2.47 confirmou apenas Ibovespa e Brent no aparelho. Os testes anteriores usavam respostas já capturadas e não reproduziam o avanço do relógio durante a rede. Essa regressão passa a ser testada no modelo/host de produção.
- Motor `2026.11.09.98`. Sem novas fontes, credenciais, permissões ou alteração visual. Validação nativa desta correção ainda pendente. Detalhes em [VALIDACAO-0.2.48.md](VALIDACAO-0.2.48.md).

## 0.2.47 — quatro curvas de aproximadamente 24 horas cotadas

- Corrige a distribuição **Scripting** efetivamente usada no aparelho, motor `2026.11.09.97`, sem substituir sua interface pelo widget Scriptable.
- Ibovespa, Dow Jones, USD/BRL e **Brent futuro** consultam Yahoo em barras de cinco minutos, sem nova conta/chave. O futuro é `BZ=F`, referência financeira NYMEX selecionada pelo provedor, não spot EIA/FRED nem o antigo ICE Jan-2027.
- A janela acumula aproximadamente 24 horas de intervalos cotados; atravessa fechamentos/fins de semana e interrompe linha/preenchimento nas lacunas. Não transforma dados diários em intraday nem interpola preços. Datas efetivas e cobertura parcial são explícitas.
- Corrige descrições da tela que ainda citavam BBAS3/BBDC4/BTC. Pictogramas, layout, navegação, alertas, exportação e perfis anteriores preservados; o token privado legado não é alterado.
- Quatro consultas reais HTTP 200 e cobertura completa, testes de motor/transporte/integração, suíte de regressões, build de 16 módulos e prévias dos três tamanhos aprovados. Prévia é simulada com dados reais, não iPhone. Detalhes em [VALIDACAO-0.2.47.md](VALIDACAO-0.2.47.md).

## 0.2.46 - publica contrato explícito de curvas das últimas 24 horas

- O perfil ativo `IBOV`, `DOW_JONES`, `USD/BRL`, `BRENT` agora aceita uma curva
  somente quando a fonte entrega observações reais com timestamp dentro das
  últimas 24 horas; não cria pontos, interpola fins de semana ou converte EOD
  em intraday.
- As fontes atuais de IBOV e USD/BRL continuam fornecendo cotação e variação,
  mas a história diária aparece honestamente como `24h indisponível`. Dow Jones
  e Brent Jan-2027 permanecem sem fonte autorizada e sem valor/curva inventados.
- O renderer mantém o perfil recuperável de 7 dias para os demais fluxos e
  corrige o teste de janela `168 != 24`; o preview `market-profile-0.2.46` é
  fixture-only. iPhone nativo não testado.

## 0.2.45 - alinha o contrato EOD do gráfico USD/BRL

- Corrige o caminho `fxHistory → profileSevenDayDaily → displayChart` para
  que a história diária date-only do USD use o contrato canônico
  `eod-civil-day`; os cinco pregões reais da janela continuam desenhados.
- Mantém séries com timestamp, como o IBOV, em `trade-timestamp`; não cria
  pontos, não preenche fins de semana e não altera Dow, Brent, valores, ordem
  ou layout.
- Acrescenta teste ponta a ponta de filtragem, coordenadas e fixture visual
  `market-profile-0.2.45-preview`; iPhone nativo não testado.

## 0.2.44 - migra cache legado do USD/BRL para a série diária

- Corrige o caso em que um snapshot fresco `usd-brl-awesome-v13` da versão
  anterior retornava antes da consulta diária e fazia o widget exibir `7d
  indisponível` para o Dólar.
- A chave `usd-brl-awesome-v14-daily` força o contrato `/json/daily/USD-BRL/90`;
  o cache antigo permanece somente como fallback de preço, nunca como curva.
- Testa o schema documentado (identidade apenas no primeiro item), pregões
  esparsos com fim de semana ausente, IBOV intacto e layout sem alteração.
- Remove a unidade monetária da linha sob a cotação e aumenta a fonte da
  cotação com ajuste nativo ao limite da coluna; valor e variação permanecem
  alinhados e indisponíveis continuam cabendo como `—`.

## 0.2.43 - restaura fontes diárias e recorta a janela semanal

- Remove a exigência indevida de densidade intraday da janela de 7 dias. O
  Worker EOD do IBOV e a história diária de 90 dias da AwesomeAPI são aceitos
  e recortados para sete dias de observações reais.
- Restaura `json/daily/USD-BRL/90` e deixa de usar `/USD-BRL/100` no perfil.
  Nenhum ponto, fim de semana ou cotação é fabricado.
- Mantém `IBOV`, `DOW_JONES`, `USD/BRL`, `BRENT` na ordem publicada; não troca
  o futuro Brent Jan-2027 pelo spot EIA/FRED. Dow permanece indisponível sem
  fonte autorizada. Preview fixture-only e iPhone nativo não testado.

## 0.2.42 - contrato Brent Jan-2027 e curvas intraday sem substituição

- Corrige a identidade do slot Petróleo para o contrato Brent Crude Futures da
  ICE Futures Europe (`BRN`, símbolo `B`, vencimento `Jan-2027`), sem exibir a
  série diária Europe Brent spot da EIA/FRED como se fosse esse futuro.
- Exige observações intradiárias reais e cobertura de várias sessões para a
  curva de 7 dias. Fechamentos diários, amostras curtas e dados sem fonte
  autorizada mostram `7d indisponível`; nenhum ponto, valor ou variação é
  fabricado. Variação diária e gráfico continuam campos distintos.
- Registra que o plano gratuito atual da brapi é diário e que a rota pública
  `/USD-BRL/100` da AwesomeAPI não cobre sete dias. Não foram alterados plano,
  credenciais, Worker, layout, ícones ou permissões.
- Atualiza testes, manifest e preview fixture-only `market-profile-0.2.42`;
  iPhone nativo não testado.

## 0.2.41 - pictogramas locais e DJIA sem reprodução indevida

- Substitui as iniciais do perfil ativo por pictogramas vetoriais locais para
  Ibovespa, Dow Jones e Brent; a bandeira circular dos EUA permanece para
  USD/BRL. A identidade continua uniforme, sem bolinha de status e sem
  dependência de logo remoto.
- Verifica o DJIA no FRED: a série é diária, de fechamento e tem fonte S&P Dow
  Jones Indices LLC, mas a nota de direitos exige permissão prévia para
  reprodução. O slot permanece indisponível, sem ETF, proxy ou valor inventado.
- Mantém USD/BRL baseado no `timestamp` efetivo do AwesomeAPI e Brent baseado
  nas observações EOD da EIA/FRED; não embute payload real no repositório.
- Gera `validation/market-profile-0.2.41-preview.{png,svg,json}` como
  evidência fixture-only. iPhone nativo não testado.

## 0.2.40 - perfil IBOV/Dow/USD/Brent e fallback visual completo

- Ativa `IBOV`, `DOW_JONES`, `USD/BRL` e `BRENT` nessa ordem, preservando o
  perfil anterior B3/BTC em configuração recuperável.
- Reutiliza o Worker privado para o IBOV, o adaptador AwesomeAPI para USD/BRL
  e a série diária EIA/FRED `DCOILBRENTEU` para Brent. O gráfico Brent é
  convertido para EOD real de 7 dias, sem interpolar fins de semana ou criar
  pontos.
- Mantém Dow Jones explicitamente indisponível até haver fonte pública,
  documentada e autorizada sem nova credencial; não usa ETF, WTI ou valor
  fixo.
- Adiciona badges locais `IB`, `DJ`, bandeira dos EUA e `BR`, garantindo que
  todos os ícones tenham renderização visível mesmo sem metadado remoto.
- Testes de contrato, regressão, prévia SVG/PNG e suíte completa passaram;
  iPhone nativo não testado.

## 0.2.39 - logos API inline e nomes uniformes

- Corrige o caminho dos logos API do perfil privado: materializa os SVGs
  retornados pelos metadados com validação de MIME e conteúdo seguro, renderiza
  via `SVG.code` e mantém o fallback de iniciais fora da máscara. O IBOV fica
  com iniciais quando não há logo fornecido, sem ETF ou URL inventada.
- Remove a bolinha visual de status e dá à identidade um único texto semibold
  de 5.5pt, uma linha, reticências e toda a coluna de 40pt; não há redução
  individual de nomes.
- Mantém dados, credenciais, Worker, ordem, gráficos, domínio por série e
  janela móvel de 7 dias. Prévia é fixture-only; iPhone nativo não testado.

## 0.2.38 - domínio horizontal por série nas curvas

- Normaliza cada curva visível entre o primeiro e o último timestamp real da
  própria série, fazendo os extremos ocuparem as mesmas bordas úteis em todas
  as linhas e tamanhos do widget.
- Mantém a proporção temporal dos pontos intermediários, a ordem cronológica,
  os valores, o filtro móvel de 7 dias e a ausência honesta de curva para
  séries de um ponto ou com observação nula; não cria pontos nem preenche fins
  de semana.
- Inclui comparação visual fixture-only em small `158×158` e medium `338×170`.
  Testes locais passaram; iPhone nativo não foi testado.

## 0.2.37 - fallback nativo para logos SVG da API

- Corrige o caminho visual do perfil B3/BTC: uma URL SVG da API não suprime
  mais o badge de iniciais quando o `SVG.url` não baixa ou não renderiza no
  snapshot do Scripting.
- Restringe a renderização remota ao host HTTPS efetivamente permitido
  `icons.brapi.dev`; o logo retornado continua sendo tentado sem proxy e o
  fallback é neutro e do próprio código, sem imagem inventada ou ativo errado.
- Preserva valores, gráficos, token, `range=1mo`, janela 7D, ordem, layout e
  tamanhos. Testes locais passaram; iPhone nativo não foi testado.

## 0.2.36 - código seguro da falha upstream

- A linha **Fonte privada:** passa a mostrar, quando o Worker fornecer, apenas
  `upstreamCode` de uma allow-list fixa (`BAD_REQUEST`, `VALIDATION_ERROR`,
  `QUOTES_PER_REQUEST_EXCEEDED`, `INVALID_RANGE`, `INVALID_INTERVAL`,
  `MISSING_TOKEN`, `INVALID_TOKEN`, `FEATURE_NOT_AVAILABLE`,
  `MODULES_NOT_AVAILABLE` ou `NOT_FOUND`). Mensagens, `details`, corpo HTTP e
  credenciais continuam descartados.
- Mantém token, endpoint, parâmetros, layout, perfil BBAS3/BBDC4/IBOV/BTC/USD,
  ordem, cache e janela de 7 dias. Não migra a API nem inventa cotações.
- Testes locais cobrem código permitido e código desconhecido filtrado; o
  Worker e o iPhone nativo não foram executados neste checkout.

## 0.2.35 - diagnóstico seguro da fonte privada

- O app em primeiro plano mostra uma categoria segura para a fonte privada:
  token ausente/inválido, Keychain indisponível, resposta válida, cache,
  401/403/429, outros HTTP 4xx, indisponibilidade do Worker, erro de rede ou
  bundle inválido. Quando o Worker fornecer o diagnóstico novo, a tela também
  pode mostrar somente o status upstream e o ativo permitido, sem corpo HTTP.
  Nenhum token, corpo de resposta ou dado sensível é exibido ou persistido.
- O widget mantém exatamente o mesmo layout, perfil BBAS3/BBDC4/IBOV/BTC/USD,
  janela de 7 dias, ordem e fallback sem cotação. O diagnóstico é somente na
  tela do app para permitir distinguir configuração, transporte, fonte e cache.
- A investigação do Worker encontrou requisições autenticadas chegando à
  brapi, mas todas as subconsultas observadas retornando 4xx. O código exato
  não foi exposto; o Worker preparado ainda usa `/api/quote/{ticker}`. A
  documentação atual recomenda `/api/v2/stocks/*` para integrações novas,
  mas mantém a rota v1 ativa. A correção do upstream permanece no executor do
  Worker; esta versão não altera o Worker nem inventa valores.
- Testes locais cobrem token ausente, 401, 503, resposta inválida, resposta
  válida e cache após falha. iPhone nativo e consulta ponta a ponta continuam
  sem validação neste executor.

## 0.2.34 - entrada segura nativa do Scripting

- Substitui a API de alerta específica do Scriptable por `Dialog.prompt` do
  Scripting com entrada obscurecida.
- A recarga só ocorre quando a gravação do token no Keychain retorna sucesso;
  falha de armazenamento permanece explícita e não envia credencial.
- Preserva o perfil B3/BTC, BTC/USD, layout, ordem, janela de 7 dias e fallback
  sem dados. Testes locais passaram; iPhone nativo e Worker ao vivo continuam
  pendentes.

## 0.2.33 - cliente privado B3/BTC

- Publica o perfil `BBAS3`, `BBDC4`, `IBOV` e `BTC/USD` com janela de 7 dias,
  preservando a lista fixa anterior como recuperação.
- Troca a consulta pública direta dos três ativos B3 por um endpoint privado
  autenticado. O token é configurado por campo seguro no Scripting e lido
  somente do Keychain; nenhum segredo, payload real ou cache é versionado.
- Mantém o BTC/USD, o layout, logos/fallbacks, ordem e ausência honesta quando
  a fonte privada não estiver disponível. Testes locais passaram; não houve
  teste nativo no iPhone nem validação ponta a ponta neste executor.

## 0.2.32 - versão identificável da integração DadosB3

- Bump coerente do pacote Scripting, modelo, bundle do motor e manifesto para
  permitir que instalações existentes obtenham e identifiquem o cliente
  DadosB3 publicado.
- Mantém BBAS3, BBDC4 e IBOV em consulta direta EOD, cache privado, ausência
  honesta quando a fonte falha e todos os ajustes de layout, ordem, BTC e
  janela de 7 dias. Nenhum payload real é empacotado; iPhone nativo não foi
  testado.
- O renderer aceita somente URL de imagem explicitamente presente nos
  metadados (`logoUrl`, `logoURL`, `imageUrl`, `imageURL`, `iconUrl`,
  `iconURL` e equivalentes); baixa/cacheia a imagem apenas localmente e usa
  as iniciais circulares quando o campo não existe ou falha. Os metadados B3
  verificados até aqui não fornecem logo.
- Para BBAS3/BBDC4, a lista pública da Brapi é consultada uma vez apenas para
  `stocks[].logo`; nenhuma cotação Brapi é usada. IBOV e BTC/USD continuam com
  fallback de iniciais, sem URL montada ou proxy de imagem.

## 0.2.31 - fallback visual dos quatro ativos

- Substitui o badge genérico de documento nos quatro ativos do perfil de teste
  por círculos neutros com iniciais vetoriais (`BB`, `BD`, `IB`, `BTC`), sem
  alegar marcas ou inventar imagens.
- Reduz de forma conservadora a tipografia de nomes longos e aplica escala
  nativa limitada dentro da coluna de identidade, mantendo o ponto de estado
  após o texto e fora do gráfico.
- Preserva dados, ordem, fontes, lista anterior recuperável, período 7D,
  `7d indisponível`, refresh e todas as dimensões. Prévia fixture-only;
  iPhone nativo não testado.
- Integra o cliente direto DadosB3 para BBAS3, BBDC4 e IBOV: fechamentos
  COTAHIST EOD, variação entre os dois últimos fechamentos, janela de sete
  dias sem preencher lacunas e cache somente privado. Nenhum dado real é
  empacotado ou redistribuído; a consulta exige uso pessoal conforme os termos
  do serviço. A validação ao vivo deste executor retornou HTTP 403.

## 0.2.30 - perfil publicado de quatro ativos e janela de 7 dias

- Ativa no entry publicado o teste reversível `BBAS3`, `BBDC4`, `IBOV` e
  `BTC/USD`, nessa ordem, em small/medium/large; o formato 4×2 não repete os
  quatro ativos na segunda coluna.
- Mantém a lista fixa anterior no código para recuperação. BBAS3, BBDC4 e IBOV
  são reservas B3 explicitamente sem fonte/cotação/curva até validação; nenhum
  preço ou variação é inventado.
- O `BTC/USD` usa o adaptador público Kraken com `XBT/USD`/`ZUSD`, ticker no
  horário de consulta, variação móvel de 24 h e OHLC horário fechado dentro da
  janela real de 7 dias (168 h). Falha de rede não vira cotação.
- O caminho publicado foi testado em `loadModel` → `collectRows`; cache antigo e
  catálogo adicional não substituem o perfil. A prévia é demonstrativa e
  fixture-only; iPhone nativo não testado.
- Documentação primária do contrato: [OHLC](https://docs.kraken.com/api-reference/market-data/get-ohlc-data),
  [Ticker](https://docs.kraken.com/api-reference/market-data/get-ticker-information)
  e [AssetPairs](https://docs.kraken.com/api-reference/market-data/get-tradable-asset-pairs).

## 0.2.29 - folga explícita entre nome e status

- Corrige a colisão residual observada em pixels no fim de `IPCA`, `Ibovespa`
  e `Diesel S10`: a coluna de identidade reserva 27 pt para o nome, 8 pt de
  espaço, 3 pt para a bolinha e 2 pt de folga final dentro dos 40 pt.
- Runtime e prévia usam a mesma reserva e a mesma compressão nominal; o
  `Text` nativo continua limitado à sua caixa, e o ponto permanece depois do
  texto sem sair da coluna. O restante da geometria, dados, fontes, ordem,
  curvas, refresh e unidades permanece inalterado.
- A prévia `validation/widget-preview-0.2.29.png` inclui recortes ampliados
  verificados dos nomes curtos e longos. É fixture-only; iPhone nativo não
  testado.

## 0.2.28 - correção de agrupamento vertical e ajuste de texto

- Corrige a causa visual da 0.2.27: nome/data e valor/variação deixavam de ser
  pares compactos e alguns pontos eram desenhados sobre nomes longos. A linha
  agora usa colunas medidas de 28/40/46/26 pt, com ícone de 26 pt, os dois
  blocos centrados no meio da linha e a unidade compacta entre valor e
  variação, longe do divisor.
- A coluna de identidade mede o nome antes de posicionar a bolinha de 3 pt e
  aplica redução real de fonte dentro da reserva de 40 pt. O código/data fica
  na segunda linha do mesmo bloco; nenhum texto entra no gráfico ou na
  cotação.
- Preserva dados, fontes, ordem fixa, janela real de 24 h, fallback honesto,
  bandeira, status, refresh, hitboxes, quatro/oito indicadores e os tamanhos
  2×2/4×2. A prévia `validation/widget-preview-0.2.28.png` é fixture-only;
  iPhone nativo não testado.

## 0.2.27 - distribuição em quatro colunas

- Reorganiza cada linha em quatro colunas reais e estáveis: ícone circular de 26 pt, nome/status com `código | data` abaixo, sparkline e cotação/variação à direita. As colunas do ícone e da identidade têm 32 pt; gráfico e cotação têm 50/26 pt, com 2 pt entre elas.
- Recoloca o ícone no diâmetro anterior à 0.2.25 e centraliza-o verticalmente na linha de 36 pt. O gráfico mantém altura de 20 pt, janela real de 24 h e `24h indisponível` para séries sem observações intraday válidas; nenhuma série ou preço foi inventado.
- Preserva bandeira circular dos EUA, bolinha/status e semântica de sessão, ordem fixa, unidades compactadas, cores, refresh/feedback por linha, hitboxes e tamanhos 2×2/4×2. Nomes longos e metadados ficam limitados à coluna de identidade, sem entrar no gráfico ou na cotação.
- Testes de bundle, ordem, dados, status, refresh, 24 h, geometria e desempenho passam. A prévia `validation/widget-preview-0.2.27.png` é fixture-only; a referência visual externa não foi materializada neste executor. iPhone nativo não testado.

## 0.2.25 - janela real de 24h e layout redistribuído

- Renderiza somente observações com timestamp real dentro das últimas 24 horas. USD/BRL usa a série sequencial de 1 minuto documentada pela AwesomeAPI; o endpoint `/USD-BRL/100` limita a resposta a 100 amostras, no máximo 100 minutos, e não garante cobertura completa de 24 horas. CUB/IPCA, Diesel, Brent, Selic e soja sem duas observações intraday exibem `24h indisponível`, preservando valor/data sem interpolação ou zero.
- Reduz os ícones para 20 pt e coloca nome/status acima do ícone; valor fica no topo, gráfico/variação no meio e unidade/data na base. A faixa do gráfico vai a 15 pt, com verde `#00E676`, vermelho `#FF1744` e preenchimento mais intenso.
- Preserva ordem fixa, bandeira circular dos EUA, status de sessão, dados, refresh por toque e tamanhos 2×2/4×2. Prévia raster e testes cobrem a mudança; iPhone nativo não testado.
- A requisição direta ao endpoint de minuto recebeu HTTP 403 da política do executor; não houve contorno nem alegação de cotação ao vivo.
- Corrige a prévia raster: cada bandeira fica no slot Dólar, os ícones usam os PNGs/badges rastreados, e somente o fixture timestampado de USD/BRL recebe curva; os demais exibem `24h indisponível`. Não houve bump de versão porque a falha era exclusiva da evidência.

## 0.2.24 - bandeira dos EUA no Dólar

- Substitui somente o ícone de `USD/BRL` pela bandeira dos Estados Unidos em recorte circular de 26 pt; não há símbolo `$` nem outro emblema sobreposto.
- Preserva diâmetro, posição, espaçamento, nome, cotação, bolinha de estado, curvas, ordem fixa, refresh e os demais ícones nos widgets 2×2 e 4×2.
- Testes de compilação, árvore nativa e operações de desenho cobrem a bandeira, o recorte circular, as 13 faixas/50 estrelas e a caixa de 26 pt; iPhone nativo não testado.

## 0.2.23 - sessao prevista do mercado

- A bolinha passa a representar horario de sessao regular somente para o Ibovespa, usando a grade efetiva da B3, o calendario de feriados de 2026 e a sessao especial da Quarta-feira de Cinzas no fuso `America/Sao_Paulo`.
- A grade de 10:00–18:00 BRT vale no periodo verificado de 02/01 a 08/03; de 09/03 a 31/10, 10:00–17:00 BRT. Apos 31/10, dias de semana ficam neutros ate haver horario oficial confirmado. Fim de semana e feriados oficiais conhecidos ficam fechados.
- Selic, IPCA, CUB-GO, Diesel S10, Soja GO, USD/BRL e Brent ficam neutros: os dados atuais nao estabelecem sessao aplicavel por instrumento. Cache, HTTP, timestamp de coleta e saude da fonte nao controlam o ponto.
- Preserva posicao apos o nome, alinhamento com o grafico, dimensoes, valores, curvas, coleta, cotacao e refresh. Testes de desktop cobrem limites de horario, feriados, fuso, mudanca de horario, series sem pregao e independencia do estado da fonte; iPhone nativo nao testado.

## 0.2.21 — ponto após o nome

- Move a bolinha de saúde da fonte, sem duplicá-la, para o fim do nome na primeira linha. O `HStack` nativo mede o texto intrínseco, mantém espaçamento de 2 pt e comprime/limita nomes longos dentro da coluna de 64 pt antes do valor.
- Preserva diâmetro de 3 pt, cores, semântica de consulta/frescor, acessibilidade, alinhamento do título/valor, linha 3, dados, fontes, curvas, refresh e dimensões. iPhone nativo continua não testado.

## 0.2.20 — saúde recente da consulta por ativo

- A bolinha de 3 pt agora fica verde somente quando a coleta atual registra um payload válido do provedor para aquele ativo, com `fetchedAt` válido e sem cache/fallback histórico (um snapshot Git verificado na consulta é aceito); falha, indisponibilidade, resposta inválida, fallback ou evidência expirada ficam cinza.
- O estado é persistido por linha junto da mesma observação, expira após cinco minutos e um timeout/falha global rebaixa o cache preservado. O resultado preparado de cinco segundos pode reutilizar a mesma evidência recente.
- Acessibilidade explica que o ponto representa evidência da fonte, não bolsa aberta. Refresh por linha, layout, fontes, dados, curvas, ordem e link do Meu Painel permanecem iguais. iPhone nativo continua não testado.

## 0.2.19 — neutralidade do estado do Ibovespa

- Mantém a bolinha de 3 pt na mesma posição, mas deixa todos os indicadores neutros até existir um contrato de sessão/publicação por ativo.
- O Ibovespa não usa mais o horário de ações ou o after-market como proxy: a B3 define o índice a partir dos ativos da carteira, mas as fontes verificadas não informam o estado atual de divulgação do próprio índice.
- Preserva refresh por linha, fontes, dados, curvas, ordem fixa, tamanhos e link do Meu Painel. Testes nativos no iPhone continuam pendentes.

## 0.2.18 — indicador de sessão honesto

- Adiciona uma bolinha de 3 pt imediatamente à esquerda da última data de cada linha, sem alterar a caixa, o ícone, o bloco de três linhas ou as alturas externas.
- Para o Ibovespa, verde/cinza representam somente a sessão prevista da B3 conforme o horário oficial e o calendário de 2026; o rótulo acessível deixa claro que isso não confirma o frescor da cotação nem a conectividade da fonte.
- Para Selic, IPCA, CUB-GO, Diesel S10, Brent, Soja GO e Dólar, o ponto é neutro: as fontes atuais são periódicas ou não publicam uma sessão aplicável ao ativo exibido. Não há verde/cinza inferido de HTTP 200, data de coleta ou preço.
- Preserva refresh por linha, fontes, dados, curvas, ordem fixa, tamanhos e link do Meu Painel. Testes nativos no iPhone continuam pendentes.

## 0.2.17 — feedback nativo por linha

- O widget pequeno expõe quatro botões independentes e os widgets médio/grande expõem oito, cada um cobrindo sua coluna/linha inteira de conteúdo sem sobreposição.
- Cada linha usa `Button` plain com `RefreshAssetsOnTap`: o Scripting/iOS fornece o estado nativo de pressionamento e o mesmo refresh limitado/deduplicado de 0.2.16, sem abrir outro app. A URL do widget e `RefreshAndOpenMarket` permanecem fora dessas áreas.
- Ícones, bloco de três linhas, gráficos, dados, ordem fixa, fontes, dimensões e indicador de mercado não foram alterados. O feedback de pressionamento nativo não foi testado fisicamente no iPhone.

## 0.2.16 — refresh limitado e deduplicado no toque

- O toque do widget mantém o destino existente `Meu Painel`/`Mercado`, mas agora compartilha consultas concorrentes, aguarda até 1.500 ms antes de navegar e solicita uma única recarga depois do resultado ou do cache preservado.
- Um resultado preparado é reutilizado por 5 segundos; falha/offline preserva o cache. Respostas que chegam depois do timeout não podem substituir o modelo persistido nem iniciar uma segunda recarga.
- Não foi adicionada bolinha de estado: as fontes atuais expõem observações periódicas/diárias, não um contrato confiável de sessão aberta por ativo. O estado permanece desconhecido, sem fabricar verde/cinza. Layout, bloco centralizado no ícone, ordem fixa, dados e tamanhos permanecem inalterados; iPhone nativo ainda não testado.

## 0.2.15 — bloco interno centralizado

- Recupera a disposição interna da 0.2.13 e agrupa nome/valor, gráfico/variação e código/data em um único bloco de 36 pontos.
- Centraliza somente a caixa total do bloco no centro do ícone; a linha 2 não é recentralizada e os dados, fontes, ordem, ícones, cores, divisórias e alturas externas permanecem iguais.
- Mantém a 0.2.14 no histórico como referência recuperável; iPhone nativo ainda não testado.

## 0.2.14 — 2026-10-27

- Alinha internamente cada ativo pela caixa da linha 2: gráfico e variação compartilham o centro do ícone; nome/valor usam o topo e código/data usam a base.
- Preserva ícones, alturas externas, fontes, cores, divisórias, dados, fontes API e ordem dos quatro/oito indicadores.
- Adiciona teste medido para small/medium/large, nomes longos, valores negativos e data ausente; iPhone nativo ainda não testado.

## 0.2.13 — 2026-10-27

- Corrige a entrega do widget pequeno: estado legado de `popular-small-codes` não pode substituir `Selic, IPCA, Ibovespa, Dólar`.
- Médio e grande preservam os oito indicadores em ordem fixa, com reservas para fontes ausentes; a tela de detalhes deixa de oferecer uma seleção conflitante.
- Atualização incremental pelo mesmo caminho `main/scripts/Popular Scripting`; iPhone nativo ainda não testado.

## 0.2.12 — 2026-10-27

- O toque no widget aguarda o refresh por até 1,8 s antes de abrir o Mercado no Meu Painel.
- Em sucesso, persiste o resultado e solicita a recarga antes da navegação; em rejeição/offline, preserva e recarrega o cache; em timeout, recarrega o cache sem prometer conclusão da rede após a troca de app.
- Garante uma navegação, limpa o timer e preserva a ordem fixa, dados, layout, fontes e correção CUB; iPhone nativo ainda não testado.

## 0.2.11 — 2026-10-27

- Fixa os oito indicadores em `Selic, IPCA, Ibovespa, Dólar, Soja GO, CUB-GO, Diesel S10, Brent`; fontes ausentes mantêm seus slots sem valor inventado e os modos de ordenação por variação deixam de ser oferecidos.
- Todo toque no widget inicia a coleta via AppIntent, solicita `Widget.reloadAll()` ao terminar e abre `Meu Painel`/`Mercado` sem aguardar a rede; falhas offline preservam o cache e não criam loop.
- Preserva coletor, dados reais, seleção, layout, curvas, link de Mercado e correção CUB; iPhone nativo ainda não testado.

## 0.2.10 — 2026-10-26

- O toque na área de ativos abre `Meu Painel` na seção `Mercado` pelo helper oficial `Script.createRunURLScheme`.
- Remove a coleta/avanço implícitos desse toque; o `RefreshPopular` explícito, seleção, dados compartilhados e correção CUB permanecem.
- Sem instalação automática, detecção fictícia ou loop quando Meu Painel não está instalado; iPhone nativo ainda não testado.

## 0.2.9 — 2026-10-25

- Corrige a truncagem nativa da variação M/M do CUB-GO (`+0,025%`) ajustando apenas o piso de redução da fonte dentro da mesma reserva de 34 pt.
- Preserva IPCA (`+1,14 pp`), Diesel (`-0,14%`), Brent (`-3,03%`), sinais, unidades, preços, curvas, margens, fontes, paginação, toque e dados.
- Testes de sintaxe/contratos e prévias continuam simulações; iPhone nativo ainda não foi testado.

## 0.2.6 — 2026-10-24

- Toque no conteúdo avança páginas; rodapé continua atualizando.
- Até oito ativos adicionais do catálogo, com preço e data, além dos oito indicadores.
- Paginação usa cache e não altera datas de observação.
- Consulta desktop real e testes locais aprovados; toque nativo pendente.

## 0.2.5 — 2026-10-24

- Centraliza texto no rodapé estendido; fonte 9,5 sem mudar o trapézio.
- Equilibra margens superior/inferior do conteúdo.
- No tamanho grande, o título e a nota de rodapé participam dos limites usados na centralização.
- Recarga global preservada; testes locais aprovados, visual/toque nativos pendentes.

## 0.2.4 — 2026-10-24

- Pinta a base abaixo do trapézio com o gradiente contínuo até a borda.
- Devolve 13 pontos ao conteúdo (reserva de 23 pontos).
- Botão solicita recarga de todos os widgets Scripting via Widget.reloadAll().
- Testes locais aprovados; execução/visual globais no aparelho pendentes.

## 0.2.3 — 2026-10-24

- Rodapé com metade da altura, gradiente vermelho discreto e quatro cantos curvos.
- Validação de data/hora local e atualização com preservação do cache em falhas.
- Testes locais aprovados; renderização e toque no dispositivo pendentes.

## 0.2.2 — 2026-10-24

- Substitui botão circular por trapézio vermelho centralizado com data/hora e texto cinza-claro.
- Reserva inferior ampliada; mantém atualização por AppIntent e cache.
- Testes locais aprovados; visual nativo pendente.

## Popular Scripting 0.2.1 — 2026-10-24

- Botão de atualização por AppIntent no canto inferior direito, com cache preservado.
- O botão força nova consulta às fontes disponíveis, mantendo a periodicidade real dos indicadores. Os dados mantêm suas datas de observação; consultar não cria uma nova cotação.
- Testes locais aprovados; validação do toque nativo pendente.

# Histórico

## 0.2.0 — 23/10/2026

- Detalhes, curva maior, fontes, seleção de quatro indicadores e CSV.
- Alertas por cruzamento, assistente, controles, painel Início e preferências.
- Solicitação ao iOS em 1 minuto, opções 1/5/15, links diretos para fontes.
- Referências consultadas a cada hora útil; periodicidade das observações preservada.
- Fixture EIA isolada do snapshot vivo para testes reproduzíveis.
- Testes locais aprovados; rede, UI e notificações no iPhone não confirmadas.

Versões anteriores: README e tags `v0.1.1` a `v0.1.3`.
## 0.2.22 - alinhamento do nome com o gráfico

- Alinha pela esquerda o nome do ativo e seu indicador de consulta com a borda esquerda do gráfico em todos os tamanhos.
- Preserva largura da coluna, reserva de preço, fontes, dados, curvas e posições verticais.
- Teste estrutural mede a mesma borda esquerda em pequeno, médio e grande; renderização nativa no iPhone não foi testada.
## 0.2.26 - código sob o ícone e geometria intraday do Ibovespa

- Move o código curto de cada ativo para abaixo do respectivo ícone, mantendo o nome/status acima e centralizando esse conjunto na faixa esquerda. `IBOV`, `USD/BRL`, `SOJAGO`, `CUB-GO`, `DIESEL` e `BRENT` permanecem códigos curtos; unidade, origem e data continuam no bloco de cotação.
- Usa a altura liberada no lado do gráfico: a faixa do Canvas passa a 20 pt, com gráfico e variação ainda centrados verticalmente no ícone, enquanto valor fica no topo e unidade/data na base. A largura útil do gráfico e o tamanho externo das linhas permanecem iguais em 2×2 e 4×2.
- Mantém ordem, dados, fontes, cores intensas, bandeira circular, status, refresh e acessibilidade; nomes longos continuam limitados antes da coluna de preço. A prévia raster é fixture-only e não simula render nativo do iPhone.
- A investigação do `^BVSP` não publicou uma nova fonte: a página pública do Investidor10 só documenta intervalos históricos, e o [portal oficial de APIs do Yahoo](https://developer.yahoo.com/api/) exige acesso OAuth; o acesso direto à página Yahoo retornou 429 no executor. Não foram fixados os valores da captura, usado ETF/proxy, nem contornado 403/429.

## 0.2.66 — retorno acumulado em 24h de negociação
- Variação e gráfico usam os mesmos extremos e sessões históricas; não reiniciam na virada nem no fim de semana.
- Lacunas de barras em sessão confirmada não apagam tempo negociado. Base real com tolerância explícita de5min; sem base, —.
- Verde na alta, vermelho na queda, amarelo apenas zero exato; preservados ícones e layout.

## 0.2.67 — recuperação de histórico incompleto
- Corrige dólar cinza quando metadados novos não têm base histórica próxima: recupera a última janela24h completa, inclusive em cache frio.
- Preserva cache confiável mais recente e mantém preço, horário, percentual e gráfico coerentes.
- Mostra data/hora da leitura preservada e corrige orientação de atualização remota.

### 0.2.70

- Widget Ativos 2×2: cotações claras sem cápsulas, ícones menores, gráficos mais leves e cores da variação preservadas. Nomes usam fonte e altura comuns, com espaçamento entre caracteres calculado para a largura disponível. Fundo, margens, fontes de dados e toques permanecem os mesmos.

### 0.2.71

- No 2×2, nome e unidade/data compartilham uma única referência vertical, com um vão curto no centro do ativo.

### 0.2.72

- No compacto, o ícone e a curva acompanham a altura visual de preço e variação, incluindo o espaço entre as linhas. A referência comum de 21,5 pt antes da escala foi estimada com Segoe UI e Arial, sem medição física no iPhone. O Canvas de 22,35 pt acomoda o traço de 0,65 pt e o recuo de 0,75 pt em cada extremo. Séries constantes continuam planas. O eixo horizontal e os demais formatos permanecem iguais.

### 0.2.73

- No compacto de 164 pt, a folga entre o ícone e a coluna de nome e unidade passa de 0,75 para 4 pt. As duas linhas começam em x=25,25 pt na linha do ativo e usam 51,75 pt até 1 pt antes do gráfico. A referência é a geometria de COMPACT em draw.js, validada localmente com a entrada do widget em 155, 164 e 171 pt. A tinta pode variar com a fonte do iPhone.
