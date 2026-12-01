// Generato da genera.py (Fishtastic + pesci delle altre mod).
// Fishtastic pesca solo gli oggetti del tag minecraft:fishes: qui si aggiungono
// i pesci delle altre mod che non ci sono ancora (gli altri ci sono gia').
ServerEvents.tags('item', event => {
  event.add('minecraft:fishes', [
    'aquaculture:minnow',
    'aquaculture:arrau_turtle',
    'aquaculture:jellyfish',
    'aquaculture:leech',
    'aquaculture:box_turtle',
    'aquaculture:starshell_turtle',
    'aquaculture:goldfish',
    'alexsmobs:cosmic_cod',
    'aquamirae:void_squid',
  ])
})
