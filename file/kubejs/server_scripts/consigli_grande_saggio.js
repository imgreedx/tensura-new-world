// Tensura Modpack: i consigli del Grande Saggio.
// La prima volta che un giocatore fa una cosa (ottiene un oggetto di una mod, entra in una dimensione,
// resta senza Magicule...) il Grande Saggio gli spiega in due righe come funziona. Ogni consiglio appare una volta sola
// per giocatore. Comandi: /saggio consigli off | on, /saggio ripeti (li fa ricomparire tutti).
// Logica nelle funzioni con var: Rhino sbaglia con const/let ripetuti dentro i gestori di eventi.

const CONSIGLI = {
  benvenuto: ['Notifica', "risveglio completato. Ti guiderò io. Apri il libro delle missioni (L) e comincia da \"Lezioni del Grande Saggio\". Il menu di Tensura si apre con B."],
  // oggetti (per mod o per oggetto)
  create: ['Risposta', "Create funziona a rotazione: una ruota la produce, alberi e ingranaggi la portano, le macchine la usano. Troppo stress e si fermano. F10 apre il menu degli strumenti."],
  mekanism: ['Risposta', "Mekanism usa l'elettricità. Parti dal Metallurgic Infuser e dalla Enrichment Chamber, che raddoppia i minerali, anche quelli di Tensura."],
  ars: ['Risposta', "Ars Nouveau: componi gli incantesimi con forma ed effetti. Libro con Ctrl+B, scelta con Ctrl+V. Ars usa le tue Magicule (1 punto di costo = 50 Magicule): non c'è una barra a parte, guarda le Magicule di Tensura."],
  irons: ['Risposta', "Iron's Spells: il libro va nello slot accessori (I). Lanci con il tasto laterale 5, cambi incantesimo con Y. Anche qui consumi Magicule."],
  occultism: ['Risposta', "Occultism: cerchio di gesso, ciotola d'oro al centro, ciotole con gli ingredienti intorno. Gli spiriti evocati lavorano per te."],
  cucina: ['Suggerimento', "Cucina: tagliere per tagliare, pentola sul fuoco per i piatti completi, forno di Flavored per pizza e pasta. Cibi diversi danno effetti diversi."],
  projecte: ['Avviso', "ProjectE è il traguardo finale. I materiali rari e i drop dei boss non hanno EMC: non si possono copiare."],
  naturesaura: ['Risposta', "Nature's Aura: l'altare raccoglie l'aura della natura intorno. Più alberi e fiori ci sono, più aura ottieni."],
  minerale: ['Analisi', "Minerale magico di Tensura. Nella Fornace magica (Kiln) diventa leghe. Con Create e Mekanism ne ottieni di più."],
  cristallo: ['Analisi', "Cristallo magico: energia pura. Nella camera di impregnazione di Ars diventa gemme di fonte, nella macina di Create essenza arcana."],
  pozione: ['Suggerimento', "Le pozioni di Tensura ricaricano salute ed energie. Tienine sempre una nello zaino."],
  zaino: ['Risposta', "Zaino: si apre con Alt+B o con il tasto destro. Gli upgrade aggiungono magnete, raccolta automatica e cibo."],
  waystone: ['Analisi', "Waystone: attivala e potrai tornarci all'istante da qualunque altra waystone attiva."],
  crepuscolo: ['Risposta', "Metallo del Crepuscolo: nella Forgia del Crepuscolo diventa leghe. Le più semplici si fanno anche con Create e Mekanism."],
  arma: ['Analisi', "Quest'arma accumula EP combattendo. A 18.000, 52.000, 225.000 e 750.000 EP evolve. Tienila a lungo."],
  falce: ['Suggerimento', "La falce colpisce ad ampio raggio con due mani. Meglio contro gruppi di nemici."],
  // dimensioni
  dim_nether: ['Avviso', "Nether: creature più forti e lava ovunque. Resistenza al fuoco e cibo prima di allontanarti."],
  dim_end: ['Avviso', "End: il drago ti aspetta. Porta blocchi, arco e pozioni."],
  dim_crepuscolo: ['Risposta', "Foresta del Crepuscolo: ogni boss sblocca la zona successiva. Comincia dalla Naga, poi il Lich."],
  dim_inferi: ['Avviso', "Inferi di Tensura: qui vivono demoni potenti. Entra solo se la tua razza è già evoluta."],
  dim_labirinto: ['Analisi', "Labirinto di Tensura: piani pieni di mostri e tesori. Più scendi, più sono forti."],
  // situazioni
  magicule: ['Avviso', "Magicule in esaurimento. Riposa o bevi una pozione. Ricorda: Ars e Iron's usano le stesse Magicule."],
  notte: ['Suggerimento', "Scende la notte e i mostri si fanno più audaci. Un letto o un riparo illuminato ti salvano."],
  boss: ['Notifica', "Avversario potente sconfitto. I boss danno molti EP: controlla nel menu di Tensura se puoi evolvere."],
  villico: ['Suggerimento', "Questo villico ti risponde davvero: scrivi in chat vicino a lui, per esempio \"hai del lavoro per me?\"."],
  // mod aggiunte il 27/11
  goety: ['Avviso', "Goety: arti oscure e negromanzia. Le anime che raccogli sono energia: servono al Dark Altar, ai Focus e ai servi non morti. Leggi il Black Book."],
  nani: ['Risposta', "Colonie dei nani sotto terra, gente di Dwargon come Kaijin. Guadagna la loro fiducia e ti insegneranno a lavorare il mythril. Il loro mythril, fuso con un frammento di minerale magico, diventa mithril di Tensura."],
  mythril: ['Analisi', "Mythril dei nani. Create (frantoio) e Mekanism (arricchitore) ne raddoppiano la resa. Nel miscelatore riscaldato, con un frammento di minerale magico, diventa mithril di Tensura."],
  draghi: ['Analisi', "Draghi di Wyrmroost: si possono addomesticare e cavalcare, e con Tensura puoi dar loro un nome. Il platino delle loro terre si lavora anche con Create e Mekanism."],
  navi: ['Suggerimento', "Navi di Shippy Ships: costruisci lo scafo, mettici vele e cannoni, poi guida dal timone. Più grande la nave, più carico e più equipaggio."],
  esemplare: ['Notifica', "Esemplare unico sconfitto. Creature come questa nascono rare, con un titolo e vere abilità di Tensura. Il loro EP vale molto per la tua evoluzione."],
  ellade: ['Analisi', "Oggetti dell'Ellade, terra lontana oltre il mare. Opliti, arpie, centauri e idre: il bronzo si lavora nella Forgia di Efesto. Lo stagno è lo stesso di Mekanism."],
  velo: ['Avviso', "Drago del velo rilevato. Ogni specie lascia un nucleo del suo elemento. Le forme alfa sono Calamità di rango S."],
  cavalieri: ['Risposta', "Armi e armature da cavaliere. Con Better Combat ogni arma colpisce in modo diverso: prova affondi e fendenti."],
  minacce: ['Avviso', "Creature di Threateningly Mobs: molte sono di rango alto. I loro nuclei servono per armi uniche."],
  parlante: ['Suggerimento', "Le creature umanoidi ti ascoltano: scrivi in chat vicino a loro. Nani, goblin, negromanti, illager... ognuno ha il suo carattere."],
  mobili: ['Risposta', "Mobili di Handcrafted: sedie e divani si usano per sedersi, i banconi cambiano piano con legno o pietra. Col martello (Hammer) cambi aspetto e forma dei mobili."],
  tetti: ['Suggerimento', "Tetti di Macaw's Roofs: si piazzano come scale e si uniscono da soli. Col Roofing Hammer cambi la forma della parte alta."],
  cucina_blocchi: ['Risposta', "Cucina di Cooking for Blockheads: metti il Cooking Table accanto a frigorifero, forno, lavello e banconi. Il tavolo vede gli ingredienti di tutta la cucina e ti mostra cosa puoi preparare, anche i piatti di Farmer's Delight."],
  invasione: ['Avviso', "Invasione in arrivo. I nemici arrivano a gruppi: il gruppo successivo appare solo quando hai sconfitto quello prima. L'ultimo porta il loro capo. Prima del 25° giorno di Minecraft non arrivano invasioni."],
}

