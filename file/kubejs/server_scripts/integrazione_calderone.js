// Tensura Modpack: l'Alchemist Cauldron di Iron's Spells (usato con le mani grazie a Hands-On Alchemy 1.0.4) lavora
// anche le erbe, i cristalli e i metalli di Tensura (01/12/2026).
// Ricette di tipo irons_spellbooks:alchemist_cauldron_brew, lette dal jar di Iron's 3.16.3:
//   base_fluid (liquido nel calderone, consumato) + input (oggetto buttato dentro) -> results (liquidi) e/o byproduct
//   (oggetto che esce sul vassoio). Con results vuoto e byproduct è una "immersione", come la Bloody Vellum di Iron's.
// Le pozioni di Tensura sono oggetti, non liquidi: escono come byproduct, già nella loro bottiglia.
// Si aggiungono strade nuove: le ricette di Iron's e la raffinazione di Tensura restano tutte.
// Porta del calderone (cristallo magico basso nella ricetta): porte_campagna.js, fascia B (atto 2).

ServerEvents.recipes(event => {
  const brew = (json, id) => event.custom(Object.assign({ type: 'irons_spellbooks:alchemist_cauldron_brew' }, json))
    .id(`kubejs:calderone/${id}`)
  const acqua = mb => ({ id: 'minecraft:water', amount: mb })
  const pozione = (potion, mb) => ({ id: 'irons_spellbooks:potion', amount: mb, components: {
    'irons_spellbooks:potion_bottle_type': 'regular', 'minecraft:potion_contents': { potion: potion } } })
  const liquido = (id, mb) => ({ id: id, amount: mb })

  // ---------------- Pozioni curative di Tensura (erbe di Hipokute) ----------------
  // Low Potion: Tensura non ha una ricetta, si trova solo in giro. Qui basta un seme di Hipokute nell'acqua.
  brew({ base_fluid: acqua(250), input: { item: 'tensura:hipokute_seeds' }, results: [],
    byproduct: { id: 'tensura:low_potion', count: 1 } }, 'low_potion')
  // High Potion: nella raffinazione di Tensura è acqua + Hipokute Grass (1 pozione). Qui con una pozione di cura
  // di Minecraft come base ne escono 2.
  brew({ base_fluid: pozione('minecraft:healing', 250), input: { item: 'tensura:hipokute_grass' }, results: [],
    byproduct: { id: 'tensura:high_potion', count: 2 } }, 'high_potion')
  // Full Potion: nella raffinazione è acqua + Hipokute Flower (1). Qui sopra l'elisir di cura superiore di Iron's
  // (pozione di cura II + ametista nel calderone) ne escono 2.
  brew({ base_fluid: liquido('irons_spellbooks:greater_healing_elixir', 250), input: { item: 'tensura:hipokute_flower' },
    results: [], byproduct: { id: 'tensura:full_potion', count: 2 } }, 'full_potion')

  // ---------------- Pozioni arcane di Tensura (recupero di Magicule) ----------------
  // In Tensura servono la Daemon Essence e una pozione. Qui la base è la pozione di mana di Iron's (il mana di Iron's
  // nel pack è Magicule) e il cristallo magico della qualità giusta.
  brew({ base_fluid: pozione('irons_spellbooks:instant_mana_one', 250), input: { item: 'tensura:low_quality_magic_crystal' },
    results: [], byproduct: { id: 'tensura:low_arcane_potion', count: 1 } }, 'low_arcane_potion')
  brew({ base_fluid: pozione('irons_spellbooks:instant_mana_two', 250), input: { item: 'tensura:medium_quality_magic_crystal' },
    results: [], byproduct: { id: 'tensura:medium_arcane_potion', count: 1 } }, 'medium_arcane_potion')
  brew({ base_fluid: pozione('irons_spellbooks:instant_mana_three', 250), input: { item: 'tensura:high_quality_magic_crystal' },
    results: [], byproduct: { id: 'tensura:high_arcane_potion', count: 1 } }, 'high_arcane_potion')

  // ---------------- Essenza arcana dal minerale magico ----------------
  // Il Magic Ore lasciato nell'acqua bollente libera la sua magicula: 1 Arcane Essence (la macina di Create ne dà
  // 2/5/12 dai cristalli: integrazione_macchine.js).
  brew({ base_fluid: acqua(250), input: { item: 'tensura:magic_ore_shard' }, results: [],
    byproduct: { id: 'irons_spellbooks:arcane_essence', count: 1 } }, 'essenza_arcana')

  // ---------------- Inchiostri con i metalli di Tensura (resa doppia) ----------------
  // Iron's: 1000 mb d'inchiostro + rame / ferro / oro / ametista -> 250 mb del grado dopo.
  // Con i metalli di Tensura della fascia giusta ne escono 500 mb.
  brew({ base_fluid: liquido('irons_spellbooks:common_ink', 1000), input: { item: 'tensura:silver_ingot' },
    results: [liquido('irons_spellbooks:uncommon_ink', 500)] }, 'inchiostro_non_comune')
  brew({ base_fluid: liquido('irons_spellbooks:uncommon_ink', 1000), input: { item: 'tensura:low_magisteel_ingot' },
    results: [liquido('irons_spellbooks:rare_ink', 500)] }, 'inchiostro_raro')
  brew({ base_fluid: liquido('irons_spellbooks:rare_ink', 1000), input: { item: 'tensura:high_magisteel_ingot' },
    results: [liquido('irons_spellbooks:epic_ink', 500)] }, 'inchiostro_epico')
  brew({ base_fluid: liquido('irons_spellbooks:epic_ink', 1000), input: { item: 'tensura:high_quality_magic_crystal' },
    results: [liquido('irons_spellbooks:legendary_ink', 500)] }, 'inchiostro_leggendario')
})
