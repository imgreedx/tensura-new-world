// Correzioni della patch Beyond (08/12/2026), trovate nel log della prima installazione in istanza.
// Species 4.1 mette species:tide_monk nei tag vanilla ma non registra quella creatura: KubeJS scartava
// minecraft:aquatic e minecraft:not_scary_for_pufferfish, e a catena minecraft:sensitive_to_impaling
// (Impalatura non faceva danni extra) e wyrmroost:butterfly_leviathan_conduit_targets.
ServerEvents.tags('entity_type', event => {
  event.remove('minecraft:aquatic', 'species:tide_monk')
  event.remove('minecraft:not_scary_for_pufferfish', 'species:tide_monk')
})