// oggetto -> consiglio (id esatto prima, poi mod intera)
const PER_OGGETTO = {
  'tensura:magic_ore_shard': 'minerale', 'tensura:magic_ore': 'minerale', 'tensura:deepslate_magic_ore': 'minerale',
  'tensura:low_quality_magic_crystal': 'cristallo', 'tensura:medium_quality_magic_crystal': 'cristallo',
  'tensura:high_quality_magic_crystal': 'cristallo',
  'tensura:low_potion': 'pozione', 'tensura:high_potion': 'pozione', 'tensura:full_potion': 'pozione',
  'sophisticatedbackpacks:backpack': 'zaino',
  'twilightforest:ironwood_ingot': 'crepuscolo', 'twilightforest:steeleaf_ingot': 'crepuscolo',
  'twilightforest:knightmetal_ingot': 'crepuscolo', 'twilightforest:fiery_ingot': 'crepuscolo',
  'dwarfs_tyranny:raw_mythril': 'mythril', 'dwarfs_tyranny:mythril_ingot': 'mythril', 'dwarfs_tyranny:mythril_ore': 'mythril',
}
const PER_MOD = {
  create: 'create', mekanism: 'mekanism', ars_nouveau: 'ars', ars_elemental: 'ars', irons_spellbooks: 'irons',
  occultism: 'occultism', farmersdelight: 'cucina', flavored: 'cucina', endersdelight: 'cucina',
  projecte: 'projecte', naturesaura: 'naturesaura', waystones: 'waystone', scythes_vanilla: 'falce',
  goety: 'goety', dwarfs_tyranny: 'nani', wyrmroost: 'draghi', shippy_ships: 'navi',
  odyssey: 'ellade', veildragons: 'velo', magistuarmory: 'cavalieri', threateningly_mobs: 'minacce',
  handcrafted: 'mobili', mcwroofs: 'tetti', cookingforblockheads: 'cucina_blocchi',
}
const PER_DIMENSIONE = {
  'minecraft:the_nether': 'dim_nether', 'minecraft:the_end': 'dim_end',
  'twilightforest:twilight_forest': 'dim_crepuscolo', 'tensura:hell': 'dim_inferi', 'tensura:labyrinth': 'dim_labirinto',
}
const OGNI_TICK = 100
const SOGLIA_MAGICULE = 0.2
const VITA_BOSS = 150

