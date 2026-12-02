// Vanilla Claws: questi artigli servono solo con Resource Slimes o Gobber, che nel pack non ci sono.
// Non si possono costruire, quindi non si vedono in JEI.
RecipeViewerEvents.removeEntriesCompletely('item', event => {
  ;['black_opal', 'citrine', 'tanzanite', 'zircon', 'soapy', 'gobber2', 'gobber2_end', 'gobber2_nether', 'claws_hand']
    .forEach(n => event.remove('vanilla_claws:' + n + (n === 'claws_hand' ? '' : '_claws')))
})
