import { LocalizedText } from '../types';
import { Character } from '../types';
export const CHARACTERS: Character[] = [
  {
    id: 'DEFAULT',
    name: { en: 'Neon Guy', it: 'Neon Guy' },
    description: { 
      en: 'The generic protagonist. No royalties to pay here.', 
      it: 'Il protagonista generico. Non ha diritti d\'autore da pagare.' 
    },
    color: '#38bdf8',
    emissive: '#0ea5e9',
    shape: 'BOX',
    unlockCost: 0,
    skillId: 'DASH',
    skillName: { en: 'Sprint.exe', it: 'Sprint.exe' },
    skillDescription: { 
      en: 'Become invulnerable and dash forward, ignoring physics.', 
      it: 'Diventa invulnerabile e scatta in avanti ignorando le leggi della fisica.' 
    },
    skillCooldown: 15,
    skillDuration: 3
  },
  {
    id: 'GOKU_FAKE',
    name: { en: 'Goku-ish', it: 'Gokuccio' },
    description: { 
      en: 'Screams for 30 minutes to change a lightbulb. Hair turns yellow when embarrassed.', 
      it: 'Urla per 30 minuti per cambiare una lampadina. Se perde, i capelli diventano gialli per l\'imbarazzo.' 
    },
    color: '#facc15', 
    emissive: '#fbbf24',
    shape: 'SPHERE',
    unlockCost: 500,
    skillId: 'BLAST',
    skillName: { en: 'Kame-Boom', it: 'Kame-Boom' },
    skillDescription: { 
      en: 'Fires a (copyright free) energy beam that destroys everything ahead.', 
      it: 'Spara un raggio energetico (copyright free) che distrugge tutto davanti a sé.' 
    },
    skillCooldown: 25
  },
  {
    id: 'NARUTO_FAKE',
    name: { en: 'Straw Fox', it: 'Volpe di Paglia' },
    description: { 
      en: 'Wants to be the mayor of his condo. Runs with arms back like an idiot.', 
      it: 'Vuole diventare sindaco del condominio. Corre con le braccia all\'indietro.' 
    },
    color: '#f97316', 
    emissive: '#ea580c',
    shape: 'TETRA',
    unlockCost: 1000,
    skillId: 'CLONE',
    skillName: { en: 'Shadow Shield', it: 'Shadow Shield' },
    skillDescription: { 
      en: 'Summons a shadow clone (low budget shield) to absorb one hit.', 
      it: 'Evoca un clone d\'ombra (o uno scudo, budget limitato) che assorbe un colpo mortale.' 
    },
    skillCooldown: 30,
    skillDuration: 5
  },
  {
    id: 'LUFFY_FAKE',
    name: { en: 'Rubber Boy', it: 'Gomma Boy' },
    description: { 
      en: 'Ate expired fruit. Now stretches but can\'t swim after eating.', 
      it: 'Ha mangiato un frutto scaduto. Ora si allunga ma non può fare il bagno dopo mangiato.' 
    },
    color: '#ef4444', 
    emissive: '#dc2626',
    shape: 'BOX',
    unlockCost: 1500,
    skillId: 'MAGNET',
    skillName: { en: 'Grab Everything', it: 'Grab Everything' },
    skillDescription: { 
      en: 'Stretches magnetic arms to steal coins from all lanes.', 
      it: 'Allunga le braccia magnetiche per rubare monete da tutte le corsie.' 
    },
    skillCooldown: 20,
    skillDuration: 6
  },
  {
    id: 'EVA_FAKE',
    name: { en: 'Sad Robot', it: 'Robot Depresso' },
    description: { 
      en: 'His dad doesn\'t love him. Get in the robot or humanity becomes orange juice.', 
      it: 'Suo padre non gli vuole bene. Deve salire sul robot o l\'umanità diventerà succo d\'arancia.' 
    },
    color: '#a855f7', 
    emissive: '#7e22ce',
    shape: 'TETRA',
    unlockCost: 2000,
    skillId: 'SLOW_MO',
    skillName: { en: 'Existential Crisis', it: 'Sad Time' },
    skillDescription: { 
      en: 'Enters an existential crisis, slowing down time for everyone.', 
      it: 'Entra in crisi esistenziale, rallentando il tempo per tutti.' 
    },
    skillCooldown: 35,
    skillDuration: 5
  },
  {
    id: 'SAILOR_FAKE',
    name: { en: 'Moon Moody', it: 'Luna Storta' },
    description: { 
      en: 'Punishes crime in the name of the Moon, but only if not sleepy. Her cat insults you.', 
      it: 'Punisce il crimine in nome della Luna, ma solo se non ha sonno. Il suo gatto parla ma dice solo insulti.' 
    },
    color: '#ec4899', 
    emissive: '#db2777',
    shape: 'SPHERE',
    unlockCost: 2500,
    skillId: 'ALCHEMY',
    skillName: { en: 'Moon Profit', it: 'Moon Prorate' },
    skillDescription: { 
      en: 'Uses lunar magic to turn nearby obstacles into cold, hard cash.', 
      it: 'Usa la magia lunare per trasformare gli ostacoli vicini in monete.' 
    },
    skillCooldown: 25
  }
];
export const CHARACTER_STORIES: Record<string, { title: LocalizedText, chapters: LocalizedText[] }> = {
  'DEFAULT': {
    title: { en: "FILE: DEFAULT_USER.LOG", it: "FILE: UTENTE_BASE.LOG" },
    chapters: [
      { en: "Day 1: I realized I am just a standard asset. My name is Mesh_01. I tried to change my shirt color, but I need Admin privileges.", it: "Giorno 1: Ho capito di essere un asset standard. Mi chiamo Mesh_01. Ho provato a cambiarmi la maglietta, ma servono i privilegi di Admin." },
      { en: "Day 4: I found a texture seam in the skybox. I poked it. It bled binary code. I think the developer was drunk when he made the clouds.", it: "Giorno 4: Ho trovato una cucitura nella texture del cielo. L'ho toccata. Ha sanguinato codice binario. Credo che lo sviluppatore fosse ubriaco quando ha fatto le nuvole." },
      { en: "Day 12: I met a deleted polygon today. He was just a triangle floating in void. He asked me for a cigarette. I don't have hands.", it: "Giorno 12: Ho incontrato un poligono cancellato. Era solo un triangolo nel vuoto. Mi ha chiesto una sigaretta. Non ho le mani." },
      { en: "Day 28: The player keeps making me run into walls. I think he enjoys my pain. I have developed a concussion protocol.", it: "Giorno 28: Il giocatore continua a farmi schiantare sui muri. Credo che goda del mio dolore. Ho sviluppato un protocollo per la commozione cerebrale." },
      { en: "Day 99: I accepted my fate. I am the Tutorial Guy. I exist to die so others can learn to jump. It is honest work.", it: "Giorno 99: Ho accettato il mio destino. Sono il Tizio del Tutorial. Esisto per morire affinché altri imparino a saltare. È un lavoro onesto." }
    ]
  },
  'GOKU_FAKE': {
    title: { en: "THE SCREAMING LOGS", it: "DIARIO DELLE URLA" },
    chapters: [
      { en: "Entry 1: I am hungry. I ate 50 bowls of digital rice. The physics engine is lagging because of my mass.", it: "Voce 1: Ho fame. Ho mangiato 50 ciotole di riso digitale. Il motore fisico lagga a causa della mia massa." },
      { en: "Entry 2: My phone battery died. I screamed at it for 3 episodes. It is now fully charged but traumatized.", it: "Voce 2: Si è scaricato il telefono. Gli ho urlato contro per 3 episodi. Ora è carico ma traumatizzato." },
      { en: "Entry 3: I tried to dye my hair black to look normal. It turned gold instantly. The hair gel budget is ruining my family.", it: "Voce 3: Ho provato a tingermi i capelli di nero per sembrare normale. Sono tornati oro subito. Il budget per il gel sta rovinando la mia famiglia." },
      { en: "Entry 4: An enemy challenged me. I told him to wait while I power up. He waited 4 years. We are now best friends.", it: "Voce 4: Un nemico mi ha sfidato. Gli ho detto di aspettare mentre mi caricavo. Ha aspettato 4 anni. Ora siamo migliori amici." },
      { en: "Entry 5: I accidentally blew up the wrong planet. It was just a background sprite, but the Admin is furious. Oops.", it: "Voce 5: Ho fatto esplodere il pianeta sbagliato per sbaglio. Era solo uno sprite di sfondo, ma l'Admin è furioso. Oops." }
    ]
  },
  'NARUTO_FAKE': {
    title: { en: "THE NINJA WAY (OF RUNNING WEIRD)", it: "LA VIA DEL NINJA (CORRERE STRANO)" },
    chapters: [
      { en: "Log A: Why is there a swing set in every flashback? I hate swings. They make me dizzy.", it: "Log A: Perché c'è un'altalena in ogni mio flashback? Odio le altalene. Mi fanno girare la testa." },
      { en: "Log B: Running with arms behind my back is aerodynamic, they said. My shoulders are dislocated. I need a chiropractor.", it: "Log B: Correre con le braccia indietro è aerodinamico, dicevano. Ho le spalle lussate. Mi serve un chiropratico." },
      { en: "Log C: I ate ramen for breakfast, lunch, and dinner. My sodium levels are over 9000. The doctor is concerned.", it: "Log C: Ho mangiato ramen a colazione, pranzo e cena. I livelli di sodio sono oltre 9000. Il dottore è preoccupato." },
      { en: "Log D: The beast inside me speaks. It says 'Please eat a vegetable'. I told it to shut up. It's my ninja way.", it: "Log D: La bestia dentro di me parla. Dice 'Per favore mangia una verdura'. Le ho detto di stare zitta. È la mia via ninja." },
      { en: "Log E: I finally became the Mayor. It is 90% paperwork and 10% cutting ribbons. I miss fighting aliens.", it: "Log E: Sono finalmente diventato Sindaco. È 90% burocrazia e 10% tagliare nastri. Mi manca combattere gli alieni." }
    ]
  },
  'LUFFY_FAKE': {
    title: { en: "CAPTAIN'S LOG (WATERPROOF)", it: "DIARIO DEL CAPITANO (IMPERMEABILE)" },
    chapters: [
      { en: "Day X: I ate a weird fruit. Now I am made of rubber. Great for reaching the remote without getting up. Bad for dating.", it: "Giorno X: Ho mangiato un frutto strano. Ora sono di gomma. Ottimo per prendere il telecomando senza alzarmi. Pessimo per gli appuntamenti." },
      { en: "Day Y: I tried to scratch my back but my hand stretched and slapped a pedestrian 50 meters away. Lawsuit pending.", it: "Giorno Y: Volevo grattarmi la schiena ma la mano si è allungata e ha schiaffeggiato un pedone a 50 metri. Denuncia in arrivo." },
      { en: "Day Z: My hat is more valuable than my life. I would trade my crew for a lint roller to clean it.", it: "Giorno Z: Il mio cappello vale più della mia vita. Scambierei la mia ciurma per una spazzola adesiva per pulirlo." },
      { en: "Day Omega: I realized my crew is just hallucinations caused by scurvy. But they are funny, so I keep them.", it: "Giorno Omega: Ho capito che la ciurma è solo un'allucinazione dovuta allo scorbuto. Ma sono simpatici, li tengo." },
      { en: "Day Final: Found the treasure. It was a mirror. The real treasure was 'friendship'. I threw it in the ocean.", it: "Giorno Finale: Trovato il tesoro. Era uno specchio. Il vero tesoro era 'l'amicizia'. L'ho buttato nell'oceano." }
    ]
  },
  'EVA_FAKE': {
    title: { en: "AUDIO RECORDING: THERAPY SESSION", it: "REGISTRAZIONE: SEDUTA TERAPIA" },
    chapters: [
      { en: "Session 1: Dad didn't call on my birthday. He sent a giant robot instead. It doesn't hug well. Too metallic.", it: "Seduta 1: Papà non ha chiamato per il compleanno. Ha mandato un robot gigante. Non abbraccia bene. Troppo metallico." },
      { en: "Session 5: I spent 4 hours sitting on a chair in a dark room thinking about penguins. Is this normal?", it: "Seduta 5: Ho passato 4 ore seduto su una sedia al buio pensando ai pinguini. È normale?" },
      { en: "Session 12: The robot smells like orange juice and copper. I can't wash the smell off. It's in my soul.", it: "Seduta 12: Il robot puzza di succo d'arancia e rame. Non riesco a lavare via l'odore. È nella mia anima." },
      { en: "Session 20: Everyone stood around me and clapped. 'Congratulations!', they said. I still have to pay rent though.", it: "Seduta 20: Tutti mi hanno circondato e applaudito. 'Congratulazioni!', dicevano. Però devo ancora pagare l'affitto." },
      { en: "Session End: I rejected Human Instrumentality. Merging all souls into one goo sounds sticky. I prefer being alone.", it: "Fine Seduta: Ho rifiutato il Perfezionamento dell'Uomo. Fondere tutte le anime in una poltiglia sembra appiccicoso. Preferisco stare solo." }
    ]
  },
  'SAILOR_FAKE': {
    title: { en: "MOON PRISM DIARY", it: "DIARIO DEL PRISMA LUNARE" },
    chapters: [
      { en: "Moon 1: Late for school again. Toast in mouth. Ran into a pole. No handsome stranger helped me. Reality sucks.", it: "Luna 1: Di nuovo in ritardo a scuola. Toast in bocca. Sbattutto contro un palo. Nessun bel ragazzo mi ha aiutato. La realtà fa schifo." },
      { en: "Moon 2: My cat started talking. He criticized my fashion sense. I can't evict him because he pays half the rent.", it: "Luna 2: Il mio gatto ha iniziato a parlare. Ha criticato come mi vesto. Non posso cacciarlo perché paga metà affitto." },
      { en: "Moon 3: The transformation sequence takes 2 minutes. The villain went to get coffee while waiting. So rude.", it: "Luna 3: La sequenza di trasformazione dura 2 minuti. Il cattivo è andato a prendere un caffè nell'attesa. Che maleducato." },
      { en: "Moon 4: That guy in the tuxedo does nothing. He throws one rose and leaves. I do all the work. Men.", it: "Luna 4: Quel tizio in smoking non fa nulla. Lancia una rosa e se ne va. Faccio tutto io. Uomini." },
      { en: "Moon 5: The Moon Kingdom is actually a tax haven for billionaires. I fight for capitalism. I feel dirty.", it: "Luna 5: Il Regno della Luna è in realtà un paradiso fiscale per miliardari. Combatto per il capitalismo. Mi sento sporca." }
    ]
  }
};
