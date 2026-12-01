// God Wand non esiste come oggetto: i suoi poteri sono magie e abilità di Tensura (mod tensura_voci, Dominio.java).
// La mod resta installata solo come libreria di effetti. Qui: niente ricetta, oggetto nascosto da JEI,
// e le sue magie trattate come magia normale (non passano più invulnerabilità, effetti, incantesimi di protezione e scudi).
ServerEvents.recipes(event => {
  event.remove({ output: 'godwand:god_wand' })
  event.remove({ id: 'godwand:god_wand' })
})

ServerEvents.tags('item', event => {
  event.add('c:hidden_from_recipe_viewers', 'godwand:god_wand')
})

ServerEvents.tags('damage_type', event => {
  event.remove('minecraft:bypasses_invulnerability', 'godwand:spell')
  event.remove('minecraft:bypasses_effects', 'godwand:spell')
  event.remove('minecraft:bypasses_enchantments', 'godwand:spell')
  event.remove('minecraft:bypasses_shield', 'godwand:spell')
  event.add('c:is_magic', 'godwand:spell')
})
