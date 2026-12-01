// Tensura Modpack — tag mancanti per l'unificazione (Almost Unified legge i tag c:*)
// Senza questi tag Almost Unified non sa che, per esempio, tensura:silver_ingot e occultism:silver_ingot
// sono lo stesso materiale. Il "materiale principale" di ogni gruppo si sceglie nel config di Almost Unified.

const METALLI_TENSURA = ['silver', 'mithril', 'adamantite', 'orichalcum', 'hihiirokane',
  'low_magisteel', 'high_magisteel', 'pure_magisteel']
const METALLI_CATACLYSM = ['cursium', 'enderite', 'ignitium', 'witherite']

ServerEvents.tags('item', event => {
  METALLI_TENSURA.forEach(m => {
    event.add(`c:ingots/${m}`, `tensura:${m}_ingot`)
    event.add(`c:nuggets/${m}`, `tensura:${m}_nugget`)
    event.add(`c:storage_blocks/${m}`, `tensura:${m}_block`)
  })
  event.add('c:raw_materials/silver', 'tensura:raw_silver')
  event.add('c:storage_blocks/raw_silver', 'tensura:raw_silver_block')
  event.add('c:ores/silver', ['tensura:silver_ore', 'tensura:deepslate_silver_ore'])

  METALLI_CATACLYSM.forEach(m => {
    event.add(`c:ingots/${m}`, `cataclysm:${m}_ingot`)
    event.add(`c:storage_blocks/${m}`, `cataclysm:${m}_block`)
  })
  event.add('c:ingots/ancient_metal', 'cataclysm:ancient_metal_ingot')
  event.add('c:nuggets/ancient_metal', 'cataclysm:ancient_metal_nugget')
  event.add('c:storage_blocks/ancient_metal', 'cataclysm:ancient_metal_block')
})

ServerEvents.tags('block', event => {
  METALLI_TENSURA.forEach(m => event.add(`c:storage_blocks/${m}`, `tensura:${m}_block`))
  event.add('c:storage_blocks/raw_silver', 'tensura:raw_silver_block')
  event.add('c:ores/silver', ['tensura:silver_ore', 'tensura:deepslate_silver_ore'])
  METALLI_CATACLYSM.forEach(m => event.add(`c:storage_blocks/${m}`, `cataclysm:${m}_block`))
  event.add('c:storage_blocks/ancient_metal', 'cataclysm:ancient_metal_block')
})
