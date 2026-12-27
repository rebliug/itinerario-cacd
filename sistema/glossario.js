/* dicionário das questões: termo difícil fica pontilhado; tocar abre a explicação.
   Cada linha: formas separadas por ";" | título | explicação */
(function(){
const D=`
poder de polícia|Poder de polícia|É o poder do Estado de limitar direitos e atividades particulares em nome do interesse público: fiscalizar, licenciar, multar, interditar. Exemplo: a vigilância sanitária fechar um restaurante. Pode ser cobrado por meio de taxa.
poder regulamentar|Poder regulamentar|Poder do chefe do Executivo de editar decretos para detalhar como uma lei será cumprida. O regulamento explica a lei, mas não pode criar obrigação que ela não criou.
poder discricionário;discricionariedade;discricionário;discricionária|Discricionariedade|Margem de escolha que a lei dá ao administrador para decidir pela conveniência e oportunidade. Não é arbítrio: a escolha precisa ficar dentro da lei e pode ser anulada se a ultrapassar.
ato vinculado;atos vinculados;poder vinculado|Ato vinculado|Ato em que a lei não deixa escolha: preenchidos os requisitos, a administração tem de praticá-lo. Exemplo: conceder a aposentadoria a quem cumpriu todas as condições.
administração pública|Administração pública|Conjunto de órgãos, entidades e agentes que executam as funções do Estado. Segue os princípios do art. 37: legalidade, impessoalidade, moralidade, publicidade e eficiência.
princípio da legalidade;legalidade|Legalidade|O particular pode fazer tudo o que a lei não proíbe; a administração só pode fazer o que a lei autoriza ou manda.
impessoalidade|Impessoalidade|A administração não pode favorecer nem perseguir ninguém, e o que o agente faz é atribuído ao órgão, não a ele. Por isso há concurso e licitação.
moralidade administrativa;moralidade|Moralidade|Não basta cumprir a lei: o agente precisa agir com honestidade, boa-fé e lealdade ao interesse público.
nepotismo|Nepotismo|Nomear parente para cargo de confiança ou função gratificada. A Súmula Vinculante 13 do STF proíbe, até o terceiro grau.
improbidade administrativa;improbidade|Improbidade administrativa|Conduta desonesta do agente público que enriquece alguém, causa prejuízo ao erário ou viola princípios. Está na Lei 8.429/1992 e exige intenção (dolo) desde 2021.
erário|Erário|O dinheiro e os bens do Estado; o cofre público.
autarquia;autarquias|Autarquia|Pessoa jurídica de direito público criada por lei para uma atividade típica do Estado, com patrimônio e gestão próprios. Exemplo: INSS.
empresa pública;empresas públicas|Empresa pública|Empresa de direito privado com capital 100% público. Exemplo: Caixa Econômica Federal.
sociedade de economia mista;sociedades de economia mista|Sociedade de economia mista|Empresa em forma de sociedade anônima com capital público e privado, na qual o poder público controla a maioria dos votos. Exemplo: Banco do Brasil.
licitação;licitações|Licitação|Disputa que o poder público faz para escolher com quem contratar, buscando a proposta mais vantajosa e tratando os interessados com igualdade. A lei atual é a 14.133/2021.
servidor público;servidores públicos|Servidor público|Quem ocupa cargo público, efetivo (por concurso) ou em comissão (livre nomeação).
estágio probatório|Estágio probatório|Período de três anos em que o servidor concursado é avaliado antes de se tornar estável.
revogação|Revogação|Retirada de um ato ou de uma lei válida por conveniência. Vale dali para a frente. É diferente de anulação, que retira o que é ilegal desde a origem.
anulação|Anulação|Retirada de um ato ilegal. Em regra, produz efeitos desde o começo (retroage). Pode ser feita pela própria administração ou pelo Judiciário.
convalidação|Convalidação|Correção de um ato com defeito sanável, aproveitando seus efeitos.
vacatio legis;vacância da lei|Vacatio legis|Intervalo entre a publicação da lei e o início da sua vigência. Se a lei não disser nada, no Brasil é de 45 dias (LINDB, art. 1º).
repristinação|Repristinação|Volta a valer de uma lei revogada porque a lei que a revogou também perdeu a vigência. No Brasil só acontece se a lei nova disser expressamente.
efeito repristinatório|Efeito repristinatório|Quando o STF declara uma lei inconstitucional, ela é considerada nula, e a lei que ela tinha revogado volta a valer automaticamente.
ultratividade|Ultratividade|Uma lei já revogada continuar sendo aplicada aos fatos que ocorreram enquanto ela valia.
irretroatividade|Irretroatividade|A lei nova não alcança fatos passados. No direito penal e no tributário, é garantia contra surpresas; a lei penal só retroage para beneficiar o réu.
anterioridade|Anterioridade|Tributo criado ou aumentado só pode ser cobrado no ano seguinte, e, em regra, depois de 90 dias (noventena). Há exceções, como II, IE e IOF.
direito adquirido|Direito adquirido|Direito que já entrou no patrimônio da pessoa porque todos os requisitos foram cumpridos; lei nova não pode tirá-lo.
ato jurídico perfeito|Ato jurídico perfeito|Ato já concluído segundo a lei da época em que foi feito; continua válido mesmo com lei nova.
coisa julgada|Coisa julgada|Decisão judicial da qual não cabe mais recurso.
jurisprudência|Jurisprudência|Conjunto de decisões repetidas dos tribunais num mesmo sentido.
súmula vinculante;súmulas vinculantes|Súmula vinculante|Enunciado do STF que obriga todo o Judiciário e a administração pública. Exige dois terços dos ministros.
habeas corpus|Habeas corpus|Ação para proteger a liberdade de ir e vir contra prisão ou ameaça ilegal. É gratuita e qualquer pessoa pode apresentar.
habeas data|Habeas data|Ação para conhecer ou corrigir informações sobre a própria pessoa em bancos de dados do governo ou de caráter público.
mandado de segurança|Mandado de segurança|Ação contra ato ilegal de autoridade que viola direito líquido e certo, ou seja, provado de imediato por documentos. Prazo de 120 dias.
mandado de injunção|Mandado de injunção|Ação usada quando a falta de uma norma regulamentadora impede alguém de exercer um direito garantido pela Constituição.
ação popular|Ação popular|Ação que qualquer cidadão (eleitor) pode propor para anular ato que lese o patrimônio público, a moralidade, o meio ambiente ou o patrimônio histórico.
cláusulas pétreas;cláusula pétrea|Cláusulas pétreas|Partes da Constituição que emenda não pode abolir: forma federativa, voto direto, secreto, universal e periódico, separação dos Poderes e direitos e garantias individuais (art. 60, §4º).
emenda constitucional;emendas constitucionais|Emenda constitucional|Mudança no texto da Constituição. Precisa de três quintos dos votos, em dois turnos, na Câmara e no Senado.
medida provisória;medidas provisórias|Medida provisória|Norma do Presidente com força de lei, para casos de relevância e urgência. Vale por 60 dias, prorrogáveis por mais 60, e precisa ser aprovada pelo Congresso.
lei complementar;leis complementares|Lei complementar|Lei exigida pela Constituição para certos temas; precisa de maioria absoluta para ser aprovada.
lei orgânica|Lei Orgânica|É a "constituição" do município (ou do DF). Votada em dois turnos, com intervalo de dez dias e apoio de dois terços dos vereadores.
controle de constitucionalidade|Controle de constitucionalidade|Verificação de que leis e atos respeitam a Constituição. Pode ser difuso (qualquer juiz, num caso concreto) ou concentrado (no STF, em ações como a ADI).
inconstitucional;inconstitucionalidade|Inconstitucionalidade|Contrariedade à Constituição. A norma inconstitucional é inválida.
federação;forma federativa;pacto federativo|Federação|Forma de Estado em que o poder é dividido entre União, estados, DF e municípios, todos autônomos, mas sem direito de se separar.
soberania|Soberania|Poder máximo do Estado: internamente, está acima de todos; externamente, não se subordina a outros Estados.
princípio federativo|Princípio federativo|Autonomia de União, estados, DF e municípios dentro de um só país.
separação dos poderes;separação de poderes|Separação dos Poderes|Divisão do poder entre Legislativo, Executivo e Judiciário, independentes e harmônicos, que se controlam uns aos outros (freios e contrapesos).
hermenêutica;hermenêutico;hermenêutica jurídica|Hermenêutica|Estudo de como interpretar as normas. Métodos comuns: gramatical (as palavras), sistemático (o conjunto do ordenamento), histórico e teleológico (a finalidade).
teleológico;teleológica;método teleológico|Interpretação teleológica|Ler a norma pela finalidade que ela quer alcançar. É a ideia do art. 5º da LINDB: atender aos fins sociais da lei.
analogia|Analogia|Aplicar a um caso sem regra própria a regra feita para um caso parecido.
equidade|Equidade|Julgar com senso de justiça adaptado ao caso concreto. O juiz só decide assim quando a lei permite.
territorialidade|Territorialidade|A lei de um país vale dentro do seu território. O Brasil adota a versão moderada: em alguns casos, aplica lei estrangeira aqui.
obrigação principal|Obrigação principal|No direito tributário, o dever de pagar: o tributo ou a multa em dinheiro (art. 113 do CTN).
obrigação acessória;obrigações acessórias|Obrigação acessória|Deveres que não são pagamento: emitir nota, entregar declaração, manter livros.
fato gerador|Fato gerador|A situação prevista em lei que, quando acontece, faz nascer a obrigação de pagar o tributo. Exemplo: ser proprietário de imóvel urbano gera IPTU.
crédito tributário|Crédito tributário|O valor que o fisco tem o direito de cobrar, formalizado pelo lançamento.
lançamento tributário|Lançamento|Ato do fisco que verifica o fato gerador, calcula o tributo e identifica quem deve pagar. Pode ser de ofício, por declaração ou por homologação.
decadência|Decadência|Perda do direito do fisco de fazer o lançamento, em regra depois de 5 anos.
prescrição|Prescrição|Perda do direito de cobrar na Justiça por ter passado o prazo. No crédito tributário, 5 anos contados do lançamento definitivo.
isenção;isenções|Isenção|A lei dispensa o pagamento de um tributo que seria devido.
imunidade tributária;imunidade|Imunidade tributária|A própria Constituição proíbe cobrar imposto sobre certas pessoas ou coisas, como templos e livros.
empréstimo compulsório;empréstimos compulsórios|Empréstimo compulsório|Tributo criado pela União, por lei complementar, para calamidade, guerra ou investimento urgente, e que deve ser devolvido.
contribuição de melhoria|Contribuição de melhoria|Tributo cobrado quando uma obra pública valoriza o imóvel do contribuinte.
confisco|Confisco|Tomar o patrimônio do particular. A Constituição proíbe tributo tão alto que funcione como confisco.
dívida ativa|Dívida ativa|O que terceiros devem ao governo, já vencido, inscrito para ser cobrado.
dívida fundada;dívida consolidada|Dívida fundada|Compromissos do governo com prazo de pagamento maior que 12 meses.
restos a pagar|Restos a pagar|Despesas empenhadas e não pagas até 31 de dezembro. Processadas: já liquidadas; não processadas: ainda não.
empenho|Empenho|Primeira fase da despesa pública: a autoridade reserva o dinheiro e assume a obrigação de pagar.
liquidação|Liquidação|Segunda fase da despesa: conferir que o bem ou serviço foi entregue e quanto se deve.
dotação orçamentária;dotação|Dotação orçamentária|Quantia prevista no orçamento para um gasto determinado.
exercício financeiro|Exercício financeiro|O ano das contas públicas; no Brasil, de 1º de janeiro a 31 de dezembro.
balanço patrimonial|Balanço patrimonial|Fotografia do patrimônio numa data: bens, direitos, obrigações e patrimônio líquido.
balanço orçamentário|Balanço orçamentário|Compara as receitas e despesas previstas no orçamento com as que aconteceram.
balanço financeiro|Balanço financeiro|Mostra o dinheiro que entrou e saiu no ano e o saldo que passa para o seguinte.
variações patrimoniais|Variações patrimoniais|Aumentos e diminuições do patrimônio no ano; o resultado mostra se ele cresceu ou encolheu.
PPA;plano plurianual|Plano Plurianual (PPA)|Planejamento de quatro anos com os objetivos e metas do governo.
LDO;lei de diretrizes orçamentárias|LDO|Lei anual que define as prioridades e orienta a montagem do orçamento do ano seguinte.
LOA;lei orçamentária anual|LOA|O orçamento do ano: estima as receitas e fixa as despesas.
inflação|Inflação|Alta geral e contínua dos preços, que reduz o que o dinheiro compra. No Brasil, a meta é medida pelo IPCA.
deflação|Deflação|Queda geral e contínua dos preços.
PIB;produto interno bruto|PIB|Soma de todos os bens e serviços finais produzidos num país em um período.
superávit|Superávit|Quando entra mais do que sai.
déficit|Déficit|Quando sai mais do que entra.
balança comercial|Balança comercial|Diferença entre o que um país exporta e o que importa em mercadorias.
balanço de pagamentos|Balanço de pagamentos|Registro de todas as transações de um país com o resto do mundo: comércio, serviços, rendas e capitais.
taxa Selic;Selic|Selic|Taxa básica de juros do Brasil, definida pelo Copom. Serve de referência para os outros juros e é o principal instrumento contra a inflação.
política monetária|Política monetária|Ações do Banco Central sobre juros e quantidade de dinheiro para controlar a inflação.
política fiscal|Política fiscal|Decisões do governo sobre quanto arrecadar e gastar.
protecionismo|Protecionismo|Proteger a produção nacional com tarifas, cotas e outras barreiras às importações.
liberalismo|Liberalismo|Corrente que defende liberdades individuais, propriedade privada, mercado livre e poder limitado do Estado.
neoliberalismo|Neoliberalismo|Retomada do liberalismo econômico no fim do século XX: privatizações, abertura comercial e controle de gastos.
keynesianismo;keynesiano;keynesiana|Keynesianismo|Ideia de Keynes de que, em crises, o governo deve gastar e investir para sustentar a demanda e o emprego.
mercantilismo|Mercantilismo|Política econômica dos Estados europeus dos séculos XV a XVIII: acumular metais, manter balança favorável e explorar colônias.
globalização|Globalização|Aumento da integração entre países no comércio, nas finanças, na tecnologia e na cultura.
feudalismo|Feudalismo|Organização da Europa medieval: economia agrária, senhores que davam terra e proteção, vassalos fiéis e servos presos à terra.
absolutismo|Absolutismo|Regime em que o rei concentrava o poder, comum na Europa dos séculos XVI a XVIII.
Iluminismo;iluminista;iluministas|Iluminismo|Movimento do século XVIII que valorizava a razão, a liberdade e a crítica ao absolutismo. Nomes: Locke (precursor), Montesquieu, Voltaire e Rousseau.
Revolução Francesa|Revolução Francesa|A partir de 1789, derrubou o Antigo Regime na França, sob o lema liberdade, igualdade e fraternidade.
Revolução Industrial|Revolução Industrial|Passagem do trabalho artesanal para a produção com máquinas, iniciada na Inglaterra no século XVIII.
Guerra Fria|Guerra Fria|Disputa entre Estados Unidos e União Soviética (cerca de 1947 a 1991), sem combate direto entre os dois: corrida armamentista, espacial e guerras em outros países.
imperialismo|Imperialismo|Domínio de potências sobre outros territórios, sobretudo na África e na Ásia no século XIX.
colonialismo|Colonialismo|Ocupação e governo de um território por outro país, que explora suas riquezas.
descolonização|Descolonização|Processo de independência das colônias, forte na Ásia e na África depois de 1945.
Estado Novo|Estado Novo|Ditadura de Getúlio Vargas (1937–1945): centralização, censura e leis trabalhistas, como a CLT.
República Velha;Primeira República|Primeira República|Período de 1889 a 1930, marcado pelo poder das oligarquias, pelo coronelismo e pelo café.
coronelismo|Coronelismo|Domínio de chefes locais que controlavam votos por favores e intimidação.
tenentismo|Tenentismo|Movimento de jovens oficiais nos anos 1920 contra as oligarquias e a fraude eleitoral.
populismo|Populismo|Estilo político em que o líder fala direto ao povo e se apresenta como seu representante contra as elites.
ditadura militar;regime militar|Regime militar|Governo dos militares no Brasil de 1964 a 1985, com eleições indiretas para presidente, censura e repressão.
Abolição;Lei Áurea|Abolição|A Lei Áurea, de 13 de maio de 1888, extinguiu a escravidão no Brasil, sem indenizar nem apoiar os libertos.
Tratado de Tordesilhas|Tratado de Tordesilhas|Acordo de 1494 que dividiu as terras novas entre Portugal e Espanha por uma linha a 370 léguas de Cabo Verde.
Tratado de Madri;Tratado de Madrid|Tratado de Madri|Acordo de 1750 que redesenhou as fronteiras na América do Sul com base na posse efetiva (uti possidetis).
uti possidetis|Uti possidetis|Princípio de que o território pertence a quem o ocupa de fato.
Barão do Rio Branco|Barão do Rio Branco|Chanceler de 1902 a 1912; resolveu por negociação e arbitragem questões de fronteira e é o patrono da diplomacia brasileira.
Itamaraty|Itamaraty|Nome pelo qual é conhecido o Ministério das Relações Exteriores.
chanceler|Chanceler|Ministro das Relações Exteriores (em alguns países, como a Alemanha, é o chefe de governo).
ONU;Organização das Nações Unidas|ONU|Organização criada em 1945 para manter a paz e promover a cooperação. Órgãos principais: Assembleia Geral, Conselho de Segurança, ECOSOC, Corte Internacional de Justiça e Secretariado.
Conselho de Segurança|Conselho de Segurança|Órgão da ONU responsável pela paz. Tem 15 membros; os 5 permanentes (EUA, Rússia, China, França e Reino Unido) podem vetar.
OMC;Organização Mundial do Comércio|OMC|Organização criada em 1995 que cuida das regras do comércio entre países e resolve disputas.
Mercosul|Mercosul|Bloco criado em 1991 pelo Tratado de Assunção para integrar economias sul-americanas, com tarifa externa comum.
OTAN|OTAN|Aliança militar criada em 1949: o ataque a um membro é considerado ataque a todos.
multilateralismo|Multilateralismo|Resolver questões entre vários países, por regras e organizações comuns, e não sozinho ou só a dois.
BRICS|BRICS|Grupo iniciado por Brasil, Rússia, Índia e China, depois com a África do Sul e, mais recentemente, outros países.
tratado internacional;tratados internacionais|Tratado internacional|Acordo escrito entre Estados ou organizações, regido pelo direito internacional. No Brasil, o Presidente assina, o Congresso aprova e o Presidente ratifica.
ratificação|Ratificação|Confirmação final de que o país se obriga por um tratado.
arbitragem|Arbitragem|Solução de um conflito por árbitros escolhidos pelas partes, cuja decisão é obrigatória.
autodeterminação dos povos|Autodeterminação dos povos|Direito de cada povo escolher seu governo e seu destino.
denotativa;denotativo;denotação|Denotação|Sentido literal, do dicionário.
conotativa;conotativo;conotação;conotações|Conotação|Sentido figurado ou carregado de sugestões: "coração de pedra".
metonímia|Metonímia|Trocar uma palavra por outra ligada a ela: "ler Machado" (a obra pelo autor).
metáfora|Metáfora|Comparação sem "como": "ele é um leão".
antítese|Antítese|Aproximar ideias opostas: "rir e chorar".
anáfora|Anáfora|Repetir a mesma palavra no começo de frases ou versos.
parassíntese;parassintética|Parassíntese|Formar palavra com prefixo e sufixo ao mesmo tempo: "en+triste+cer". Sem um dos dois a palavra não existe.
neologismo|Neologismo|Palavra nova ou sentido novo para palavra antiga.
pleonasmo|Pleonasmo|Repetir uma ideia: "subir para cima". É vício quando não acrescenta nada.
agente da passiva|Agente da passiva|Na voz passiva, quem pratica a ação: "a cama foi arrumada pela criança".
complemento nominal|Complemento nominal|Completa o sentido de um nome com preposição: "amor à pátria".
objeto direto|Objeto direto|Completa o verbo sem preposição obrigatória: "comprei um livro".
objeto indireto|Objeto indireto|Completa o verbo com preposição obrigatória: "preciso de ajuda".
crase|Crase|Fusão da preposição "a" com o artigo "a", marcada por "à".
capitalismo|Capitalismo|Sistema econômico baseado na propriedade privada dos meios de produção, no trabalho assalariado, no mercado e na busca de lucro.
socialismo|Socialismo|Conjunto de ideias que defende propriedade coletiva ou controle social da produção para reduzir desigualdades.
comunismo|Comunismo|Na teoria de Marx, sociedade sem classes, sem Estado e com propriedade comum. Também designa os regimes de partido único inspirados nela.
fascismo|Fascismo|Movimento autoritário e ultranacionalista, como o de Mussolini: partido único, culto ao líder, violência contra opositores e rejeição da democracia liberal.
nacionalismo|Nacionalismo|Ideia de que a nação é a principal referência política, valorizando seus interesses, cultura e autonomia.
democracia;democracias|Democracia|Governo em que o poder vem do povo, com eleições livres, respeito a direitos e possibilidade de alternância.
realismo|Realismo|Em Relações Internacionais, visão de que os Estados buscam poder e segurança num mundo sem autoridade central. Na literatura, retrato crítico e objetivo da sociedade, como em Machado de Assis.
idealismo|Idealismo|Em Relações Internacionais, aposta na cooperação, no direito e em organizações para evitar guerras.
pragmatismo|Pragmatismo|Decidir pelo que traz resultado concreto, sem se prender a alinhamentos ideológicos. O "pragmatismo responsável" foi a política externa do governo Geisel.
determinismo|Determinismo|Em Geografia, ideia de que o meio natural condiciona a sociedade; associada, de forma simplificada, a Ratzel.
possibilismo|Possibilismo|Em Geografia, ideia de que a natureza oferece possibilidades e o ser humano escolhe e transforma. Ligado a Vidal de La Blache.
positivismo|Positivismo|Corrente de Auguste Comte que valoriza a ciência e a ordem. Inspirou o lema "Ordem e Progresso".
modernismo|Modernismo|Movimento artístico do século XX que rompeu com formas tradicionais. No Brasil, teve como marco a Semana de 1922.
caudilhismo|Caudilhismo|Poder de chefes políticos e militares com liderança pessoal, comum na América hispânica do século XIX.
federalismo|Federalismo|Defesa da divisão do poder entre um governo central e unidades autônomas.
queremismo|Queremismo|Movimento de 1945 com o lema "queremos Getúlio", pela permanência de Vargas no poder.
positivação|Positivação|Transformar um valor ou costume em norma escrita.
Segunda Guerra Mundial;Segunda Guerra|Segunda Guerra Mundial|Conflito de 1939 a 1945 entre o Eixo (Alemanha, Itália, Japão) e os Aliados (entre eles Reino Unido, URSS, EUA e Brasil).
Primeira Guerra Mundial;Primeira Guerra|Primeira Guerra Mundial|Conflito de 1914 a 1918 entre a Entente (França, Reino Unido, Rússia e depois EUA) e os Impérios Centrais (Alemanha, Áustria-Hungria e aliados).
Liga das Nações;Sociedade das Nações|Liga das Nações|Organização criada após a Primeira Guerra para manter a paz. Os EUA não entraram, e ela não impediu a Segunda Guerra; a ONU a substituiu.
Congresso de Viena|Congresso de Viena|Reunião de 1814–1815 que reorganizou a Europa depois de Napoleão, buscando equilíbrio entre as potências.
Bretton Woods|Bretton Woods|Conferência de 1944 que criou o FMI e o Banco Mundial e fixou as moedas em relação ao dólar, ligado ao ouro.
Fundo Monetário Internacional;FMI|FMI|Organismo que empresta a países com problemas nas contas externas, em geral com condições de ajuste.
Banco Mundial|Banco Mundial|Instituição que financia projetos de desenvolvimento e combate à pobreza.
Doutrina Truman|Doutrina Truman|Política dos EUA de 1947 para conter o avanço soviético, marco inicial da Guerra Fria.
Plano Marshall|Plano Marshall|Ajuda econômica dos EUA para reconstruir a Europa ocidental a partir de 1948.
Doutrina Monroe|Doutrina Monroe|Declaração dos EUA de 1823: a Europa não deveria intervir nas Américas ("a América para os americanos").
New Deal|New Deal|Programa de Roosevelt nos anos 1930 contra a Grande Depressão: obras públicas, regulação e proteção social.
União Europeia|União Europeia|Bloco de países europeus com mercado comum, instituições próprias e, para parte deles, moeda única (o euro).
Tribunal Penal Internacional|Tribunal Penal Internacional|Julga pessoas (não Estados) por genocídio, crimes contra a humanidade, crimes de guerra e agressão. Criado pelo Estatuto de Roma.
Estatuto de Roma|Estatuto de Roma|Tratado de 1998 que criou o Tribunal Penal Internacional.
Corte Internacional de Justiça|Corte Internacional de Justiça|Principal órgão judicial da ONU, em Haia; julga disputas entre Estados e dá pareceres.
Convenção de Viena|Convenção de Viena|Nome de vários tratados; os mais citados tratam do direito dos tratados (1969), das relações diplomáticas (1961) e consulares (1963).
Acordo de Paris|Acordo de Paris|Tratado de 2015 sobre clima: limitar o aquecimento bem abaixo de 2 °C, buscando 1,5 °C, com metas definidas por cada país.
Plano de Metas|Plano de Metas|Programa de Juscelino Kubitschek (1956–1961), "50 anos em 5": energia, transporte, indústria e a construção de Brasília.
Plano Cruzado|Plano Cruzado|Plano de 1986 contra a inflação, com congelamento de preços e nova moeda.
Plano Real|Plano Real|Plano de 1994 que estabilizou a inflação, com a URV como transição para o real.
Operação Pan-Americana|Operação Pan-Americana|Proposta de JK, em 1958, para combater o subdesenvolvimento na América com apoio dos EUA.
Política Externa Independente|Política Externa Independente|Orientação dos governos Jânio e Goulart (1961–1964): autonomia diante dos blocos da Guerra Fria e novos parceiros.
Semana de Arte Moderna|Semana de Arte Moderna|Evento de 1922, em São Paulo, que lançou o modernismo brasileiro.
Ato Adicional|Ato Adicional|Reforma de 1834 na Constituição do Império: criou assembleias provinciais e a regência una.
Lei de Terras|Lei de Terras|Lei de 1850: terra pública só podia ser adquirida por compra, o que dificultou o acesso dos pobres e libertos.
Primeiro Reinado|Primeiro Reinado|Governo de D. Pedro I, de 1822 a 1831.
Era Vargas|Era Vargas|Período de 1930 a 1945 em que Getúlio Vargas governou o Brasil.
Idade Média|Idade Média|Período da história europeia entre a queda de Roma (476) e, pela divisão tradicional, 1453.
Ministério Público|Ministério Público|Instituição independente que defende a ordem jurídica e os interesses da sociedade, por exemplo propondo ações penais.
Supremo Tribunal Federal;STF|STF|Cúpula do Judiciário brasileiro e guardião da Constituição, com 11 ministros.
autotutela|Autotutela|Poder da administração de rever os próprios atos: anular os ilegais e revogar os inconvenientes, sem precisar do Judiciário.
ato administrativo;atos administrativos|Ato administrativo|Declaração de vontade da administração que produz efeitos jurídicos. Elementos: competência, finalidade, forma, motivo e objeto.
processo administrativo|Processo administrativo|Sequência de atos pela qual a administração decide algo, com direito de defesa.
prazo decadencial|Prazo decadencial|Prazo cujo fim faz perder o próprio direito. A administração tem 5 anos para anular ato favorável a alguém, salvo má-fé (Lei 9.784, art. 54).
contraditório|Contraditório|Direito de conhecer o que se diz contra você e responder.
ampla defesa|Ampla defesa|Direito de usar todos os meios lícitos para se defender.
devido processo legal|Devido processo legal|Ninguém perde a liberdade ou os bens sem um processo que siga a lei.
dolo;doloso;dolosa|Dolo|Intenção de produzir o resultado, ou aceitação do risco de produzi-lo.
responsabilidade objetiva|Responsabilidade objetiva|Dever de indenizar sem precisar provar culpa. É a regra para o Estado (art. 37, §6º).
pessoa jurídica|Pessoa jurídica|Entidade com direitos e deveres próprios, separada das pessoas que a formam: empresa, associação, município.
usucapião|Usucapião|Aquisição de um bem pela posse prolongada, cumpridos os requisitos da lei.
LINDB|LINDB|Lei de Introdução às Normas do Direito Brasileiro: trata da vigência, aplicação e interpretação das leis.
CTN|CTN|Código Tributário Nacional (Lei 5.172/1966): as normas gerais sobre tributos.
EUA|EUA|Estados Unidos da América.
URSS|URSS|União das Repúblicas Socialistas Soviéticas (1922–1991), Estado socialista liderado pela Rússia.
CACD|CACD|Concurso de Admissão à Carreira de Diplomata, organizado para o Instituto Rio Branco.
CESPE;CEBRASPE|Cebraspe (Cespe)|Banca de concursos ligada à Universidade de Brasília; famosa pelos itens de Certo ou Errado.
FGV|FGV|Fundação Getulio Vargas: ensino, pesquisa e banca de concursos.
VUNESP|Vunesp|Fundação da Unesp que organiza vestibulares e concursos.
QUADRIX|Quadrix|Banca organizadora de concursos.
IBFC|IBFC|Instituto Brasileiro de Formação e Capacitação, banca de concursos.
AOCP|AOCP|Banca organizadora de concursos.
FUNDATEC|Fundatec|Fundação do Rio Grande do Sul que organiza concursos.
IDH|IDH|Índice de Desenvolvimento Humano: mede renda, educação e expectativa de vida, de 0 a 1.
PNB|PNB|Produto Nacional Bruto: renda gerada pelos residentes do país, no país e fora dele.
IPCA|IPCA|Índice oficial de inflação do Brasil, medido pelo IBGE.
CDI|CDI|Taxa dos empréstimos entre bancos, muito usada como referência de investimentos.
BCB;BACEN|Banco Central (BCB)|Autoridade que cuida da moeda, dos juros básicos e da supervisão dos bancos.
CMN|CMN|Conselho Monetário Nacional: órgão máximo que define as regras da moeda e do crédito.
CVM|CVM|Comissão de Valores Mobiliários: fiscaliza o mercado de capitais.
BNDES;BNDE|BNDES|Banco Nacional de Desenvolvimento Econômico e Social, que financia investimentos de longo prazo. Criado em 1952 como BNDE.
SUMOC|Sumoc|Superintendência da Moeda e do Crédito (1945–1964), antecessora do Banco Central.
URV|URV|Unidade Real de Valor: unidade de conta usada em 1994 na passagem para o real.
FED|Fed|Federal Reserve, o banco central dos Estados Unidos.
FGTS|FGTS|Fundo de Garantia do Tempo de Serviço: depósito mensal do empregador em conta do trabalhador.
CLT|CLT|Consolidação das Leis do Trabalho (1943).
IPTU|IPTU|Imposto municipal sobre imóveis urbanos.
ISS;ISSQN|ISS|Imposto municipal sobre serviços.
ITBI|ITBI|Imposto municipal sobre a transmissão onerosa de imóveis entre vivos.
ITCMD|ITCMD|Imposto estadual sobre herança e doação.
ICMS|ICMS|Imposto estadual sobre circulação de mercadorias e alguns serviços.
IPVA|IPVA|Imposto estadual sobre veículos.
ITR|ITR|Imposto federal sobre a propriedade rural.
IPI|IPI|Imposto federal sobre produtos industrializados.
CBS|CBS|Contribuição sobre Bens e Serviços, tributo federal criado pela reforma tributária.
IBS|IBS|Imposto sobre Bens e Serviços, de estados e municípios, criado pela reforma tributária.
CTB|CTB|Código de Trânsito Brasileiro.
CPC|CPC|Código de Processo Civil.
LRF|LRF|Lei de Responsabilidade Fiscal (LC 101/2000): limites e regras para gastar o dinheiro público.
LEP|LEP|Lei de Execução Penal.
STJ|STJ|Superior Tribunal de Justiça: uniformiza a interpretação das leis federais.
CGU|CGU|Controladoria-Geral da União: controle interno e combate à corrupção no Executivo federal.
OAB|OAB|Ordem dos Advogados do Brasil.
OMS|OMS|Organização Mundial da Saúde.
OIT|OIT|Organização Internacional do Trabalho.
OEA|OEA|Organização dos Estados Americanos.
FAO|FAO|Organização das Nações Unidas para a Alimentação e a Agricultura.
UNESCO|Unesco|Agência da ONU para educação, ciência e cultura.
UNCTAD|Unctad|Conferência da ONU sobre Comércio e Desenvolvimento.
PNUMA|Pnuma|Programa das Nações Unidas para o Meio Ambiente.
UNRWA|UNRWA|Agência da ONU de assistência aos refugiados palestinos.
UNIFIL|Unifil|Força Interina da ONU no Líbano.
MINUSTAH|Minustah|Missão da ONU no Haiti (2004–2017), com comando militar brasileiro.
ECOSOC|Ecosoc|Conselho Econômico e Social da ONU.
AGNU|AGNU|Assembleia Geral das Nações Unidas.
CSNU|CSNU|Conselho de Segurança das Nações Unidas: cuida da paz e segurança; tem cinco membros permanentes com veto.
CDH|CDH|Conselho de Direitos Humanos da ONU.
CIJ;ICJ|CIJ|Corte Internacional de Justiça, em Haia; julga disputas entre Estados.
TPI|TPI|Tribunal Penal Internacional: julga pessoas por genocídio, crimes de guerra, contra a humanidade e agressão.
CNUDM|CNUDM|Convenção das Nações Unidas sobre o Direito do Mar (Montego Bay, 1982).
ZEE|ZEE|Zona Econômica Exclusiva: faixa até 200 milhas em que o país explora os recursos do mar.
BBNJ|BBNJ|Acordo sobre a biodiversidade marinha em áreas além da jurisdição nacional (alto-mar).
TNP|TNP|Tratado de Não Proliferação de Armas Nucleares (1968).
TPAN|TPAN|Tratado sobre a Proibição de Armas Nucleares (2017).
NPT|NPT|Sigla em inglês do Tratado de Não Proliferação Nuclear.
UNFCCC|UNFCCC|Convenção-Quadro da ONU sobre Mudança do Clima (1992).
IPCC|IPCC|Painel científico da ONU sobre mudanças climáticas.
NDC;NDCs|NDC|Contribuição Nacionalmente Determinada: a meta climática que cada país define no Acordo de Paris.
ODS|ODS|Objetivos de Desenvolvimento Sustentável: 17 metas da Agenda 2030 da ONU.
ESG|ESG|Critérios ambientais, sociais e de governança usados para avaliar empresas.
OCDE|OCDE|Organização para a Cooperação e Desenvolvimento Econômico, fórum de políticas públicas de países em geral ricos.
OPEP|Opep|Organização dos Países Exportadores de Petróleo.
BIRD|BIRD|Banco Internacional para Reconstrução e Desenvolvimento, parte do Banco Mundial.
BID|BID|Banco Interamericano de Desenvolvimento.
NDB|NDB|Novo Banco de Desenvolvimento, o banco do BRICS.
AIIB|AIIB|Banco Asiático de Investimento em Infraestrutura, liderado pela China.
GATT|GATT|Acordo Geral sobre Tarifas e Comércio (1947), que antecedeu a OMC.
GATS|GATS|Acordo geral da OMC sobre o comércio de serviços.
TRIPS|TRIPS|Acordo da OMC sobre propriedade intelectual.
UNASUL|Unasul|União de Nações Sul-Americanas, criada em 2008.
CELAC|Celac|Comunidade de Estados Latino-Americanos e Caribenhos, sem EUA e Canadá.
CEPAL|Cepal|Comissão Econômica da ONU para a América Latina e o Caribe; base do pensamento desenvolvimentista.
SELA|SELA|Sistema Econômico Latino-Americano e do Caribe.
ALALC|Alalc|Associação Latino-Americana de Livre Comércio (1960), substituída pela Aladi.
ALADI|Aladi|Associação Latino-Americana de Integração (1980).
PARLASUL|Parlasul|Parlamento do Mercosul.
ZOPACAS|Zopacas|Zona de Paz e Cooperação do Atlântico Sul (1986).
OTCA|OTCA|Organização do Tratado de Cooperação Amazônica.
IBAS|IBAS|Fórum de diálogo entre Índia, Brasil e África do Sul.
CPLP|CPLP|Comunidade dos Países de Língua Portuguesa.
IIRSA|IIRSA|Iniciativa para a Integração da Infraestrutura Regional Sul-Americana.
ASEAN|Asean|Associação de Nações do Sudeste Asiático.
APEC|Apec|Fórum de Cooperação Econômica Ásia-Pacífico.
RCEP|RCEP|Parceria Econômica Regional Abrangente: acordo comercial da Ásia-Pacífico.
NAFTA|Nafta|Acordo de Livre Comércio da América do Norte (1994), substituído pelo USMCA.
EFTA|EFTA|Associação Europeia de Livre Comércio (Islândia, Liechtenstein, Noruega e Suíça).
COMECON|Comecon|Conselho de cooperação econômica do bloco soviético.
BRIC|BRIC|Brasil, Rússia, Índia e China; com a África do Sul virou BRICS.
OIC|OIC|Organização para a Cooperação Islâmica.
FARC|Farc|Forças Armadas Revolucionárias da Colômbia, antiga guerrilha.
PROSUB|Prosub|Programa brasileiro de desenvolvimento de submarinos.
CBERS|CBERS|Satélites de recursos terrestres feitos por Brasil e China.
INPE|Inpe|Instituto Nacional de Pesquisas Espaciais, que monitora o desmatamento.
ANP|ANP|Agência Nacional do Petróleo, Gás Natural e Biocombustíveis.
PND|PND|Plano Nacional de Desenvolvimento; o II PND foi lançado no governo Geisel.
PAEG|Paeg|Plano de Ação Econômica do Governo (1964), do governo Castelo Branco.
SALTE|Plano Salte|Plano do governo Dutra para Saúde, Alimentação, Transporte e Energia.
PRONAF|Pronaf|Programa de crédito para a agricultura familiar.
PRODECER|Prodecer|Programa nipo-brasileiro de desenvolvimento agrícola do Cerrado.
UDN|UDN|União Democrática Nacional, partido de oposição a Vargas (1945–1965).
PTB|PTB|Partido Trabalhista Brasileiro, ligado a Vargas e Goulart no período 1945–1965.
PSD|PSD|Partido Social Democrático; o de 1945–1965 foi o de Dutra e JK.
PCB|PCB|Partido Comunista Brasileiro, fundado em 1922.
MST|MST|Movimento dos Trabalhadores Rurais Sem Terra.
FHC|FHC|Fernando Henrique Cardoso, presidente de 1995 a 2002.
ABL|ABL|Academia Brasileira de Letras.
MPB|MPB|Música Popular Brasileira.
USP|USP|Universidade de São Paulo.
UBS|UBS|Unidade Básica de Saúde, o posto do SUS.
SUS|SUS|Sistema Único de Saúde.
HIV|HIV|Vírus da imunodeficiência humana, causador da aids.
DNA|DNA|Molécula que guarda a informação genética.
IMC|IMC|Índice de Massa Corporal: peso dividido pela altura ao quadrado.
TPM|TPM|Tensão pré-menstrual.
GPS|GPS|Sistema de posicionamento por satélite.
CEO|CEO|Diretor-presidente de uma empresa.
NTFS|NTFS|Sistema de arquivos padrão do Windows, com permissões e arquivos grandes.
UEFI|UEFI|Firmware moderno que inicia o computador, sucessor da BIOS.
NFC|NFC|Comunicação por aproximação, usada em pagamentos.
CCM|CCM|Cadastro de Contribuintes Mobiliários do município.
TQM|TQM|Gestão da Qualidade Total.
IELTS|IELTS|Exame internacional de proficiência em inglês.
ENEM|Enem|Exame Nacional do Ensino Médio.
PISA|Pisa|Avaliação internacional de estudantes feita pela OCDE.
DIP|DIP|Departamento de Imprensa e Propaganda (censura e propaganda do Estado Novo). Em Direito, também "Direito Internacional Público".
legitimidade|Legitimidade|Qualidade do que é aceito como justo e válido. No processo, ser a parte certa para agir.
autodeterminação|Autodeterminação dos povos|Direito de cada povo decidir seu próprio destino político.
extradição|Extradição|Entrega de uma pessoa a outro país para ser processada ou cumprir pena.
deportação|Deportação|Retirada compulsória de estrangeiro em situação migratória irregular.
expulsão|Expulsão|Retirada compulsória de estrangeiro condenado por crime, com impedimento de voltar.
refugiados;refugiado|Refugiado|Quem deixou seu país por perseguição ou grave violação de direitos e recebe proteção de outro.
denúncia do tratado|Denúncia de tratado|Ato pelo qual um Estado sai de um tratado.
jus cogens|Jus cogens|Normas imperativas do direito internacional, que nenhum tratado pode contrariar.
pacta sunt servanda|Pacta sunt servanda|Latim: os acordos devem ser cumpridos.
ex officio;de ofício|De ofício|Por iniciativa própria, sem precisar de pedido.
erga omnes|Erga omnes|Com efeito contra todos, não só entre as partes.
ex tunc|Ex tunc|Efeito retroativo, desde a origem.
ex nunc|Ex nunc|Efeito só daqui para frente.
indenização|Indenização|Pagamento para reparar um dano.
ressarcimento|Ressarcimento|Devolução do que se gastou ou perdeu.
exoneração|Exoneração|Saída do cargo sem caráter de punição, a pedido ou por decisão da administração.
demissão|Demissão|No serviço público, é punição: perda do cargo por falta grave.
remoção|Remoção|No serviço público: deslocamento do servidor para outro local, no mesmo quadro.
redistribuição|Redistribuição|No serviço público: deslocamento do cargo para outro órgão do mesmo Poder.
oligarquia;oligarquias|Oligarquia|Governo ou domínio de um pequeno grupo.
clientelismo|Clientelismo|Troca de favores por apoio político.
patrimonialismo|Patrimonialismo|Confusão entre o que é público e o que é privado de quem governa.
abolicionismo;abolicionista|Abolicionismo|Movimento pelo fim da escravidão.
romantismo|Romantismo|Movimento artístico do século XIX que valorizava emoção, indivíduo e nação.
naturalismo|Naturalismo|Vertente literária que explica o comportamento pelo meio e pela hereditariedade, como em O cortiço.
parnasianismo|Parnasianismo|Poesia que prioriza a forma perfeita e a objetividade.
simbolismo|Simbolismo|Poesia sugestiva e musical, voltada ao subjetivo.
arcadismo|Arcadismo|Estilo do século XVIII, de vida simples no campo e inspiração clássica.
barroco|Barroco|Estilo do século XVII, de contrastes entre fé e razão.
historiografia|Historiografia|O estudo e a escrita da história; o conjunto das interpretações dos historiadores.
unilateralismo|Unilateralismo|Agir sozinho, sem depender de acordo com outros países.
interdependência|Interdependência|Situação em que países dependem uns dos outros, de modo que o que afeta um afeta os demais.
hegemonia|Hegemonia|Liderança predominante de um país ou grupo sobre os demais.
geopolítica;geopolítico|Geopolítica|Análise das relações entre poder e território.
urbanização|Urbanização|Crescimento da parcela da população que vive em cidades.
metropolização|Metropolização|Concentração de população e funções em grandes cidades e suas vizinhas.
fecundidade|Taxa de fecundidade|Número médio de filhos por mulher.
transição demográfica|Transição demográfica|Passagem de altas para baixas taxas de natalidade e mortalidade.
saneamento|Saneamento|Água tratada, esgoto, lixo e drenagem.
commodity;commodities|Commodity|Produto básico e padronizado, com preço definido no mercado mundial, como soja e minério.
recessão|Recessão|Queda da atividade econômica por um período.
elasticidade-preço|Elasticidade-preço|Quanto a quantidade muda quando o preço muda.
inelástica;inelástico|Inelástico|Que reage pouco: o preço muda e a quantidade quase não muda.
monopólio|Monopólio|Mercado com um único vendedor.
oligopólio|Oligopólio|Mercado dominado por poucas empresas.
externalidade;externalidades|Externalidade|Efeito de uma atividade sobre terceiros que o preço não considera, como poluição.
câmbio|Câmbio|Preço de uma moeda em outra.
ambiguidade|Ambiguidade|Quando algo permite mais de uma interpretação.
detrimento|Em detrimento de|Com prejuízo de; deixando em segundo plano.
prescindir;prescinde|Prescindir|Dispensar, não precisar. "Imprescindível" é o que não se pode dispensar.
outrossim|Outrossim|Além disso.
destarte|Destarte|Desse modo.
conquanto|Conquanto|Embora.
porquanto|Porquanto|Porque.
mister|É mister|É necessário.
corroborar;corrobora|Corroborar|Confirmar, reforçar.
ratificar;ratifica|Ratificar|Confirmar.
retificar;retifica|Retificar|Corrigir.
mitigar;mitiga|Mitigar|Diminuir, atenuar.
fomentar;fomenta|Fomentar|Incentivar, estimular.
preconizar;preconiza|Preconizar|Recomendar, defender.
salvaguardas;salvaguarda|Salvaguarda|Medida de proteção. No comércio, restrição temporária a importações que ameaçam a indústria.
dumping|Dumping|Exportar a preço abaixo do praticado no próprio mercado; a OMC permite reagir.
`;
const M=new Map(),E=[];D.trim().split('\n').forEach(l=>{const[f,t,x]=l.split('|');const i=E.push([t,x])-1;f.split(';').forEach(k=>M.set(k.toLowerCase(),i))});
const esc=s=>s.replace(/[.*+?^${}()[\]\\]/g,'\\$&');
const RE=new RegExp('(?<![\\p{L}\\p{N}_-])(?:'+[...M.keys()].sort((a,b)=>b.length-a.length).map(esc).join('|')+')(?![\\p{L}\\p{N}_-])','giu');
/* onde marcar: enunciado, texto de apoio e explicação; alternativas só depois de respondidas */
const ONDE='.q .txt,.q .fb,#lt .bd,.eq-txt,.sl-k,.ss-e,.ss-tx,.ss-x,.eq:has(.eq-side) .eq-alts .tx,.ss-al.ok,.ss-al.no';
const FORA='textarea,input,select,summary,a,.gl,script,style';
/* siglas só valem em maiúsculas, para não marcar palavra comum */
const SIG=new Set(['loa','ldo','ppa','onu','omc','otan','pib','brics','fmi','stf','ctn','lindb']);
D.trim().split('\n').forEach(l=>l.split('|')[0].split(';').forEach(k=>{if(k===k.toUpperCase())SIG.add(k.toLowerCase())}));
function marca(el,pula){const feitos=new Set([...el.querySelectorAll('.gl')].map(g=>g.dataset.g));if(pula!=null)feitos.add(String(pula));
 const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),L=[];let n;while((n=w.nextNode()))if(!n.parentElement.closest(FORA))L.push(n);
 for(const no of L){const s=no.nodeValue;let de=0,fr=null;RE.lastIndex=0;let m;
  while((m=RE.exec(s))){const k=m[0].toLowerCase(),i=M.get(k);if(i==null||feitos.has(String(i))||(SIG.has(k)&&m[0]!==m[0].toUpperCase()))continue;feitos.add(String(i));
   fr=fr||document.createDocumentFragment();fr.append(s.slice(de,m.index));const a=document.createElement('span');a.className='gl';a.dataset.g=i;a.setAttribute('role','button');a.tabIndex=0;a.textContent=m[0];fr.append(a);de=m.index+m[0].length}
  if(fr){fr.append(s.slice(de));no.replaceWith(fr)}}}
let t=0;const passa=()=>{t=0;try{document.querySelectorAll(ONDE).forEach(marca)}catch(e){}};
const pede=()=>{if(!t)t=setTimeout(passa,120)};
const st=document.createElement('style');st.textContent='.gl{text-decoration:underline dotted;text-decoration-thickness:1.5px;text-underline-offset:4px;text-decoration-color:color-mix(in srgb,currentColor 55%,transparent);cursor:help}.gl:focus-visible{outline:2px solid currentColor;border-radius:3px}'+
'#glc{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(14px + env(safe-area-inset-bottom,0px));width:min(560px,calc(100vw - 24px));max-height:55vh;overflow:auto;box-sizing:border-box;z-index:99999;background:#0e343d;color:#fff;border-radius:16px;padding:16px 18px;box-shadow:0 12px 40px rgba(0,0,0,.35);font-size:1rem;line-height:1.55}#glc h4{margin:0 44px 6px 0;font-size:1.1rem;color:#f5c542}#glc p{margin:0}#glc button{position:absolute;top:8px;right:8px;width:44px;height:44px;border:0;background:none;color:#fff;font-size:1.4rem;cursor:pointer}';
document.head.append(st);
let tm=0;const fecha=()=>{clearTimeout(tm);document.getElementById('glc')?.remove()};
function abre(i){fecha();const[tt,x]=E[i],c=document.createElement('div');c.id='glc';c.setAttribute('role','dialog');c.setAttribute('aria-label',tt);
 const bt=(tx,rot,f,cl)=>{const b=document.createElement('button');b.type='button';b.textContent=tx;b.className=cl;b.setAttribute('aria-label',rot);b.onclick=f;return b};
 const h=document.createElement('h4');h.textContent=tt;const p=document.createElement('p');p.textContent=x;const barra=document.createElement('i');
 c.append(bt('×','Fechar',fecha,'gx'),bt('Estudar','Abrir a página de estudo',()=>{fecha();wiki(i)},'gm'),h,p,barra);document.body.append(c);
 /* some sozinho depois do tempo de leitura; enquanto o dedo ou o mouse está em cima, espera */
 const ms=Math.min(40000,Math.max(8000,x.length*80));
 const conta=()=>{clearTimeout(tm);barra.style.animation='none';barra.offsetWidth;barra.style.animation='glt '+ms+'ms linear forwards';tm=setTimeout(fecha,ms)};
 const para=()=>{clearTimeout(tm);barra.style.animation='none'};
 c.addEventListener('pointerenter',para);c.addEventListener('pointerdown',para);c.addEventListener('pointerleave',conta);c.addEventListener('pointercancel',conta);conta()}
/* página de estudo dentro do site */
const volta=[];
const no=(tag,tx,cl)=>{const e=document.createElement(tag);if(tx)e.textContent=tx;if(cl)e.className=cl;return e};
function ligados(i,texto){const L=new Set();const acha=(s,fn)=>{RE.lastIndex=0;let m;while((m=RE.exec(s))){const k=m[0].toLowerCase();if(SIG.has(k)&&m[0]!==m[0].toUpperCase())continue;fn(M.get(k))}};
 acha(texto,j=>{if(j!==i)L.add(j)});E.forEach(([,x],j)=>{if(j!==i)acha(x,k=>{if(k===i)L.add(j)})});return [...L].slice(0,14)}
function wiki(i,voltando){const antigo=document.getElementById('wk');if(antigo&&!voltando)volta.push(+antigo.dataset.i);antigo?.remove();
 const[tt,x]=E[i],art=(window.__wiki||{})[tt]||'';const c=no('div');c.id='wk';c.dataset.i=i;c.setAttribute('role','dialog');c.setAttribute('aria-label',tt);
 const cs=getComputedStyle(document.body),fundo=cs.backgroundColor;c.style.background=/rgba\(0, 0, 0, 0\)|transparent/.test(fundo)?'#fbf7ef':fundo;c.style.color=cs.color;
 const top=no('div','','wk-top');const bt=(tx,f)=>{const b=no('button',tx);b.type='button';b.onclick=f;top.append(b)};
 bt(volta.length?'‹ Voltar':'‹ Fechar',()=>{if(volta.length)wiki(volta.pop(),true);else fechaWiki()});bt('Salvar PDF',()=>window.print());bt('×',fechaWiki);
 const d=no('div','','wk-c');d.append(no('h2',tt),no('p',x,'wk-res'));
 let ul=null;for(const l of art.split('\n')){const v=l.trim();if(!v){ul=null;continue}
  if(v.startsWith('## ')){ul=null;d.append(no('h3',v.slice(3)))}else if(v.startsWith('- ')){if(!ul){ul=no('ul');d.append(ul)}ul.append(no('li',v.slice(2)))}else{ul=null;d.append(no('p',v))}}
 if(!art)d.append(no('p','O texto longo deste termo ainda não foi escrito.','wk-nada'));
 const lig=ligados(i,x+' '+art);if(lig.length){d.append(no('h3','Veja também'));const n=no('div','','wk-lig');for(const j of lig){const b=no('button',E[j][0]);b.type='button';b.onclick=()=>wiki(j);n.append(b)}d.append(n)}
 c.append(top,d);document.body.append(c);marca(d,i)}
function fechaWiki(){volta.length=0;document.getElementById('wk')?.remove()}
st.textContent+='@keyframes glt{from{width:100%}to{width:0}}#glc i{display:block;height:3px;margin:12px 0 -6px;background:#f5c542;border-radius:2px}#glc h4{margin-right:150px}#glc button.gm{right:56px;width:auto;padding:0 14px;font-size:.95rem;background:#f5c542;color:#0e343d;border-radius:10px;font-weight:700}'+
'#wk{position:fixed;inset:0;z-index:99998;overflow:auto;-webkit-overflow-scrolling:touch}#wk .wk-top{position:sticky;top:0;display:flex;gap:8px;justify-content:space-between;padding:calc(8px + env(safe-area-inset-top,0px)) 12px 8px;background:#0e343d}#wk button{font:inherit;min-height:44px;min-width:44px;padding:0 14px;border-radius:10px;border:1px solid currentColor;background:none;color:inherit;cursor:pointer}#wk .wk-top button{color:#fff}'+
'#wk .wk-c{max-width:68ch;margin:0 auto;padding:18px 18px 60px;line-height:1.7;font-size:1.05rem}#wk h2{margin:0 0 8px;font-size:1.6rem}#wk h3{margin:22px 0 6px;font-size:1.15rem}#wk .wk-res{border-left:4px solid #f5c542;padding-left:12px}#wk .wk-nada{opacity:.65}#wk .wk-lig{display:flex;flex-wrap:wrap;gap:8px}'+
'@media print{body:has(#wk)>*:not(#wk){display:none!important}#wk{position:static;overflow:visible;background:#fff!important;color:#000!important}#wk .wk-top,#wk .wk-lig,#wk .wk-nada{display:none!important}}';
/* na captura: tocar no termo não pode marcar a alternativa que está embaixo */
document.addEventListener('click',e=>{const g=e.target.closest?.('.gl');if(g){e.preventDefault();e.stopPropagation();g.closest('#wk')?wiki(+g.dataset.g):abre(+g.dataset.g);return}if(!e.target.closest?.('#glc'))fecha()},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(document.getElementById('glc'))fecha();else fechaWiki()}else if((e.key==='Enter'||e.key===' ')&&e.target.classList?.contains('gl')){e.preventDefault();e.stopPropagation();e.target.closest('#wk')?wiki(+e.target.dataset.g):abre(+e.target.dataset.g)}},true);
new MutationObserver(pede).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
window.__glos={termos:E.length,passa,titulos:E.map(e=>e[0]),wiki};pede();
})();
