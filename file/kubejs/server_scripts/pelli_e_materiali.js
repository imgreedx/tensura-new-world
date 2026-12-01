// Tensura Modpack: pelli delle mod come cuoio, e un uso per i materiali dei mostri che non servivano a nulla.
//
// 1) Pelli e pellicce comuni delle altre mod entrano nel tag c:leathers e tutte le ricette che chiedevano
//    il cuoio vanilla accettano il tag. Restano fuori i materiali rari (pelle di drago, pelliccia dello
//    yeti alfa, dragonskin) e quelli fatti col cuoio (strisce), per non sprecarli né creare giri a vuoto.
// 2) I drop dei mostri senza nessuna ricetta (trovati con strumenti/oggetti_inutili.py) si sciolgono
//    in cristalli magici di Tensura, gli stessi che fanno crescere i sottoposti (Cristallo dell'evoluzione):
//    materiali minori 2 -> 1 cristallo di bassa qualità, medi 1 -> 1 di media, cuori e nuclei di boss e
//    draghi 1 -> 1 di alta. La ricetta si aggiunge e basta: se un oggetto ha anche un uso suo, lo tiene.

const PELLI = [
  'alexsmobs:bear_fur', 'alexsmobs:bison_fur', 'alexsmobs:kangaroo_hide',
  'threateningly_mobs:diplocaulus_leather',
  'twilightforest:arctic_fur', 'twilightforest:tanned_leather', 'twilightforest:treated_leather',
  'irons_spellbooks:hogskin',
  'tensura:monster_leather_d', 'tensura:monster_leather_c', 'tensura:monster_leather_b', 'tensura:monster_leather_a'
]

const MATERIALI_MINORI = [
  'alexsmobs:bear_dust', 'alexsmobs:mungal_spores', 'aquaculturedelight:jellyfish_jelly',
  'goety:spider_sac', 'goety:bone_shard', 'goety:magic_thorn',
  'threateningly_mobs:posion_goo', 'threateningly_mobs:tallmouse_tail', 'threateningly_mobs:distortion_small_tentacle',
  'tensura:hell_moth_silk', 'tensura:gehenna_moth_silk', 'ascension:bird_feather'
]

const MATERIALI_MEDI = [
  'alexsmobs:bone_serpent_tooth', 'alexsmobs:spiked_turtle_shell',
  'cataclysm:chitin_claw', 'cataclysm:lionfish_spike', 'cataclysm:void_shard', 'goety:void_shard',
  'threateningly_mobs:distortion_tentacle', 'threateningly_mobs:whale_blood',
  'odyssey:cerberus_fang', 'odyssey:abyssal_shard', 'block_factorys_bosses:undying_tentacle',
  'tensura:insectar_carapace',
  'mysticism:flame_essence', 'mysticism:ice_essence', 'mysticism:lightning_essence', 'mysticism:cryptid_essence',
  'trnightmare:red_demon_blood', 'trnightmare:grey_demon_blood', 'tennogamenolife:star_essence'
]

const MATERIALI_ALTI = [
  'threateningly_mobs:inanition_heart', 'tensura:marionette_heart', 'mysticism:darkness_core',
  'trnightmare:demon_heart', 'trnightmare:ice_dragon_core', 'trnightmare:scorch_dragon_core',
  'trnightmare:storm_dragon_core', 'trnightmare:void_dragon_core', 'trnightmare:earth_nucleation_core',
  'trnightmare:frost_nucleation_core', 'trnightmare:scorch_nucleation_core', 'trnightmare:storm_nucleation_core',
  'veildragons:anchorjaw_isopod_heart', 'veildragons:bellveil_ray_heart', 'veildragons:briarloom_heart',
  'veildragons:brineglass_heart', 'veildragons:cathedral_nautilus_heart', 'veildragons:cinderquill_heart',
  'veildragons:coalheart_heart', 'veildragons:copperlash_heart', 'veildragons:crownwake_heart',
  'veildragons:dawnglass_heart', 'veildragons:galehook_heart', 'veildragons:gravemantle_heart',
  'veildragons:hollowtide_heart', 'veildragons:ironplume_heart', 'veildragons:kilnvein_heart',
  'veildragons:mirelung_heart', 'veildragons:mosslight_heart', 'veildragons:nightbloom_heart',
  'veildragons:prismwake_heart', 'veildragons:rainveil_heart', 'veildragons:reefvault_heart',
  'veildragons:rimeveil_heart', 'veildragons:sablechime_heart', 'veildragons:threadwing_heart'
]

ServerEvents.tags('item', event => {
  event.add('c:leathers', PELLI)
})

ServerEvents.recipes(event => {
  // il cuoio vanilla nelle ricette diventa "qualunque cuoio" (non nelle ricette che producono una pelle)
  event.replaceInput({ input: 'minecraft:leather', not: { output: '#c:leathers' } }, 'minecraft:leather', '#c:leathers')

  const nome = id => id.replace(':', '_')
  MATERIALI_MINORI.forEach(m => event.shapeless('tensura:low_quality_magic_crystal', [m, m]).id(`kubejs:materiali/${nome(m)}`))
  MATERIALI_MEDI.forEach(m => event.shapeless('tensura:medium_quality_magic_crystal', [m]).id(`kubejs:materiali/${nome(m)}`))
  MATERIALI_ALTI.forEach(m => event.shapeless('tensura:high_quality_magic_crystal', [m]).id(`kubejs:materiali/${nome(m)}`))
})
