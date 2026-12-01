// Tensura Modpack: Tensura collegato alle macchine (Create, Mekanism, Occultism) e alla magia (Ars, Iron's).
// Le macchine lavorano i minerali in modo più efficiente; le leghe (magiacciaio, oricalco, hihiirokane)
// restano solo nella Fornace magica di Tensura, così la progressione non si salta.

ServerEvents.recipes(event => {
  const aggiungi = (json, id) => event.custom(json).id(`kubejs:integrazione/${id}`)

  // --- Argento di Tensura (unificato) ---
  // Create frantuma già l'argento grezzo in "argento frantumato": mancavano lavaggio e fusione.
  aggiungi({ type: 'create:splashing', ingredients: [{ item: 'create:crushed_raw_silver' }],
    results: [{ id: 'tensura:silver_nugget', count: 9 }] }, 'create/lavaggio_argento')
  event.smelting('tensura:silver_ingot', 'create:crushed_raw_silver').xp(0.1).id('kubejs:integrazione/fusione_argento_frantumato')
  event.blasting('tensura:silver_ingot', 'create:crushed_raw_silver').xp(0.1).id('kubejs:integrazione/altoforno_argento_frantumato')

  // Mekanism: stessa resa dei suoi metalli (minerale x2, grezzo 3 -> 4)
  aggiungi({ type: 'mekanism:enriching', input: { count: 1, tag: 'c:ores/silver' },
    output: { count: 2, id: 'occultism:silver_dust' } }, 'mekanism/argento_da_minerale')
  aggiungi({ type: 'mekanism:enriching', input: { count: 3, tag: 'c:raw_materials/silver' },
    output: { count: 4, id: 'occultism:silver_dust' } }, 'mekanism/argento_da_grezzo')
  aggiungi({ type: 'mekanism:crushing', input: { count: 1, tag: 'c:ingots/silver' },
    output: { count: 1, id: 'occultism:silver_dust' } }, 'mekanism/polvere_da_lingotto_argento')
  event.smelting('tensura:silver_ingot', 'occultism:silver_dust').xp(0.35).id('kubejs:integrazione/fusione_polvere_argento')

  // --- Minerale magico di Tensura (la Stazione di estrazione dà 1-2 frammenti) ---
  aggiungi({ type: 'create:crushing', ingredients: [{ tag: 'tensura:magic_ores' }], processing_time: 300,
    results: [{ id: 'tensura:magic_ore_shard', count: 2 }, { id: 'tensura:magic_ore_shard', chance: 0.5 },
      { id: 'create:experience_nugget', chance: 0.75 }] }, 'create/frantuma_minerale_magico')
  aggiungi({ type: 'mekanism:enriching', input: { count: 1, tag: 'tensura:magic_ores' },
    output: { count: 3, id: 'tensura:magic_ore_shard' } }, 'mekanism/arricchisci_minerale_magico')
  aggiungi({ type: 'occultism:crushing', ingredient: { tag: 'tensura:magic_ores' },
    result: { type: 'occultism:item', count: 2, id: 'tensura:magic_ore_shard' } }, 'occultism/frantuma_minerale_magico')

  // --- Cristalli magici di Tensura come fonte di energia per le altre magie ---
  aggiungi({ type: 'ars_nouveau:imbuement', input: { item: 'tensura:low_quality_magic_crystal' },
    output: { count: 2, id: 'ars_nouveau:source_gem' }, pedestalItems: [], source: 300 }, 'ars/source_da_cristallo')
  aggiungi({ type: 'create:milling', ingredients: [{ item: 'tensura:low_quality_magic_crystal' }], processing_time: 150,
    results: [{ id: 'irons_spellbooks:arcane_essence', count: 2 }] }, 'create/essenza_arcana_bassa')
  aggiungi({ type: 'create:milling', ingredients: [{ item: 'tensura:medium_quality_magic_crystal' }], processing_time: 200,
    results: [{ id: 'irons_spellbooks:arcane_essence', count: 5 }] }, 'create/essenza_arcana_media')
  aggiungi({ type: 'create:milling', ingredients: [{ item: 'tensura:high_quality_magic_crystal' }], processing_time: 300,
    results: [{ id: 'irons_spellbooks:arcane_essence', count: 12 }] }, 'create/essenza_arcana_alta')
})
