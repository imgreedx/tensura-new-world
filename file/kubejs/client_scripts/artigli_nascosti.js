// Vanilla Claws: questi artigli servono solo con Resource Slimes o Gobber, che nel pack non ci sono.
// Non si possono costruire, quindi non si vedono in JEI.
// 09/12: tolto claws_hand (ha solo il modello, non è un oggetto: bloccava lo script con un errore).
// Ogni voce è provata da sola, così un artiglio che manca non ferma gli altri.
RecipeViewerEvents.removeEntriesCompletely('item', event => {
  ;['black_opal', 'citrine', 'tanzanite', 'zircon', 'soapy', 'gobber2', 'gobber2_end', 'gobber2_nether']
    .forEach(n => {
      const id = 'vanilla_claws:' + n + '_claws'
      if (Item.exists(id)) event.remove(id)
    })
})
