// God Wand: la bacchetta non si vede in JEI (i poteri sono magie e abilità di Tensura, vedi tensura_voci).
RecipeViewerEvents.removeEntriesCompletely('item', event => {
  event.remove('godwand:god_wand')
})
