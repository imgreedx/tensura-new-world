// Tensura Modpack: Flavored parla con Farmer's Delight e Create.
// Flavored usa solo oggetti propri: li metto nei tag comuni (c:) e faccio accettare i tag alle sue ricette,
// così pomodori, impasto, pasta e farina di una mod valgono anche nell'altra.

ServerEvents.tags('item', event => {
  const pomodori = ['flavored:red_tomato', 'flavored:yellow_tomato']
  event.add('c:crops/tomato', pomodori)
  event.add('c:foods/tomato', pomodori)
  event.add('flavored:tomatoes', 'farmersdelight:tomato')
  // niente "...": Rhino (il motore JS di KubeJS) non conosce lo spread
  event.add('c:foods/vegetable', pomodori.concat(['flavored:corn', 'flavored:garlic', 'flavored:spinach', 'flavored:pepper']))
  event.add('c:crops/corn', 'flavored:corn')
  event.add('c:crops/garlic', 'flavored:garlic')
  event.add('c:foods/dough', 'flavored:dough')
  event.add('c:foods/dough/wheat', 'flavored:dough')
  event.add('c:foods/pasta', 'flavored:pasta')
  event.add('c:flours', 'flavored:flour')
  event.add('c:flours/wheat', 'flavored:flour')
  event.add('c:foods/cheese', ['flavored:soft_cheese', 'flavored:aged_cheese'])
})

ServerEvents.recipes(event => {
  const scambia = (oggetto, tag) => event.replaceInput({ mod: 'flavored' }, oggetto, `#${tag}`)
  scambia('flavored:red_tomato', 'c:crops/tomato')
  scambia('flavored:dough', 'c:foods/dough/wheat')
  scambia('flavored:pasta', 'c:foods/pasta')
  scambia('flavored:flour', 'c:flours/wheat')
})
