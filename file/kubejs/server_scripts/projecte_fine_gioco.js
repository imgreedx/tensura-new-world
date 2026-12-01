// Tensura Modpack: ProjectE è il premio di fine gioco.
// Tutto ProjectE (Tavolo di trasmutazione, polveri di covalenza, condensatori) parte dalla Pietra filosofale:
// basta renderla un traguardo finale. Le due ricette originali (diamante + redstone + luminite) vengono tolte.

ServerEvents.recipes(event => {
  event.remove({ id: 'projecte:philosophers_stone' })
  event.remove({ id: 'projecte:philosophers_stone_alt' })

  event.shaped('projecte:philosophers_stone', [
    'CIC',
    'NHE',
    'CUC'
  ], {
    C: 'tensura:high_quality_magic_crystal', // cristallo magico di alta qualità (Tensura)
    H: 'tensura:hihiirokane_ingot',          // il metallo più alto di Tensura
    I: 'cataclysm:ignitium_ingot',           // boss Ignis (Cataclysm)
    U: 'cataclysm:cursium_ingot',            // boss Maledictus (Cataclysm)
    N: 'minecraft:nether_star',              // Wither
    E: 'tensura:dragon_essence'              // essenza di drago (Tensura)
  }).id('kubejs:projecte/pietra_filosofale_fine_gioco')
})
