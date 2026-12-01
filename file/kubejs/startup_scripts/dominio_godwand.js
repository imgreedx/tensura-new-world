// God Wand: la bacchetta sparisce anche dalla creativa (i poteri sono magie e abilità di Tensura, vedi tensura_voci).
StartupEvents.modifyCreativeTab('godwand:godwand_tab', event => {
  event.remove('godwand:god_wand')
})