let TensuraStorages = null
let TensuraAttributes = null

function consiglia(giocatore, chiave) {
  var dati = giocatore.persistentData
  if (dati.getBoolean('saggio_spento') || dati.getBoolean('saggio_' + chiave)) return
  var voce = CONSIGLI[chiave]
  if (!voce) return
  dati.putBoolean('saggio_' + chiave, true)
  giocatore.tell('§b« Grande Saggio » §7' + voce[0] + ': §f' + voce[1])
  giocatore.server.runCommandSilent('playsound minecraft:block.amethyst_block.chime master ' + giocatore.username + ' ~ ~ ~ 0.7 1.6')
}

function consiglioOggetto(giocatore, oggetto) {
  if (!oggetto || oggetto.isEmpty()) return
  var id = String(oggetto.id)
  if (PER_OGGETTO[id]) return consiglia(giocatore, PER_OGGETTO[id])
  var mod = id.split(':')[0]
  if (PER_MOD[mod]) return consiglia(giocatore, PER_MOD[mod])
  if (oggetto.hasTag('c:tools/melee_weapon') || oggetto.hasTag('minecraft:swords')) consiglia(giocatore, 'arma')
}

function controlloInvasione(giocatore) {
  // nemici delle invasioni di Nightmare vicini: Calamity (tag) o invasione demoniaca delle strutture (dato persistente)
  var vicini = giocatore.level.getEntitiesWithin(giocatore.boundingBox.inflate(48))
  for (var i = 0; i < vicini.size(); i++) {
    var e = vicini.get(i)
    if (e.tags.contains('trnightmare_world_raid') || e.persistentData.contains('TrNightmareDaemonRaidId')) {
      consiglia(giocatore, 'invasione')
      return
    }
  }
}

