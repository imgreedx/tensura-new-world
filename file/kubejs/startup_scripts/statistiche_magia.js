// Tensura Modpack: le armature magiche valgono per tutte e due le magie.
//  - armature di Ars Nouveau / Ars Elemental: +5% potere degli incantesimi di Iron's per pezzo
//  - armature di Iron's Spells: +0,5 danni degli incantesimi di Ars per pezzo
// Il mana resta quello unico delle Magicule (ponte_mana_ars.js e Tensura Iron Spells).
// Le classi si cercano al primo uso: all'avvio caricare classi delle mod può rompere la registrazione.

const ItemAttributeModifierEvent = Java.loadClass('net.neoforged.neoforge.event.ItemAttributeModifierEvent')
const BONUS = {
  ars_nouveau: { attributo: 'irons_spellbooks:spell_power', valore: 0.025, operazione: 'ADD_MULTIPLIED_BASE' },
  ars_elemental: { attributo: 'irons_spellbooks:spell_power', valore: 0.025, operazione: 'ADD_MULTIPLIED_BASE' },
  irons_spellbooks: { attributo: 'ars_nouveau:ars_nouveau.perk.spell_damage', valore: 0.25, operazione: 'ADD_VALUE' },
}

let classi = null
let erroreStatistiche = false

function carica() {
  if (classi !== null) return classi
  classi = {
    BuiltInRegistries: Java.loadClass('net.minecraft.core.registries.BuiltInRegistries'),
    ResourceLocation: Java.loadClass('net.minecraft.resources.ResourceLocation'),
    AttributeModifier: Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier'),
    Operation: Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier$Operation'),
    EquipmentSlotGroup: Java.loadClass('net.minecraft.world.entity.EquipmentSlotGroup'),
    ArmorItem: Java.loadClass('net.minecraft.world.item.ArmorItem'),
    attributi: {},
  }
  return classi
}

function attributo(c, id) {
  if (!(id in c.attributi)) {
    var trovato = c.BuiltInRegistries.ATTRIBUTE.getHolder(c.ResourceLocation.parse(id))
    c.attributi[id] = trovato.isPresent() ? trovato.get() : null
  }
  return c.attributi[id]
}

function aggiungiBonus(event) {
  var c = carica()
  var oggetto = event.getItemStack().getItem()
  if (!(oggetto instanceof c.ArmorItem)) return
  var id = c.BuiltInRegistries.ITEM.getKey(oggetto)
  var bonus = BONUS[String(id.getNamespace())]
  if (!bonus) return
  var att = attributo(c, bonus.attributo)
  if (att === null) return
  var slot = oggetto.getEquipmentSlot()
  var chiave = c.ResourceLocation.fromNamespaceAndPath('kubejs', 'magia_incrociata_' + String(slot.getName()))
  var modificatore = new c.AttributeModifier(chiave, bonus.valore, c.Operation.valueOf(bonus.operazione))
  event.addModifier(att, modificatore, c.EquipmentSlotGroup.bySlot(slot))
}

NativeEvents.onEvent(ItemAttributeModifierEvent, event => {
  try {
    aggiungiBonus(event)
  } catch (err) {
    if (!erroreStatistiche) {
      erroreStatistiche = true
      console.error('[statistiche magia] ' + err)
    }
  }
})
