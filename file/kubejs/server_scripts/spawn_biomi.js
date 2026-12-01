// Tensura Modpack: spawn dei mostri nei biomi di Regions Unexplored (RU)
// Le mod decidono gli spawn con "tag di bioma". Qui aggiungo ai tag i biomi RU con un habitat simile,
// così i mostri compaiono anche nei biomi delle altre mod. Valgono per i chunk generati da ora in poi.
// Non tocco le dimensioni a parte (Twilight Forest, Inferi di Tensura, regni di Mysticism).

const ru = ids => ids.map(id => `regions_unexplored:${id}`)

ServerEvents.tags('worldgen/biome', event => {
  // 1. Categorie mancanti in Regions Unexplored (servono a tutte le mod che usano le categorie)
  event.add('minecraft:is_forest', ru(['cold_deciduous_forest']))
  event.add('c:is_forest', ru(['cold_deciduous_forest']))
  event.add('minecraft:is_taiga', ru(['frozen_pine_taiga', 'cold_boreal_taiga']))
  event.add('c:is_taiga', ru(['frozen_pine_taiga', 'cold_boreal_taiga']))
  event.add('c:is_icy', ru(['spires', 'icy_heights']))
  event.add('c:is_plains', ru(['tundra']))

  // 2. Tensura: elenchi che citavano solo biomi vanilla
  event.add('tensura:army_wasp_spawn', ru(['mauve_hills', 'wisteria_grove', 'flower_fields', 'orchard', 'magnolia_woodland']))

  // 3. Nightmare (trnightmare): elenchi solo vanilla
  event.add('trnightmare:angel_spawn', ru(['mountains', 'icy_heights', 'arid_mountains']))
  event.add('trnightmare:fat_albion_spawn', ru(['prairie', 'grassland', 'barley_fields', 'clover_plains', 'flower_fields', 'shrubland', 'rocky_meadow']))
  event.add('trnightmare:slim_albion_spawn', ru(['deciduous_forest', 'old_growth_forest', 'maple_forest', 'temperate_grove',
    'boreal_taiga', 'old_growth_boreal_taiga', 'pine_taiga', 'redwoods']))
  const netherRU = ru(['blackstone_basin', 'infernal_holt', 'redstone_abyss'])
  event.add('trnightmare:red_demon_spawn', netherRU)
  event.add('trnightmare:grey_demon_spawn', netherRU)

  // 4. Regions Unexplored mette i suoi biomi solo nelle categorie vanilla (minecraft:is_*): le copio anche
  //    in quelle comuni (c:is_*), usate da Mowzie's, Creeper Overhaul, Alex's Mobs e altre mod.
  event.add('c:is_forest', ru(['alpha_grove', 'autumnal_maple_forest', 'bamboo_forest', 'deciduous_forest', 'magnolia_woodland',
    'maple_forest', 'mauve_hills', 'old_growth_forest', 'orchard', 'silver_birch_forest', 'temperate_grove', 'willow_forest',
    'windswept_maple_forest', 'wisteria_grove']))
  event.add('c:is_savanna', ru(['baobab_savanna', 'dry_bushland', 'steppe']))
  event.add('c:is_jungle', ru(['eucalyptus_forest', 'rainforest', 'sparse_rainforest']))
  event.add('c:is_beach', ru(['grassy_beach', 'gravel_beach']))
  event.add('c:is_ocean', ru(['hyacinth_deeps', 'rocky_reef']))
  event.add('c:is_deep_ocean', ru(['hyacinth_deeps']))
  event.add('c:is_river', ru(['cold_river', 'muddy_river', 'tropical_river']))
  event.add('c:is_taiga', ru(['blackwood_taiga', 'boreal_taiga', 'golden_boreal_taiga', 'old_growth_boreal_taiga',
    'old_growth_golden_boreal_taiga', 'pine_taiga', 'redwoods', 'sparse_redwoods']))
  event.add('c:is_badlands', ru(['outback']))
  event.add('c:is_hill', ru(['windswept_maple_forest']))
  event.add('c:is_mountain', ru(['arid_mountains', 'highland_fields', 'icy_heights', 'mountains', 'towering_cliffs', 'wisteria_grove']))

  // 5. Strutture con boss di Block Factory's Bosses: avevano solo biomi vanilla
  event.add('block_factorys_bosses:sandworm_nest', ru(['saguaro_desert', 'joshua_desert', 'outback']))
  event.add('block_factorys_bosses:dragon_tower', ru(['prairie', 'grassland', 'clover_plains', 'rainforest', 'sparse_rainforest',
    'bayou', 'fen', 'marsh', 'baobab_savanna', 'steppe', 'highland_fields']))
  event.add('block_factorys_bosses:underworld_arena', ru(['blackstone_basin', 'redstone_abyss']))
  event.add('block_factorys_bosses:yeti_hideout', ru(['frozen_tundra']))
  event.add('block_factorys_bosses:kraken_ship', ru(['hyacinth_deeps']))
})
