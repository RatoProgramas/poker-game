/* Idiomas: traduz os textos na tela. '#' = número ou carta, '@' = nome de personagem */
const LNAMES=[...WHO.slice(1).map(w=>w.n),...EXTRA].sort((a,b)=>b.length-a.length).join('|');
const LTOK=new RegExp(`(?<![\\p{L}\\d])(?:${LNAMES})(?![\\p{L}\\d])|(?<=(?:de|até|e|com|alta|Trinca de|Par de|,) )[AKQJ](?=$|[ ,.:])|[+−-]?\\d[\\d.,]*\\d%?|[+−-]?\\d%?`,'gu');
const lkey=t=>{const v=[];return[t.replace(LTOK,m=>{v.push(m);return/^[+−-]?\d|^[AKQJ]$/.test(m)?'#':'@'}),v]};
const LDIC=`Mesa de poker|Poker table|Mesa de póker
Menu e regras|Menu and rules|Menú y reglas
Pote|Pot|Bote
O que eu faço?|Any advice?|¿Qué hago?
Menu inicial|Start menu|Menú inicial
Seu avatar|Your avatar|Tu avatar
Missões, # estrelas|Missions, # stars|Misiones, # estrellas
Aprender jogando|Learn by playing|Aprender jugando
Uma mão guiada, passo a passo|One guided hand, step by step|Una mano guiada, paso a paso
Já sei jogar|I can play|Ya sé jugar
Torneio de #|Tournament of #|Torneo de #
Carreira|Career|Carrera
Fase # de #|Stage # of #|Fase # de #
Hoje|Today|Hoy
Desafio e missões|Challenge, missions|Desafío y misiones
Tudo feito|All done|Todo hecho
Escola|School|Escuela
Números|Stats|Números
Regras|Rules|Reglas
Ajustes|Settings|Ajustes
Menu|Menu|Menú
Voltar ao jogo|Back to the game|Volver al juego
Novo jogo|New game|Juego nuevo
Escolher modo|Choose a mode|Elegir modo
Todos os modos|All modes|Todos los modos
Mesa, desafio e liga|Table, challenge, league|Mesa, desafío y liga
Lições e treino|Lessons and practice|Lecciones y práctica
Rivais|Rivals|Rivales
Sinais e placar|Tells and record|Señales y marcador
Montar o rosto|Build your face|Armar la cara
Seu desempenho|How you are doing|Tu rendimiento
Rever e refazer mãos|Review and replay hands|Ver y rehacer manos
Conquistas|Achievements|Logros
# de #|# of #|# de #
Liga e recordes|League and records|Liga y récords
Mãos e modalidades|Hands and variants|Manos y variantes
Som, idioma e visual|Sound, language, look|Sonido, idioma y aspecto
Tela inicial|Start screen|Pantalla inicial
O jogo fica salvo|Your game is saved|El juego queda guardado
Levantar da mesa livre|Leave the open table|Levantarse de la mesa libre
Saldo atual|Current balance|Saldo actual
Voltar|Back|Volver
Começar torneio|Start tournament|Empezar torneo
Abandonar o jogo atual e começar|Drop the current game and start|Dejar el juego actual y empezar
Texas Hold'em, # jogadores, # fichas|Texas Hold'em, # players, # chips|Texas Hold'em, # jugadores, # fichas
Omaha, # jogadores, # fichas|Omaha, # players, # chips|Omaha, # jugadores, # fichas
Short Deck, # jogadores, # fichas|Short Deck, # players, # chips|Short Deck, # jugadores, # fichas
Mudar regras do torneio|Change tournament rules|Cambiar reglas del torneo
Modalidade, fichas, ritmo e dificuldade|Variant, chips, pace, difficulty|Variante, fichas, ritmo y dificultad
Rápidos|Quick|Rápidos
Blinds sobem a cada # mãos|Blinds go up every # hands|Las ciegas suben cada # manos
Duelo|Duel|Duelo
Contra um chefe|Against a boss|Contra un jefe
Mesa livre|Open table|Mesa libre
Saia quando quiser|Leave any time|Sal cuando quieras
Uma mão guiada|One guided hand|Una mano guiada
Diferentes|Different|Diferentes
Curingas|Wild rules|Comodines
A regra muda a cada mão|The rule changes every hand|La regla cambia en cada mano
Sobrevivência|Survival|Supervivencia
Rivais sem fim|Endless rivals|Rivales sin fin
Duplas|Pairs|Parejas
Dois contra dois|Two against two|Dos contra dos
Até a mesa final|Up to the final table|Hasta la mesa final
Longos|Long|Largos
Desafio e quebra-cabeça|Challenge and puzzle|Desafío y acertijo
Outras cartas|Other card games|Otras cartas
Até # pontos|Up to # points|Hasta # puntos
Vinte e um|Blackjack|Veintiuno
Contra a @|Against @|Contra @
Regras do torneio|Tournament rules|Reglas del torneo
Modalidade|Variant|Variante
Adversários|Opponents|Rivales
Fichas iniciais|Starting chips|Fichas iniciales
Ritmo|Pace|Ritmo
Rápido|Fast|Rápido
Longo|Slow|Largo
Dificuldade|Difficulty|Dificultad
Fácil|Easy|Fácil
Difícil|Hard|Difícil
Recompensa por eliminação|Knockout bounty|Recompensa por eliminar
#ª temporada|Season #|Temporada #
A taça do bar|The bar trophy|La copa del bar
Bar do bairro|Corner bar|Bar del barrio
Fácil, # rivais|Easy, # rivals|Fácil, # rivales
Normal, # rivais|Normal, # rivals|Normal, # rivales
Difícil, # rivais|Hard, # rivals|Difícil, # rivales
Clube da cidade|City club|Club de la ciudad
Vença a fase anterior|Win the stage before|Gana la fase anterior
Vencida. Jogar de novo|Won. Play again|Ganada. Jugar de nuevo
Cassino da serra|Mountain casino|Casino de la sierra
Circuito nacional|National circuit|Circuito nacional
Grande final|Grand final|Gran final
A Dama do Baralho|The Lady of the Deck|La Dama de la Baraja
Lisboa|Lisbon|Lisboa
De volta ao bar|Back to the bar|De vuelta al bar
Agressivo e frio.|Aggressive and cold.|Agresivo y frío.
Cada erro custa caro.|Every mistake costs you.|Cada error cuesta caro.
Paciente, lê seus blefes.|Patient, reads your bluffs.|Paciente, lee tus faroles.
Os dois começam com # fichas.|Both start with # chips.|Los dos empiezan con # fichas.
O Barão|The Baron|El Barón
mãos jogadas|hands played|manos jugadas
mãos vencidas|hands won|manos ganadas
maior pote ganho|biggest pot won|mayor bote ganado
torneios vencidos|tournaments won|torneos ganados
blefes que deram certo|bluffs that worked|faroles que funcionaron
blefes que deram certo, em #|bluffs that worked, out of #|faroles que funcionaron, de #
boas decisões|good decisions|buenas decisiones
saldo na mesa livre|open table balance|saldo en la mesa libre
fases da carreira|career stages|fases de la carrera
recorde na Sobrevivência|Survival record|récord en Supervivencia
lições completas|lessons completed|lecciones completas
Seu estilo|Your style|Tu estilo
Jogue mais # mãos para ver seu perfil.|Play # more hands to see your profile.|Juega # manos más para ver tu perfil.
Jogue mais # mão para ver seu perfil.|Play # more hand to see your profile.|Juega # mano más para ver tu perfil.
Progresso salvo neste aparelho.|Progress saved on this device.|Progreso guardado en este dispositivo.
Progresso salvo na sua conta e neste aparelho.|Progress saved to your account and this device.|Progreso guardado en tu cuenta y en este dispositivo.
Progresso salvo só neste aparelho|Progress saved only on this device|Progreso guardado solo en este dispositivo
seu acesso ao jogo é de leitura.|you have view-only access to the game.|tu acceso al juego es de solo lectura.
Não deu para salvar na conta agora.|Couldn't save to your account right now.|No se pudo guardar en la cuenta ahora.
O progresso está neste aparelho.|Your progress is on this device.|El progreso está en este dispositivo.
Melhor mão|Best hand|Mejor mano
Vença uma mão no confronto para registrar.|Win a hand at showdown to record one.|Gana una mano al mostrar cartas para registrarla.
Como os rivais veem você|How rivals see you|Cómo te ven los rivales
Ainda sem um padrão claro nos seus blefes.|No clear pattern in your bluffs yet.|Aún sin un patrón claro en tus faroles.
Como quem blefa muito|As someone who bluffs a lot|Como alguien que farolea mucho
eles pagam mais as suas apostas.|they call your bets more.|pagan más tus apuestas.
Como quem só aposta com jogo|As someone who only bets with a hand|Como alguien que solo apuesta con juego
seus blefes funcionam mais.|your bluffs work more often.|tus faroles funcionan más.
Você desiste bastante, então eles pressionam mais.|You fold a lot, so they push harder.|Te retiras mucho, así que presionan más.
Você quase não foge, então eles blefam menos.|You rarely fold, so they bluff less.|Casi nunca te retiras, así que farolean menos.
As próximas # mãos que você jogar aparecem aqui.|Your next # hands will show up here.|Aquí aparecerán tus próximas # manos.
Primeira vitória|First win|Primera victoria
Ganhe uma mão|Win a hand|Gana una mano
Cara de pau|Straight face|Cara de piedra
Ganhe blefando, sem mostrar|Win with a bluff, without showing|Gana faroleando, sin mostrar
Lixo de luxo|Fancy trash|Basura de lujo
Ganhe no confronto com # e #|Win at showdown with # and #|Gana al mostrar con # y #
Casa cheia|Full house|Casa llena
Ganhe com full house|Win with a full house|Gana con full house
Quatro iguais|Four alike|Cuatro iguales
Ganhe com quadra|Win with four of a kind|Gana con póker
Raridade|Rare thing|Rareza
Ganhe com straight flush|Win with a straight flush|Gana con escalera de color
Realeza|Royalty|Realeza
Ganhe com royal flush|Win with a royal flush|Gana con escalera real
Tudo ou nada|All or nothing|Todo o nada
Ganhe um all-in no confronto|Win an all-in at showdown|Gana un all-in al mostrar
Volta por cima|Comeback|Remontada
Ganhe com menos de # blinds|Win with fewer than # blinds|Gana con menos de # ciegas
Eliminador|Knockout artist|Eliminador
Tire alguém do torneio|Knock someone out of a tournament|Saca a alguien del torneo
Campeão|Champion|Campeón
Vença um torneio|Win a tournament|Gana un torneo
Lenda|Legend|Leyenda
Vença a Grande final|Win the Grand final|Gana la Gran final
Frequentador|Regular|Habitual
Jogue # mãos|Play # hands|Juega # manos
Poliglota|Polyglot|Políglota
Ganhe uma mão em cada modalidade|Win a hand in each variant|Gana una mano en cada variante
Caça-chefes|Boss hunter|Cazajefes
Vença um duelo contra um chefe|Win a duel against a boss|Gana un duelo contra un jefe
Dono do salão|Owner of the hall|Dueño del salón
Vença o torneio de # jogadores|Win the #-player tournament|Gana el torneo de # jugadores
Bom aluno|Good student|Buen alumno
Acerte # treinos seguidos|Get # practice spots right in a row|Acierta # prácticas seguidas
Termine a segunda temporada da carreira|Finish the second career season|Termina la segunda temporada de la carrera
Casca-grossa|Tough one|Duro de pelar
Elimine # rivais na Sobrevivência|Knock out # rivals in Survival|Elimina # rivales en Supervivencia
Cabeça fria|Cool head|Cabeza fría
Acerte # quebra-cabeças seguidos|Solve # puzzles in a row|Acierta # acertijos seguidos
Formatura|Graduation|Graduación
Complete todas as lições|Complete every lesson|Completa todas las lecciones
Truco, ladrão!|Truco, you thief!|¡Truco, ladrón!
Vença uma partida de Truco|Win a game of Truco|Gana una partida de Truco
Leitor de gente|People reader|Lector de gente
Descubra o sinal de # rivais|Find the tell of # rivals|Descubre la señal de # rivales
Idioma|Language|Idioma
Ajuda|Help|Ayuda
Treinador|Coach|Entrenador
avaliar minhas jogadas|review my plays|evaluar mis jugadas
Mostrar minha chance de ganhar|Show my chance of winning|Mostrar mi probabilidad de ganar
Jogo|Game|Juego
Jogo rápido|Fast play|Juego rápido
Gestos|Gestures|Gestos
puxe as cartas para cima para desistir e toque duas vezes na mesa para passar|pull your cards up to fold and double-tap the table to check|arrastra tus cartas hacia arriba para retirarte y toca dos veces la mesa para pasar
Vibrar na minha vez (só em alguns celulares)|Vibrate on my turn (some phones only)|Vibrar en mi turno (solo en algunos celulares)
Som|Sound|Sonido
Efeitos|Effects|Efectos
Vozes dos personagens|Character voices|Voces de los personajes
Música ambiente|Background music|Música ambiente
Visual|Look|Aspecto
Baralho de quatro cores|Four-colour deck|Baraja de cuatro colores
Cartas e textos maiores|Bigger cards and text|Cartas y textos más grandes
Botões|Buttons|Botones
Padrão|Standard|Estándar
Destro, com uma mão|Right hand only|Solo mano derecha
Canhoto, com uma mão|Left hand only|Solo mano izquierda
Cor da mesa|Table colour|Color de la mesa
Na carreira, a cor da mesa é a da fase.|In career mode the stage sets the table colour.|En la carrera, el color de la mesa es el de la fase.
vermelho|red|rojo
azul|blue|azul
verde|green|verde
roxo|purple|morado
preto|black|negro
dourado|gold|dorado
noite|night|noche
# estrelas|# stars|# estrellas
# estrela|# star|# estrella
Verso das cartas|Card backs|Reverso de las cartas
coroa|crown|corona
ondas|waves|olas
# conquistas|# achievements|# logros
Fichas|Chips|Fichas
clássica|classic|clásica
tropical|tropical|tropical
metal|metal|metal
Pagar ou desistir|Call or fold|Pagar o retirarse
Pagar ou desistir?|Call or fold?|¿Pagar o retirarse?
A chance é contra mãos quaisquer.|The chance is against random hands.|La probabilidad es contra manos al azar.
Pague quando ela for maior que o preço.|Call when it beats the price.|Paga cuando sea mayor que el precio.
Mesa|Table|Mesa
Suas cartas|Your cards|Tus cartas
Pote de|Pot of|Bote de
, contra # rivais.|, against # rivals.|, contra # rivales.
, contra # rival.|, against # rival.|, contra # rival.
, contra # rivais. Pagar custa|, against # rivals. Calling costs|, contra # rivales. Pagar cuesta
, contra # rival. Pagar custa|, against # rival. Calling costs|, contra # rival. Pagar cuesta
Pagar custa|Calling costs|Pagar cuesta
Desistir|Fold|Retirarse
Pagar|Call|Pagar
# de # certas.|# of # right.|# de # correctas.
Sequência atual|Current streak|Racha actual
#, recorde|#, best|#, récord
Mãos iniciais|Starting hands|Manos iniciales
Onde você fala antes da mesa abrir.|Where you act before the flop.|Dónde hablas antes de abrir la mesa.
Quem fala por último pode jogar mais mãos.|The last to act can play more hands.|Quien habla último puede jugar más manos.
Início|Early|Inicio
Meio|Middle|Medio
Fim|Late|Final
aumente|raise|sube
jogue|play|juega
desista|fold|retírate
Acima da diagonal, cartas do mesmo naipe; abaixo, naipes diferentes.|Above the diagonal, same suit; below it, different suits.|Sobre la diagonal, cartas del mismo palo; debajo, palos distintos.
T é o #.|T is #.|T es el #.
É um guia para mesas de #, pela fórmula de Chen.|A guide for tables of #, using the Chen formula.|Es una guía para mesas de #, con la fórmula de Chen.
Missões|Missions|Misiones
Três por semana, trocam às segundas.|Three a week, new ones every Monday.|Tres por semana, cambian el lunes.
Cada uma vale uma estrela, que libera itens em Ajustes.|Each is worth a star, which unlocks items in Settings.|Cada una vale una estrella, que desbloquea cosas en Ajustes.
Vença # mãos com dois pares|Win # hands with two pair|Gana # manos con doble pareja
Vença # mãos com flush|Win # hands with a flush|Gana # manos con color
Vença # mãos com trinca|Win # hands with three of a kind|Gana # manos con trío
Vença # mãos em Omaha ou Short Deck|Win # hands in Omaha or Short Deck|Gana # manos en Omaha o Short Deck
Elimine # adversários|Knock out # opponents|Elimina a # rivales
Vença # mãos|Win # hands|Gana # manos
Vença # torneio|Win # tournament|Gana # torneo
Acerte # blefes|Land # bluffs|Acierta # faroles
Acerte # treinos|Get # practice spots right|Acierta # prácticas
Termine # desafios do dia|Finish # daily challenges|Termina # desafíos del día
Cumprida|Done|Cumplida
Verso|Back|Reverso
Liberado|Unlocked|Liberado
Pele|Skin|Piel
Pele #|Skin #|Piel #
Cabelo|Hair|Pelo
Cabelo #|Hair #|Pelo #
Cor do cabelo|Hair colour|Color de pelo
Cor do cabelo #|Hair colour #|Color de pelo #
Acessório|Accessory|Accesorio
Acessório #|Accessory #|Accesorio #
Fundo|Background|Fondo
Fundo #|Background #|Fondo #
Roupa|Clothes|Ropa
Roupa #|Clothes #|Ropa #
ativa|on|activa
Junte as suas cartas com as # da mesa|Combine your cards with the # on the table|Combina tus cartas con las # de la mesa
valem as # melhores.|the best # count.|valen las # mejores.
Há apostas antes da mesa abrir e depois da #ª, #ª e #ª carta.|You bet before the flop and after cards #, # and #.|Se apuesta antes de abrir la mesa y tras las cartas #, # y #.
Ganha a melhor mão, ou quem sobrar se todos desistirem.|The best hand wins, or the last one left if everyone folds.|Gana la mejor mano, o quien quede si todos se retiran.
As fichas são de brincadeira, sem dinheiro real.|Chips are just for fun, no real money.|Las fichas son de juego, sin dinero real.
Da mais forte à mais fraca|Strongest to weakest|De la más fuerte a la más débil
Quadra|Four of a kind|Póker
Sequência|Straight|Escalera
Trinca|Three of a kind|Trío
Dois pares|Two pair|Doble pareja
Par|Pair|Pareja
Carta alta|High card|Carta alta
Royal flush|Royal flush|Escalera real
Straight flush|Straight flush|Escalera de color
Full house|Full house|Full house
Flush|Flush|Color
Cada um recebe # cartas e usa exatamente # delas com # da mesa.|Each player gets # cards and uses exactly # of them with # from the table.|Cada uno recibe # cartas y usa exactamente # de ellas con # de la mesa.
A maior aposta permitida é o tamanho do pote.|The biggest bet allowed is the size of the pot.|La mayor apuesta permitida es el tamaño del bote.
Baralho de # cartas, do # ao ás.|A #-card deck, from # to ace.|Baraja de # cartas, del # al as.
O flush vale mais que o full house, e A#### é sequência.|A flush beats a full house, and A#### is a straight.|El color vale más que el full house, y A#### es escalera.
Mesmas cartas, cada um na sua hora|Same cards, each in your own time|Las mismas cartas, cada uno a su hora
Pontos e campeão do mês|Points and monthly champion|Puntos y campeón del mes
Seu apelido|Your nickname|Tu apodo
Até # letras|Up to # letters|Hasta # letras
Entrar|Join|Entrar
# pessoas|# people|# personas
# pessoa|# person|# persona
Na mesa|At the table|En la mesa
você|you|tú
anfitrião|host|anfitrión
pronto|ready|listo
Partida|Match|Partida
# vitórias|# wins|# victorias
# vitória|# win|# victoria
Revanche|Rematch|Revancha
Liga|League|Liga
Torneios|Tournaments|Torneos
Desafio|Challenge|Desafío
Você tem|You have|Tienes
Torneio|Tournament|Torneo
#, # ou #.|#, # or #.|#, # o #.
Torneios vencidos|Tournaments won|Torneos ganados
Cinco lições de dois minutos, com exercícios.|Five two-minute lessons with exercises.|Cinco lecciones de dos minutos, con ejercicios.
Posição|Position|Posición
# explicações e # exercícios|# explanations and # exercises|# explicaciones y # ejercicios
Preço do pote|Pot odds|Precio del bote
Contar cartas|Counting outs|Contar cartas
Blefe|Bluffing|Farol
Tamanho da aposta|Bet size|Tamaño de la apuesta
Praticar|Practice|Practicar
Exercícios sem fim|Endless exercises|Ejercicios sin fin
Quais cartas jogar em cada posição|Which cards to play from each seat|Qué cartas jugar en cada posición
Quebra-cabeça do dia|Daily puzzle|Acertijo del día
Uma jogada certa|One right play|Una jugada correcta
Feito hoje|Done today|Hecho hoy
Feito hoje: # fichas|Done today: # chips|Hecho hoy: # fichas
Volte amanhã.|Come back tomorrow.|Vuelve mañana.
Já iniciado hoje|Already started today|Ya iniciado hoy
Quebra-cabeça|Puzzle|Acertijo
O rival deixou as cartas à mostra e paga qualquer aposta.|Your rival left their cards showing and calls any bet.|El rival dejó sus cartas a la vista y paga cualquier apuesta.
Falta uma carta.|One card to come.|Falta una carta.
Qual jogada rende mais?|Which play earns the most?|¿Qué jugada rinde más?
Cartas do rival|Rival's cards|Cartas del rival
. Pagar custa|. Calling costs|. Pagar cuesta
. Depois disso, cada um ainda tem|. After that, each player still has|. Después, cada uno aún tiene
Desafio do dia|Daily challenge|Desafío del día
Uma situação, uma jogada certa|One spot, one right play|Una situación, una jugada correcta
Missões da semana|This week's missions|Misiones de la semana
O que as estrelas liberam|What stars unlock|Qué desbloquean las estrellas
Jogar|Play|Jugar
Confirmar|Confirm|Confirmar
Quando blefam, eles às vezes fazem um gesto.|When they bluff, they sometimes make a gesture.|Cuando farolean, a veces hacen un gesto.
Pegue dois blefes assim para descobrir o sinal.|Catch two such bluffs to learn the tell.|Descubre dos faroles así para conocer la señal.
Você eliminou|You knocked out|Eliminaste
Eliminou você|Knocked you out|Te eliminó
Sinal ainda desconhecido|Tell still unknown|Señal aún desconocida
Ajeita os óculos|Adjusts their glasses|Se acomoda los lentes
Começa a suar|Starts to sweat|Empieza a sudar
Desvia o olhar|Looks away|Desvía la mirada
Dá um risinho|Giggles|Suelta una risita
Balança a cabeça|Shakes their head|Mueve la cabeza
A taça do bar sumiu, sô.|The bar trophy is gone, my friend.|Desapareció la copa del bar, amigo.
Trinta anos na prateleira!|Thirty years on that shelf!|¡Treinta años en el estante!
Um homem de cartola passou aqui ontem.|A man in a top hat came by yesterday.|Ayer pasó por aquí un hombre de sombrero de copa.
Quer pista?|Want a clue?|¿Quieres una pista?
Ganha da gente primeiro.|Beat us first.|Primero gánanos.
Você joga direitinho.|You play all right.|Juegas bien.
O tal da cartola foi para o Clube da cidade.|The top hat fellow went to the City club.|El del sombrero se fue al Club de la ciudad.
Sentar à mesa|Take a seat|Sentarse a la mesa
Uma taça?|A trophy?|¿Una copa?
Que luxo!|How fancy!|¡Qué lujo!
Vi uma igualzinha no carro de um barão.|I saw one just like it in a baron's car.|Vi una igualita en el auto de un barón.
Sente aqui, meu bem.|Sit here, dear.|Siéntate aquí, cariño.
Conversa boa é com cartas na mão.|Good talk needs cards in hand.|La buena charla es con cartas en la mano.
Muito bem!|Well done!|¡Muy bien!
Ele subiu a serra.|He went up the mountain.|Subió a la sierra.
Leve um casaco.|Take a coat.|Lleva un abrigo.
AQUI É TONHÃO!|TONHÃO IS HERE!|¡AQUÍ ESTÁ TONHÃO!
Ninguém pergunta do @ sem passar por mim.|Nobody asks about @ without going through me.|Nadie pregunta por @ sin pasar por mí.
Calma, ele só late.|Easy, he only barks.|Calma, solo ladra.
Quem morde sou eu.|I'm the one who bites.|La que muerde soy yo.
Tá bom, eu conto|Fine, I'll tell you|Está bien, te cuento
ele só enfrenta quem vence o Circuito nacional.|he only faces whoever wins the National circuit.|solo se enfrenta a quien gana el Circuito nacional.
Calculei suas chances.|I worked out your odds.|Calculé tus probabilidades.
São baixas, mas não são zero.|Low, but not zero.|Son bajas, pero no son cero.
Bora ver se você aguenta o ritmo!|Let's see if you can keep up!|¡A ver si aguantas el ritmo!
Mandou bem demais!|That was brilliant!|¡Estuviste genial!
A final é sua.|The final is yours.|La final es tuya.
Cuidado com a cartola.|Watch out for the top hat.|Cuidado con el del sombrero.
Então é você.|So it's you.|Así que eres tú.
A taça ficou ótima na minha estante.|The trophy looks great on my shelf.|La copa queda muy bien en mi estante.
As cartas falaram de você.|The cards spoke of you.|Las cartas hablaron de ti.
Não me contaram o final.|They didn't tell me the ending.|No me contaron el final.
Ultraje!|Outrage!|¡Ultraje!
Leve a taça.|Take the trophy.|Llévate la copa.
Mas ela era de alguém antes do bar…|But it was someone's before the bar's…|Pero antes del bar era de alguien…
O nome gravado embaixo não é o do @.|The name engraved underneath isn't @'s.|El nombre grabado debajo no es el de @.
Siga as pistas pelo mundo.|Follow the clues around the world.|Sigue las pistas por el mundo.
Na base da taça há um nome gasto e uma data|On the trophy's base there's a worn name and a date|En la base de la copa hay un nombre gastado y una fecha
Ai, adoro viagem!|Oh, I love a trip!|¡Ay, adoro viajar!
Vim junto, claro.|I came along, of course.|Vine también, claro.
O dono do salão lembra|The hall's owner remembers|El dueño del salón recuerda
a campeã partiu de navio para Buenos Aires.|the champion sailed off to Buenos Aires.|la campeona se fue en barco a Buenos Aires.
Achei um cartaz antigo|I found an old poster|Encontré un cartel antiguo
"A Dama do Baralho, só esta noite".|"The Lady of the Deck, tonight only".|"La Dama de la Baraja, solo esta noche".
Dama?|Lady?|¿Dama?
Então a taça era de uma mulher!|So the trophy was a woman's!|¡Entonces la copa era de una mujer!
Atrás do cartaz tem um carimbo de Marrakech.|There's a Marrakech stamp on the back.|Atrás del cartel hay un sello de Marrakech.
Bora?|Shall we?|¿Vamos?
Não me olhe assim.|Don't look at me like that.|No me mires así.
Também quero saber quem me venceu em #.|I also want to know who beat me in #.|Yo también quiero saber quién me ganó en #.
Ela tinha um blefe em cada quatro mãos.|She bluffed one hand in four.|Faroleaba una de cada cuatro manos.
Notável.|Remarkable.|Notable.
Ela venceu aqui e sumiu.|She won here and vanished.|Ganó aquí y desapareció.
A última carta veio de Kyoto.|Her last letter came from Kyoto.|La última carta llegó de Kioto.
Minha avó jogou contra ela.|My grandmother played against her.|Mi abuela jugó contra ella.
Dizia que cheirava a bolo de fubá.|She said she smelled of cornbread cake.|Decía que olía a pastel de maíz.
Bolo de fubá?|Cornbread cake?|¿Pastel de maíz?
Espera aí.|Wait a minute.|Espera.
Eu conheço esse cheiro.|I know that smell.|Yo conozco ese olor.
Volta para o bar.|Go back to the bar.|Vuelve al bar.
Agora.|Now.|Ahora.
Você não vai acreditar.|You won't believe it.|No lo vas a creer.
Demorou, hein?|Took you long enough!|Tardaste, ¿eh?
Sim, a Dama do Baralho era eu.|Yes, I was the Lady of the Deck.|Sí, la Dama de la Baraja era yo.
Era, não|Was? No|¿Era? No
sou.|I am.|soy.
Deixei a taça no bar para alguém vir atrás dela.|I left the trophy in the bar so someone would chase it.|Dejé la copa en el bar para que alguien viniera por ella.
Agora ganhe de mim.|Now beat me.|Ahora gáname.
Que orgulho!|I'm so proud!|¡Qué orgullo!
A taça é sua.|The trophy is yours.|La copa es tuya.
A taça é sua!|The trophy is yours!|¡La copa es tuya!
E o bolo está no forno.|And the cake is in the oven.|Y el pastel está en el horno.
Você é uma lenda!|You are a legend!|¡Eres una leyenda!
Um contra um, até # pontos.|One on one, up to # points.|Uno contra uno, hasta # puntos.
Cada mão tem três rodadas|Each hand has three tricks|Cada mano tiene tres rondas
ganha quem levar duas.|whoever takes two wins.|gana quien se lleve dos.
A carta virada define a manilha, que é a seguinte na ordem e a mais forte.|The face-up card sets the manilha: the next rank up, and the strongest.|La carta volteada define la manilha, que es la siguiente en el orden y la más fuerte.
Entre manilhas|Among manilhas|Entre manilhas
paus, copas, espadas, ouros.|clubs, hearts, spades, diamonds.|tréboles, corazones, picas, diamantes.
Fora elas, a ordem é #, #, #, #, #, #, #, #, #, #.|Otherwise the order is #, #, #, #, #, #, #, #, #, #.|Fuera de ellas, el orden es #, #, #, #, #, #, #, #, #, #.
Pedir truco faz a mão valer #, depois #, # e #.|Calling truco makes the hand worth #, then #, # and #.|Pedir truco hace que la mano valga #, luego #, # y #.
O outro aceita, aumenta ou corre.|The other accepts, raises or runs.|El otro acepta, sube o se va.
Rodada empatada|Tied trick|Ronda empatada
vale quem ganhou a primeira.|whoever won the first one takes it.|vale quien ganó la primera.
Partidas|Games|Partidas
# vencidas, # perdidas.|# won, # lost.|# ganadas, # perdidas.
Recorde|Best|Récord
Vencida.|Won.|Ganada.
Jogar de novo|Play again|Jugar de nuevo
Furacão|Hurricane|Huracán
Você joga muitas mãos e aposta forte.|You play many hands and bet hard.|Juegas muchas manos y apuestas fuerte.
Dá trabalho, mas escolha melhor as cartas iniciais|You're a handful, but pick starting cards better|Das trabajo, pero elige mejor las cartas iniciales
comece desistindo das piores.|start by folding the worst ones.|empieza por retirar las peores.
Predador|Predator|Depredador
Agressivo|Aggressive|Agresivo
Passivo|Passive|Pasivo
Cauteloso|Careful|Cauteloso
Solto|Loose|Suelto
Você escolhe bem as mãos e aposta com força.|You pick hands well and bet with force.|Eliges bien las manos y apuestas con fuerza.
É o estilo mais difícil de enfrentar.|It's the hardest style to face.|Es el estilo más difícil de enfrentar.
Varie de vez em quando para não ficar previsível.|Mix it up now and then so you aren't predictable.|Varía de vez en cuando para no ser previsible.
Você entra em # das mãos, aumenta antes da mesa abrir em # e ganha # dos confrontos.|You play # of hands, raise before the flop in # and win # of showdowns.|Entras en # de las manos, subes antes de abrir la mesa en # y ganas # de los enfrentamientos.
Completa|Complete|Completa
Escolha o seu jogo|Choose your game|Elige tu juego
Curioso|Curious|Curioso
Você paga para ver muitas mãos.|You pay to see many hands.|Pagas por ver muchas manos.
Desista mais antes da mesa abrir e, quando tiver jogo, aposte em vez de só pagar.|Fold more before the flop and, when you have a hand, bet instead of just calling.|Retírate más antes de abrir la mesa y, cuando tengas juego, apuesta en vez de solo pagar.
Você espera boas cartas, mas aposta pouco com elas.|You wait for good cards but bet too little with them.|Esperas buenas cartas, pero apuestas poco con ellas.
Aumente quando estiver na frente para ganhar potes maiores.|Raise when you're ahead to win bigger pots.|Sube cuando vayas ganando para llevarte botes mayores.
Quem fala por último vê o que todos fizeram antes de decidir.|The last to act sees what everyone did before deciding.|Quien habla último ve lo que hicieron todos antes de decidir.
É a maior vantagem da mesa.|It's the biggest edge at the table.|Es la mayor ventaja de la mesa.
Entendi|Got it|Entendido
A marca D mostra o dealer.|The D marks the dealer.|La marca D señala al dealer.
Depois que a mesa abre, ele é o último a falar.|After the flop, the dealer acts last.|Cuando se abre la mesa, es el último en hablar.
Regra simples|Simple rule|Regla simple
fale cedo, jogue poucas mãos.|act early, play few hands.|si hablas pronto, juega pocas manos.
Fale tarde, jogue mais.|Act late, play more.|Si hablas tarde, juega más.
Quem fala por último depois que a mesa abre?|Who acts last after the flop?|¿Quién habla último cuando se abre la mesa?
O dealer|The dealer|El dealer
Quem está à esquerda dele|The player to their left|Quien está a su izquierda
Quem pagou o maior blind|Whoever paid the big blind|Quien pagó la ciega grande
Certo!|Right!|¡Correcto!
O dealer fecha todas as rodadas depois da abertura.|The dealer closes every round after the flop.|El dealer cierra todas las rondas tras la apertura.
Continuar|Continue|Continuar
Não.|No.|No.
A resposta é|The answer is|La respuesta es
Cinco na mesa e você é o primeiro a falar.|Five at the table and you act first.|Cinco en la mesa y hablas primero.
Aumentar|Raise|Subir
Com quatro pessoas para falar depois, # e # de naipes diferentes perde para muitas mãos.|With four players still to act, # and # of different suits loses to many hands.|Con cuatro personas por hablar, # y # de palos distintos pierde contra muchas manos.
Agora você é o dealer e todos desistiram até você.|Now you're the dealer and everyone folded to you.|Ahora eres el dealer y todos se retiraron hasta ti.
Mesma mão.|Same hand.|Misma mano.
Só restam os blinds, e você falará por último.|Only the blinds are left, and you'll act last.|Solo quedan las ciegas, y hablarás último.
Agora vale atacar.|Now it's worth attacking.|Ahora vale atacar.
Pagar é comprar uma chance.|Calling is buying a chance.|Pagar es comprar una oportunidad.
Divida o que você paga pelo pote final, já com o seu pagamento.|Divide what you pay by the final pot, your call included.|Divide lo que pagas entre el bote final, ya con tu pago.
Exemplo|Example|Ejemplo
o pote tem # e o rival aposta #.|the pot is # and your rival bets #.|el bote tiene # y el rival apuesta #.
Você paga # para levar #.|You pay # to win #.|Pagas # para llevarte #.
O preço é #.|The price is #.|El precio es #.
Se a sua chance é maior que o preço, pague.|If your chance beats the price, call.|Si tu probabilidad supera el precio, paga.
Se é menor, desista.|If it's lower, fold.|Si es menor, retírate.
Qual é o preço?|What's the price?|¿Cuál es el precio?
Você paga # para um pote final de #.|You pay # into a final pot of #.|Pagas # para un bote final de #.
O preço é # e a sua chance é #.|The price is # and your chance is #.|El precio es # y tu probabilidad es #.
Você ganharia uma vez em cinco, mas precisaria de uma em três.|You'd win one time in five but need one in three.|Ganarías una de cada cinco, pero necesitas una de cada tres.
O pote tem #, o rival aposta # e a sua chance é #.|The pot is #, your rival bets # and your chance is #.|El bote tiene #, el rival apuesta # y tu probabilidad es #.
O preço é # para #, ou #.|The price is # for #, or #.|El precio es # para #, o #.
A sua chance é bem maior.|Your chance is much higher.|Tu probabilidad es bastante mayor.
Conte as cartas que completam a sua mão.|Count the cards that complete your hand.|Cuenta las cartas que completan tu mano.
Elas se chamam outs.|They're called outs.|Se llaman outs.
Cada out vale perto de # por carta que ainda vai sair.|Each out is worth about # per card to come.|Cada out vale cerca de # por carta que falta.
# outs com uma carta por vir são cerca de #.|# outs with one card to come is about #.|# outs con una carta por venir son cerca de #.
Com duas por vir, #.|With two to come, #.|Con dos por venir, #.
Quantas cartas completam o seu flush?|How many cards complete your flush?|¿Cuántas cartas completan tu color?
São # cartas de copas e você já vê # delas.|There are # hearts and you can see # of them.|Hay # corazones y ya ves # de ellos.
Quantas cartas completam a sua sequência?|How many cards complete your straight?|¿Cuántas cartas completan tu escalera?
Quatro # e quatro J servem.|Four #s and four Js work.|Sirven cuatro # y cuatro J.
Você tem # outs e faltam duas cartas.|You have # outs and two cards to come.|Tienes # outs y faltan dos cartas.
Qual é a chance, mais ou menos?|What's the chance, roughly?|¿Cuál es la probabilidad, más o menos?
São # vezes #|It's # times #|Son # por #
cerca de #.|about #.|cerca de #.
Blefar é apostar para o outro desistir de uma mão melhor que a sua.|Bluffing is betting so someone folds a better hand than yours.|Farolear es apostar para que el otro retire una mano mejor que la tuya.
Funciona melhor contra uma pessoa só, e contra quem costuma desistir.|It works best against one person, and against people who fold a lot.|Funciona mejor contra una sola persona, y contra quien suele retirarse.
Uma aposta de meio pote precisa dar certo uma vez em cada três para empatar.|A half-pot bet has to work one time in three to break even.|Una apuesta de medio bote debe funcionar una de cada tres veces para empatar.
Em qual situação o blefe funciona melhor?|When does a bluff work best?|¿En qué situación funciona mejor el farol?
Contra um rival|Against one rival|Contra un rival
Contra três rivais|Against three rivals|Contra tres rivales
Com mais gente, é mais provável que alguém tenha jogo para pagar.|With more people, someone is more likely to have a hand to call.|Con más gente, es más probable que alguien tenga juego para pagar.
Contra quem vale mais a pena blefar?|Who is it best to bluff?|¿A quién conviene más farolear?
Quem paga tudo|Someone who calls everything|A quien paga todo
Quem desiste bastante|Someone who folds a lot|A quien se retira mucho
O blefe só ganha quando o outro larga as cartas.|A bluff only wins when the other folds.|El farol solo gana cuando el otro suelta las cartas.
Você aposta o tamanho do pote.|You bet the size of the pot.|Apuestas el tamaño del bote.
Quantas vezes o blefe precisa funcionar?|How often must the bluff work?|¿Cuántas veces debe funcionar el farol?
Uma em cada quatro|One in four|Una de cada cuatro
Metade|Half|La mitad
Quase sempre|Almost always|Casi siempre
Você arrisca # para ganhar #|You risk # to win #|Arriesgas # para ganar #
empata acertando metade.|you break even at half.|empatas acertando la mitad.
Para abrir, # a # vezes o maior blind é o bastante.|To open, # to # times the big blind is enough.|Para abrir, de # a # veces la ciega grande basta.
Se a mesa ajuda flush ou sequência, aposte mais alto com mão forte, para cobrar caro de quem espera.|If the table helps flushes or straights, bet bigger with a strong hand so drawing costs a lot.|Si la mesa ayuda al color o la escalera, apuesta más con mano fuerte, para cobrar caro a quien espera.
Com menos de # blinds, simplifique|With fewer than # blinds, keep it simple|Con menos de # ciegas, simplifica
all-in ou desistir.|all-in or fold.|all-in o retirarse.
Blinds #/#, você tem # fichas e abre a rodada.|Blinds #/#, you have # chips and open the round.|Ciegas #/#, tienes # fichas y abres la ronda.
Quanto?|How much?|¿Cuánto?
Cinquenta tira as mãos fracas e ainda recebe pagamento.|Fifty clears out weak hands and still gets called.|Cincuenta saca las manos débiles y aun así te pagan.
Você acertou uma trinca, e a mesa tem duas de copas.|You hit three of a kind, and the table has two hearts.|Ligaste un trío, y la mesa tiene dos corazones.
O pote é #.|The pot is #.|El bote es de #.
Passar|Check|Pasar
Apostar #|Bet #|Apostar #
Quem espera flush ou sequência precisa pagar caro para continuar.|Anyone drawing to a flush or straight should pay a lot to go on.|Quien espera color o escalera debe pagar caro para seguir.
Você tem # fichas, com blinds #/#, e todos desistiram até você.|You have # chips, blinds are #/#, and everyone folded to you.|Tienes # fichas, con ciegas #/#, y todos se retiraron hasta ti.
Pagar #|Call #|Pagar #
Com # blinds e um par alto, o all-in ganha os blinds ou dobra você.|With # blinds and a high pair, all-in wins the blinds or doubles you up.|Con # ciegas y una pareja alta, el all-in gana las ciegas o te dobla.
Lição completa!|Lesson complete!|¡Lección completa!
Você acertou # de #.|You got # of # right.|Acertaste # de #.
Próxima lição|Next lesson|Próxima lección
Voltar à escola|Back to school|Volver a la escuela
Quase lá|Almost there|Casi
Tentar de novo|Try again|Intentar de nuevo
Não desta vez.|Not this time.|Esta vez no.
O preço é # para um pote final de #|The price is # for a final pot of #|El precio es # para un bote final de #
Vale pagar.|Worth calling.|Vale pagar.
Melhor desistir.|Better to fold.|Mejor retirarse.
Próxima|Next|Siguiente
A melhor jogada é Desistir.|The best play is to fold.|La mejor jugada es retirarse.
A melhor jogada é Pagar.|The best play is to call.|La mejor jugada es pagar.
A melhor jogada é All-in.|The best play is all-in.|La mejor jugada es all-in.
Você ganha com # das # cartas|You win with # of the # cards|Ganas con # de las # cartas
O preço de pagar é #.|The price of calling is #.|El precio de pagar es #.
Fichas que cada jogada rende, em média.|Chips each play earns, on average.|Fichas que rinde cada jugada, en promedio.
Amanhã tem outro.|Another one tomorrow.|Mañana hay otro.
#. Amanhã tem outro.|#. Another one tomorrow.|#. Mañana hay otro.
Conquista|Achievement|Logro
Missão cumprida|Mission done|Misión cumplida
Sinal descoberto|Tell found|Señal descubierta
Veja em Rivais|See it in Rivals|Mírala en Rivales
Para pagar, use o botão|To call, use the button|Para pagar, usa el botón
Não deu para refazer esta mão|This hand can't be replayed|No se pudo rehacer esta mano
Dois é curinga|Twos are wild|El dos es comodín
Todo # vale a carta que você precisar.|Every # counts as any card you need.|Cada # vale la carta que necesites.
Carta extra|Extra card|Carta extra
Cada um recebe # cartas.|Everyone gets # cards.|Cada uno recibe # cartas.
Mundo invertido|Upside down|Mundo al revés
No confronto, a pior mão ganha o pote.|At showdown, the worst hand wins the pot.|Al mostrar, la peor mano gana el bote.
Sem figuras|No face cards|Sin figuras
O baralho está sem J, # e #.|The deck has no J, # or #.|La baraja no tiene J, # ni #.
Espiadinha|Sneak peek|Vistazo
Cada rival mostra uma carta.|Each rival shows one card.|Cada rival muestra una carta.
Pote premiado|Bonus pot|Bote premiado
Quem ganhar leva mais # blinds do banco.|The winner gets # extra blinds from the bank.|Quien gane se lleva # ciegas más del banco.
Blinds em dobro|Double blinds|Ciegas dobles
As apostas começam maiores.|Bets start bigger.|Las apuestas empiezan más altas.
Vovó ensina!|Granny teaches!|¡La abuela enseña!
Que gracinha de pote.|What a cute pot.|Qué bote más lindo.
Meu Deus do céu…|Oh my goodness…|Dios mío…
Marcou bobeira…|You slipped…|Te descuidaste…
Só no grito!|Just shouting!|¡Puro grito!
Fácil, fácil.|Easy, easy.|Fácil, fácil.
Acreditou?|You believed it?|¿Te lo creíste?
Devagar se vai longe.|Slow and steady.|Despacio se llega lejos.
Paguei pra ver, uai.|I paid to see it.|Pagué por ver.
Bora pra próxima!|On to the next!|¡Vamos a la próxima!
Como calculado.|As calculated.|Como calculé.
Improvável…|Unlikely…|Improbable…
Ai, que luxo!|Oh, how fancy!|¡Ay, qué lujo!
Moleque é brabo!|This kid is fierce!|¡El chico es bravo!
Era só zoeira!|Just kidding around!|¡Era pura broma!
As cartas me contaram.|The cards told me.|Me lo contaron las cartas.
Os astros mentiram.|The stars lied.|Los astros mintieron.
Naturalmente.|Naturally.|Naturalmente.
Essa é minha!|This one's mine!|¡Esta es mía!
Vem pra casa!|Come home!|¡Ven a casa!
Que mão!|What a hand!|¡Qué mano!
Obrigado, mesa!|Thank you, table!|¡Gracias, mesa!
Ai, não…|Oh, no…|Ay, no…
Quase!|So close!|¡Casi!
Você tinha isso?|You had that?|¿Tenías eso?
Doeu.|That hurt.|Dolió.
Eu não tinha nada!|I had nothing!|¡No tenía nada!
Blefei bonito.|Nice bluff, me.|Qué buen farol.
Caíram!|You fell for it!|¡Cayeron!
Boa!|Nice!|¡Buena!
Ai…|Ouch…|Ay…
Você me tirou da última vez.|You knocked me out last time.|Me sacaste la última vez.
Hoje não!|Not today!|¡Hoy no!
Quero revanche!|I want a rematch!|¡Quiero revancha!
Voltou?|You're back?|¿Volviste?
Suas fichas já me conhecem.|Your chips know me already.|Tus fichas ya me conocen.
Da última vez foi fácil.|Last time was easy.|La última vez fue fácil.
De novo você?|You again?|¿Otra vez tú?
Que bom!|Good!|¡Qué bien!
Hoje promete.|Today looks promising.|Hoy promete.
Prazer!|Nice to meet you!|¡Mucho gusto!
Boa sorte.|Good luck.|Buena suerte.
Mesa nova, sorte nova.|New table, new luck.|Mesa nueva, suerte nueva.
Primeira mão|First hand|Primera mano
Aprendendo|Learning|Aprendiendo
Suas fichas|Your chips|Tus fichas
Sua vez|Your turn|Tu turno
Sua mão|Your hand|Tu mano
Par de #|Pair of #s|Pareja de #
Chance|Chance|Prob.
Estas duas cartas são só suas|These two cards are yours alone|Estas dos cartas son solo tuyas
par de reis|pair of kings|pareja de reyes
, ótimo começo. Toque em|, a great start. Tap|, gran comienzo. Toca
para continuar na mão.|to stay in the hand.|para seguir en la mano.
Abriram # cartas que valem para todos.|# cards opened that count for everyone.|Se abrieron # cartas que valen para todos.
trinca de reis|three kings|trío de reyes
! Toque em|! Tap|! Toca
Apostar|Bet|Apostar
e confirme, para o pote crescer.|and confirm, so the pot grows.|y confirma, para que crezca el bote.
Quarta carta.|Fourth card.|Cuarta carta.
Ninguém apostou, então dá para|Nobody bet, so you can|Nadie apostó, así que puedes
de graça e parecer fraco.|for free and look weak.|gratis y parecer débil.
A última carta fez|The last card made a|La última carta hizo
trinca de # com par de #.|three #s with a pair of #s.|trío de # con pareja de #.
Aposte de novo!|Bet again!|¡Apuesta otra vez!
desistiu|folded|se retiró
passou|checked|pasó
pagou|called|pagó
apostou|bet|apostó
aumentou|raised|subió
Blinds|Blinds|Ciegas
Blinds #/#|Blinds #/#|Ciegas #/#
Blind|Blind|Ciega
blind #|blind #|ciega #
pagou #|called #|pagó #
aumentou #|raised to #|subió a #
apostou #|bet #|apostó #
Sobem em # mãos|Up in # hands|Suben en # manos
Sobem na próxima|Up next hand|Suben en la próxima
No máximo|At the maximum|Al máximo
Carta alta #|High card #|Carta alta #
Passar ou desistir|Check or fold|Pasar o retirarse
Desista.|Fold.|Retírate.
Sua chance é #, mas pagar custa # do pote.|Your chance is #, but calling costs # of the pot.|Tu probabilidad es #, pero pagar cuesta # del bote.
Boa|Good|Bien
Boa.|Good.|Bien.
Bom preço|Good price|Buen precio
# de chance por # do pote.|# chance for # of the pot.|# de probabilidad por # del bote.
Aguarde sua vez|Wait for your turn|Espera tu turno
Passe.|Check.|Pasa.
Ver a próxima carta é de graça e sua chance é só #.|The next card is free and your chance is only #.|Ver la próxima carta es gratis y tu probabilidad es solo #.
Mínimo|Minimum|Mínimo
½ pote|½ pot|½ bote
Diminuir|Less|Bajar
Valor da aposta|Bet amount|Valor de la apuesta
Aumentar valor|More|Subir valor
Hum…|Hmm…|Mmm…
Dava para passar de graça.|You could have checked for free.|Podías pasar gratis.
Pular para o fim da mão|Skip to the end of the hand|Saltar al final de la mano
Próxima mão|Next hand|Próxima mano
Pague.|Call.|Paga.
Sua chance é # e pagar custa # do pote.|Your chance is # and calling costs # of the pot.|Tu probabilidad es # y pagar cuesta # del bote.
Desistiu com # de chance; pagar custava só # do pote.|You folded with a # chance; calling cost only # of the pot.|Te retiraste con # de probabilidad; pagar costaba solo # del bote.
Flush, # alto|Flush, # high|Color, # alto
Dois pares, # e #|Two pair, # and #|Doble pareja, # y #
Aumentar para|Raise to|Subir a
Aposta aceitável, com # de chance.|Acceptable bet, with a # chance.|Apuesta aceptable, con # de probabilidad.
All-in #|All-in #|All-in #
# (all-in)|# (all-in)|# (all-in)
Ver resultado|See the result|Ver resultado
Suas fichas acabaram|You're out of chips|Te quedaste sin fichas
Você ficou em #º lugar, depois de # mãos.|You placed #, after # hands.|Quedaste en el lugar #, tras # manos.
Você ficou em #º lugar, depois de # mão.|You placed #, after # hand.|Quedaste en el lugar #, tras # mano.
Você ficou em #º lugar de #, depois de # mãos.|You placed # of #, after # hands.|Quedaste en el lugar # de #, tras # manos.
Revanche com @|Rematch with @|Revancha con @
Um contra um|One on one|Uno contra uno
Escolher outro jogo|Choose another game|Elegir otro juego
Suas fichas, mão a mão|Your chips, hand by hand|Tus fichas, mano a mano
Começou com #, pico de #, terminou com #|Started with #, peak of #, ended with #|Empezó con #, pico de #, terminó con #
Pico de # fichas, no começo.|Peak of # chips, at the start.|Pico de # fichas, al inicio.
Pico de # fichas depois da mão #.|Peak of # chips after hand #.|Pico de # fichas tras la mano #.
Depois da mão #: # fichas|After hand #: # chips|Tras la mano #: # fichas
Começo: # fichas|Start: # chips|Inicio: # fichas
Toque para ver cada mão.|Tap to see each hand.|Toca para ver cada mano.
As decisões que mais custaram|The decisions that cost the most|Las decisiones que más costaron
Mão #|Hand #|Mano #
Mão #.|Hand #.|Mano #.
Melhor|Better|Mejor
Passar, que era de graça.|Check, it was free.|Pasar, que era gratis.
Custo estimado|Estimated cost|Costo estimado
# fichas|# chips|# fichas
o preço era baixo para a sua chance.|the price was low for your chance.|el precio era bajo para tu probabilidad.
Você limpou a mesa!|You cleaned the table!|¡Limpiaste la mesa!
Venceu em # mãos.|Won in # hands.|Ganaste en # manos.
Venceu em # mão.|Won in # hand.|Ganaste en # mano.
Pote de #.|Pot of #.|Bote de #.
Assistir ao replay|Watch the replay|Ver la repetición
Você|You|Tú
Você (desistiu)|You (folded)|Tú (te retiraste)
@ (desistiu)|@ (folded)|@ (se retiró)
não mostrou|didn't show|no mostró
Antes da mesa abrir|Before the flop|Antes de abrir la mesa
Refazer|Redo|Rehacer
Refazendo|Redoing|Rehaciendo
Mesma situação.|Same spot.|Misma situación.
Agora, decida diferente.|Now decide differently.|Ahora, decide distinto.
Na mão original|In the original hand|En la mano original
Desta vez|This time|Esta vez
Os rivais podem reagir diferente a cada tentativa.|Rivals may react differently each try.|Los rivales pueden reaccionar distinto en cada intento.
Sair|Leave|Salir
Replay|Replay|Repetición
Próximo|Next|Siguiente
Pausar|Pause|Pausar
Ver de novo|Watch again|Ver de nuevo
Boa aposta|Good bet|Buena apuesta
sua chance é #, acima da média de #.|your chance is #, above the average of #.|tu probabilidad es #, sobre la media de #.
Máximo|Maximum|Máximo
Trinca de #|Three #s|Trío de #
Quadra de #|Four #s|Póker de #
Aposte|Bet|Apuesta
uns #.|about #.|unas #.
Sua chance é #, bem acima da média.|Your chance is #, well above average.|Tu probabilidad es #, muy por encima de la media.
Passar foi certo.|Checking was right.|Pasar fue correcto.
Aumente|Raise|Sube
para uns #.|to about #.|a unas #.
Você ganhou|You won|Ganaste
Você levou o pote|You took the pot|Te llevaste el bote
Todos desistiram|Everyone folded|Todos se retiraron
Só # de chance|Only a # chance|Solo # de probabilidad
vale apenas como blefe.|it only works as a bluff.|solo vale como farol.
Sequência até #|Straight to #|Escalera al #
Straight flush até #|Straight flush to #|Escalera de color al #
Full house, # com #|Full house, # over #|Full house, # con #
Pagou caro|You overpaid|Pagaste caro
# de chance para um preço de #.|# chance for a price of #.|# de probabilidad para un precio de #.
Desistiu com # de chance contra um preço de #.|You folded a # chance against a price of #.|Te retiraste con # de probabilidad contra un precio de #.
# de chance contra um preço de #.|# chance against a price of #.|# de probabilidad contra un precio de #.
Passar e ver a próxima carta de graça.|Check and see the next card for free.|Pasar y ver la próxima carta gratis.
Desistir ou só pagar, se o preço for bom.|Fold, or just call if the price is good.|Retirarse o solo pagar, si el precio es bueno.
Desistir e guardar as fichas para uma mão melhor.|Fold and save chips for a better hand.|Retirarse y guardar fichas para una mano mejor.
Saldo|Balance|Saldo
Você jogou # mãos nesta mesa.|You played # hands at this table.|Jugaste # manos en esta mesa.
Você jogou # mão nesta mesa.|You played # hand at this table.|Jugaste # mano en esta mesa.
fora|out|fuera
recompensa #|bounty #|recompensa #
Você ganhou e escolhe a próxima regra|You won, so pick the next rule|Ganaste y eliges la próxima regla
Regra|Rule|Regla
Dupla|Partner|Pareja
Pagar foi bom, mas com # dava para aumentar.|Calling was fine, but with # you could raise.|Pagar estuvo bien, pero con # podías subir.
Com # de chance, valia apostar.|With a # chance, a bet was worth it.|Con # de probabilidad, valía apostar.
Sua dupla venceu!|Your pair won!|¡Ganó tu pareja!
A outra dupla venceu|The other pair won|Ganó la otra pareja
A partida durou # mãos.|The match lasted # hands.|La partida duró # manos.
A partida durou # mão.|The match lasted # hand.|La partida duró # mano.
Apostar perto de meio pote, #.|Bet around half the pot, #.|Apostar cerca de medio bote, #.
Eliminados|Knocked out|Eliminados
# rival eliminado|# rival knocked out|# rival eliminado
# rivais eliminados|# rivals knocked out|# rivales eliminados
Você resistiu por # mãos.|You held out for # hands.|Resististe # manos.
Você resistiu por # mão.|You held out for # hand.|Resististe # mano.
Restam # de #|# of # left|Quedan # de #
Mesa final|Final table|Mesa final
Mão # de #|Hand # of #|Mano # de #
Cartas na mesa|Cards on the table|Cartas en la mesa
Você começou com # e jogou # mãos.|You started with # and played # hands.|Empezaste con # y jugaste # manos.
Você começou com # e jogou # mão.|You started with # and played # hand.|Empezaste con # y jugaste # mano.
O próximo desafio sai amanhã.|The next challenge comes tomorrow.|El próximo desafío sale mañana.
Outro jogo|Another game|Otro juego
Desafio de amigo|Friend challenge|Desafío de amigo
Você fez #.|You got #.|Hiciste #.
Empate!|Tie!|¡Empate!
Jogar esta fase de novo|Play this stage again|Jugar esta fase de nuevo
Próxima fase|Next stage|Próxima fase
Você e @ dividem o pote|You and @ split the pot|Tú y @ dividen el bote
@ e @ dividem o pote|@ and @ split the pot|@ y @ dividen el bote
Sem apostas.|No bets.|Sin apuestas.
Sair da mesa|Leave the table|Salir de la mesa
Comprar #|Buy #|Comprar #
Jogar de verdade|Play for real|Jugar de verdad
Fim da mão|End of the hand|Fin de la mano
abrem-se as cartas e a melhor combinação leva o pote.|cards are shown and the best combination takes the pot.|se muestran las cartas y la mejor combinación se lleva el bote.
Em outras mãos,|In other hands,|En otras manos,
desistir|folding|retirarse
de cartas ruins também é uma boa jogada.|bad cards is also a good play.|con malas cartas también es buena jugada.
Vira|Turn-up|Muestra
Manilha|Manilha|Manilha
Vale #|Worth #|Vale #
Rodadas|Tricks|Rondas
toque em uma carta|tap a card|toca una carta
Seis!|Six!|¡Seis!
Nove!|Nine!|¡Nueve!
Doze!|Twelve!|¡Doce!
Você ganhou a mão|You won the hand|Ganaste la mano
Mão de onze|Hand at eleven|Mano de once
jogar vale #.|playing is worth #.|jugar vale #.
Se correr, o rival ganha #.|If you run, your rival gets #.|Si te vas, el rival gana #.
Correr|Run|Irse
Aceitar|Accept|Aceptar
O rival correu da mão de onze|Your rival ran from the hand at eleven|El rival se fue de la mano de once
Você correu|You ran|Te fuiste
@ correu|@ ran|@ se fue
@ ganhou a mão|@ won the hand|@ ganó la mano
Tudo empatado|All tied|Todo empatado
ninguém pontua|nobody scores|nadie puntúa
Você venceu a partida!|You won the game!|¡Ganaste la partida!
@ venceu a partida|@ won the game|@ ganó la partida
Nova partida|New game|Partida nueva
Eu jogo.|I'm in.|Yo juego.
Vale três!|Worth three!|¡Vale tres!
Aceito!|I accept!|¡Acepto!
Desce!|Bring it!|¡Échala!
Cai dentro!|Come on then!|¡Dale!
Chegue perto de # sem passar.|Get close to # without going over.|Acércate a # sin pasarte.
Banca|Dealer|Banca
Parar|Stand|Plantarse
Dobrar|Double|Doblar
Carta|Hit|Carta
Você passou de #|You went over #|Te pasaste de #
Desta vez, passo.|I'll let this one go.|Esta vez, paso.
Curioso…|Curious…|Curioso…
Já esperava.|I expected that.|Ya lo esperaba.
Vinte e um de saída!|Blackjack!|¡Veintiuno de entrada!
A banca passou!|The dealer went over!|¡La banca se pasó!
Você ganhou!|You won!|¡Ganaste!
Empate|Tie|Empate
A banca ganhou|The dealer won|Ganó la banca
A banca está jogando|The dealer is playing|La banca está jugando
Pegar mais # fichas|Get # more chips|Tomar # fichas más
# fichas suas|# chips of yours|# fichas tuyas
Fim de semana|Weekend|Fin de semana
Noite sem figuras|No-face night|Noche sin figuras
Sozinho ou em duplas|Solo or in pairs|Solo o en parejas
Três jogos de três|Three sets of three|Tres juegos de tres
Alta roda|High society|Alta sociedad
Junte # fichas no cash game|Collect # chips in cash games|Junta # fichas en el cash game
Dono do sábado|King of Saturday|Dueño del sábado
Vença um evento de fim de semana|Win a weekend event|Gana un evento de fin de semana
Parceria|Partnership|Buena pareja
Vença no Truco em duplas|Win at Team Truco|Gana al Truco en parejas
Bati!|I'm out!|¡Cerré!
Vença uma partida de Cacheta|Win a game of Cacheta|Gana una partida de Cacheta
Canastra limpa|Clean canasta|Canasta limpia
Vença uma partida de Buraco|Win a game of Buraco|Gana una partida de Buraco
Apostar arrastando as fichas até o pote|Bet by dragging your chips to the pot|Apostar arrastrando las fichas al bote
Cartas viradas:|Cards face down:|Cartas boca abajo:
segure para levantar a ponta e espiar|hold to lift the corner and peek|mantén pulsado para levantar la punta y mirar
Narrar as jogadas em voz alta|Read the plays out loud|Narrar las jugadas en voz alta
Baralho|Deck|Baraja
Clássico|Classic|Clásica
Minimalista|Minimal|Minimalista
Antigo|Antique|Antigua
Luxo|Luxury|Lujo
Modo noturno, com menos brilho|Night mode, less glare|Modo nocturno, con menos brillo
Desligado|Off|Apagado
Ligado|On|Encendido
Só à noite|Only at night|Solo de noche
Mesa em #D|#D table|Mesa en #D
Como o Omaha, mas a melhor mão divide o pote com a mais baixa.|Like Omaha, but the best hand splits the pot with the lowest one.|Como el Omaha, pero la mejor mano divide el bote con la más baja.
Para a baixa, valem cinco cartas diferentes do ás ao #, e o ás conta como #.|A low needs five different cards from ace to #, and the ace counts as #.|Para la baja valen cinco cartas distintas del as al #, y el as cuenta como #.
Se ninguém tiver mão baixa, a alta leva tudo.|If nobody has a low, the high hand takes it all.|Si nadie tiene mano baja, la alta se lo lleva todo.
Não há cartas na mesa.|There are no community cards.|No hay cartas en la mesa.
Cada um recebe sete:|Everyone gets seven:|Cada uno recibe siete:
duas fechadas, quatro abertas e a última fechada.|two face down, four face up and the last face down.|dos tapadas, cuatro descubiertas y la última tapada.
Todos pagam uma entrada, a menor carta aberta começa e depois fala primeiro quem mostra a melhor mão.|Everyone pays an ante, the lowest open card starts, and then the best hand showing acts first.|Todos pagan una entrada, empieza la carta descubierta más baja y después habla primero quien muestra la mejor mano.
A maior aposta é o tamanho do pote.|The biggest bet is the size of the pot.|La apuesta máxima es el tamaño del bote.
Clube|Club|Club
Torneio com chaves|Bracket tournament|Torneo por eliminación
Até # pessoas|Up to # people|Hasta # personas
Meus erros|My mistakes|Mis errores
Mãos em que você errou|Hands you got wrong|Manos en las que fallaste
Em duplas, com o computador|In pairs, with the computer|En parejas, con la computadora
Em duplas:|In pairs:|En parejas:
Nenhuma mão para treinar agora.|No hands to practise right now.|Ninguna mano para practicar ahora.
Quando você errar uma decisão cara, ela aparece aqui.|When you make a costly mistake, it shows up here.|Cuando falles una decisión cara, aparecerá aquí.
Você leva as fichas de uma mesa para outra.|You carry your chips from table to table.|Llevas tus fichas de una mesa a otra.
Junte mais, suba de mesa e levante quando quiser.|Win more, move up and leave whenever you like.|Junta más, sube de mesa y levántate cuando quieras.
Cozinha da @|@'s kitchen|Cocina de @
Entrada:|Buy-in:|Entrada:
Salão nobre|Grand hall|Salón noble
Sala do @|Room of @|Sala de @
São fichas de brincadeira, sem dinheiro real.|These are play chips, no real money.|Son fichas de juego, sin dinero real.
O baralho não tem J, # nem K.|The deck has no J, # or K.|La baraja no tiene J, # ni K.
Torneio de # jogadores.|Tournament for # players.|Torneo de # jugadores.
Vença uma vez e o troféu é seu.|Win once and the trophy is yours.|Gana una vez y el trofeo es tuyo.
Abre no sábado e no domingo.|Opens on Saturday and Sunday.|Abre el sábado y el domingo.
Seus troféus|Your trophies|Tus trofeos
Festa dos curingas|Wild party|Fiesta de comodines
Mundo ao contrário|Upside-down world|Mundo al revés
Fim de semana do Stud|Stud weekend|Fin de semana del Stud
O banco pagou|The bank paid|Pagó la banca
Alto e baixo|High and low|Alto y bajo
Blinds em chamas|Blinds on fire|Ciegas en llamas
Mesa dos chefes|Bosses' table|Mesa de los jefes
Criar|Create|Crear
Imagem da mão|Hand image|Imagen de la mano
Desenhando a imagem…|Drawing the image…|Dibujando la imagen…
Três jogadores, nove cartas para cada um.|Three players, nine cards each.|Tres jugadores, nueve cartas para cada uno.
Ganha a mão quem combinar todas em trincas ou sequências.|Match them all in sets or runs to win the hand.|Gana la mano quien combine todas en tríos o escaleras.
três ou quatro cartas do mesmo valor, de naipes diferentes.|three or four cards of the same rank, in different suits.|tres o cuatro cartas del mismo valor, de palos distintos.
três ou mais cartas seguidas do mesmo naipe.|three or more cards in a row of the same suit.|tres o más cartas seguidas del mismo palo.
A carta virada define o curinga, que é o valor seguinte.|The turned card sets the wild card: the next rank up.|La carta girada define el comodín, que es el valor siguiente.
Cada jogo aceita um curinga.|Each set takes one wild card.|Cada juego acepta un comodín.
Na sua vez, compre do monte ou pegue o descarte e largue uma carta.|On your turn, draw from the stock or take the discard, then drop a card.|En tu turno, roba del mazo o toma el descarte y suelta una carta.
Todos começam com # pontos.|Everyone starts with # points.|Todos empiezan con # puntos.
Quem perde a mão perde #, ou # se baterem com # cartas.|Losing a hand costs #, or # if someone goes out with # cards.|Quien pierde la mano pierde #, o # si cierran con # cartas.
Correr no começo custa #.|Folding at the start costs #.|Retirarse al principio cuesta #.
Um contra um, com dois baralhos e # cartas para cada.|One on one, with two decks and # cards each.|Uno contra uno, con dos barajas y # cartas para cada uno.
Vence quem passar de # pontos.|First past # points wins.|Gana quien pase de # puntos.
Compre do monte ou pegue o lixo inteiro.|Draw from the stock or take the whole discard pile.|Roba del mazo o toma todo el descarte.
Depois baixe sequências do mesmo naipe ou trincas, aumente os seus jogos e termine descartando uma carta.|Then lay down suited runs or sets, extend your melds and finish by discarding a card.|Después baja escaleras del mismo palo o tríos, aumenta tus juegos y termina descartando una carta.
O # é curinga, um por jogo.|The # is wild, one per meld.|El # es comodín, uno por juego.
Sete cartas formam uma canastra:|Seven cards make a canasta:|Siete cartas forman una canasta:
limpa, sem curinga, vale #; suja vale #.|clean, with no wild card, is worth #; dirty is worth #.|limpia, sin comodín, vale #; sucia vale #.
Quem fica sem cartas pega o morto, com mais #.|If you run out of cards you pick up the reserve hand, with # more.|Quien se queda sin cartas toma el muerto, con # más.
Depois disso, só bate quem tem uma canastra.|After that, you can only go out with a canasta.|Después de eso, solo cierra quien tiene una canasta.
Bater vale # e terminar sem pegar o morto custa #.|Going out is worth # and ending without the reserve hand costs #.|Cerrar vale # y terminar sin tomar el muerto cuesta #.
Para aumentar um jogo, escolha as cartas e toque nele.|To extend a meld, pick the cards and tap it.|Para aumentar un juego, elige las cartas y tócalo.
De # a # pessoas.|From # to # people.|De # a # personas.
venceu|won|ganó
jogou|played|jugó
Truco em duplas|Team Truco|Truco en parejas
Pegar # fichas|Get # chips|Tomar # fichas
Abandonar o jogo atual?|Leave the current game?|¿Dejar el juego actual?
Troféu conquistado!|Trophy won!|¡Trofeo conseguido!
O próximo evento chega no outro sábado.|The next event arrives next Saturday.|El próximo evento llega el otro sábado.
a pior mão divide o pote com a melhor.|the lowest hand splits the pot with the best.|la peor mano divide el bote con la mejor.
As apostas começam em dobro.|Bets start doubled.|Las apuestas empiezan al doble.
O @ e a @ sentam juntos.|@ and @ sit together.|@ y @ se sientan juntos.
Todo # é curinga, do começo ao fim.|Every # is wild, from start to finish.|Todo # es comodín, de principio a fin.
No confronto, ganha a pior mão.|At showdown, the worst hand wins.|En el enfrentamiento, gana la peor mano.
Sete cartas para cada um, quatro delas à mostra.|Seven cards each, four of them showing.|Siete cartas para cada uno, cuatro a la vista.
Todo pote ganha um prêmio extra.|Every pot gets an extra prize.|Cada bote gana un premio extra.
Entrar no evento|Join the event|Entrar al evento
Você errou esta mão numa partida.|You got this hand wrong in a game.|Fallaste esta mano en una partida.
O que faria agora?|What would you do now?|¿Qué harías ahora?
Passar é de graça.|Checking is free.|Pasar es gratis.
Para treinar:|To practise:|Para practicar:
A mão sai da lista quando você acerta.|A hand leaves the list when you get it right.|La mano sale de la lista cuando aciertas.
Sua chance era #.|Your chance was #.|Tu probabilidad era #.
Compartilhar|Share|Compartir
Se preferir, segure a imagem para salvar.|If you prefer, hold the image to save it.|Si prefieres, mantén pulsada la imagen para guardarla.
# pontos|# points|# puntos
# ponto|# point|# punto
Comprar do monte|Draw from the stock|Robar del mazo
Monte|Stock|Mazo
Pegar o descarte|Take the discard|Tomar el descarte
Descarte|Discard|Descarte
Curinga|Wild|Comodín
Virou #|Turned #|Salió #
Quer jogar esta mão?|Play this hand?|¿Quieres jugar esta mano?
Correr (#)|Fold (#)|Retirarse (#)
Compre do monte ou pegue o descarte|Draw from the stock or take the discard|Roba del mazo o toma el descarte
Toque em um dos montes|Tap one of the piles|Toca uno de los montones
Escolha uma carta para descartar|Pick a card to discard|Elige una carta para descartar
Descartar|Discard|Descartar
Bater|Go out|Cerrar
Bater com #|Go out with #|Cerrar con #
@ bateu!|@ went out!|¡@ cerró!
@ bateu|@ went out|@ cerró
Você bateu!|You went out!|¡Cerraste!
Você bateu com # cartas!|You went out with # cards!|¡Cerraste con # cartas!
@ bateu com # cartas!|@ went out with # cards!|¡@ cerró con # cartas!
Seus pontos acabaram|You ran out of points|Se acabaron tus puntos
Você correu e perdeu # ponto|You folded and lost # point|Te retiraste y perdiste # punto
Você correu.|You folded.|Te retiraste.
Vou correr.|I'll fold.|Me retiro.
Essa me serve.|I can use that.|Esa me sirve.
# cartas|# cards|# cartas
# carta|# card|# carta
Pegar o lixo|Take the discard pile|Tomar el descarte
Lixo:|Discards:|Descarte:
Nenhum jogo na mesa ainda|No melds on the table yet|Ningún juego en la mesa todavía
@ está jogando|@ is playing|@ está jugando
Seus jogos aparecem aqui|Your melds appear here|Tus juegos aparecen aquí
Baixar jogo|Lay down|Bajar juego
Compre do monte ou pegue o lixo|Draw from the stock or take the discards|Roba del mazo o toma el descarte
morto|reserve|muerto
Baixe jogos e termine descartando|Lay down melds and finish by discarding|Baja juegos y termina descartando
Jogo #|Meld #|Juego #
Limpa|Clean|Limpia
Suja|Dirty|Sucia
Canastras limpas|Clean canastas|Canastas limpias
Canastras sujas|Dirty canastas|Canastas sucias
Batida|Going out|Cierre
Cartas na mão|Cards in hand|Cartas en la mano
Sem morto|No reserve hand|Sin muerto
Total|Total|Total
Peguei o morto!|I took the reserve!|¡Tomé el muerto!
Vou pegar o lixo.|I'll take the discards.|Me llevo el descarte.
Truco!|Truco!|¡Truco!
Corri.|I fold.|Me voy.
Jogar vale #.|Playing is worth #.|Jugar vale #.
Se correr, a outra dupla ganha #.|If you fold, the other pair gets #.|Si te retiras, la otra pareja gana #.
A outra dupla correu|The other pair folded|La otra pareja se retiró
Sua dupla ganhou a mão|Your pair won the hand|Tu pareja ganó la mano
Sua dupla venceu a partida!|Your pair won the game!|¡Tu pareja ganó la partida!
Sua dupla correu|Your pair folded|Tu pareja se retiró
A outra dupla ganhou a mão|The other pair won the hand|La otra pareja ganó la mano
A outra dupla venceu a partida|The other pair won the game|La otra pareja ganó la partida
Melhor jogada|Best play|Mejor jugada
Rendeu perto de # fichas|Worth about # chips|Rindió cerca de # fichas
Pior erro|Worst mistake|Peor error
O que treinar|What to practise|Qué practicar
Você largou mãos que ainda valiam.|You folded hands that were still worth playing.|Soltaste manos que todavía valían.
Treine contar cartas.|Practise counting outs.|Practica contar cartas.
Abrir a lição|Open the lesson|Abrir la lección
Treinar com os meus erros|Practise my mistakes|Practicar con mis errores
Outras decisões que custaram|Other costly decisions|Otras decisiones que costaron
Você desistiu quando passar era de graça.|You folded when checking was free.|Te retiraste cuando pasar era gratis.
Reveja o preço do pote.|Review the price of the pot.|Repasa el precio del bote.
Você apostou com mão fraca vezes demais.|You bet weak hands too often.|Apostaste con mano floja demasiadas veces.
Reveja quando blefar.|Review when to bluff.|Repasa cuándo farolear.
Você pagou caro para continuar.|You paid too much to continue.|Pagaste caro para seguir.
Você passou com mão forte.|You checked strong hands.|Pasaste con mano fuerte.
Treine o tamanho da aposta.|Practise bet sizing.|Practica el tamaño de la apuesta.
Nenhum erro caro.|No costly mistakes.|Ningún error caro.
Nenhuma se destacou desta vez.|None stood out this time.|Ninguna destacó esta vez.
Continue assim e tente um rival mais difícil.|Keep it up and try a tougher rival.|Sigue así y prueba un rival más difícil.
Compartilhar como imagem|Share as an image|Compartir como imagen
Sua chance no começo|Your chance at the start|Tu probabilidad al principio
Você tinha # de chance quando a mão começou.|You had a # chance when the hand began.|Tenías # de probabilidad cuando empezó la mano.
#ª carta|Card #|#ª carta
#ª carta:|Card #:|#ª carta:
Mão baixa:|Low hand:|Mano baja:
Você e @|You and @|Tú y @
Você e @:|You and @:|Tú y @:
@ e @:|@ and @:|@ y @:
Sua chance em cada etapa|Your chance at each stage|Tu probabilidad en cada etapa
Contra as cartas que os rivais tinham de verdade.|Against the cards your rivals really held.|Contra las cartas que tenían de verdad los rivales.
Naquela hora você não podia vê-las.|You couldn't see them at the time.|En ese momento no podías verlas.
Levantar|Leave|Levantarse
Você levantou da mesa|You left the table|Te levantaste de la mesa
Resultado:|Result:|Resultado:
Agora você tem # fichas.|You now have # chips.|Ahora tienes # fichas.
Escolher outra mesa|Choose another table|Elegir otra mesa
O troféu é seu!|The trophy is yours!|¡El trofeo es tuyo!
Você bateu|You went out|Cerraste
Você pode bater!|You can go out!|¡Puedes cerrar!
Você pegou o morto|You took the reserve hand|Tomaste el muerto
O monte acabou|The stock ran out|Se acabó el mazo
Escolha cartas da sua mão primeiro|Pick cards from your hand first|Elige primero cartas de tu mano
Estas cartas não entram neste jogo|These cards don't fit this meld|Estas cartas no entran en este juego
Para bater, faça uma canastra de # cartas|To go out, make a canasta of # cards|Para cerrar, haz una canasta de # cartas
Canastra suja:|Dirty canasta:|Canasta sucia:
Canastra limpa:|Clean canasta:|Canasta limpia:
Não deu para criar a imagem|Couldn't create the image|No se pudo crear la imagen
Imagem salva.|Image saved.|Imagen guardada.
Para salvar, segure o dedo na imagem.|To save, press and hold the image.|Para guardar, mantén pulsada la imagen.
Leve até o pote|Drag to the pot|Llévalas al bote
Confirme a aposta|Confirm the bet|Confirma la apuesta
Dica:|Tip:|Consejo:
arraste suas fichas até o pote para apostar|drag your chips to the pot to bet|arrastra tus fichas al bote para apostar
Você saiu no lucro!|You left with a profit!|¡Te fuiste con ganancia!
Este aparelho não tem voz para narrar|This device has no voice to read plays|Este dispositivo no tiene voz para narrar
Vença # mãos fora do Hold'em|Win # hands outside Hold'em|Gana # manos fuera del Hold'em
Espiar as cartas|Peek at your cards|Mirar las cartas
Pausa|Paused|Pausa
Fechar|Close|Cerrar
Continuar jogando|Keep playing|Seguir jugando
Começar outro jogo|Start another game|Empezar otro juego
Últimas mãos|Recent hands|Últimas manos
Rever, refazer e compartilhar|Review, replay and share|Revisar, rehacer y compartir
Rever e refazer|Review and replay|Revisar y rehacer
Especiais|Special|Especiales
Outros formatos|Other formats|Otros formatos
Torneio curto|Short tournament|Torneo corto
Perfil|Profile|Perfil
Seus números|Your numbers|Tus números
Criar sua mesa|Create your table|Crear tu mesa
Rivais, regras e cenário|Rivals, rules and setting|Rivales, reglas y escenario
Rosto, roupa e acessórios|Face, outfit and accessories|Cara, ropa y accesorios
Relatório da semana|Weekly report|Informe de la semana
Onde você ganha e onde perde fichas|Where you win and lose chips|Dónde ganas y dónde pierdes fichas
Vassourinha|Clean sweep|Escobita
Faça # escopas em uma partida|Make # sweeps in one match|Haz # escobas en una partida
Paciência de sobra|Plenty of patience|Paciencia de sobra
Termine uma paciência|Finish a solitaire|Termina un solitario
Trancou|Locked it up|Trancaste
Vença uma partida de Tranca|Win a game of Tranca|Gana una partida de Tranca
Bom de papo|Good company|Buena charla
Faça amizade com # rivais|Make friends with # rivals|Hazte amigo de # rivales
Conforto|Comfort|Confort
Professor ao vivo:|Live coach:|Profesor en vivo:
dica e motivo em cada jogada|a tip and the reason on every move|consejo y motivo en cada jugada
Botões de aposta prontos:|Quick bet buttons:|Botones de apuesta rápida:
meio pote, pote e tudo|half pot, pot and all-in|medio bote, bote y todo
Quando eu desistir, pular para a próxima mão|When I fold, skip to the next hand|Cuando me retire, saltar a la próxima mano
Suspense quando alguém aposta tudo|Suspense when someone goes all-in|Suspenso cuando alguien apuesta todo
mármore|marble|mármol
Dourado|Golden|Dorado
Noite|Night|Noche
Ondas|Waves|Olas
Tropical|Tropical|Tropical
Metal|Metal|Metal
neon|neon|neón
Mármore|Marble|Mármol
Neon|Neon|Neón
Fones|Headphones|Auriculares
# mãos|# hands|# manos
# mão|# hand|# mano
Flor|Flower|Flor
Tapa-olho|Eye patch|Parche
Viseira|Visor|Visera
Óculos de estrela|Star glasses|Gafas de estrella
Traje:|Outfit:|Traje:
Traje|Outfit|Traje
Terno|Suit|Traje formal
Jaqueta|Jacket|Chaqueta
Capa de rei|King's cape|Capa de rey
Smoking dourado|Golden tuxedo|Esmoquin dorado
Nenhum|None|Ninguno
Nenhuma|None|Ninguna
Óculos|Glasses|Gafas
Óculos escuros|Sunglasses|Gafas de sol
Bigode|Moustache|Bigote
Barba|Beard|Barba
Brincos|Earrings|Pendientes
Boné|Cap|Gorra
Chapéu|Hat|Sombrero
Coroa|Crown|Corona
Cor da roupa|Outfit color|Color de la ropa
Cor da roupa #|Outfit color #|Color de la ropa #
Camisa lisa|Plain shirt|Camisa lisa
Camisa com gola|Collared shirt|Camisa con cuello
Listrada|Striped|A rayas
Assistir|Watch|Mirar
Toque em alguém para ver a história, o sinal de blefe e como está a relação de vocês.|Tap someone to see their story, their bluffing tell and how you two get along.|Toca a alguien para ver su historia, su señal de farol y cómo se llevan.
Neutro|Neutral|Neutral
Implicância|Friction|Tensión
Simpatia|Friendly|Simpatía
Amizade|Friendship|Amistad
Rivalidade|Rivalry|Rivalidad
Placar:|Score:|Marcador:
Avó de seis netos e dona do melhor bolo de fubá do bairro.|Grandmother of six and baker of the best corn cake in the neighborhood.|Abuela de seis nietos y dueña del mejor pastel de maíz del barrio.
Joga desde menina.|She has played since she was a girl.|Juega desde niña.
Jogue mais # mãos na mesma mesa para descobrir um segredo.|Play # more hands at the same table to uncover a secret.|Juega # manos más en la misma mesa para descubrir un secreto.
Jogue mais # mão na mesma mesa para descobrir um segredo.|Play # more hand at the same table to uncover a secret.|Juega # mano más en la misma mesa para descubrir un secreto.
Elogiar aproxima, provocar afasta.|Compliments bring you closer, teasing pushes away.|Elogiar acerca, provocar aleja.
Quem gosta de você blefa menos contra você; quem tem rivalidade joga mais duro.|Friends bluff you less; rivals play you harder.|Quien te aprecia te farolea menos; quien tiene rivalidad juega más duro.
vezes que você eliminou|times you knocked them out|veces que lo eliminaste
vezes que eliminou você|times they knocked you out|veces que te eliminó
Sinal de blefe|Bluffing tell|Señal de farol
Ainda desconhecido.|Still unknown.|Aún desconocida.
Quando blefam, eles às vezes fazem um gesto:|When bluffing, they sometimes make a gesture:|Cuando farolean, a veces hacen un gesto:
pegue dois blefes assim para descobrir.|catch two such bluffs to find out.|atrapa dos faroles así para descubrirlo.
Desafiar para um duelo|Challenge to a duel|Retar a un duelo
Cenário|Setting|Escenario
Cenários|Settings|Escenarios
Bar|Bar|Bar
Cassino|Casino|Casino
Navio|Ship|Barco
Quintal|Backyard|Patio
Conforme o jogo|Match the game|Según el juego
Regra especial|Special rule|Regla especial
Blinds sobem|Blinds go up|Las ciegas suben
Nunca|Never|Nunca
A cada # mãos|Every # hands|Cada # manos
Jogar nesta mesa|Play at this table|Jugar en esta mesa
Guardar esta mesa|Save this table|Guardar esta mesa
Nome da mesa|Table name|Nombre de la mesa
Guardar|Save|Guardar
Rivais: # de #|Rivals: # of #|Rivales: # de #
Mesas guardadas|Saved tables|Mesas guardadas
# mesa guardada|# saved table|# mesa guardada
# mesas guardadas|# saved tables|# mesas guardadas
Apagar|Delete|Borrar
Jogue mais # mãos nesta semana para ver onde você ganha e onde perde.|Play # more hands this week to see where you win and lose.|Juega # manos más esta semana para ver dónde ganas y dónde pierdes.
Cacheta|Cacheta|Cacheta
Buraco|Buraco|Buraco
Tranca|Tranca|Tranca
Escopa|Escopa|Escoba
Dois baralhos e # cartas para cada um.|Two decks and # cards each.|Dos barajas y # cartas para cada uno.
Em duplas, os jogos na mesa são dos dois.|In pairs, melds on the table belong to both.|En parejas, los juegos de la mesa son de ambos.
É o Buraco com três regras a mais.|It's Buraco with three more rules.|Es Buraco con tres reglas más.
Três vermelho:|Red three:|Tres rojo:
vai direto para a mesa e você recebe outra carta.|goes straight to the table and you get another card.|va directo a la mesa y recibes otra carta.
Vale # se você tiver canastra limpa, e tira # se não tiver.|Worth # if you have a clean canasta, and costs # if you don't.|Vale # si tienes canasta limpia, y quita # si no.
Três preto:|Black three:|Tres negro:
não entra em jogos.|can't be used in melds.|no entra en juegos.
Quando você descarta um, o próximo não pode pegar o lixo.|When you discard one, the next player can't take the pile.|Cuando descartas uno, el siguiente no puede tomar el pozo.
só leva quem usa a carta de cima na hora, num jogo da mesa ou com duas cartas da mão.|you take it only if you use the top card at once, in a table meld or with two cards from your hand.|solo lo toma quien usa la carta de arriba al momento, en un juego de la mesa o con dos cartas de la mano.
O jogo baixa sozinho.|The meld is laid automatically.|El juego baja solo.
Para bater, é preciso ter uma canastra limpa.|To go out, you need a clean canasta.|Para cerrar, necesitas una canasta limpia.
Um contra um, com # cartas.|One on one, with # cards.|Uno contra uno, con # cartas.
Na sua vez, use uma carta da mão e pegue da mesa as que completam #.|On your turn, use a card from your hand and take the table cards that bring it to #.|En tu turno, usa una carta de la mano y toma de la mesa las que completen #.
Quanto vale cada uma:|What each card is worth:|Cuánto vale cada una:
o ás vale #; de # a #, o próprio número; dama #, valete #, rei #.|ace #; # to #, their own number; queen #, jack #, king #.|el as vale #; de # a #, su número; reina #, jota #, rey #.
O número aparece embaixo da carta.|The number shows under the card.|El número aparece debajo de la carta.
Se nada soma #, largue uma carta na mesa.|If nothing adds up to #, leave a card on the table.|Si nada suma #, deja una carta en la mesa.
Limpar a mesa é fazer escopa, e vale # ponto na hora.|Clearing the table is a sweep, worth # point right away.|Limpiar la mesa es hacer escoba, y vale # punto al momento.
No fim da mão, vale # ponto cada:|At the end of the hand, # point each for:|Al final de la mano, vale # punto cada uno:
ter mais cartas, ter mais ouros, ter o sete de ouros e ter mais setes.|most cards, most diamonds, the seven of diamonds and most sevens.|más cartas, más diamantes, el siete de diamantes y más sietes.
Vence quem chegar a #.|First to # wins.|Gana quien llegue a #.
Com professor, e dá para desfazer|With a coach, and you can undo|Con profesor, y se puede deshacer
Buraco com três vermelho|Buraco with red threes|Buraco con tres rojo
Some # e limpe a mesa|Add to # and clear the table|Suma # y limpia la mesa
Paciência|Solitaire|Solitario
Para jogar com calma|A quiet game|Para jugar con calma
Continuar de onde parou|Pick up where you left off|Seguir donde lo dejaste
Leitura|Reading|Lectura
Tamanho do texto|Text size|Tamaño del texto
Grande|Large|Grande
Muito grande|Very large|Muy grande
Cores para daltônicos:|Colorblind colors:|Colores para daltónicos:
quatro naipes bem diferentes|four clearly different suits|cuatro palos bien distintos
Uma mão só|One-handed|Una sola mano
Tudo perto do polegar|Everything near your thumb|Todo cerca del pulgar
Os botões, o menu e as opções das telas descem para o lado escolhido.|Buttons, menu and screen options move down to the side you pick.|Los botones, el menú y las opciones bajan al lado elegido.
Sentidos|Senses|Sentidos
Segredo:|Secret:|Secreto:
Foi campeã com outro nome.|She was a champion under another name.|Fue campeona con otro nombre.
A Dama do Baralho nunca perdeu o avental.|The Lady of Cards never lost her apron.|La Dama de la Baraja nunca perdió el delantal.
Caminhoneiro aposentado.|Retired trucker.|Camionero jubilado.
Fala alto para esconder que está nervoso.|Talks loud to hide his nerves.|Habla fuerte para esconder los nervios.
Chora em casamento e guarda a primeira ficha que ganhou no painel do caminhão.|Cries at weddings and keeps the first chip he won on the truck's dashboard.|Llora en las bodas y guarda la primera ficha que ganó en el tablero del camión.
Toca contrabaixo à noite e estuda direito de manhã.|Plays double bass at night and studies law in the morning.|Toca el contrabajo de noche y estudia derecho de mañana.
Só aposta quando já fez a conta.|Only bets after doing the math.|Solo apuesta cuando ya hizo la cuenta.
Aprendeu a blefar no palco, quando a corda arrebentou e ninguém percebeu.|Learned to bluff on stage, when a string snapped and nobody noticed.|Aprendió a farolear en el escenario, cuando se rompió una cuerda y nadie lo notó.
Cuida de uma horta e do balcão do bar.|Tends a vegetable garden and the bar.|Cuida un huerto y la barra del bar.
Paga para ver porque é curioso.|Calls because he is curious.|Paga por ver porque es curioso.
Sempre soube quem era a Dama do Baralho.|Always knew who the Lady of Cards was.|Siempre supo quién era la Dama de la Baraja.
Prometeu não contar.|Promised not to tell.|Prometió no contarlo.
Corredora de rua.|Road runner.|Corredora de calle.
Joga como corre:|She plays the way she runs:|Juega como corre:
ritmo alto do começo ao fim.|high pace from start to finish.|ritmo alto de principio a fin.
Perdeu uma final por medo de apostar.|Lost a final for fear of betting.|Perdió una final por miedo a apostar.
Nunca mais quis sentir isso.|Never wanted to feel that again.|Nunca más quiso sentir eso.
Engenheiro que calcula tudo, até a hora do café.|An engineer who calculates everything, even coffee time.|Ingeniero que calcula todo, hasta la hora del café.
A avó dele jogou contra a Dama do Baralho em Kyoto e perdeu de propósito.|His grandmother played the Lady of Cards in Kyoto and lost on purpose.|Su abuela jugó contra la Dama de la Baraja en Kioto y perdió a propósito.
Dona de um salão de beleza.|Owns a beauty salon.|Dueña de un salón de belleza.
Conhece os segredos de metade da cidade.|Knows the secrets of half the town.|Conoce los secretos de media ciudad.
Escreve um livro com as histórias da mesa.|She is writing a book of stories from the table.|Escribe un libro con las historias de la mesa.
Você está no capítulo nove.|You are in chapter nine.|Estás en el capítulo nueve.
Entregador de bicicleta e o caçula da turma.|Bike courier and the youngest of the bunch.|Repartidor en bicicleta y el menor del grupo.
Blefa por diversão.|Bluffs for fun.|Farolea por diversión.
Junta as fichas da sorte para abrir a própria oficina.|Saves his lucky chips to open his own repair shop.|Junta las fichas de la suerte para abrir su propio taller.
Lê cartas em feiras e diz que o baralho comum também fala.|Reads cards at fairs and says a regular deck talks too.|Lee cartas en ferias y dice que la baraja común también habla.
Nunca viu o futuro.|She has never seen the future.|Nunca vio el futuro.
Só repara nas mãos das pessoas.|She just watches people's hands.|Solo se fija en las manos de la gente.
Coleciona taças que não ganhou.|Collects cups he didn't win.|Colecciona copas que no ganó.
Detesta perder e adora plateia.|Hates losing and loves an audience.|Detesta perder y adora el público.
Foi vencido em # e procura uma revanche desde então.|Was beaten in # and has wanted a rematch ever since.|Lo vencieron en # y busca la revancha desde entonces.
Professora de surfe.|Surf teacher.|Profesora de surf.
Espera a onda certa e entra com tudo.|Waits for the right wave and goes all in.|Espera la ola justa y entra con todo.
Aprendeu poker no barco do pai, com conchas no lugar das fichas.|Learned poker on her father's boat, with shells for chips.|Aprendió póker en el barco de su padre, con conchas en vez de fichas.
Pisca sem parar.|Can't stop blinking.|Parpadea sin parar.
Pisca sem parar|Can't stop blinking|Parpadea sin parar
Toca nas festas do porto e escuta a mesa como se fosse música.|Plays at harbor parties and listens to the table like music.|Toca en las fiestas del puerto y escucha la mesa como si fuera música.
Usa os fones desligados:|The headphones are off:|Lleva los auriculares apagados:
quer ouvir a respiração de quem blefa.|the better to hear a bluffer breathe.|quiere oír la respiración de quien farolea.
Assobia baixinho.|Whistles softly.|Silba bajito.
Assobia baixinho|Whistles softly|Silba bajito
Comandou navios por quarenta anos.|Commanded ships for forty years.|Comandó barcos durante cuarenta años.
Paciente como a maré.|Patient as the tide.|Paciente como la marea.
Levou uma passageira de Lisboa a Buenos Aires.|Took a passenger from Lisbon to Buenos Aires.|Llevó a una pasajera de Lisboa a Buenos Aires.
Ela ganhou o navio inteiro nas cartas.|She won the whole ship at cards.|Ella ganó el barco entero a las cartas.
Abaixa a cabeça e esconde o rosto.|Lowers the head and hides the face.|Baja la cabeza y esconde la cara.
Abaixa a cabeça e esconde o rosto|Lowers the head and hides the face|Baja la cabeza y esconde la cara
@, @, @|@, @, @|@, @, @
saldo em blinds|net blinds|saldo en ciegas
melhorou|better|mejoró
piorou|worse|empeoró
Por tipo de carta|By starting cards|Por tipo de carta
Pares altos|High pairs|Pares altos
Pares baixos|Low pairs|Pares bajos
Mesmo naipe|Suited|Mismo palo
Duas cartas altas|Two high cards|Dos cartas altas
Contra cada rival|Against each rival|Contra cada rival
Em blinds, para comparar mesas diferentes.|In blinds, so different tables compare.|En ciegas, para comparar mesas distintas.
O que fazer agora|What to do now|Qué hacer ahora
Você perde com cartas fracas.|You lose with weak cards.|Pierdes con cartas flojas.
Desista mais antes da mesa abrir.|Fold more before the flop.|Retírate más antes del flop.
Ver as mãos iniciais|See starting hands|Ver las manos iniciales
Pares baixos estão custando caro.|Low pairs are costing you.|Los pares bajos te cuestan caro.
Largue quando não virar trinca.|Let go when you miss three of a kind.|Suéltalos cuando no salga el trío.
Abrir a escola|Open the school|Abrir la escuela
Duas cartas do mesmo naipe enganam.|Suited cards are deceiving.|Dos cartas del mismo palo engañan.
Conte as cartas que faltam antes de pagar.|Count your outs before calling.|Cuenta las cartas que faltan antes de pagar.
Bom equilíbrio.|Good balance.|Buen equilibrio.
Tente um rival mais difícil.|Try a tougher rival.|Prueba un rival más difícil.
Ver os duelos|See the duels|Ver los duelos
Suas decisões ainda custam fichas.|Your decisions still cost chips.|Tus decisiones aún cuestan fichas.
Treine com as mãos que você errou.|Practice the hands you misplayed.|Practica con las manos que fallaste.
Na semana anterior:|The week before:|La semana anterior:
# mãos, saldo de # blinds.|# hands, net # blinds.|# manos, saldo de # ciegas.
Três jogadores.|Three players.|Tres jugadores.
Faltam # dias|# days left|Faltan # días
Tranca a dois|Tranca for two|Tranca de a dos
Compre do monte|Draw from the stock|Roba del mazo
Três vermelho!|Red three!|¡Tres rojo!
vai para a mesa|it goes to the table|va a la mesa
Escopas:|Sweeps:|Escobas:
Escopas|Sweeps|Escobas
No monte:|In the stock:|En el mazo:
Suas cartas:|Your cards:|Tus cartas:
Largar na mesa|Leave on table|Dejar en la mesa
Pegar|Take|Tomar
@ levou estas cartas|@ took these cards|@ se llevó estas cartas
Escolha uma carta da sua mão|Pick a card from your hand|Elige una carta de tu mano
Esta carta não soma #.|This card can't make #.|Esta carta no suma #.
Você pode largar.|You can leave it on the table.|Puedes dejarla.
Escopa!|Sweep!|¡Escoba!
@ fez escopa!|@ made a sweep!|¡@ hizo escoba!
Mesa vazia|Empty table|Mesa vacía
@ largou uma carta|@ left a card|@ dejó una carta
Toque nas cartas da mesa para somar #|Tap table cards to make #|Toca cartas de la mesa para sumar #
Soma:|Total:|Suma:
Soma: # de #|Total: # of #|Suma: # de #
Buraco em duplas|Buraco in pairs|Buraco en parejas
Os jogos da sua dupla aparecem aqui|Your team's melds show here|Los juegos de tu pareja aparecen aquí
sua dupla|your partner|tu pareja
Vocês|You|Ustedes
Eles|They|Ellos
# jogadas|# moves|# jugadas
# jogada|# move|# jugada
Virar cartas do monte|Turn stock cards|Voltear cartas del mazo
Carta virada|Turned card|Carta volteada
Casa de espadas|Spades pile|Casa de picas
Casa de copas|Hearts pile|Casa de corazones
Casa de ouros|Diamonds pile|Casa de diamantes
Casa de paus|Clubs pile|Casa de tréboles
Desfazer|Undo|Deshacer
Dica|Hint|Pista
Vira #|Turn #|Voltea #
Nova|New|Nueva
Nada na mesa:|Nothing on the table:|Nada en la mesa:
vire o monte|turn the stock|voltea el mazo
Coluna vazia|Empty column|Columna vacía
Pagar qualquer|Call any|Pagar todo
Elogiar|Compliment|Elogiar
Provocar|Tease|Provocar
História|Story|Historia
Está com raiva:|On tilt:|Está con rabia:
joga mais solto|playing looser|juega más suelto
Desfazer minha última jogada|Undo my last move|Deshacer mi última jugada
Jogada desfeita|Move undone|Jugada deshecha
Um par alto já começa na frente.|A high pair starts ahead.|Un par alto ya empieza adelante.
Um par baixo quer virar trinca, sem gastar muito.|A low pair wants three of a kind, cheaply.|Un par bajo quiere ser trío, sin gastar mucho.
Duas cartas altas formam pares fortes.|Two high cards make strong pairs.|Dos cartas altas forman pares fuertes.
Do mesmo naipe e vizinhas, podem virar flush ou sequência.|Suited and close, they can become a flush or straight.|Del mismo palo y vecinas, pueden ser color o escalera.
As duas do mesmo naipe podem virar flush.|Two of a suit can become a flush.|Dos del mismo palo pueden ser color.
O ás ajuda, mas a outra carta é fraca.|The ace helps, but the other card is weak.|El as ayuda, pero la otra carta es floja.
Cartas soltas assim raramente melhoram.|Loose cards like these rarely improve.|Cartas sueltas así rara vez mejoran.
Você já tem uma mão muito forte.|You already have a very strong hand.|Ya tienes una mano muy fuerte.
# cartas completam o seu flush.|# cards complete your flush.|# cartas completan tu color.
# cartas completam a sua sequência.|# cards complete your straight.|# cartas completan tu escalera.
Sua trinca ganha da maioria das mãos.|Your three of a kind beats most hands.|Tu trío le gana a la mayoría de las manos.
Dois pares são bons, mas cuidado com a mesa.|Two pair is good, but watch the board.|Dos pares son buenos, pero cuidado con la mesa.
Seu par é o mais alto da mesa.|Yours is the top pair.|Tu par es el más alto de la mesa.
Seu par não é o mais alto:|Yours isn't the top pair:|Tu par no es el más alto:
jogue por potes pequenos.|keep the pot small.|juega por botes pequeños.
Você ainda não acertou nada na mesa.|You haven't hit the board yet.|Aún no conectaste nada en la mesa.
Você foge fácil.|You run easily.|Te vas fácil.
Vou apostar mais.|I'll bet more.|Voy a apostar más.
Já vi que você larga rápido.|I see you let go fast.|Ya vi que sueltas rápido.
Você paga tudo.|You call everything.|Pagas todo.
Chega de blefe.|No more bluffs.|Basta de faroles.
Com você, só jogo de verdade.|Only real hands against you.|Contigo, solo juego de verdad.
Você aposta demais.|You bet too much.|Apuestas demasiado.
Vou pagar pra ver.|I'll call to see.|Voy a pagar por ver.
Tanta aposta assim?|That many bets?|¿Tanta apuesta así?
Duvido.|I doubt it.|Lo dudo.
Você só joga com carta boa.|You only play good cards.|Solo juegas con cartas buenas.
Anotado.|Noted.|Anotado.
Quando você aposta, eu saio.|When you bet, I'm out.|Cuando apuestas, me voy.
Que bom ver você!|So good to see you!|¡Qué bueno verte!
Guardei seu lugar.|I saved your seat.|Te guardé el lugar.
Hoje a mesa ficou melhor.|The table just got better.|Hoy la mesa mejoró.
Você não me escapa hoje.|You won't escape me today.|Hoy no te me escapas.
Esperei por isso.|I've waited for this.|Esperé por esto.
Hoje é pessoal.|Today it's personal.|Hoy es personal.
Boa jogada!|Nice play!|¡Buena jugada!
Respeito muito seu jogo.|I really respect your game.|Respeto mucho tu juego.
Que mão bonita!|What a lovely hand!|¡Qué linda mano!
Isso é tudo?|Is that all?|¿Eso es todo?
Já vi melhores.|I've seen better.|He visto mejores.
Está com medo?|Scared?|¿Tienes miedo?
Gentileza sua!|How kind!|¡Qué amable!
Assim eu fico sem jeito.|You'll make me blush.|Me vas a sonrojar.
Você também joga bem.|You play well too.|Tú también juegas bien.
Vai se arrepender.|You'll regret it.|Te vas a arrepentir.
Fale menos, jogue mais.|Talk less, play more.|Habla menos, juega más.
Agora é sério.|Now it's serious.|Ahora va en serio.
Não caio nessa.|Not falling for that.|No caigo en esa.
Boa tentativa.|Nice try.|Buen intento.
Você:|You:|Tú:
Alguém:|Someone:|Alguien:
A mesa tem lugar para # rivais|The table seats # rivals|La mesa tiene lugar para # rivales
Dê um nome para a mesa|Give the table a name|Ponle un nombre a la mesa
Mesa guardada|Table saved|Mesa guardada
Obrigado!|Thanks!|¡Gracias!
Sua mesa|Your table|Tu mesa
Mesa de treino|Practice table|Mesa de práctica
Mudar a mesa|Change the table|Cambiar la mesa
Para bater, faça uma canastra limpa|To go out, make a clean canasta|Para cerrar, haz una canasta limpia
Os outros correram|The others ran|Los demás se fueron
Todos correram.|Everyone ran.|Todos se fueron.
A mão é sua|The hand is yours|La mano es tuya
Esperando os outros decidirem|Waiting for the others to decide|Esperando que los demás decidan
Você está fora desta mão|You're out of this hand|Estás fuera de esta mano
Passar a vez|Pass|Pasar el turno
O monte vira três cartas|The stock turns three cards|El mazo voltea tres cartas
O monte vira uma carta|The stock turns one card|El mazo voltea una carta
Não vejo mais jogadas úteis|I see no more useful moves|No veo más jugadas útiles
Esta carta não tem para onde ir agora|This card has nowhere to go now|Esta carta no tiene adónde ir ahora
Há mais de um lugar:|More than one place:|Hay más de un lugar:
toque onde quer pôr|tap where you want it|toca dónde la quieres
Você terminou!|You did it!|¡Lo lograste!
Jogar outra|Play another|Jugar otra
Terminar sozinho|Auto-finish|Terminar solo
Mais cartas|Most cards|Más cartas
Mais ouros|Most diamonds|Más diamantes
Sete de ouros|Seven of diamonds|Siete de diamantes
Mais setes|Most sevens|Más sietes
(# a #)|(# to #)|(# a #)
Virou|Turned|Salió
Ana|Ana|Ana
Três vermelho|Red threes|Tres rojo
Um contra um:|One on one:|Uno contra uno:
janeiro de #|January #|enero de #
Temporada de janeiro de #|January # season|Temporada de enero de #
fevereiro de #|February #|febrero de #
Temporada de fevereiro de #|February # season|Temporada de febrero de #
março de #|March #|marzo de #
Temporada de março de #|March # season|Temporada de marzo de #
abril de #|April #|abril de #
Temporada de abril de #|April # season|Temporada de abril de #
maio de #|May #|mayo de #
Temporada de maio de #|May # season|Temporada de mayo de #
junho de #|June #|junio de #
Temporada de junho de #|June # season|Temporada de junio de #
julho de #|July #|julio de #
Temporada de julho de #|July # season|Temporada de julio de #
agosto de #|August #|agosto de #
Temporada de agosto de #|August # season|Temporada de agosto de #
setembro de #|September #|septiembre de #
Temporada de setembro de #|September # season|Temporada de septiembre de #
outubro de #|October #|octubre de #
Temporada de outubro de #|October # season|Temporada de octubre de #
novembro de #|November #|noviembre de #
Temporada de novembro de #|November # season|Temporada de noviembre de #
dezembro de #|December #|diciembre de #
Temporada de dezembro de #|December # season|Temporada de diciembre de #
Cinco cartas|Five-card draw|Cinco cartas
O clássico de trocar cartas|The classic, swap cards|El clásico de cambiar cartas
Capítulos da história|Story chapters|Capítulos de la historia
# de # lidos|# of # read|# de # leídos
Morte súbita:|Sudden death:|Muerte súbita:
depois de # mãos, a próxima decide tudo|after # hands, the next one decides it all|después de # manos, la próxima lo decide todo
Sala de troféus|Trophy room|Sala de trofeos
# de # objetos|# of # items|# de # objetos
Coleção|Collection|Colección
Baralhos e versos|Decks and backs|Barajas y dorsos
Cópia de segurança|Backup|Copia de seguridad
Leve tudo para outro celular|Take it all to another phone|Lleva todo a otro celular
Mão lavada|Clean slate|Cuenta saldada
Ganhe na revanche uma mão que você perdeu|Win a rematch of a hand you lost|Gana en la revancha una mano que perdiste
Dedo no gatilho|Quick draw|Gatillo rápido
Vença uma Mesa relâmpago|Win a Lightning table|Gana una Mesa relámpago
Bandeira|Flag|Bandera
Vença uma partida de Sueca|Win a game of Sueca|Gana una partida de Sueca
Acertou a lua|Shot the moon|Alcanzó la luna
Faça os # pontos em uma mão de Copas|Take all # points in a hand of Hearts|Haz los # puntos en una mano de Corazones
Presença|Attendance|Asistencia
Jogue em # dias do mesmo mês|Play on # days of the same month|Juega # días del mismo mes
Ritmo das cartas|Card speed|Ritmo de las cartas
Devagar|Slow|Lento
Voando|Flying|Volando
Ritmo dos rivais|Rival speed|Ritmo de los rivales
Rivais puxam conversa entre as mãos|Rivals chat between hands|Los rivales charlan entre manos
O pôquer clássico, sem cartas na mesa.|Classic poker, with no cards on the table.|El póker clásico, sin cartas en la mesa.
Cada um recebe cinco, aposta, troca até três e aposta de novo.|Each player gets five, bets, swaps up to three and bets again.|Cada uno recibe cinco, apuesta, cambia hasta tres y apuesta otra vez.
Quem não troca nenhuma costuma ter jogo pronto, ou estar blefando.|Anyone who swaps none usually has a made hand, or is bluffing.|Quien no cambia ninguna suele tener juego hecho, o está blufeando.
Calendário do mês|Monthly calendar|Calendario del mes
# de # cartas.|# of # cards.|# de # cartas.
O que já aprendeu sobre você|What they have learned about you|Lo que ya aprendió sobre ti
Ainda está estudando o seu jogo.|Still studying your game.|Todavía está estudiando tu juego.
Blefes seus que viu|Bluffs of yours seen|Faroles tuyos que vio
Nada visto ainda|Nothing seen yet|Nada visto aún
Apostas de que você fugiu|Bets you ran from|Apuestas de las que huiste
A lembrança mais velha vai se apagando:|Older memories fade away:|El recuerdo más viejo se va borrando:
mude de estilo e a opinião muda.|change your style and the opinion changes.|cambia de estilo y la opinión cambia.
Um código guarda conquistas, rivais, fichas, coleção e ajustes.|One code holds achievements, rivals, chips, collection and settings.|Un código guarda logros, rivales, fichas, colección y ajustes.
Cole no jogo do outro celular e continue de onde parou.|Paste it into the game on the other phone and pick up where you left off.|Pégalo en el juego del otro celular y sigue donde quedaste.
Criar meu código|Create my code|Crear mi código
Trazer de outro celular|Bring from another phone|Traer de otro celular
Cole o código aqui|Paste the code here|Pega el código aquí
Conferir código|Check code|Revisar código
Abrir um arquivo salvo|Open a saved file|Abrir un archivo guardado
Calendário|Calendar|Calendario
Cada dia em que você joga vira uma carta.|Each day you play turns into a card.|Cada día que juegas se vuelve una carta.
dias seguidos|days in a row|días seguidos
dia seguido|day in a row|día seguido
cartas neste mês|cards this month|cartas este mes
carta neste mês|card this month|carta este mes
Prêmios|Prizes|Premios
# dias seguidos:|# days in a row:|# días seguidos:
uma estrela|one star|una estrella
Faltam #|# to go|Faltan #
Falta #|# to go|Falta #
# dias no mês:|# days in a month:|# días en el mes:
# dias no mês|# days in a month|# días en el mes
relógio de parede|wall clock|reloj de pared
gato dourado|golden cat|gato dorado
Os prêmios ficam lá|Prizes are kept there|Los premios quedan ahí
Mão da revanche|Rematch hand|Mano de revancha
As mesmas cartas, do começo.|The same cards, from the start.|Las mismas cartas, desde el principio.
Só as suas decisões mudam:|Only your decisions change:|Solo cambian tus decisiones:
será que dava para ganhar?|could you have won?|¿se podía ganar?
Quando você perder uma mão contra o computador, ela aparece aqui.|When you lose a hand to the computer, it shows up here.|Cuando pierdas una mano contra la computadora, aparece aquí.
# de # revanches ganhas.|# of # rematches won.|# de # revanchas ganadas.
Não mexe nas suas fichas nem nos seus números.|It does not touch your chips or your stats.|No toca tus fichas ni tus números.
A prateleira vazia|The empty shelf|El estante vacío
Segunda-feira, seis da tarde.|Monday, six in the evening.|Lunes, seis de la tarde.
No bar do @ há um círculo sem poeira onde ficava a taça.|At @'s bar there is a dust-free circle where the cup used to be.|En el bar de @ hay un círculo sin polvo donde estaba la copa.
Capítulos|Chapters|Capítulos
A história da taça, cena por cena.|The story of the cup, scene by scene.|La historia de la copa, escena por escena.
Cada fase vencida abre um capítulo.|Each stage you win opens a chapter.|Cada fase ganada abre un capítulo.
Novo|New|Nuevo
Lido|Read|Leído
O bilhete|The note|La nota
Vença a fase #|Beat stage #|Gana la fase #
fase #|stage #|fase #
Carona para a serra|A ride to the hills|Un aventón a la sierra
A porta dos fundos|The back door|La puerta trasera
Véspera da final|The night before the final|Víspera de la final
O nome gravado|The engraved name|El nombre grabado
O livro do salão|The lounge book|El libro del salón
O cartaz|The poster|El cartel
Duas cadeiras|Two chairs|Dos sillas
A carta da avó|Grandma's letter|La carta de la abuela
O primeiro pedaço|The first slice|El primer pedazo
Você e um parceiro contra a outra dupla.|You and a partner against the other pair.|Tú y un compañero contra la otra pareja.
São # cartas, sem #, # e #, e dez vazas por mão.|There are # cards, without #, # and #, and ten tricks per hand.|Son # cartas, sin #, # ni #, y diez bazas por mano.
Quem começa escolhe o naipe e todos seguem, se tiverem.|Whoever leads picks the suit, and all must follow if they can.|Quien empieza elige el palo y todos lo siguen, si tienen.
Sem o naipe, jogue qualquer carta.|If you lack the suit, play any card.|Sin el palo, juega cualquier carta.
O trunfo ganha de todos os outros naipes.|The trump beats every other suit.|El triunfo gana a todos los demás palos.
A ordem é ás, #, rei, valete, dama, #, #, #, # e #.|The order is ace, #, king, jack, queen, #, #, #, # and #.|El orden es as, #, rey, jota, reina, #, #, #, # y #.
O ás vale # pontos, o # vale #, o rei #, o valete # e a dama #.|The ace is worth # points, the # is worth #, the king #, the jack # and the queen #.|El as vale # puntos, el # vale #, el rey #, la jota # y la reina #.
Com mais de # pontos a dupla ganha a mão.|With more than # points, a pair wins the hand.|Con más de # puntos la pareja gana la mano.
Mais de # vale duas, e todos os # valem quatro.|More than # counts as two, and all # count as four.|Más de # vale dos, y los # valen cuatro.
Quem chegar a quatro mãos vence.|First to four hands wins.|Gana quien llegue a cuatro manos.
Copas|Hearts|Corazones
Quatro jogadores, cada um por si.|Four players, each for themselves.|Cuatro jugadores, cada uno por su cuenta.
O melhor é não fazer pontos:|The goal is to avoid points:|Lo mejor es no hacer puntos:
cada carta de copas vale # e a dama de espadas vale #.|each heart is worth # and the queen of spades is worth #.|cada corazón vale # y la reina de picas vale #.
No começo, passe três cartas para outro jogador.|At the start, pass three cards to another player.|Al principio, pasa tres cartas a otro jugador.
Quem tem o # de paus abre.|Whoever has the # of clubs leads.|Abre quien tiene el # de tréboles.
Siga o naipe pedido, se tiver.|Follow the suit led if you can.|Sigue el palo pedido, si tienes.
A carta mais alta dele leva a vaza e os pontos dela.|Its highest card takes the trick and its points.|La carta más alta de ese palo se lleva la baza y sus puntos.
Só dá para abrir com copas depois que alguém jogar uma.|You can only lead a heart after someone has played one.|Solo se puede abrir con corazones después de que alguien juegue uno.
Quem fizer os # pontos sozinho acerta a lua:|Whoever takes all # points alone shoots the moon:|Quien haga los # puntos solo alcanza la luna:
fica com zero, e os outros levam #.|they get zero, and the others get #.|queda en cero, y los demás reciben #.
Quando alguém passa de #, vence quem tem menos.|When someone goes over #, the lowest score wins.|Cuando alguien llega a #, gana quien tiene menos.
Três jogadores e nove cartas para cada um.|Three players, nine cards each.|Tres jugadores y nueve cartas para cada uno.
Ganha a mão quem combinar as nove em trincas ou sequências.|Win the hand by combining all nine into sets or runs.|Gana la mano quien combine las nueve en tríos o escaleras.
Não há curinga.|There are no wild cards.|No hay comodín.
Vence quem ganhar três mãos.|First to win three hands wins.|Gana quien gane tres manos.
Quatro jogadores e sete cartas para cada um.|Four players, seven cards each.|Cuatro jugadores y siete cartas para cada uno.
Jogue uma carta do mesmo naipe ou do mesmo valor da mesa.|Play a card of the same suit or rank as the one on the table.|Juega una carta del mismo palo o valor que la de la mesa.
Ganha quem ficar sem cartas primeiro.|The first to run out of cards wins.|Gana quien se quede sin cartas primero.
O próximo compra #, ou joga outro # e a conta aumenta.|The next player draws #, or plays another # and the count grows.|El siguiente roba #, o juega otro # y la cuenta aumenta.
O próximo perde a vez.|The next player loses a turn.|El siguiente pierde el turno.
O jogo muda de direção.|Play changes direction.|El juego cambia de dirección.
Vale sempre, e você escolhe o naipe.|Always playable, and you choose the suit.|Vale siempre, y eliges el palo.
Sem carta que sirva, compre uma.|If no card fits, draw one.|Si ninguna carta sirve, roba una.
Antes de jogar a penúltima carta, toque em Dizer Mau-Mau.|Before playing your second-to-last card, tap Say Mau-Mau.|Antes de jugar la penúltima carta, toca Decir Mau-Mau.
Quem esquece compra #.|Forget it and you draw #.|Quien se olvida roba #.
Vence a partida quem ganhar três vezes.|First to win three times takes the game.|Gana la partida quien gane tres veces.
# de # itens.|# of # items.|# de # artículos.
Vença nos outros jogos para liberar mais.|Win at the other games to unlock more.|Gana en los otros juegos para liberar más.
Cartas|Cards|Cartas
Em uso|In use|En uso
Azulejo|Tile|Azulejo
Jardim|Garden|Jardín
Caderno|Notebook|Cuaderno
Festa|Party|Fiesta
Copas:|Hearts:|Corazones:
Relâmpago:|Lightning:|Relámpago:
Relâmpago|Lightning|Relámpago
Cacheta ou Pife:|Cacheta or Pife:|Cacheta o Pife:
Cacheta ou Pife|Cacheta or Pife|Cacheta o Pife
Versos|Backs|Dorsos
Calçada|Sidewalk|Vereda
Renda|Lace|Encaje
Listras|Stripes|Rayas
Xadrez|Checkers|Cuadros
Estrelas|Stars|Estrellas
Folhas|Leaves|Hojas
Raios|Rays|Rayos
Lua|Moon|Luna
Lugar vazio|Empty spot|Lugar vacío
# de # objetos.|# of # items.|# de # objetos.
Toque em um lugar da sala para decorar.|Tap a spot in the room to decorate it.|Toca un lugar de la sala para decorar.
Parede|Wall|Pared
Vinho|Wine|Vino
Ouro|Gold|Oro
Três minutos no relógio|Three minutes on the clock|Tres minutos en el reloj
Mude o fim de uma mão perdida|Change how a lost hand ends|Cambia el final de una mano perdida
De vazas|Trick-taking|De bazas
Em duplas, com trunfo|In pairs, with trumps|En parejas, con triunfo
Fuja dos pontos|Dodge the points|Huye de los puntos
De combinar|Matching|De combinar
Cacheta sem curinga|Cacheta, no wild cards|Cacheta sin comodín
Livre-se das cartas|Get rid of your cards|Deshazte de las cartas
Coleção de baralhos|Deck collection|Colección de barajas
Veja o que falta ganhar|See what is left to win|Mira lo que falta ganar
Bateria|Battery|Batería
Modo economia:|Saver mode:|Modo ahorro:
tela parada, sem #D nem animações|still screen, no #D or animations|pantalla quieta, sin #D ni animaciones
Ganho|Won|Ganado
Vencida na revanche|Won in the rematch|Ganada en la revancha
Faltam # h # min|# h # min to go|Faltan # h # min
Faltam # min|# min to go|Faltan # min
Falta # min|# min to go|Falta # min
Falta # dia|# day to go|Falta # día
Falta # dia e # h|# day and # h to go|Falta # día y # h
Faltam # dias e # h|# days and # h to go|Faltan # días y # h
Código|Code|Código
Quando cheguei, a porta estava trancada.|When I got here, the door was locked.|Cuando llegué, la puerta estaba cerrada con llave.
Quem levou tinha a chave.|Whoever took it had the key.|Quien se la llevó tenía la llave.
Que coisa estranha, meu bem.|How strange, dear.|Qué cosa rara, querido.
Quer um pedaço de bolo enquanto pensa?|Want a slice of cake while you think?|¿Quieres un pedazo de pastel mientras piensas?
Eu vi uma cartola virando a esquina.|I saw a top hat turning the corner.|Vi una galera doblando la esquina.
Cartola, com o calor que faz aqui!|A top hat, in this heat!|¡Una galera, con el calor que hace aquí!
Ir para Bar do bairro|Go to Corner bar|Ir a Bar del barrio
Ir para Clube da cidade|Go to City club|Ir a Club de la ciudad
Ir para Cassino da serra|Go to Hillside casino|Ir a Casino de la sierra
Ir para Circuito nacional|Go to National tour|Ir a Circuito nacional
Ir para Grande final|Go to Grand final|Ir a Gran final
Ir para Lisboa|Go to Lisbon|Ir a Lisboa
Ir para Buenos Aires|Go to Buenos Aires|Ir a Buenos Aires
Ir para Marrakech|Go to Marrakech|Ir a Marrakech
Ir para Kyoto|Go to Kyoto|Ir a Kioto
Voltar à carreira|Back to career|Volver a la carrera
Ver o próximo capítulo|See the next chapter|Ver el próximo capítulo
Debaixo do balcão aparece um papel dobrado.|A folded note turns up under the counter.|Debajo del mostrador aparece un papel doblado.
Está escrito:|It says:|Dice:
devolvo quando alguém merecer.|I will return it when someone deserves it.|la devuelvo cuando alguien la merezca.
Que atrevimento!|What nerve!|¡Qué atrevimiento!
Tem cheiro de charuto e de…|It smells of cigars and…|Huele a habano y a…
bolo?|cake?|¿pastel?
Deve ser do meu balcão.|That must be my counter.|Debe ser de mi mostrador.
Vá ao Clube e leve o bilhete.|Go to the Club and take the note.|Ve al Club y lleva la nota.
O caminhão sobe a serra devagar, com o rádio chiando.|The truck climbs the hills slowly, radio crackling.|El camión sube la sierra despacio, con la radio chirriando.
Eu levo você.|I will take you.|Yo te llevo.
Mas lá em cima sou o segurança, e não pego leve.|But up there I am the guard, and I do not go easy.|Pero allá arriba soy el guardia, y no aflojo.
Eu vou junto.|I am coming too.|Yo también voy.
Alguém precisa contar essa história direito!|Someone has to tell this story properly!|¡Alguien tiene que contar bien esta historia!
Atrás da cozinha do cassino, @ guarda o contrabaixo.|Behind the casino kitchen, @ packs up the double bass.|Detrás de la cocina del casino, @ guarda el contrabajo.
O @ não levou a taça para vender.|@ did not take the cup to sell it.|@ no se llevó la copa para venderla.
Ele fica horas olhando para ela.|He stares at it for hours.|Se queda horas mirándola.
Eu vi.|I saw it.|Yo lo vi.
Ele até limpa com um lencinho.|He even polishes it with a little cloth.|Hasta la limpia con un pañuelito.
Quem faz isso está procurando alguma coisa.|Someone who does that is looking for something.|Quien hace eso está buscando algo.
Na noite antes da final, ninguém consegue dormir.|The night before the final, no one can sleep.|La noche antes de la final, nadie puede dormir.
Revi as partidas do @.|I went over @'s games.|Repasé las partidas de @.
Ele só erra quando alguém fala de #.|He only slips when someone mentions #.|Solo falla cuando alguien habla de #.
Então a gente fala de #!|Then let's mention #!|¡Entonces hablemos de #!
Guarde isso para a hora certa.|Save it for the right moment.|Guárdalo para el momento justo.
Com a taça nas mãos, você vira a base para a luz.|Cup in hand, you turn its base to the light.|Con la copa en las manos, giras la base hacia la luz.
Eu não roubei.|I did not steal it.|Yo no la robé.
Peguei emprestada, para descobrir o nome dela.|I borrowed it, to find out her name.|La tomé prestada, para descubrir el nombre de ella.
As letras estão gastas, mas a cidade ainda se lê:|The letters are worn, but you can still read the city:|Las letras están gastadas, pero la ciudad aún se lee:
Lisboa.|Lisbon.|Lisboa.
Perdi para essa mulher uma única vez.|I lost to that woman only once.|Perdí con esa mujer una sola vez.
Penso nisso há cinquenta anos.|I have thought about it for fifty years.|Hace cincuenta años que pienso en eso.
No salão antigo, um caderno guarda os nomes de quem jogou ali.|In the old lounge, a notebook keeps the names of everyone who played there.|En el salón antiguo, un cuaderno guarda los nombres de quienes jugaron ahí.
Eu comandava o navio.|I was the captain.|Yo comandaba el barco.
Ela embarcou com uma mala e um avental.|She came aboard with a suitcase and an apron.|Ella embarcó con una valija y un delantal.
Um avental?|An apron?|¿Un delantal?
Que detalhe delicioso!|What a delicious detail!|¡Qué detalle delicioso!
Ganhou o navio inteiro nas cartas e devolveu no café da manhã.|She won the whole ship at cards and gave it back at breakfast.|Ganó el barco entero a las cartas y lo devolvió en el desayuno.
A orquestra para, e um cartaz antigo cai da parede.|The band stops, and an old poster falls off the wall.|La orquesta para, y un cartel antiguo cae de la pared.
Meu avô tocava aqui.|My grandfather used to play here.|Mi abuelo tocaba aquí.
Dizia que ela jogava no ritmo da música.|He said she played to the rhythm of the music.|Decía que ella jugaba al ritmo de la música.
O carimbo é de Marrakech.|The stamp is from Marrakech.|El sello es de Marrakech.
A gente tem dinheiro para isso?|Can we afford that?|¿Tenemos dinero para eso?
Eu toco no navio, você joga.|I play music on the ship, you play cards.|Yo toco en el barco, tú juegas.
Chegamos lá.|We will get there.|Llegaremos.
No pátio, duas cadeiras continuam uma de frente para a outra.|In the courtyard, two chairs still face each other.|En el patio, dos sillas siguen una frente a la otra.
Foi aqui.|It was here.|Fue aquí.
Eu tinha uma quadra, e ela riu.|I had four of a kind, and she laughed.|Yo tenía un póker, y ella se rió.
Riu do jogo ou de você?|At the hand or at you?|¿Se rió del juego o de ti?
Dos dois.|At both.|De los dos.
Depois me deu um pedaço de bolo para a viagem.|Then she gave me a slice of cake for the road.|Después me dio un pedazo de pastel para el viaje.
@ abre uma caixa de madeira, com cartas presas por uma fita.|@ opens a wooden box of letters tied with a ribbon.|@ abre una caja de madera, con cartas atadas con una cinta.
Minha avó escreveu:|My grandmother wrote:|Mi abuela escribió:
perdi de propósito, ela precisava voltar para casa.|I lost on purpose, she needed to go home.|perdí a propósito, ella necesitaba volver a casa.
Para um bairro onde todo mundo se conhece, talvez?|To a neighborhood where everyone knows each other, maybe?|¿A un barrio donde todos se conocen, quizá?
A última carta traz uma receita.|The last letter has a recipe.|La última carta trae una receta.
Bolo de fubá, para doze pessoas.|Corn cake, serves twelve.|Pastel de maíz, para doce personas.
A taça volta para a prateleira, bem no meio do círculo sem poeira.|The cup goes back on the shelf, right in the middle of the dust-free circle.|La copa vuelve al estante, justo en medio del círculo sin polvo.
Eu sabia desde o começo.|I knew from the start.|Yo lo sabía desde el principio.
Prometi não contar.|I promised not to tell.|Prometí no contarlo.
Cinquenta anos, @.|Fifty years, @.|Cincuenta años, @.
Eu quero uma revanche.|I want a rematch.|Quiero una revancha.
Sente aí, @.|Sit down, @.|Siéntate, @.
Primeiro o bolo, depois as cartas.|Cake first, then cards.|Primero el pastel, después las cartas.
E você, meu bem, fique na cabeceira.|And you, dear, take the head of the table.|Y tú, querido, ponte en la cabecera.
Agora a lenda é você.|You are the legend now.|Ahora la leyenda eres tú.
Quadro casa cheia|Full house painting|Cuadro full house
Relógio de parede|Wall clock|Reloj de pared
Disco de ouro|Gold record|Disco de oro
Taça do bar|The bar's cup|Copa del bar
Cartola do @|@'s top hat|Galera de @
Bolo de fubá|Corn cake|Pastel de maíz
Troféu de torneio|Tournament trophy|Trofeo de torneo
Costela-de-adão|Monstera plant|Costilla de Adán
Vitrola|Gramophone|Gramófono
Para a parede|For the wall|Para la pared
Para a prateleira|For the shelf|Para el estante
Para o chão|For the floor|Para el piso
Deixar vazio|Leave empty|Dejar vacío
Na sala|In the room|En la sala
Painel de azulejos|Tile panel|Panel de azulejos
Quadro do royal|Royal flush painting|Cuadro del royal
Ampulheta|Hourglass|Reloj de arena
Busto da Dama|Bust of the Lady|Busto de la Dama
Fichas do cash|Cash game chips|Fichas del cash
Navio na garrafa|Ship in a bottle|Barco en botella
Gato dourado|Golden cat|Gato dorado
Troféu de sábado|Saturday trophy|Trofeo del sábado
Abajur|Lamp|Lámpara
Poltrona do campeão|Champion's armchair|Sillón del campeón
Blefa muito:|Bluffs a lot:|Blufea mucho:
eu pago.|I call.|yo pago.
eu pago|I call|yo pago
Paga mais as suas apostas.|Calls your bets more often.|Paga más tus apuestas.
Bom momento para apostar só com jogo.|A good time to bet only with a real hand.|Buen momento para apostar solo con juego.
Só aposta com jogo:|Only bets with a hand:|Solo apuesta con juego:
eu saio.|I fold.|yo salgo.
eu saio|I fold|yo salgo
Desiste mais quando você aposta.|Folds more when you bet.|Se retira más cuando apuestas.
Seus blefes valem mais aqui.|Your bluffs are worth more here.|Tus faroles valen más aquí.
Foge fácil:|Scares easily:|Huye fácil:
eu aperto.|I push.|yo aprieto.
eu aperto|I push|yo aprieto
Aposta mais para você desistir.|Bets more to make you fold.|Apuesta más para que te retires.
Pague com mãos médias.|Call with medium hands.|Paga con manos medias.
Não foge:|Never backs down:|No huye:
eu não blefo.|I do not bluff.|yo no blufeo.
eu não blefo|I do not bluff|yo no blufeo
Blefa menos contra você.|Bluffs you less.|Blufea menos contra ti.
Quando apostar, leve a sério.|When they bet, take it seriously.|Cuando apueste, tómalo en serio.
Seu código|Your code|Tu código
Copiar código|Copy code|Copiar código
Salvar em um arquivo|Save to a file|Guardar en un archivo
Para guardar ou mandar por mensagem|To keep or send in a message|Para guardar o mandar por mensaje
Código com # letras.|A code of # characters.|Código de # letras.
As últimas mãos não entram nele.|Your latest hands are not included.|Las últimas manos no se incluyen.
Código certo.|The code is right.|Código correcto.
Tem # mãos jogadas, # conquistas e # estrelas.|It has # hands played, # achievements and # stars.|Tiene # manos jugadas, # logros y # estrellas.
O progresso será somado ao deste aparelho, sem apagar nada.|Its progress will be added to this device, erasing nothing.|El progreso se sumará al de este aparato, sin borrar nada.
Trazer este progresso|Bring this progress|Traer este progreso
Cancelar|Cancel|Cancelar
Código copiado.|Code copied.|Código copiado.
Código copiado|Code copied|Código copiado
Cole em uma mensagem para você.|Paste it into a message to yourself.|Pégalo en un mensaje para ti.
Este código não está completo.|This code is not complete.|Este código no está completo.
Copie de novo e cole inteiro.|Copy it again and paste all of it.|Cópialo de nuevo y pégalo entero.
Obrigado pelas fichas!|Thanks for the chips!|¡Gracias por las fichas!
Aproveite, é empréstimo|Enjoy, it is a loan|Disfruta, es un préstamo
Foi só sorte sua|You just got lucky|Fue pura suerte
Assim eu fico com medo|Now I am scared|Así me da miedo
Não responder|Say nothing|No responder
Essa mesa está ficando pequena para você.|This table is getting too small for you.|Esta mesa te está quedando chica.
Então puxe uma cadeira|Then pull up a chair|Entonces acerca una silla
Fale menos e jogue|Talk less and play|Habla menos y juega
Acho que você tem razão|I think you are right|Creo que tienes razón
Quer uma dica?|Want a tip?|¿Quieres un consejo?
Desista mais cedo.|Fold sooner.|Retírate antes.
Anotado, professor|Noted, professor|Anotado, profe
Guarde para você|Keep it to yourself|Guárdatelo
Vou desistir de tudo|I will fold everything|Voy a retirarme de todo
Eu sabia o que você tinha.|I knew what you had.|Yo sabía lo que tenías.
Também sou fã seu|I am your fan too|También soy tu fan
Sabia nada|No, you did not|No sabías nada
Sou tão fácil assim?|Am I that easy?|¿Tan fácil soy?
Você teve sorte nessa.|You got lucky there.|Tuviste suerte en esa.
Sorte e charme|Luck and charm|Suerte y encanto
Chora mais|Cry about it|Llora más
Foi mesmo, nem sei como|True, no idea how|Es cierto, ni sé cómo
Isso não vai se repetir.|That will not happen again.|Eso no se va a repetir.
Combinado, na próxima é sua|Deal, the next one is yours|Trato hecho, la próxima es tuya
Vai, e na próxima mão|It will, next hand|Sí, y en la próxima mano
Tomara que não, suei frio|I hope not, I was sweating|Ojalá que no, sudé frío
Mostre as cartas, se tiver coragem.|Show your cards, if you dare.|Muestra las cartas, si te animas.
Só depois do jantar|Only after dinner|Solo después de la cena
Pague para ver|Pay to see them|Paga para ver
Melhor não, era um blefe|Better not, it was a bluff|Mejor no, era un farol
Estou só esquentando.|I am just warming up.|Recién estoy calentando.
Eu trago o cobertor|I will bring a blanket|Yo traigo la manta
Vai queimar tudo|You will burn it all|Vas a quemar todo
Então estou perdido|Then I am done for|Entonces estoy perdido
Morte súbita|Sudden death|Muerte súbita
Esta mão decide tudo.|This hand decides it all.|Esta mano lo decide todo.
No empate, ganha quem tem mais fichas.|On a tie, whoever has more chips wins.|En empate, gana quien tiene más fichas.
#ª aposta|Bet #|Apuesta #
Troca|Swap|Cambio
Toque nas cartas que quer trocar, até #.|Tap the cards to swap, up to #.|Toca las cartas que quieres cambiar, hasta #.
Trocar|Swap|Cambiar
Ficar com todas|Keep them all|Quedarme con todas
Trocar # carta|Swap # card|Cambiar # carta
Trocar # cartas|Swap # cards|Cambiar # cartas
trocou #|swapped #|cambió #
não trocou|stood pat|no cambió
Dia marcado no calendário|Day marked on the calendar|Día marcado en el calendario
+# estrela|+# star|+# estrella
Prêmio do calendário na Sala de troféus|Calendar prize in the Trophy room|Premio del calendario en la Sala de trofeos
Segure o dedo no código para copiar|Press and hold the code to copy|Mantén el dedo en el código para copiar
Arquivo salvo|File saved|Archivo guardado
Não deu para salvar.|Could not save.|No se pudo guardar.
Use o código.|Use the code.|Usa el código.
Progresso trazido|Progress added|Progreso traído
Revanche desta mão|Rematch this hand|Revancha de esta mano
Já te peguei blefando.|I have caught you bluffing.|Ya te pillé blufeando.
Agora eu pago.|Now I call.|Ahora pago.
Você nunca blefa.|You never bluff.|Nunca blufeas.
Assim eu saio.|So I fold.|Así salgo.
Você sempre foge.|You always run.|Siempre huyes.
Vou apertar.|I will push.|Voy a apretar.
Com você não adianta blefar.|No point bluffing you.|Contigo no sirve blufear.
Essa foi boa!|Good one!|¡Esa estuvo buena!
Gostei.|I liked it.|Me gustó.
Você me fez rir.|You made me laugh.|Me hiciste reír.
Está bem, paz.|All right, peace.|Está bien, paz.
Agora você vai ver!|Now you will see!|¡Ahora vas a ver!
Cuidado com o que fala.|Watch your words.|Cuidado con lo que dices.
Isso é guerra.|This is war.|Esto es guerra.
Eu sabia.|I knew it.|Lo sabía.
Hoje a mesa é minha.|Tonight the table is mine.|Hoy la mesa es mía.
Pode ir se acostumando.|Get used to it.|Ve acostumbrándote.
Que delícia ouvir isso.|Music to my ears.|Qué placer oír eso.
@ relaxou e simpatiza mais com você|@ relaxed and likes you more|@ se relajó y te tiene más simpatía
@ ficou com raiva:|@ got angry:|@ se enojó:
@ ficou confiante:|@ got confident:|@ se siente confiado:
vai blefar mais|will bluff more|va a blufear más
Escolha só três|Pick only three|Elige solo tres
Faltou dizer Mau-Mau:|You forgot to say Mau-Mau:|Faltó decir Mau-Mau:
você comprou #|you drew #|robaste #
Esqueci o Mau-Mau!|I forgot Mau-Mau!|¡Olvidé el Mau-Mau!
Acabei!|I am out!|¡Terminé!
Quero copas!|I want hearts!|¡Quiero corazones!
Quero paus!|I want clubs!|¡Quiero tréboles!
Quero espadas!|I want spades!|¡Quiero picas!
Quero ouros!|I want diamonds!|¡Quiero diamantes!
Presente!|A gift!|¡Un regalo!
Essa é sua!|This one is yours!|¡Esta es tuya!
Belo monte!|Nice pile!|¡Buen montón!
Essa valeu.|Worth it.|Esa valió.
Quem fez isso?|Who did that?|¿Quién hizo eso?
Compre #|Draw #|Roba #
Jogue um # ou compre #|Play a # or draw #|Juega un # o roba #
Nada serve:|Nothing fits:|Nada sirve:
passe a vez|pass|pasa el turno
compre do monte|draw from the pile|roba del mazo
Escolha o próximo naipe|Choose the next suit|Elige el próximo palo
Gira à esquerda|Turns left|Gira a la izquierda
Gira à direita|Turns right|Gira a la derecha
ninguém marca|no one scores|nadie anota
Sua dupla fez todos os pontos|Your pair took every point|Tu pareja hizo todos los puntos
A outra dupla fez todos os pontos|The other pair took every point|La otra pareja hizo todos los puntos
Sua dupla fez mais de #|Your pair scored over #|Tu pareja hizo más de #
A outra dupla fez mais de #|The other pair scored over #|La otra pareja hizo más de #
Você acertou a lua:|You shot the moon:|Alcanzaste la luna:
@ acertou a lua:|@ shot the moon:|@ alcanzó la luna:
# para os outros|# for the others|# para los demás
Você fez # ponto|You took # point|Hiciste # punto
Você fez # pontos|You took # points|Hiciste # puntos
Você escapou limpo!|You got away clean!|¡Saliste limpio!
Você ficou sem cartas!|You are out of cards!|¡Te quedaste sin cartas!
@ ficou sem cartas|@ is out of cards|@ se quedó sin cartas
Passe três cartas para @|Pass three cards to @|Pasa tres cartas a @
Passar as três|Pass the three|Pasar las tres
Liberadas|Open|Abiertos
Fechadas|Closed|Cerrados
Está confiante:|Feeling confident:|Está con confianza:
blefa mais|bluffs more|blufea más
Dizer Mau-Mau|Say Mau-Mau|Decir Mau-Mau
Torneio, mão #, # fichas|Tournament, hand #, # chips|Torneo, mano #, # fichas
Trunfo|Trump|Triunfo
pontos|points|puntos
Vez de @|@'s turn|Turno de @
de #|of #|de #
Sua dupla|Your pair|Tu pareja
A outra dupla|The other pair|La otra pareja
Naipe|Suit|Palo
espadas|spades|picas
copas|hearts|corazones
paus|clubs|tréboles
ouros|diamonds|diamantes
mesmo naipe ou mesmo valor|same suit or same rank|mismo palo o mismo valor
calçada|sidewalk|vereda
lua|moon|luna
Instalar|Install|Instalar
Aplicativo instalado|App installed|Aplicación instalada
O jogo ganha um ícone no seu celular, abre em tela cheia e funciona sem internet.|The game gets an icon on your phone, opens full screen and works offline.|El juego tiene un ícono en tu celular, abre en pantalla completa y funciona sin internet.
Instalar agora|Install now|Instalar ahora
Instalar no celular|Install on your phone|Instalar en el celular
Abra esta página no Safari.|Open this page in Safari.|Abre esta página en Safari.
Toque no botão Compartilhar.|Tap the Share button.|Toca el botón Compartir.
Escolha Adicionar à Tela de Início.|Choose Add to Home Screen.|Elige Agregar a inicio.
Abra esta página no Chrome.|Open this page in Chrome.|Abre esta página en Chrome.
Toque nos três pontinhos, no alto da tela.|Tap the three dots at the top of the screen.|Toca los tres puntos, arriba en la pantalla.
Escolha Instalar aplicativo ou Adicionar à tela inicial.|Choose Install app or Add to Home screen.|Elige Instalar aplicación o Agregar a la pantalla principal.
Já jogava antes?|Played before?|¿Ya jugabas antes?
Crie um código em Perfil, Cópia de segurança, no jogo antigo.|Create a code in Profile, Backup, in the old game.|Crea un código en Perfil, Copia de seguridad, en el juego anterior.
Depois cole aqui.|Then paste it here.|Después pégalo aquí.
Trazer meu progresso|Bring my progress|Traer mi progreso
Versão nova pronta.|New version ready.|Nueva versión lista.
Ela entra quando você voltar ao menu inicial.|It starts when you return to the main menu.|Entra cuando vuelvas al menú inicial.
Atualização pronta.|Update ready.|Actualización lista.
Volte ao menu inicial.|Go back to the main menu.|Vuelve al menú inicial.
Aplicativo|App|Aplicación
Versão|Version|Versión
Procurar atualização|Check for updates|Buscar actualización
Procurando…|Checking…|Buscando…
Baixando a versão nova…|Downloading the new version…|Descargando la nueva versión…
Você já tem a versão mais nova.|You already have the latest version.|Ya tienes la versión más nueva.
Não deu para procurar.|Could not check.|No se pudo buscar.
Confira a internet.|Check your internet.|Revisa tu internet.
Partida retomada|Game resumed|Partida retomada
Continuar partida|Continue game|Continuar partida
Começar outra|Start another|Empezar otra
A partida guardada será trocada|The saved game will be replaced|La partida guardada se reemplazará
Um contra um: continuar|One on one: continue|Uno contra uno: continuar
Em duplas, com o computador: continuar|In pairs, with the computer: continue|En parejas, con la computadora: continuar
Voltar para Hoje|Back to Today|Volver a Hoy
# de # cumpridas|# of # done|# de # cumplidas
# mãos, com cartas novas a cada dia|# hands, new cards every day|# manos, con cartas nuevas cada día
Flâmula de campeão|Champion's pennant|Banderín de campeón
# a # ou # a #|# to # or # to #|# a # o # a #
# baús fechados|# closed chests|# cofres cerrados
baú fechado|closed chest|cofre cerrado
# baú fechado|# closed chest|# cofre cerrado
baús fechados|closed chests|cofres cerrados
# de # cidades|# of # cities|# de # ciudades
# de # cidades vencidas.|# of # cities won.|# de # ciudades ganadas.
# de # estrelas|# of # stars|# de # estrellas
# de # para o próximo|# of # to the next one|# de # para el próximo
# de # partidas vencidas|# of # matches won|# de # partidas ganadas
# de # terminadas.|# of # finished.|# de # terminadas.
# naipe|# suit|# palo
# naipes|# suits|# palos
# pedra|# tile|# ficha
# pedras|# tiles|# fichas
# rivais|# rivals|# rivales
# rivais da semana vencidos.|# rivals of the week beaten.|# rivales de la semana vencidos.
# rival da semana vencido.|# rival of the week beaten.|# rival de la semana vencido.
A cada # estrelas daqui, um baú.|Every # stars here give you a chest.|Cada # estrellas de aquí, un cofre.
A cada rodada você enfrenta um rival diferente.|You face a different rival each round.|En cada ronda enfrentas a un rival distinto.
A carta de cima do lixo encaixa|The top discard fits|La carta de arriba del descarte encaja
A carta virada do monte também serve.|The face-up card from the deck works too.|La carta descubierta del mazo también sirve.
A carta virada mostra o naipe de trunfo.|The turned-up card shows the trump suit.|La carta descubierta muestra el palo de triunfo.
A cidade espera a sua volta.|The city awaits your return.|La ciudad espera tu regreso.
A clássica|The classic|El clásico
A do lado de quem perde.|The one on the losing side.|La del lado de quien pierde.
A dois, a regra é a mesma, e a partida anda mais rápido.|With two players the rules are the same and the match goes faster.|De a dos, la regla es la misma y la partida va más rápido.
A maior que ainda não ganha|The highest that still doesn't win|La más alta que aún no gana
A mesa está vazia|The table is empty|La mesa está vacía
A mão dá para jogar.|This hand is playable.|La mano se puede jugar.
A ordem é ás, #, rei, dama, valete, #, #, #, # e #|The order is ace, #, king, queen, jack, #, #, #, # and #|El orden es as, #, rey, reina, jota, #, #, #, # y #
A outra dupla está ganhando|The other pair is winning|La otra pareja va ganando
A outra dupla fez # ponto|The other pair scored # point|La otra pareja hizo # punto
A outra dupla fez # pontos|The other pair scored # points|La otra pareja hizo # puntos
A pior mão ganha.|The worst hand wins.|Gana la peor mano.
A primeira mão de cada mesa vem com um par.|Your first hand at each table is a pair.|La primera mano de cada mesa viene con un par.
A primeira rodada vale muito|The first round matters a lot|La primera ronda vale mucho
A próxima partida terá # naipe|The next match will have # suit|La próxima partida tendrá # palo
A próxima partida terá # naipes|The next match will have # suits|La próxima partida tendrá # palos
A sorte não entra|Luck doesn't count|La suerte no cuenta
A temporada fica guardada|The season is saved|La temporada queda guardada
A três ou um contra um|Three players or one on one|De a tres o uno contra uno
A última vaza vale mais #|The last trick is worth # more|La última baza vale # más
Abrir baú|Open chest|Abrir cofre
Abrir o baú|Open the chest|Abrir el cofre
Abrir outro (#)|Open another (#)|Abrir otro (#)
Acabaram as jogadas|No more moves|No quedan jugadas
Aceitar a aposta|Take the bet|Aceptar la apuesta
Admito|I admit it|Lo admito
Agora jogue os outros dados.|Now roll the other dice.|Ahora tira los otros dados.
All-in|All-in|All-in
Ao ganhar uma vaza, quem tem rei e dama do mesmo naipe pode cantar|After winning a trick, whoever holds the king and queen of the same suit may declare them|Al ganar una baza, quien tiene rey y reina del mismo palo puede cantar
Aposta alto para animar a torcida.|Bets big to get the crowd going.|Apuesta alto para animar a la hinchada.
Aposta de honra|Bet of honor|Apuesta de honor
Aposta ganha!|Bet won!|¡Apuesta ganada!
Aposta perdida|Bet lost|Apuesta perdida
Aposto que você nem aparece esta semana.|I bet you won't even show up this week.|Apuesto a que ni apareces esta semana.
Aprendiz|Apprentice|Aprendiz
Aprendiz, #|Apprentice, #|Aprendiz, #
Aqui a mesa começa com música.|Here the table starts with music.|Aquí la mesa empieza con música.
Aqui se joga com cinco cartas e troca.|Here we play five-card draw.|Aquí se juega con cinco cartas y cambio.
As cartas estão soltas|Your cards don't connect|Las cartas están sueltas
As contas ficam mais bonitas.|The math gets prettier.|Las cuentas quedan más bonitas.
As últimas fichas|The last chips|Las últimas fichas
Ases na mão|Pocket aces|Ases en la mano
Aumenta sem medo e desiste sem drama.|Raises without fear and folds without drama.|Sube sin miedo y se retira sin drama.
Aventuras|Adventures|Aventuras
Azulejado|Tiled|Azulejos
Bangcoc|Bangkok|Bangkok
Bangcoc vencida!|Bangkok won!|¡Bangkok ganada!
Baralho curto, mar aberto.|Short deck, open sea.|Baraja corta, mar abierto.
Baralho do # ao ás.|Deck from # to ace.|Baraja del # al as.
Barbearia|Barbershop|Barbería
Bata no Dominó com uma pedra que serve nas duas pontas|Go out in Dominoes with a tile that fits both ends|Cierra en Dominó con una ficha que sirve en las dos puntas
Bater com carroça, que é a pedra de dois lados iguais.|Going out with a double, the tile with two equal sides.|Cerrar con un doble, la ficha de dos lados iguales.
Batida simples, ou jogo trancado com menos pontos na mão.|A plain finish, or a blocked game with fewer points in hand.|Cierre simple, o juego trancado con menos puntos en la mano.
Baús|Chests|Cofres
Boteco da ladeira|Hillside bar|Bar de la cuesta
Buraco vai até # pontos e o poker é um duelo.|Buraco goes to # points and poker is a heads-up duel.|Buraco va hasta # puntos y el poker es un duelo.
Cacheta a dois|Cacheta for two|Cacheta de a dos
Cada casa só pode ser usada uma vez, mesmo que valha zero.|Each box can be used only once, even if it scores zero.|Cada casilla se usa una sola vez, aunque valga cero.
Cada decisão no poker conta|Every poker decision counts|Cada decisión en el poker cuenta
Cada mão que você ganha rende mais # blind.|Each hand you win pays # extra blind.|Cada mano que ganas rinde # ciega más.
Cada rival eliminado rende mais # fichas.|Each rival knocked out pays # extra chips.|Cada rival eliminado rinde # fichas más.
Cada um recebe cinco cartas, aposta, troca até três e aposta de novo.|Everyone gets five cards, bets, swaps up to three and bets again.|Cada uno recibe cinco cartas, apuesta, cambia hasta tres y vuelve a apostar.
Cada um recebe quatro cartas e usa exatamente duas delas.|Everyone gets four cards and uses exactly two of them.|Cada uno recibe cuatro cartas y usa exactamente dos.
Cada uma joga de um jeito e guarda um prêmio.|Each one plays its own way and holds a prize.|Cada una juega a su manera y guarda un premio.
Café|Café|Café
Cairo|Cairo|El Cairo
Cairo vencida!|Cairo won!|¡El Cairo ganada!
Campeonato|Championship|Campeonato
Campeonato, jornada, cidades e a aposta da semana também dão baús.|The championship, journey, cities and weekly bet give chests too.|El campeonato, la travesía, las ciudades y la apuesta de la semana también dan cofres.
Campeão da temporada|Season champion|Campeón de la temporada
Cantar #|Declare #|Cantar #
Cante # no Tute|Declare # in Tute|Canta # en el Tute
Cante antes de jogar|Declare before you play|Canta antes de jugar
Cante rei e dama|Declare king and queen|Canta rey y reina
Cara fechada|Stone face|Cara de piedra
Carroças são difíceis de encaixar|Doubles are hard to place|Los dobles son difíciles de encajar
Carta trocada|Card swap|Carta cambiada
Caçador|Hunter|Cazador
Caçador: +#|Hunter: +#|Cazador: +#
Chegue ao nível Mestre|Reach the Master level|Llega al nivel Maestro
Cinco cartas, dois rivais e poucas fichas.|Five cards, two rivals and few chips.|Cinco cartas, dos rivales y pocas fichas.
Cinco dados|Five dice|Cinco dados
Cinco dados e até três lançamentos por vez.|Five dice and up to three rolls per turn.|Cinco dados y hasta tres tiros por turno.
Cinco jogos, uma tabela|Five games, one table|Cinco juegos, una tabla
Cobertura|Penthouse|Ático
Colchão|Cushion|Colchón
Com um pote de # ou mais|With a pot of # or more|Con un bote de # o más
Comece com a carroça de seis|Start with the double six|Empieza con el doble seis
Começar|Start|Empezar
Começar jornada|Start journey|Empezar travesía
Começar temporada|Start season|Empezar temporada
Como funciona|How it works|Cómo funciona
Complete uma jornada|Complete a journey|Completa una travesía
Conte os números.|Count the numbers.|Cuenta los números.
Conte só as que você ganhar sem mostrar as cartas.|Count only the ones you win without showing your cards.|Cuenta solo las que ganes sin mostrar las cartas.
Continuar a jornada|Continue the journey|Seguir la travesía
Contra @|Against @|Contra @
Coral|Coral|Coral
Corri dez quilômetros antes de sentar.|I ran ten kilometers before sitting down.|Corrí diez kilómetros antes de sentarme.
Corte com trunfo|Cut with a trump|Corta con triunfo
Cozinha do circo|Circus kitchen|Cocina del circo
Cristal|Crystal|Cristal
Cruzada|Crossed|Cruzada
Curinga na manga|Wild card up the sleeve|Comodín en la manga
Dado #|Die #|Dado #
Dar mais dez cartas|Deal ten more cards|Dar diez cartas más
Depois de cada vitória, escolha uma vantagem e o próximo caminho.|After each win, choose an advantage and the next path.|Después de cada victoria, elige una ventaja y el próximo camino.
Depois, cada um compra uma carta.|Then each player draws a card.|Después, cada uno roba una carta.
Desafio pronto|Set challenge|Desafío armado
Desafios prontos|Set challenges|Desafíos armados
Descarte esta|Discard this one|Descarta esta
Desceu # pontos neste mês.|Down # points this month.|Bajó # puntos este mes.
Desde então, repara em quem fica quieto.|Ever since, notices whoever goes quiet.|Desde entonces, se fija en quien se queda callado.
Dez mãos para multiplicar as suas fichas.|Ten hands to multiply your chips.|Diez manos para multiplicar tus fichas.
Dez mãos.|Ten hands.|Diez manos.
Dia #|Day #|Día #
Dizem que você anda ganhando.|They say you've been winning.|Dicen que andas ganando.
Do # ao #, foram todos ao fundo.|From # to #, they all sank.|Del # al #, se fueron todos al fondo.
Dobre em dez|Double in ten|Dobla en diez
Doces|Candy|Dulces
Dois baralhos|Two decks|Dos barajas
Dois baralhos em dez colunas.|Two decks in ten columns.|Dos barajas en diez columnas.
Dois blinds contra a @.|Two blinds against @.|Dos ciegas contra @.
Dois reis na mão e um rival confiante demais.|Two kings in hand and an overconfident rival.|Dos reyes en la mano y un rival demasiado confiado.
Dominó|Dominoes|Dominó
Doze cidades.|Twelve cities.|Doce ciudades.
Doze mãos com blinds altos contra quatro rivais difíceis.|Twelve hands with high blinds against four tough rivals.|Doce manos con ciegas altas contra cuatro rivales difíciles.
Duelo com o @, e ele começa com o dobro.|A duel with @, who starts with double.|Duelo con @, que empieza con el doble.
Duelo de poker|Poker duel|Duelo de poker
Dá para aceitar.|You can accept.|Se puede aceptar.
Dá para fazer melhor.|You can do better.|Se puede hacer mejor.
Dá para trocar até # cartas|You can swap up to # cards|Puedes cambiar hasta # cartas
Dá tempo de um Omaha.|There's time for some Omaha.|Da tiempo para un Omaha.
E blinds em dobro, porque aqui tudo é exagero.|And double blinds, because everything here is over the top.|Y ciegas dobles, porque aquí todo es exagerado.
E começa a transmissão!|And we're on the air!|¡Y empieza la transmisión!
Em até # mãos|In up to # hands|En hasta # manos
Em avaliação|Being assessed|En evaluación
Em qual ponta?|Which end?|¿En qué punta?
Empatar aqui já ajuda você.|A tie here already helps you.|Empatar aquí ya te ayuda.
Encerrar esta jornada|End this journey|Terminar esta travesía
Encosta a mão na boina|Touches the beret|Se toca la boina
Ensina xadrez na praça.|Teaches chess in the park.|Enseña ajedrez en la plaza.
Entra no ritmo!|Get into the rhythm!|¡Entra en ritmo!
Entre um e outro, guarde os dados que quiser.|Between rolls, keep the dice you want.|Entre uno y otro, guarda los dados que quieras.
Era só fermento!|It was all yeast!|¡Era pura levadura!
Era só narração!|It was just commentary!|¡Era pura narración!
Escolha o caminho|Choose your path|Elige el camino
Escolha uma casa para marcar|Choose a box to score|Elige una casilla para anotar
Escolha uma vantagem|Choose an advantage|Elige una ventaja
Escolha uma vantagem (faltam #)|Choose an advantage (# left)|Elige una ventaja (faltan #)
Especialista|Specialist|Especialista
Especialista, #|Specialist, #|Especialista, #
Espere a sua vez|Wait for your turn|Espera tu turno
Essa eu queria.|I wanted that one.|Esa la quería yo.
Esta bate o jogo!|This one wins the hand!|¡Esta cierra el juego!
Esta casa é a que mais rende agora.|This box scores the most right now.|Esta casilla es la que más rinde ahora.
Esta entra em um jogo seu que já está na mesa.|This one fits a meld you already have on the table.|Esta entra en un juego tuyo que ya está en la mesa.
Esta ganha a vaza sem gastar trunfo.|This wins the trick without spending a trump.|Esta gana la baza sin gastar triunfo.
Esta ganha a vaza.|This one wins the trick.|Esta gana la baza.
Esta ganha gastando o mínimo.|This one wins at the lowest cost.|Esta gana gastando lo mínimo.
Esta é a maior que resta do naipe|This is the highest left in the suit|Esta es la más alta que queda del palo
Estação abandonada|Abandoned station|Estación abandonada
Está bem, você mereceu.|Fine, you earned it.|Está bien, te lo mereciste.
Está pronto|You're ready|Está listo
Eu avisei!|I told you so!|¡Te lo dije!
Eu não acredito em boato.|I don't believe in rumors.|Yo no creo en rumores.
Falta # decisão no poker para calcular o seu nível.|# more poker decision to work out your level.|Falta # decisión en el poker para calcular tu nivel.
Faltam # decisões no poker para calcular o seu nível.|# more poker decisions to work out your level.|Faltan # decisiones en el poker para calcular tu nivel.
Falta # mesa.|# table to go.|Falta # mesa.
Faltam # mesas.|# tables to go.|Faltan # mesas.
Faltam # pontos|# points to go|Faltan # puntos
Faltam lugares livres para mover|Not enough free spots to move|Faltan lugares libres para mover
Faltam oito para terminar.|Eight are needed to finish.|Faltan ocho para terminar.
Farol velho|Old lighthouse|Faro viejo
Faça o pote crescer e ganhe.|Grow the pot and win it.|Haz crecer el bote y gana.
Feira noturna|Night market|Feria nocturna
Fim da jornada|End of the journey|Fin de la travesía
Fique o mais baixo possível.|Stay as low as you can.|Quédate lo más bajo posible.
Floral|Floral|Floral
Floresta|Forest|Bosque
Fogo|Fire|Fuego
Foi um gambito!|It was a gambit!|¡Fue un gambito!
Full|Full house|Full
Ganha a mão a dupla de quem ficar sem pedras primeiro.|The hand goes to the pair of whoever runs out of tiles first.|Gana la mano la pareja de quien se quede sin fichas primero.
Ganha a mão quem tiver mais pontos.|Whoever has more points wins the hand.|Gana la mano quien tenga más puntos.
Ganha a pior mão.|The worst hand wins.|Gana la peor mano.
Ganha a vaza a maior do naipe que abriu, ou o trunfo.|The highest card of the led suit wins the trick, or a trump.|Gana la baza la más alta del palo de salida, o el triunfo.
Ganhe #|Win #|Gana #
Ganhe # sem mostrar|Win # without showing|Gana # sin mostrar
Ganhe a mão|Win the hand|Gana la mano
Ganhou um baú e uma estrela.|You earned a chest and a star.|Ganaste un cofre y una estrella.
Garagem da esquina|Corner garage|Garaje de la esquina
General de primeira vale #|A General on the first roll is worth #|General de primera vale #
Guarde estes dados e jogue os outros.|Keep these dice and roll the others.|Guarda estos dados y tira los otros.
Guardei uma cadeira para você.|I saved you a seat.|Te guardé una silla.
Havana|Havana|La Habana
Havana vencida!|Havana won!|¡La Habana ganada!
Hora de largar|Time to let go|Hora de soltar
Iate parado|Docked yacht|Yate anclado
Iniciante|Beginner|Principiante
Iniciante, #|Beginner, #|Principiante, #
Jade|Jade|Jade
Joga devagar, pensa em três rodadas à frente e só aposta com motivo.|Plays slowly, thinks three rounds ahead and only bets for a reason.|Juega despacio, piensa tres rondas adelante y solo apuesta con motivo.
Jogador da casa|Regular|Habitual
Jogador da casa, #|Regular, #|Habitual, #
Jogar a rodada|Play the round|Jugar la ronda
Jogar os dados|Roll the dice|Tirar los dados
Jogo trancado e empatado|Blocked and tied|Juego trancado y empatado
Jogo trancado|Blocked game|Juego trancado
Jogue a mais forte e feche a mão.|Play the strongest and close the hand.|Juega la más fuerte y cierra la mano.
Jogue esta carta.|Play this card.|Juega esta carta.
Jogue os dados para começar.|Roll the dice to start.|Tira los dados para empezar.
Jogue qualquer carta, sem precisar seguir o naipe.|Play any card, no need to follow suit.|Juega cualquier carta, sin seguir el palo.
Jogue uma mão neste mês para começar o gráfico.|Play a hand this month to start the chart.|Juega una mano este mes para empezar el gráfico.
Jornada|Journey|Travesía
Jornada completa!|Journey complete!|¡Travesía completa!
jornada completa|completed journey|travesía completa
jornadas completas|completed journeys|travesías completas
Junte # estrelas nos desafios prontos|Collect # stars in set challenges|Junta # estrellas en los desafíos armados
Já escolhi o que vou fazer com as suas fichas.|I've already decided what to do with your chips.|Ya elegí qué voy a hacer con tus fichas.
Já estão no seu cash game.|They're already in your cash game.|Ya están en tu cash game.
Já saíram # de # prêmios especiais.|# of # special prizes found so far.|Ya salieron # de # premios especiales.
Já é seu|Already yours|Ya es tuyo
Ladrão de potes|Pot thief|Ladrón de botes
Lenda, #|Legend, #|Leyenda, #
Letreiro|Neon sign|Letrero
Leva uma carta de baralho no painel|Keeps a playing card on the dashboard|Lleva una carta en el tablero
Leve cada naipe do ás ao rei para as quatro casas à direita.|Build each suit from ace to king in the four spots on the right.|Lleva cada palo del as al rey a los cuatro lugares de la derecha.
Limpe a mesa depressa.|Clear the table fast.|Limpia la mesa rápido.
Limpe a mesa em até # mãos|Clear the table in up to # hands|Limpia la mesa en hasta # manos
Limpe a mesa.|Clear the table.|Limpia la mesa.
Livre-se das pedras mais pesadas.|Get rid of the heaviest tiles.|Deshazte de las fichas más pesadas.
Livre-se destas|Get rid of these|Deshazte de estas
Lugar livre|Free spot|Lugar libre
Luzes, querida!|Lights, darling!|¡Luces, querida!
Lá e lô|Both ends|Dos puntas
Mais # pontos na tabela.|# more points in the standings.|# puntos más en la tabla.
Mar|Sea|Mar
Marcar em #|Score in #|Anotar en #
Marcar em Full|Score in Full house|Anotar en Full
Marcar em General|Score in General|Anotar en General
Marcar em Quadra|Score in Four of a kind|Anotar en Póker
Marcar em Seguida|Score in Straight|Anotar en Escalera
Meio blind de graça|Free half blind|Media ciega gratis
Melhor marca: #|Best: #|Mejor marca: #
Menos você, relaxa.|Except you, relax.|Menos tú, tranquilo.
Mesa # de #|Table # of #|Mesa # de #
Mesa com vida|Living table|Mesa con vida
Mesa de chefe|Boss table|Mesa de jefe
Mesa vencida!|Table won!|¡Mesa ganada!
Mestre|Master|Maestro
Mestre, #|Master, #|Maestro, #
Metade das fichas|Half the chips|La mitad de las fichas
Monte sequências de rei a ás do mesmo naipe|Build runs from king to ace in the same suit|Arma secuencias de rey a as del mismo palo
Mão fraca para tanto ponto|Weak hand for that many points|Mano floja para tantos puntos
Mão fraca|Weak hand|Mano floja
Mão muito boa|Very good hand|Mano muy buena
Mão quente|Hot hand|Mano caliente
Na sua vez, encaixe uma pedra em uma das pontas.|On your turn, place a tile at one of the ends.|En tu turno, encaja una ficha en una de las puntas.
Na trave…|Hit the post…|Al palo…
Nada bom desta vez|Nothing good this time|Nada bueno esta vez
Nada do lixo encaixa|Nothing in the discard fits|Nada del descarte encaja
Nada encaixa|Nothing fits|Nada encaja
Nairóbi|Nairobi|Nairobi
Nairóbi vencida!|Nairobi won!|¡Nairobi ganada!
Narra futebol no rádio e narra a própria mão sem perceber.|Calls soccer on the radio, and calls their own hands without noticing.|Narra fútbol en la radio y narra su propia mano sin darse cuenta.
Nas colunas, desça de um em um, alternando preto e vermelho.|In the columns, go down one at a time, alternating black and red.|En las columnas, baja de uno en uno, alternando negro y rojo.
Nenhum baú fechado agora.|No closed chests right now.|Ningún cofre cerrado por ahora.
Nenhum dado ajuda|No die helps|Ningún dado ayuda
Nenhuma ganha|None of them wins|Ninguna gana
Nenhuma pedra serve|No tile fits|Ninguna ficha sirve
Nenhuma pode estar vazia.|None can be empty.|Ninguna puede estar vacía.
Nervos de aço|Nerves of steel|Nervios de acero
No Truco|In Truco|En el Truco
No deserto, tudo vira ao contrário.|In the desert, everything turns upside down.|En el desierto, todo se da vuelta.
No empate, vale o confronto direto.|Ties go to the head-to-head result.|En el empate, vale el enfrentamiento directo.
No fim da vez, marque uma das dez casas.|At the end of your turn, fill one of the ten boxes.|Al final del turno, anota en una de las diez casillas.
Noitada|Night out|Noche larga
Nova York|New York|Nueva York
Nova York vencida!|New York won!|¡Nueva York ganada!
Nova temporada|New season|Nueva temporada
Novo nível|New level|Nuevo nivel
Nápoles|Naples|Nápoles
Nápoles vencida!|Naples won!|¡Nápoles ganada!
Não conte para ninguém.|Don't tell anyone.|No se lo cuentes a nadie.
Não dá para ganhar bem|You can't win this well|No se puede ganar bien
Não foi desta vez|Not this time|No fue esta vez
Não trocar|Don't swap|No cambiar
Não vale a pena ganhar esta vaza|This trick isn't worth winning|No vale la pena ganar esta baza
O bolo de fubá da @ usa a farinha dele.|@'s corn cake is made with this baker's flour.|La torta de maíz de @ lleva su harina.
O descarte completa um jogo seu.|The discard completes one of your melds.|El descarte completa un juego tuyo.
O descarte não ajuda|The discard doesn't help|El descarte no ayuda
O flush vale mais que o full house.|A flush beats a full house.|El color vale más que el full.
O lixo está grande, mas nada encaixa agora.|The discard pile is big, but nothing fits now.|El descarte está grande, pero nada encaja ahora.
O melhor começo que existe, contra três.|The best start there is, against three.|El mejor comienzo que existe, contra tres.
O monte pode ser passado três vezes.|You can go through the deck three times.|El mazo se puede pasar tres veces.
O próximo já passou no #|The next player already passed on #|El siguiente ya pasó en #
O pão está no forno.|The bread is in the oven.|El pan está en el horno.
O rei vale # e sai sozinho.|The king is worth # and goes alone.|El rey vale # y sale solo.
O sinal de blefe dos rivais aparece sempre.|Rivals' bluff tells always show.|La señal de farol de los rivales aparece siempre.
O troféu da temporada é seu.|The season trophy is yours.|El trofeo de la temporada es tuyo.
O ás de trunfo tira os trunfos do rival.|The ace of trumps draws out the rival's trumps.|El as de triunfo saca los triunfos del rival.
O ás vale # pontos, o # vale #, o rei #, a dama # e o valete #|The ace is worth # points, the # is worth #, the king #, the queen # and the jack #|El as vale # puntos, el # vale #, el rey #, la reina # y la jota #
O ás vale #, o valete # e a dama #|The ace is worth #, the jack # and the queen #|El as vale #, la jota # y la reina #
Obrigado pelas fichas.|Thanks for the chips.|Gracias por las fichas.
Oceano|Ocean|Océano
Oito mesas seguidas, com poucas fichas no bolso.|Eight tables in a row, with few chips in your pocket.|Ocho mesas seguidas, con pocas fichas en el bolsillo.
Oito mesas, uma vida|Eight tables, one life|Ocho mesas, una vida
Oito mãos para lucrar.|Eight hands to make a profit.|Ocho manos para ganar fichas.
Olhada rápida|Quick peek|Vistazo rápido
Olhar um rival|Peek at a rival|Mirar a un rival
Olho vivo|Sharp eye|Ojo atento
Os # pontos ficaram com @.|The # points went to @.|Los # puntos fueron para @.
Os dois fingem que é segredo.|They both pretend it's a secret.|Los dos fingen que es un secreto.
Os quatro lugares à esquerda guardam uma carta cada um, para abrir caminho.|The four spots on the left hold one card each, to clear the way.|Los cuatro lugares de la izquierda guardan una carta cada uno, para abrir camino.
Os rivais desistem mais das suas apostas.|Rivals fold more often to your bets.|Los rivales se retiran más ante tus apuestas.
Outro rival aparece na segunda-feira.|Another rival shows up on Monday.|El lunes aparece otro rival.
Outros jogos|Other games|Otros juegos
Paciência de santo|Patience of a saint|Paciencia de santo
Paciências|Solitaire games|Solitarios
Padeiro das quatro da manhã.|A four-in-the-morning baker.|Panadero de las cuatro de la mañana.
Paga para ver quase tudo e nunca fica de mau humor.|Calls almost everything and is never in a bad mood.|Paga por ver casi todo y nunca está de mal humor.
Para a primeira estrela|For the first star|Para la primera estrella
Passaporte|Passport|Pasaporte
Passaporte cheio|Full passport|Pasaporte lleno
Passo|Pass|Paso
Pedir revanche|Ask for a rematch|Pedir revancha
Pedir uma dica|Ask for a tip|Pedir una pista
Pedra # e #|Tile # and #|Ficha # y #
Pedras e dados|Tiles and dice|Fichas y dados
Pegue suas fichas antes que eu mude de ideia.|Take your chips before I change my mind.|Toma tus fichas antes de que cambie de idea.
Perdeu a voz numa final e escutou o jogo pela primeira vez.|Lost their voice during a final and listened to the game for the first time.|Perdió la voz en una final y escuchó el partido por primera vez.
Perdeu, acabou|Lose and it's over|Si pierdes, se acabó
Perfeito!|Perfect!|¡Perfecto!
Pilota aviões pequenos entre cidades sem estrada.|Flies small planes between towns without roads.|Pilota aviones pequeños entre ciudades sin carretera.
Pirâmide|Pyramid|Pirámide
Poker diferente|Poker with a twist|Poker diferente
Ponta com #|End with #|Punta con #
Pontas|Ends|Puntas
Porão do teatro|Theater basement|Sótano del teatro
Pousei agora.|I just landed.|Acabo de aterrizar.
Pouso perfeito.|Perfect landing.|Aterrizaje perfecto.
Preencha as colunas vazias antes|Fill the empty columns first|Llena antes las columnas vacías
Pronto, já está em uso|Done, it's in use now|Listo, ya está en uso
Prêmio|Prize|Premio
Próxima parada|Next stop|Próxima parada
Próximo baú|Next chest|Próximo cofre
Próximo desafio|Next challenge|Próximo desafío
Puxe espadas baixas para fazer a dama aparecer.|Lead low spades to flush out the queen.|Sal con picas bajas para que aparezca la reina.
Puxe trunfo para limpar os das outras mãos.|Lead trumps to clear the other hands' trumps.|Sal con triunfo para limpiar los de las otras manos.
Pé na estrada|On the road|En camino
Quando o monte acaba, é preciso seguir o naipe e ganhar, se der.|When the deck runs out, you must follow suit and win if you can.|Cuando se acaba el mazo, hay que seguir el palo y ganar, si se puede.
Quanto mais lugares livres, mais cartas em ordem andam juntas.|The more free spots, the more ordered cards move together.|Cuantos más lugares libres, más cartas en orden se mueven juntas.
Quantos naipes|How many suits|Cuántos palos
Quarenta|Forty|Cuarenta
Quarenta!|Forty!|¡Cuarenta!
Quase toda partida tem solução.|Almost every deal can be solved.|Casi toda partida tiene solución.
Queimou…|It burned…|Se quemó…
Quem fizer mais de # dos # pontos ganha a mão.|Whoever scores more than # of the # points wins the hand.|Quien haga más de # de los # puntos gana la mano.
Quem ganhar o pote leva prêmio da casa!|Whoever wins the pot gets a house bonus!|¡Quien gane el bote se lleva premio de la casa!
Quem juntar os quatro reis ou as quatro damas faz Tute e ganha a mão na hora.|Whoever collects all four kings or all four queens makes Tute and wins the hand at once.|Quien junte los cuatro reyes o las cuatro reinas hace Tute y gana la mano al instante.
Quem tem a carroça de seis começa.|Whoever has the double six starts.|Empieza quien tiene el doble seis.
Quem terminar na frente leva um baú e uma estrela.|Whoever finishes first gets a chest and a star.|Quien termine primero se lleva un cofre y una estrella.
Quer lenço?|Need a tissue?|¿Quieres un pañuelo?
Receber os prêmios|Collect the prizes|Recibir los premios
Recorde: #|Record: #|Récord: #
Resista|Hold out|Resiste
Rival|Rival|Rival
Rival da semana|Rival of the week|Rival de la semana
Rodada # de #|Round # of #|Ronda # de #
Rodada #|Round #|Ronda #
Rodada perdida|Round lost|Ronda perdida
Rosa|Pink|Rosa
Rápida, com trunfo|Quick, with trumps|Rápida, con triunfo
Sacrifiquei a peça errada.|I sacrificed the wrong piece.|Sacrifiqué la pieza equivocada.
Sai em um baú|Found in a chest|Sale en un cofre
Saia baixo e deixe os pontos para o parceiro.|Lead low and leave the points to your partner.|Sal bajo y deja los puntos para tu pareja.
Saia baixo|Lead low|Sal bajo
Saia com uma carta sem valor e veja o que o rival faz.|Lead a worthless card and see what the rival does.|Sal con una carta sin valor y mira qué hace el rival.
Saiu do forno!|Fresh from the oven!|¡Recién salido del horno!
Savana|Savanna|Sabana
Se as fichas acabarem, você volta uma vez com #|If you run out of chips, you come back once with #|Si se te acaban las fichas, vuelves una vez con #
Se nada servir, passe.|If nothing fits, pass.|Si nada sirve, pasa.
Se perder, dá para pedir uma revanche.|If you lose, you can ask for a rematch.|Si pierdes, puedes pedir una revancha.
Se perder, paga #|If you lose, you pay #|Si pierdes, pagas #
Se vencer, você leva # fichas para o cash game, uma estrela e um baú.|If you win, you get # chips for the cash game, a star and a chest.|Si ganas, te llevas # fichas para el cash game, una estrella y un cofre.
Seguida|Straight|Escalera
Seguida, full e quadra de primeira valem mais #|Straight, full house and four of a kind on the first roll are worth # more|Escalera, full y póker de primera valen # más
Segunda chance|Second chance|Segunda oportunidad
Sem jogadas, toque no monte|No moves left, tap the deck|Sin jugadas, toca el mazo
Sem mostrar as cartas|Without showing|Sin mostrar las cartas
Sem mudança neste mês.|No change this month.|Sin cambios este mes.
Sem o naipe, corte com trunfo.|If you're out of the suit, cut with a trump.|Sin el palo, corta con triunfo.
Sem regra especial|No special rule|Sin regla especial
Sete e dois, a pior mão do poker.|Seven and two, the worst hand in poker.|Siete y dos, la peor mano del poker.
Seu nível|Your level|Tu nivel
Seu nível neste mês, dia a dia|Your level this month, day by day|Tu nivel este mes, día a día
Seu parceiro está ganhando|Your partner is winning|Tu pareja va ganando
Seu parceiro já está ganhando|Your partner is already winning|Tu pareja ya va ganando
Seus pedidos de truco ainda confundem a mesa.|Your truco calls still confuse the table.|Tus pedidos de truco todavía confunden a la mesa.
Situações montadas, com até três estrelas cada.|Ready-made situations, with up to three stars each.|Situaciones armadas, con hasta tres estrellas cada una.
Some #|Add up to #|Suma #
Some só os dados daquele número.|Add up only the dice of that number.|Suma solo los dados de ese número.
Sua dupla fez # ponto|Your pair scored # point|Tu pareja hizo # punto
Sua dupla fez # pontos|Your pair scored # points|Tu pareja hizo # puntos
Sua melhor marca|Your best|Tu mejor marca
Sua mão é boa|Your hand is good|Tu mano es buena
Sua mão é muito boa|Your hand is very good|Tu mano es muy buena
Sua mão é média|Your hand is average|Tu mano es regular
Sua mão é fraca|Your hand is weak|Tu mano es floja
Sua mão é boa para tanto ponto|Your hand is good, but not for that many points|Tu mano es buena, pero no para tantos puntos
Sua mão é média para tanto ponto|Your hand is average for that many points|Tu mano es regular para tantos puntos
Sua mão é fraca para tanto ponto|Your hand is weak for that many points|Tu mano es floja para tantos puntos
Suas apostas|Your bets|Tus apuestas
Suas cartas combinam bem|Your cards work well together|Tus cartas combinan bien
Suas fichas na próxima mesa|Your chips at the next table|Tus fichas en la próxima mesa
Suas fichas no cash game|Your cash game chips|Tus fichas en el cash game
Suas vantagens|Your advantages|Tus ventajas
Subiu # pontos neste mês.|Up # points this month.|Subió # puntos este mes.
Sydney|Sydney|Sídney
Sydney vencida!|Sydney won!|¡Sídney ganada!
Só anda junto o que está em ordem e no mesmo naipe.|Only cards in order and of the same suit move together.|Solo se mueve junto lo que está en orden y del mismo palo.
Só desta vez.|Just this once.|Solo por esta vez.
Só dá para mover cartas em ordem, no fim da coluna|You can only move cards in order, at the end of the column|Solo puedes mover cartas en orden, al final de la columna
Só isso.|That's all.|Nada más.
Só saem cartas livres, sem outra por cima.|Only free cards leave, with none on top.|Solo salen cartas libres, sin otra encima.
Só um pouco.|Just a little.|Solo un poco.
Tabela|Standings|Tabla
Taxa da casa|House fee|Tasa de la casa
Taxa da casa: +#|House fee: +#|Tasa de la casa: +#
Tem muito ponto na mesa|There are a lot of points on the table|Hay muchos puntos en la mesa
Termine Spider, FreeCell e Pirâmide|Finish Spider, FreeCell and Pyramid|Termina Spider, FreeCell y Pirámide
Termine com #|Finish with #|Termina con #
Termine com # fichas|Finish with # chips|Termina con # fichas
Terraço do hotel|Hotel rooftop|Terraza del hotel
Tiraram as figuras do baralho, meu bem.|They took the face cards out of the deck, dear.|Sacaron las figuras de la baraja, querido.
Tire cinco dados iguais|Roll five of a kind|Saca cinco dados iguales
Tire da mesa pares que somam #, até a pirâmide sumir.|Remove pairs that add up to # until the pyramid is gone.|Quita de la mesa pares que suman #, hasta que la pirámide desaparezca.
Todas as cartas ficam abertas.|All cards are face up.|Todas las cartas quedan abiertas.
Todas as suas cartas valem alguma coisa|All your cards are worth something|Todas tus cartas valen algo
Todo # é curinga|Every # is wild|Todo # es comodín
Todo # é curinga!|Every # is wild!|¡Todo # es comodín!
Todo mundo mostra uma carta!|Everybody shows a card!|¡Todos muestran una carta!
Todos os desafios|All challenges|Todos los desafíos
@ desafia você|@ challenges you|@ te desafía
@ venceu @|@ beat @|@ venció a @
@ venceu você|@ beat you|@ te venció
Você venceu @|You beat @|Venciste a @
Toque de novo para confirmar|Tap again to confirm|Toca de nuevo para confirmar
Toque em um ponto para ver o dia.|Tap a dot to see the day.|Toca un punto para ver el día.
Toque nos dados que quer guardar, ou marque uma casa|Tap the dice you want to keep, or fill a box|Toca los dados que quieras guardar, o anota en una casilla
Toque onde quer pôr, ou de novo na carta para o melhor lugar|Tap where to place it, or tap the card again for the best spot|Toca dónde ponerla, o la carta de nuevo para el mejor lugar
Treinei a semana inteira só para isto.|I trained all week just for this.|Entrené toda la semana solo para esto.
Troca certeira|The right swap|Cambio certero
Trocar uma carta|Swap a card|Cambiar una carta
Trocou os torneios de xadrez pelo poker porque sentia falta de rir durante a partida.|Left chess tournaments for poker because they missed laughing during the game.|Dejó los torneos de ajedrez por el poker porque extrañaba reírse durante la partida.
Truco, Escopa, Sueca, Poker, Buraco.|Truco, Escopa, Sueca, Poker, Buraco.|Truco, Escopa, Sueca, Poker, Buraco.
Três cartas para cada um.|Three cards for everyone.|Tres cartas para cada uno.
Três estrelas.|Three stars.|Tres estrellas.
Tudo à vista|All in the open|Todo a la vista
Turbulência…|Turbulence…|Turbulencia…
Um baú|A chest|Un cofre
Um baú espera por você.|A chest is waiting for you.|Un cofre te espera.
# baús esperam por você.|# chests are waiting for you.|# cofres te esperan.
Um contra um, com # cartas e oito na mão.|One on one, with # cards and eight in hand.|Uno contra uno, con # cartas y ocho en la mano.
Um contra um, com # cartas e três na mão.|One on one, with # cards and three in hand.|Uno contra uno, con # cartas y tres en la mano.
Um naipe é o mais fácil.|One suit is the easiest.|Un palo es lo más fácil.
Um prêmio novo para a sua coleção.|A new prize for your collection.|Un premio nuevo para tu colección.
Um trunfo baixo já leva estes pontos.|A low trump already takes these points.|Un triunfo bajo ya se lleva estos puntos.
Uma carta pode ir sobre outra um número maior, de qualquer naipe.|A card can go on another one rank higher, of any suit.|Una carta puede ir sobre otra un número mayor, de cualquier palo.
Uma estrela|A star|Una estrella
Uma mão só para levar o pote.|Just one hand to take the pot.|Una sola mano para llevarte el bote.
Uma partida contra @.|A match against @.|Una partida contra @.
Uma temporada com cinco jogos|A season with five games|Una temporada con cinco juegos
Uma vez por mesa, troque uma das suas cartas.|Once per table, swap one of your cards.|Una vez por mesa, cambia una de tus cartas.
Uma vez por mesa, veja as cartas de um rival.|Once per table, see a rival's cards.|Una vez por mesa, mira las cartas de un rival.
Usar agora|Use now|Usar ahora
Uva|Grape|Uva
Vagão-restaurante|Dining car|Vagón comedor
Vai direto para as suas estrelas.|It goes straight to your stars.|Va directo a tus estrellas.
Vai levar de qualquer jeito|You'll take it anyway|Te la llevas de todos modos
Vale já na próxima.|Counts from the next table.|Vale desde la próxima.
Vale para a próxima partida.|Applies to the next match.|Vale para la próxima partida.
Vantagens|Advantages|Ventajas
Vence a dupla que chegar a # pontos.|The first pair to reach # points wins.|Gana la pareja que llegue a # puntos.
Vence quem ganhar três.|First to win three.|Gana quien gane tres.
Vencer em qualquer jogo conta.|Winning any game counts.|Ganar en cualquier juego cuenta.
Vença a cidade anterior|Win the previous city|Gana la ciudad anterior
Vença as doze cidades|Win all twelve cities|Gana las doce ciudades
Vença um campeonato de cartas|Win a card championship|Gana un campeonato de cartas
Vença um rival da semana|Beat a rival of the week|Vence a un rival de la semana
Ver a coleção|See the collection|Ver la colección
Ver a tabela|See the standings|Ver la tabla
Ver as regras|See the rules|Ver las reglas
Ver o mapa|See the map|Ver el mapa
Veterano|Veteran|Veterano
Veterano, #|Veteran, #|Veterano, #
Vinte|Twenty|Veinte
Virar carta do monte|Turn a card from the deck|Voltear carta del mazo
Virar de novo: #|Turn over again: #|Voltear de nuevo: #
Vire o jogo|Turn it around|Da vuelta el juego
@ na rodada!|You won the round!|¡Victoria en la ronda!
@ vale # pontos.|A win is worth # points.|La victoria vale # puntos.
Você bateu de lá e lô!|You went out on both ends!|¡Cerraste a dos puntas!
@ bateu de lá e lô!|@ went out on both ends!|¡@ cerró a dos puntas!
Você cantou # em copas|You declared # in hearts|Cantaste # en corazones
Você cantou # em espadas|You declared # in spades|Cantaste # en picas
Você cantou # em ouros|You declared # in diamonds|Cantaste # en diamantes
Você cantou # em paus|You declared # in clubs|Cantaste # en tréboles
Você começa cada mesa com mais # fichas.|You start each table with # extra chips.|Empiezas cada mesa con # fichas más.
Você e um parceiro contra a outra dupla, com sete pedras cada um.|You and a partner against the other pair, with seven tiles each.|Tú y tu pareja contra la otra pareja, con siete fichas cada uno.
Você escolhe duas vantagens.|You choose two advantages.|Eliges dos ventajas.
Você está no nível mais alto.|You're at the highest level.|Estás en el nivel más alto.
Você fez Tute!|You made Tute!|¡Hiciste Tute!
@ fez Tute!|@ made Tute!|¡@ hizo Tute!
Você ganhou mais # fichas.|You earned # more chips.|Ganaste # fichas más.
Você ganhou um baú!|You earned a chest!|¡Ganaste un cofre!
Você ganhou uma estrela.|You earned a star.|Ganaste una estrella.
Você levou # fichas, uma estrela e um baú.|You took # chips, a star and a chest.|Te llevaste # fichas, una estrella y un cofre.
Você não tem o naipe|You don't have the suit|No tienes el palo
Você pagou # fichas.|You paid # chips.|Pagaste # fichas.
Você pede truco sem jogo com frequência|You often call truco with nothing|Pides truco sin juego con frecuencia
Você pode cantar antes de jogar|You can declare before you play|Puedes cantar antes de jugar
Você precisa de uma canastra ou do morto para bater.|You need a canasta or the dead hand to go out.|Necesitas una canasta o el muerto para cerrar.
Você recebe meio blind no começo de cada mão.|You get half a blind at the start of each hand.|Recibes media ciega al comienzo de cada mano.
Você só pede truco com carta boa|You only call truco with good cards|Solo pides truco con buenas cartas
Você tem mais pedras com #|You have more tiles with #|Tienes más fichas con #
Você tem só # blinds contra dois rivais.|You have only # blinds against two rivals.|Tienes solo # ciegas contra dos rivales.
Você tem um baú para abrir|You have a chest to open|Tienes un cofre para abrir
Você tem # baús para abrir|You have # chests to open|Tienes # cofres para abrir
Você tem um jogo pronto|You have a ready meld|Tienes un juego listo
Você terminou em #º lugar|You finished in place #|Terminaste en el puesto #
Você usou as duas chances desta semana.|You used both chances this week.|Usaste las dos oportunidades de esta semana.
Você venceu # mesa.|You won # table.|Ganaste # mesa.
Você venceu # mesas.|You won # tables.|Ganaste # mesas.
Você venceu as oito mesas.|You won all eight tables.|Ganaste las ocho mesas.
Você é o campeão!|You are the champion!|¡Eres el campeón!
Voei no escuro!|I flew blind!|¡Volé a ciegas!
Volta ao mundo|Around the world|Vuelta al mundo
Volte sempre.|Come back anytime.|Vuelve cuando quieras.
Xeque-mate.|Checkmate.|Jaque mate.
a outra dupla tem menos pontos|the other pair has fewer points|la otra pareja tiene menos puntos
a próxima jornada começa do zero e segue por outras mesas.|the next journey starts from scratch and goes through other tables.|la próxima travesía empieza de cero y sigue por otras mesas.
a que tirou no dia em que pousou sem motor.|the one drawn on the day of a landing with no engine.|la que sacó el día en que aterrizó sin motor.
a última pedra serve nas duas pontas.|the last tile fits both ends.|la última ficha sirve en las dos puntas.
aperte esse número.|squeeze that number.|aprieta ese número.
as boas sobem a nota, as que custam caro descem.|good ones raise your rating, costly ones lower it.|las buenas suben la nota, las que cuestan caro la bajan.
assim você se livra dela.|that way you get rid of it.|así te deshaces de ella.
cai uma carta em cada coluna.|one card falls on each column.|cae una carta en cada columna.
com carroça|with a double|con doble
corra.|fold.|retírate.
correr custa só # ponto.|folding costs only # point.|retirarse cuesta solo # punto.
de lá e lô|on both ends|a dos puntas
dá para aceitar.|you can accept.|se puede aceptar.
dê a carta que vale menos.|give the card worth the least.|da la carta que vale menos.
entregue pontos para a dupla.|give points to your pair.|entrega puntos a la pareja.
entregue poucos pontos.|give away few points.|entrega pocos puntos.
escolha duas vantagens|choose two advantages|elige dos ventajas
esta custa menos.|this one costs less.|esta cuesta menos.
estou impressionado.|I'm impressed.|estoy impresionado.
feito!|done!|¡hecho!
garanta os pontos.|secure the points.|asegura los puntos.
guarde as fortes.|save the strong ones.|guarda las fuertes.
jogue a mais fraca.|play the weakest.|juega la más floja.
jogue os dados|roll the dice|tira los dados
jogue todos de novo.|roll them all again.|tira todos de nuevo.
jogue uma carta sem valor.|play a worthless card.|juega una carta sin valor.
jogue uma rodada por vez.|play one round at a time.|juega una ronda por vez.
livre-se de uma carta alta.|get rid of a high card.|deshazte de una carta alta.
livre-se dos pontos.|get rid of the points.|deshazte de los puntos.
mais # fichas até o fim|# extra chips until the end|# fichas más hasta el final
melhor jornada|best journey|mejor travesía
os cinco dados iguais.|all five dice the same.|los cinco dados iguales.
os pontos valem a pena.|the points are worth it.|los puntos valen la pena.
outra pessoa deve levar a vaza.|someone else should take the trick.|otra persona debe llevarse la baza.
pegue tudo.|take it all.|llévate todo.
perca pouco.|lose little.|pierde poco.
perder uma mão bem jogada não tira pontos.|losing a well-played hand costs no points.|perder una mano bien jugada no quita puntos.
peça truco.|call truco.|pide truco.
plateia, chuva e luzes|crowd, rain and lights|público, lluvia y luces
pode bater!|you can go out!|¡puedes cerrar!
quando uma fica completa, ela sai da mesa.|when one is complete, it leaves the table.|cuando una se completa, sale de la mesa.
quatro dados iguais.|four dice the same.|cuatro dados iguales.
risque a casa que faz menos falta.|cross out the box you'll miss the least.|tacha la casilla que menos falta hace.
saia com carta boa.|lead a good card.|sal con carta buena.
selecione e baixe.|select it and lay it down.|selecciónalo y bájalo.
siga o naipe|follow suit|sigue el palo
solte logo.|drop them early.|suéltalos pronto.
sua dupla tem menos pontos|your pair has fewer points|tu pareja tiene menos puntos
são as que mais dão pontos.|they're the ones that cost the most points.|son las que más puntos dan.
são pontos de graça.|it's free points.|son puntos gratis.
só você e a mesa.|just you and the table.|solo tú y la mesa.
tem|has|tiene
temporada jogada|season played|temporada jugada
temporadas jogadas|seasons played|temporadas jugadas
todos aceitam mais.|everyone accepts more.|todos aceptan más.
todos correm mais.|everyone folds more.|todos se retiran más.
toque em uma pedra|tap a tile|toca una ficha
toque no monte|tap the deck|toca el mazo
três de um número e dois de outro.|three of one number and two of another.|tres de un número y dos de otro.
título|title|título
títulos|titles|títulos
um baú e uma estrela|a chest and a star|un cofre y una estrella
uma carroça que serve nas duas pontas.|a double that fits both ends.|un doble que sirve en las dos puntas.
use a mais alta.|use the highest.|usa la más alta.
vale # pontos, ou # se for trunfo.|worth # points, or # in trumps.|vale # puntos, o # si es triunfo.
vale jogar.|it's worth playing.|vale jugar.
vale usar um trunfo.|it's worth using a trump.|vale usar un triunfo.
aumente!|raise!|¡sube!
compre do monte.|draw from the deck.|roba del mazo.
passe a vez.|pass.|pasa el turno.
vitória|win|victoria
vitórias|wins|victorias
você voltou com # fichas|you came back with # chips|volviste con # fichas
É a sua última chance nesta semana.|It's your last chance this week.|Es tu última oportunidad de esta semana.
É a única carta que você pode jogar.|It's the only card you can play.|Es la única carta que puedes jugar.
É gol, minha gente!|Goal, everybody!|¡Gol, señores!
Última rodada|Last round|Última ronda
é a que menos combina com as outras.|it's the one that fits least with the others.|es la que menos combina con las otras.`;
let LMAP=null,LOBS=null;
const LRX=[[/^(.+) vencida!$/u,'$1 won!','¡$1 ganada!'],[/^(.+) está pensando$/u,'$1 is thinking','$1 está pensando'],[/^(.+) ganhou$/u,'$1 won','$1 ganó'],[/^(.+) levou o pote$/u,'$1 took the pot','$1 se llevó el bote'],[/^(.+) venceu!$/u,'$1 won!','¡Ganó $1!'],[/^(.+) voltou\.$/u,'$1 is back.','$1 volvió.'],[/^(.+) saiu; o computador joga no lugar\.$/u,'$1 left; the computer plays instead.','$1 salió; juega la computadora.'],[/^Mesa de (.+)$/u,"$1's table",'Mesa de $1'],[/^(.+) \(desistiu\)$/u,'$1 (folded)','$1 (se retiró)'],[/^(.+) dividem o pote$/u,'$1 split the pot','$1 dividen el bote']];
const LCARD=/^(10|[2-9AKQJ]) de (espadas|copas|ouros|paus)$/,LSU={espadas:['spades','picas'],copas:['hearts','corazones'],ouros:['diamonds','diamantes'],paus:['clubs','tréboles']};
function lget(t){const n=opt.lang==='en'?0:1,look=s=>{if(!s)return null;const[k,v]=lkey(s),d=LMAP.get(k);if(!d)return null;let i=0;const nums=v.filter(x=>/^[+−-]?\d|^[AKQJ]$/.test(x)),nm=v.filter(x=>!/^[+−-]?\d|^[AKQJ]$/.test(x));let a=0,b=0;return d[n].replace(/[#@]/g,c=>c==='#'?nums[a++]??'':nm[b++]??'')};
  const up=s=>s&&s[0].toUpperCase()+s.slice(1),q=s=>look(s)??(/^\p{Lu}/u.test(s)?(x=>x&&up(x))(look(s[0].toLowerCase()+s.slice(1))):look(up(s))?.replace(/^./,c=>c.toLowerCase()));
  const m=LCARD.exec(t);if(m)return m[1]+(n?' de ':' of ')+LSU[m[2]][n];
  let r=q(t);if(r!=null)return r;const e=/^(.*?)([.:!…]+)$/su.exec(t);if(e){r=q(e[1]);if(r!=null)return r.replace(/[.!]$/,'')+e[2]}else{r=q(t+'.');if(r!=null)return r.replace(/\.$/,'')}
  for(const x of LRX)if(x[0].test(t)&&!/[.:] /.test(t))return t.replace(x[0],x[n+1]);
  const w=/^(?:Você tem )(.+), com (\d+%) de chance\.$/.exec(t);if(w)return(n?'Tienes ':'You have ')+(lget(w[1])??w[1])+(n?`, con ${w[2]} de probabilidad.`:`, a ${w[2]} chance.`);return null}
function tr(s){if(!LMAP||!/\p{L}{2}/u.test(s))return s;const a=/^\s*/.exec(s)[0],z=/\s*$/.exec(s)[0],t=s.trim().replace(/\s+/g,' ');let r=lget(t);
  if(r==null){const p=t.split(/((?<=[.!?:…])\s+| · )/);if(p.length>1)r=p.map((x,i)=>i%2||!x?x:lget(x)??x).join('')}return r==null?s:a+r+z}
const LAT=['aria-label','placeholder'];
function lnode(n){if(n.nodeType===3){if(n.data===n._tr)return;const r=tr(n.data);if(r!==n.data){n._pt=n.data;n._tr=r;n.data=r}else n._pt=n._tr=null}
  else if(n.nodeType===1&&n.tagName!=='SCRIPT'&&n.tagName!=='STYLE'){for(const k of LAT){const v=n.getAttribute(k);if(v&&v!==n['_t'+k]){const r=tr(v);if(r!==v){n['_p'+k]=v;n['_t'+k]=r;n.setAttribute(k,r)}}}n.childNodes.forEach(lnode)}}
function lback(n){if(n.nodeType===3){if(n._pt&&n.data===n._tr)n.data=n._pt;n._pt=n._tr=null}else if(n.nodeType===1){for(const k of LAT)if(n['_p'+k]&&n.getAttribute(k)===n['_t'+k]){n.setAttribute(k,n['_p'+k]);n['_p'+k]=n['_t'+k]=null}n.childNodes.forEach(lback)}}
function setLang(l){l=['en','es'].includes(l)?l:'pt';LOBS?.disconnect();LOBS=null;lback(document.body);opt.lang=l;document.documentElement.lang={pt:'pt-BR',en:'en',es:'es'}[l];LMAP=null;if(l==='pt')return;
  LMAP=new Map((LDIC+'\n'+LDIC2.trim()).split('\n').map(x=>{const[k,...v]=x.split('|');return[k.replace(/(?<=com )J(?=[ ,])/g,'#'),v]}));lnode(document.body);
  LOBS=new MutationObserver(ms=>{for(const m of ms)if(m.type==='childList')m.addedNodes.forEach(lnode);else lnode(m.target)});LOBS.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:LAT})}
