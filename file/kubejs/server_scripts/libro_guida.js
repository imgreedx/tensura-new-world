// Tensura Modpack: libro "Guida del Mondo di Tensura" (Patchouli, definito in kubejs/data e kubejs/assets).
// Lo ricevi al primo ingresso nel mondo; se lo perdi lo rifai con libro + carta.

const GUIDA = 'patchouli:guide_book[patchouli:book="tensura_guida:guida"]'

PlayerEvents.loggedIn(event => {
  const giocatore = event.player
  if (giocatore.persistentData.getBoolean('guida_tensura')) return
  giocatore.give(Item.of(GUIDA))
  giocatore.persistentData.putBoolean('guida_tensura', true)
})

ServerEvents.recipes(event => {
  event.shapeless(Item.of(GUIDA), ['minecraft:book', 'minecraft:paper']).id('kubejs:guida_tensura')
})
