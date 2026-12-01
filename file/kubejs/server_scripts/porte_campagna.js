// Tensura Modpack: porte di passaggio della campagna (REGOLE_CAMPAGNA.txt, sezione 6).
// La progressione delle altre mod passa dai materiali di Tensura della fascia giusta.
// Si tocca SOLO la ricetta della porta. L'uscita non cambia: cambia (o si aggiunge) un ingrediente.
// Metodo: la ricetta originale si toglie per ID e si rifà con lo stesso schema.
// Ricette lette dai jar: ars_nouveau 5.13.5, Mekanism 10.7.19.85, Create 6.0.10, AE2 19.2.18,
// MysticalAgradditions 8.0.15. ID di Tensura verificati in tensura-neoforge-2.0.1.5.jar.
// Nessun doppione con integrazione_macchine.js, integrazione_nuove_mod.js e projecte_fine_gioco.js
// (quelle aggiungono ricette nuove, qui si cambiano solo le ricette delle porte).

ServerEvents.recipes(event => {
  const porta = (json, id) => event.custom(json).id(`kubejs:porte/${id}`)

  // =====================================================================
  // FASCIA B
  // =====================================================================

  // --- Camera d'infusione (Ars Nouveau) -> cristallo magico di bassa qualità ---
  // Originale: x y x / x _ x / x y x  (x = assi di archwood, y = lingotto d'oro, centro vuoto)
  // Nuova: il cristallo va nel buco al centro. Si aggiunge, non si toglie niente.
  event.remove({ id: 'ars_nouveau:imbuement_chamber' })
  event.shaped('ars_nouveau:imbuement_chamber', [
    'XYX',
    'XCX',
    'XYX'
  ], {
    X: 'ars_nouveau:archwood_planks',
    Y: '#c:ingots/gold',
    C: 'tensura:low_quality_magic_crystal'
  }).id('kubejs:porte/ars/camera_infusione')

  // --- Infusore metallurgico (Mekanism) -> lingotto d'argento ---
  // Originale: I F I / R O R / I F I  (I = ferro, F = fornace, R = redstone, O = osmio)
  // Nuova: i 4 lingotti di ferro diventano argento di Tensura.
  // Almost Unified ha Tensura come mod principale per l'argento, quindi l'argento delle macchine è questo.
  event.remove({ id: 'mekanism:metallurgic_infuser' })
  event.shaped('mekanism:metallurgic_infuser', [
    'IFI',
    'ROR',
    'IFI'
  ], {
    I: 'tensura:silver_ingot',
    F: 'minecraft:furnace',
    R: '#c:dusts/redstone',
    O: '#c:ingots/osmium'
  }).id('kubejs:porte/mekanism/infusore_metallurgico')

  // =====================================================================
  // FASCIA C
  // =====================================================================

  // --- Lega infusa (Mekanism, infusore metallurgico) -> frammento di minerale magico ---
  // Originale: 1 lingotto di rame + 10 redstone (sostanza) -> 1 lega infusa.
  // L'infusione accetta UN solo oggetto, quindi non si può aggiungere: il rame diventa il frammento.
  // La redstone resta, la macchina e le fabbriche di infusione restano le stesse.
  event.remove({ id: 'mekanism:metallurgic_infusing/alloy/infused' })
  porta({ type: 'mekanism:metallurgic_infusing',
    chemical_input: { amount: 10, tag: 'mekanism:redstone' },
    item_input: { count: 1, item: 'tensura:magic_ore_shard' },
    output: { count: 1, id: 'mekanism:alloy_infused' },
    per_tick_usage: false }, 'mekanism/lega_infusa')

  // --- Lingotto di ottone (Create, miscelatore riscaldato) -> frammento di minerale magico ---
  // Originale: rame + zinco, riscaldato -> 2 ottone.
  // Nuova: rame + zinco + 1 frammento, riscaldato -> 2 ottone.
  // Le ricette a 9 pepite / blocco di ottone restano (non creano ottone nuovo).
  event.remove({ id: 'create:mixing/brass_ingot' })
  porta({ type: 'create:mixing', heat_requirement: 'heated',
    ingredients: [{ tag: 'c:ingots/copper' }, { tag: 'c:ingots/zinc' }, { item: 'tensura:magic_ore_shard' }],
    results: [{ count: 2, id: 'create:brass_ingot' }] }, 'create/ottone')

  // --- Apparato d'incantamento (Ars Nouveau) -> magiacciaio basso ---
  // Originale: n s n / g d g / n s n  (n = pepita d'oro, s = sourcestone, g = lingotto d'oro, d = diamante)
  // Nuova: i 2 lingotti d'oro diventano magiacciaio basso.
  event.remove({ id: 'ars_nouveau:enchanting_apparatus' })
  event.shaped('ars_nouveau:enchanting_apparatus', [
    'NSN',
    'MDM',
    'NSN'
  ], {
    N: '#c:nuggets/gold',
    S: 'ars_nouveau:sourcestone',
    M: 'tensura:low_magisteel_ingot',
    D: '#c:gems/diamond'
  }).id('kubejs:porte/ars/apparato_incantamento')

  // --- Incisore (AE2) -> magiacciaio basso ---
  // Originale (ID ae2:network/blocks/inscribers): a b a / c _ a / a b a
  //   (a = ferro, b = pistone, c = rame)
  // Nuova: il lingotto di rame diventa magiacciaio basso.
  event.remove({ id: 'ae2:network/blocks/inscribers' })
  event.shaped('ae2:inscriber', [
    'IPI',
    'M I',
    'IPI'
  ], {
    I: '#c:ingots/iron',
    P: 'minecraft:piston',
    M: 'tensura:low_magisteel_ingot'
  }).id('kubejs:porte/ae2/incisore')

  // =====================================================================
  // FASCIA D
  // =====================================================================

  // --- Meccanismo di precisione (Create, assemblaggio in sequenza) -> magiacciaio alto ---
  // Originale: lamina d'oro, 5 giri di: ingranaggio, ingranaggio grande, pepita di ferro.
  // Nuova: la pepita di ferro diventa pepita di magiacciaio alto (5 pepite per meccanismo).
  // Uscite e scarti identici all'originale.
  event.remove({ id: 'create:sequenced_assembly/precision_mechanism' })
  porta({ type: 'create:sequenced_assembly',
    ingredient: { tag: 'c:plates/gold' },
    transitional_item: { id: 'create:incomplete_precision_mechanism' },
    loops: 5,
    results: [
      { chance: 120.0, id: 'create:precision_mechanism' },
      { chance: 8.0, id: 'create:golden_sheet' },
      { chance: 8.0, id: 'create:andesite_alloy' },
      { chance: 5.0, id: 'create:cogwheel' },
      { chance: 3.0, id: 'minecraft:gold_nugget' },
      { chance: 2.0, id: 'create:shaft' },
      { chance: 2.0, id: 'create:crushed_raw_gold' },
      { id: 'minecraft:iron_ingot' },
      { id: 'minecraft:clock' }
    ],
    sequence: [
      { type: 'create:deploying',
        ingredients: [{ item: 'create:incomplete_precision_mechanism' }, { item: 'create:cogwheel' }],
        results: [{ id: 'create:incomplete_precision_mechanism' }] },
      { type: 'create:deploying',
        ingredients: [{ item: 'create:incomplete_precision_mechanism' }, { item: 'create:large_cogwheel' }],
        results: [{ id: 'create:incomplete_precision_mechanism' }] },
      { type: 'create:deploying',
        ingredients: [{ item: 'create:incomplete_precision_mechanism' }, { item: 'tensura:high_magisteel_nugget' }],
        results: [{ id: 'create:incomplete_precision_mechanism' }] }
    ] }, 'create/meccanismo_precisione')

  // --- Controller ME (AE2) -> cristallo magico di media qualità ---
  // Originale: a b a / b c b / a b a  (a = pietra celeste liscia, b = cristallo di fluix,
  //   c = processore d'ingegneria)
  // Nuova: i cristalli di fluix sopra e sotto diventano cristalli magici medi (2), quelli ai lati restano.
  event.remove({ id: 'ae2:network/blocks/controller' })
  event.shaped('ae2:controller', [
    'AMA',
    'BCB',
    'AMA'
  ], {
    A: 'ae2:smooth_sky_stone_block',
    B: 'ae2:fluix_crystal',
    C: 'ae2:engineering_processor',
    M: 'tensura:medium_quality_magic_crystal'
  }).id('kubejs:porte/ae2/controller')

  // =====================================================================
  // FASCIA E
  // =====================================================================

  // --- Lega rinforzata (Mekanism, infusore metallurgico) -> lingotto di mithril ---
  // Originale: 1 lega infusa + 20 diamante (sostanza) -> 1 lega rinforzata.
  // Un solo oggetto in ingresso: la lega infusa diventa il mithril, il diamante resta.
  // Non si usa il Combinatore (lega infusa + mithril) perché il Combinatore si fa con la lega
  // rinforzata: sarebbe un giro chiuso e Mekanism si bloccherebbe.
  event.remove({ id: 'mekanism:metallurgic_infusing/alloy/reinforced' })
  porta({ type: 'mekanism:metallurgic_infusing',
    chemical_input: { amount: 20, tag: 'mekanism:diamond' },
    item_input: { count: 1, item: 'tensura:mithril_ingot' },
    output: { count: 1, id: 'mekanism:alloy_reinforced' },
    per_tick_usage: false }, 'mekanism/lega_rinforzata')

  // --- Assemblatore molecolare (AE2) -> cristallo magico di alta qualità ---
  // Originale: a b a / c d e / a b a  (a = ferro, b = vetro di quarzo, c = nucleo d'annientamento,
  //   d = banco da lavoro, e = nucleo di formazione)
  // Nuova: il vetro di quarzo in alto diventa 1 cristallo magico alto. Solo uno, perché gli
  // assemblatori si costruiscono a decine.
  event.remove({ id: 'ae2:network/crafting/molecular_assembler' })
  event.shaped('ae2:molecular_assembler', [
    'IHI',
    'ADF',
    'IGI'
  ], {
    I: '#c:ingots/iron',
    H: 'tensura:high_quality_magic_crystal',
    G: 'ae2:quartz_glass',
    A: 'ae2:annihilation_core',
    D: 'minecraft:crafting_table',
    F: 'ae2:formation_core'
  }).id('kubejs:porte/ae2/assemblatore_molecolare')

  // =====================================================================
  // FASCIA F
  // =====================================================================

  // --- Lega atomica (Mekanism, infusore metallurgico) -> lingotto di oricalco ---
  // Originale: 1 lega rinforzata + 40 ossidiana raffinata (sostanza) -> 1 lega atomica.
  // Come per la rinforzata: la lega rinforzata diventa l'oricalco, l'ossidiana raffinata resta.
  event.remove({ id: 'mekanism:metallurgic_infusing/alloy/atomic' })
  porta({ type: 'mekanism:metallurgic_infusing',
    chemical_input: { amount: 40, tag: 'mekanism:refined_obsidian' },
    item_input: { count: 1, item: 'tensura:orichalcum_ingot' },
    output: { count: 1, id: 'mekanism:alloy_atomic' },
    per_tick_usage: false }, 'mekanism/lega_atomica')

  // --- Controller del reattore a fusione (Mekanism Generators) -> lingotto di hihiirokane ---
  // Originale (ID mekanismgenerators:reactor/controller): C G C / F T F / F F F
  //   (C = circuito definitivo, G = pannello di vetro, F = telaio del reattore, T = serbatoio chimico base)
  // Nuova: il pannello di vetro diventa 1 lingotto di hihiirokane.
  event.remove({ id: 'mekanismgenerators:reactor/controller' })
  event.shaped('mekanismgenerators:fusion_reactor_controller', [
    'CHC',
    'FTF',
    'FFF'
  ], {
    C: '#c:circuits/ultimate',
    H: 'tensura:hihiirokane_ingot',
    F: 'mekanismgenerators:fusion_reactor_frame',
    T: 'mekanism:basic_chemical_tank'
  }).id('kubejs:porte/mekanism/controller_fusione')

  // --- Seme della Nether Star (Mystical Agradditions) -> lingotto di hihiirokane ---
  // Il seme (mysticalagriculture:nether_star_seeds) si fa all'altare d'infusione con ingredienti
  // "componente del raccolto" (stelle del Nether ed essenza d'insanium), non con oggetti normali.
  // Rifarlo a mano vuol dire indovinare la base del seme: rischioso.
  // La porta pulita è il Crux della Nether Star: il raccolto cresce SOLO con il crux sotto la terra.
  // Originale: E S E / W D W / E S E  (E = essenza d'insanium, S = stella del Nether,
  //   W = anima avvizzita, D = blocco di diamante)
  // Nuova: il blocco di diamante diventa 1 lingotto di hihiirokane.
  event.remove({ id: 'mysticalagradditions:nether_star_crux' })
  event.shaped('mysticalagradditions:nether_star_crux', [
    'ESE',
    'WHW',
    'ESE'
  ], {
    E: 'mysticalagradditions:insanium_essence',
    S: 'minecraft:nether_star',
    W: 'mysticalagradditions:withering_soul',
    H: 'tensura:hihiirokane_ingot'
    }).id('kubejs:porte/mysticalagradditions/crux_nether_star')

  // =====================================================================
  // MAGAZZINI IN RETE (aggiunte il 29/11 notte: Tom's Simple Storage 2.4.2, Simple Storage Network 1.13.2).
  // Come AE2: il blocco che fa nascere la rete chiede un materiale di Tensura della fascia giusta.
  // Create Contraption Terminals non ha ricette sue (usa i blocchi di Tom's).
  // =====================================================================

  // --- Tom's: Inventory Connector (cuore della rete, fascia B) -> il diamante diventa un cristallo magico basso ---
  // Originale: PCP / cDc / PEP (P assi, C comparatore, c bauli, D diamante, E perla di ender)
  event.remove({ id: 'toms_storage:inventory_connector' })
  event.shaped('toms_storage:inventory_connector', ['PCP', 'cDc', 'PEP'], {
    P: '#minecraft:planks', C: 'minecraft:comparator', c: '#c:chests',
    D: 'tensura:low_quality_magic_crystal', E: '#c:ender_pearls'
  }).id('kubejs:porte/toms_storage/connettore')

  // --- Tom's: Wireless Terminal (fascia C) -> due lingotti di magiacciaio basso al posto di due assi ---
  // Originale: PCP / aGg / PEP (a cannocchiale, G polvere di luminite, g vetro)
  event.remove({ id: 'toms_storage:wireless_terminal' })
  event.shaped('toms_storage:wireless_terminal', ['MCM', 'aGg', 'PEP'], {
    M: 'tensura:low_magisteel_ingot', P: '#minecraft:planks', C: 'minecraft:comparator', a: 'minecraft:spyglass',
    G: '#c:dusts/glowstone', g: '#c:glass_blocks/colorless', E: '#c:ender_pearls'
  }).id('kubejs:porte/toms_storage/terminale_senza_fili')

  // --- Simple Storage Network: Network Master (fascia C) -> magiacciaio basso al posto del diamante ---
  // Originale: dkd / kck / dkd (d quarzo, k cavo, c diamante)
  event.remove({ id: 'storagenetwork:master' })
  event.shaped('storagenetwork:master', ['dkd', 'kck', 'dkd'], {
    d: 'minecraft:quartz', k: 'storagenetwork:kabel', c: 'tensura:low_magisteel_ingot'
  }).id('kubejs:porte/storagenetwork/master')

  // --- Simple Storage Network: Inventory Remote (fascia D) -> cristallo magico medio al posto della luminite ---
  // Originale: pcp / imi / p_p (p slimeball, c luminite, i oro, m Network Master)
  event.remove({ id: 'storagenetwork:inventory_remote' })
  event.shaped('storagenetwork:inventory_remote', ['pcp', 'imi', 'p p'], {
    p: '#c:slimeballs', c: 'tensura:medium_quality_magic_crystal', i: '#c:ingots/gold', m: 'storagenetwork:master'
  }).id('kubejs:porte/storagenetwork/telecomando')
})

// 01/12/2026: Iron's Alchemist Cauldron (con Hands-On Alchemy si usa a mano vuota, in mezzo al mondo).
// FASCIA B, atto 2 ("Le arti della magia"): un cristallo magico di bassa qualità nel buco in alto.
// Originale: I_I / ICI / EFE (I ferro, C calderone, E Arcane Essence, F Cinder Essence). Uscita uguale.
// Ricette del calderone con i materiali di Tensura: integrazione_calderone.js.
ServerEvents.recipes(event => {
  event.remove({ id: 'irons_spellbooks:alchemist_cauldron' })
  event.shaped('irons_spellbooks:alchemist_cauldron', ['IMI', 'ICI', 'EFE'], {
    I: '#c:ingots/iron', M: 'tensura:low_quality_magic_crystal', C: 'minecraft:cauldron',
    E: 'irons_spellbooks:arcane_essence', F: 'irons_spellbooks:cinder_essence'
  }).id('kubejs:porte/irons/calderone_alchimista')
})
