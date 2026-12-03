// Tensura Modpack: EP Attunement (Ascension) non si trova piu' in giro.
// Ascension lo mette nei tag del tavolo incantesimi, degli scambi dei villici, del bottino e dei mob equipaggiati.
// Qui lo togliamo da tutti: resta solo come libro premio di una missione secondaria.
// I libri e i pezzi gia' incantati restano validi (il nerf dei numeri e' nella mod tensura_voci).

const EP_ATTUNEMENT = 'ascension:ep_attunement'
const TAG_DA_CUI_TOGLIERLO = [
  'minecraft:in_enchanting_table',
  'minecraft:tradeable',
  'minecraft:on_random_loot',
  'minecraft:on_mob_spawn_equipment',
  'minecraft:on_traded_equipment',
  'minecraft:non_treasure'
]

ServerEvents.tags('enchantment', event => {
  TAG_DA_CUI_TOGLIERLO.forEach(tag => event.remove(tag, EP_ATTUNEMENT))
})
