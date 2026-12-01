// Tensura Modpack: le mod aggiunte il 27/11 sera parlano con il resto del pack.
// - Mythril dei nani (Dwarf's Tyranny), platino dei draghi (Wyrmroost) e giada (Goety) hanno i tag comuni c:*,
//   così Create, Mekanism, Mystical Agriculture e i magazzini li riconoscono.
// - Minerali lavorabili con Create (frantoio) e Mekanism (arricchitore): resa doppia, come i metalli vanilla.
// - Il mythril dei nani, fuso con un frammento di minerale magico, diventa il mithril di Tensura.
//   Non lo unifico con Almost Unified: le macchine dei nani vogliono il loro mythril.

ServerEvents.tags('item', event => {
  event.add('c:ores/mythril', 'dwarfs_tyranny:mythril_ore')
  event.add('c:raw_materials/mythril', 'dwarfs_tyranny:raw_mythril')
  event.add('c:ingots/mythril', 'dwarfs_tyranny:mythril_ingot')
  event.add('c:nuggets/mythril', 'dwarfs_tyranny:mythril_nugget')
  event.add('c:storage_blocks/mythril', 'dwarfs_tyranny:mythril_block')
  event.add('c:storage_blocks/raw_mythril', 'dwarfs_tyranny:mythril_raw_block')

  event.add('c:ores/platinum', 'wyrmroost:platinum_ore')
  event.add('c:raw_materials/platinum', 'wyrmroost:raw_platinum')
  event.add('c:ingots/platinum', 'wyrmroost:platinum_ingot')
  event.add('c:storage_blocks/platinum', 'wyrmroost:platinum_block')
  event.add('c:storage_blocks/raw_platinum', 'wyrmroost:raw_platinum_block')
})

ServerEvents.tags('block', event => {
  event.add('c:ores/mythril', 'dwarfs_tyranny:mythril_ore')
  event.add('c:storage_blocks/mythril', 'dwarfs_tyranny:mythril_block')
  event.add('c:storage_blocks/raw_mythril', 'dwarfs_tyranny:mythril_raw_block')
  event.add('c:ores/platinum', 'wyrmroost:platinum_ore')
  event.add('c:storage_blocks/platinum', 'wyrmroost:platinum_block')
  event.add('c:storage_blocks/raw_platinum', 'wyrmroost:raw_platinum_block')
})

ServerEvents.recipes(event => {
  const aggiungi = (json, id) => event.custom(json).id(`kubejs:nuove_mod/${id}`)
  const esp = { chance: 0.75, id: 'create:experience_nugget' }

  // Create: frantoio (per il platino ci pensano già le ricette di Create, ora che i tag esistono)
  aggiungi({ type: 'create:crushing', processing_time: 350, ingredients: [{ item: 'dwarfs_tyranny:mythril_ore' }],
    results: [{ id: 'dwarfs_tyranny:raw_mythril' }, { chance: 0.75, id: 'dwarfs_tyranny:raw_mythril' }, esp] }, 'create/mythril')
  aggiungi({ type: 'create:crushing', processing_time: 250, ingredients: [{ item: 'goety:jade_ore' }],
    results: [{ id: 'goety:jade' }, { chance: 0.75, id: 'goety:jade' }, esp] }, 'create/giada')
  // il platino frantumato di Create torna lingotto di Wyrmroost
  event.smelting('wyrmroost:platinum_ingot', 'create:crushed_raw_platinum').xp(0.7).id('kubejs:nuove_mod/fusione_platino')
  event.blasting('wyrmroost:platinum_ingot', 'create:crushed_raw_platinum').xp(0.7).id('kubejs:nuove_mod/altoforno_platino')

  // Create: il mythril dei nani diventa mithril di Tensura (miscelatore riscaldato)
  aggiungi({ type: 'create:mixing', heat_requirement: 'heated',
    ingredients: [{ item: 'dwarfs_tyranny:mythril_ingot' }, { item: 'tensura:magic_ore_shard' }],
    results: [{ id: 'tensura:mithril_ingot' }] }, 'create/mithril_di_tensura')

  // Mekanism: arricchitore (minerale -> 2 grezzi o 2 gemme)
  const arricchisci = (minerale, prodotto, id) => aggiungi({ type: 'mekanism:enriching',
    input: { count: 1, item: minerale }, output: { count: 2, id: prodotto } }, `mekanism/${id}`)
  arricchisci('dwarfs_tyranny:mythril_ore', 'dwarfs_tyranny:raw_mythril', 'mythril')
  arricchisci('wyrmroost:platinum_ore', 'wyrmroost:raw_platinum', 'platino')
  arricchisci('goety:jade_ore', 'goety:jade', 'giada')

  // Mekanism: combinatore, stessa conversione verso il mithril di Tensura
  aggiungi({ type: 'mekanism:combining', main_input: { count: 1, item: 'dwarfs_tyranny:mythril_ingot' },
    extra_input: { count: 1, item: 'tensura:magic_ore_shard' }, output: { count: 1, id: 'tensura:mithril_ingot' } },
    'mekanism/mithril_di_tensura')
})

// Epic Knights (magistuarmory): bronzo, stagno, argento e acciaio senza tag comuni. Con i tag, Almost Unified
// li unisce a quelli della mod base (argento e mithril di Tensura, stagno/bronzo/acciaio di Mekanism).
ServerEvents.tags('item', event => {
  event.add('c:ingots/bronze', 'magistuarmory:bronze_ingot')
  event.add('c:ingots/tin', 'magistuarmory:tin_ingot')
  event.add('c:ingots/silver', 'magistuarmory:silver_ingot')
  event.add('c:ingots/steel', 'magistuarmory:steel_ingot')
  event.add('c:nuggets/steel', 'magistuarmory:steel_nugget')
  event.add('c:plates/steel', 'magistuarmory:steel_plate')
})
