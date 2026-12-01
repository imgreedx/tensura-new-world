// Tensura Modpack: le leghe di Twilight Forge si producono anche con Create e Mekanism.
// Solo le leghe di base: lega del crepuscolo e zenithium restano nella forgia di Twilight Forge,
// così la progressione di fine gioco non si salta.

ServerEvents.recipes(event => {
  const aggiungi = (json, id) => event.custom(json).id(`kubejs:crepuscolo/${id}`)
  const lingotto = id => ({ count: 2, id: `twilight_forge:${id}_ingot` })

  // Create: miscelatore riscaldato (leghe semplici) e surriscaldato (leghe dei boss)
  aggiungi({ type: 'create:mixing', heat_requirement: 'heated',
    ingredients: [{ item: 'twilightforest:ironwood_ingot' }, { tag: 'c:ingots/copper' }],
    results: [lingotto('bronzewood')] }, 'create/bronzolegno')
  aggiungi({ type: 'create:mixing', heat_requirement: 'heated',
    ingredients: [{ item: 'twilightforest:steeleaf_ingot' }, { tag: 'c:ingots/gold' }],
    results: [lingotto('leafsteel')] }, 'create/acciaiofoglia')
  aggiungi({ type: 'create:mixing', heat_requirement: 'superheated',
    ingredients: [{ item: 'twilightforest:knightmetal_ingot' }, { item: 'twilightforest:fiery_ingot' }, { tag: 'minecraft:coals' }],
    results: [lingotto('emberknight')] }, 'create/cavaliere_di_brace')
  aggiungi({ type: 'create:mixing', heat_requirement: 'superheated',
    ingredients: [{ item: 'twilightforest:knightmetal_ingot' }, { item: 'twilightforest:alpha_yeti_fur' }, { item: 'minecraft:lapis_lazuli' }],
    results: [lingotto('frostsilver')] }, 'create/argento_gelido')

  // Mekanism: combinatore (due ingredienti)
  aggiungi({ type: 'mekanism:combining', main_input: { count: 1, item: 'twilightforest:ironwood_ingot' },
    extra_input: { count: 1, tag: 'c:ingots/copper' }, output: lingotto('bronzewood') }, 'mekanism/bronzolegno')
  aggiungi({ type: 'mekanism:combining', main_input: { count: 1, item: 'twilightforest:steeleaf_ingot' },
    extra_input: { count: 1, tag: 'c:ingots/gold' }, output: lingotto('leafsteel') }, 'mekanism/acciaiofoglia')

  // Mekanism: il grappolo di frammenti di corazza torna in frammenti
  aggiungi({ type: 'mekanism:crushing', input: { count: 1, item: 'twilightforest:armor_shard_cluster' },
    output: { count: 9, id: 'twilightforest:armor_shard' } }, 'mekanism/frammenti_di_corazza')
})