function controlloPeriodico(giocatore) {
  var dim = String(giocatore.level.dimension)
  if (PER_DIMENSIONE[dim]) consiglia(giocatore, PER_DIMENSIONE[dim])
  if (dim === 'minecraft:overworld' && !giocatore.level.isDay()) consiglia(giocatore, 'notte')
  if (!giocatore.persistentData.getBoolean('saggio_invasione')) controlloInvasione(giocatore)
  if (giocatore.persistentData.getBoolean('saggio_magicule')) return
  if (TensuraStorages === null) {
    TensuraStorages = Java.loadClass('io.github.manasmods.tensura.storage.TensuraStorages')
    TensuraAttributes = Java.loadClass('io.github.manasmods.tensura.registry.attribute.TensuraAttributes')
  }
  var esistenza = TensuraStorages.getExistenceFrom(giocatore)
  var massimo = giocatore.getAttributeValue(TensuraAttributes.MAX_MAGICULE)
  if (esistenza && massimo > 0 && esistenza.getMagicule() / massimo < SOGLIA_MAGICULE) consiglia(giocatore, 'magicule')
}

let erroreSaggio = false
function protetto(dove, azione) {
  try {
    azione()
  } catch (err) {
    if (!erroreSaggio) {
      erroreSaggio = true
      console.error('[grande saggio] errore in ' + dove + ': ' + err)
    }
  }
}

PlayerEvents.loggedIn(event => protetto('ingresso', () => consiglia(event.player, 'benvenuto')))

PlayerEvents.inventoryChanged(event => protetto('inventario', () => consiglioOggetto(event.player, event.item)))

PlayerEvents.tick(event => {
  if (event.player.age % OGNI_TICK !== 0) return
  protetto('controllo', () => controlloPeriodico(event.player))
})

EntityEvents.death(event => protetto('boss', () => {
  var fonte = event.source.player
  if (!fonte) return
  var unico = false
  event.entity.tags.forEach(t => { if (String(t).indexOf('tensura_voci_esemplare=') === 0) unico = true })
  if (unico) consiglia(fonte, 'esemplare')
  else if (event.entity.maxHealth >= VITA_BOSS) consiglia(fonte, 'boss')
}))

ItemEvents.entityInteracted(event => protetto('villico', () => {
  var tipo = String(event.target.type)
  if (tipo === 'minecraft:villager') consiglia(event.player, 'villico')
  else if (tipo.indexOf('dwarfs_tyranny:dwarf') === 0 || tipo === 'guardvillagers:guard') consiglia(event.player, 'parlante')
}))

ServerEvents.commandRegistry(event => {
  const { commands: Commands } = event
  const imposta = (ctx, spento) => {
    ctx.source.player.persistentData.putBoolean('saggio_spento', spento)
    ctx.source.player.tell(spento ? '§b« Grande Saggio » §7Consigli spenti. §f/saggio consigli on per riaccenderli.'
                                  : '§b« Grande Saggio » §7Consigli accesi.')
    return 1
  }
  event.register(Commands.literal('saggio')
    .then(Commands.literal('consigli')
      .then(Commands.literal('off').executes(ctx => imposta(ctx, true)))
      .then(Commands.literal('on').executes(ctx => imposta(ctx, false))))
    .then(Commands.literal('ripeti').executes(ctx => {
      var dati = ctx.source.player.persistentData
      Object.keys(CONSIGLI).forEach(k => dati.remove('saggio_' + k))
      ctx.source.player.tell('§b« Grande Saggio » §7I consigli ricompariranno da capo.')
      return 1
    })))
})
