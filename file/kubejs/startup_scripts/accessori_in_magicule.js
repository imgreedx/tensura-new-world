// Tensura Modpack: gli accessori e i pezzi "di mana" danno Magicule di Tensura (03/12/2026).
// Il mana di Iron's e di Ars non esiste piu': le magie spendono Magicule (ponte tensura_iron_spells e ponte_mana_ars.js).
// Quindi ogni bonus "Max Mana" / "Mana Regen" di un oggetto viene sostituito con:
//   - tensura:max_magicule                       (ADD_VALUE, valore in scala del rango dell'oggetto)
//   - tensura:magicule_regeneration_multiplier   (ADD_VALUE, base 1.0 come nelle catene gear_existence)
// Il rango (E..S+) viene da REGOLE_RANGO (per id) oppure dal vecchio valore di mana (RANGO_DA_MANA).
// Il valore finale = valore del rango x fattore della categoria (gioiello, libro, armatura, ...).
// Vale per: armature, armi e oggetti in mano (ItemAttributeModifierEvent) e per tutti gli slot Curios (CurioAttributeModifierEvent).
// Va in startup_scripts, sia sul client (testi) sia sul server. Le classi si cercano al primo uso.

const EventoOggettoMag = Java.loadClass('net.neoforged.neoforge.event.ItemAttributeModifierEvent')
const PrioritaMag = Java.loadClass('net.neoforged.bus.api.EventPriority')

// [Magicule massime, bonus di rigenerazione] per un gioiello (anello, collana, cintura) di quel rango
const VALORI_RANGO = {
  E: [75, 0.03], D: [250, 0.05], C: [600, 0.08], B: [2000, 0.12],
  A: [6000, 0.20], S: [18000, 0.30], 'S+': [50000, 0.40],
}
const FATTORE_CATEGORIA = { gioiello: 1, libro: 1.5, omamori: 1.5, armatura: 0.4, arma: 1 }
const ATTRIBUTI_MAX = ['irons_spellbooks:max_mana', 'ars_nouveau:ars_nouveau.perk.max_mana']
const ATTRIBUTI_REG = ['irons_spellbooks:mana_regen', 'ars_nouveau:ars_nouveau.perk.mana_regen']
const SLOT_ARMATURA = ['head', 'chest', 'legs', 'feet', 'armor', 'body']

// [id dell'oggetto, rango]: chi non e' qui prende il rango dal vecchio valore di mana
const REGOLE_RANGO = [
  [/^irons_spellbooks:silver_ring$/, 'D'],
  [/^irons_spellbooks:mana_ring$/, 'C'],
  [/^irons_spellbooks:amethyst_resonance_charm$/, 'C'],
  [/^irons_spellbooks:gold_spell_book$/, 'E'],
  [/^irons_spellbooks:(diamond|rotten)_spell_book$/, 'D'],
  [/^irons_spellbooks:(blaze|dragonskin|druidic|villager|ice|evoker)_spell_book$/, 'C'],
  [/^irons_spellbooks:(netherite_spell_book|.*cursed_doll.*|.*necronomicon.*)$/, 'B'],
  [/^irons_spellbooks:(archevoker|cryomancer|cultist|electromancer|plagued|priest|pyromancer|shadowwalker)_/, 'C'],
  [/^irons_spellbooks:netherite_mage_/, 'B'],
  [/^irons_spellbooks:wizard_/, 'D'],
  [/^irons_spellbooks:(pumpkin|wandering_magician)_/, 'E'],
  [/^irons_spellbooks:(paladin|infernal_sorcerer|tarnished|speed_boots)/, 'C'],
  [/^irons_spellbooks:gold_crown$/, 'S'],
  [/^ars_nouveau:amulet_of_mana_(boost|regen)$/, 'D'],
  [/^(ars_elemental|ars_elemancy):/, 'B'],
  [/omamori/, 'B'],
]

function rangoDaManaVecchio(categoria, v) {
  if (categoria === 'armatura') return v <= 30 ? 'E' : v <= 80 ? 'D' : v <= 150 ? 'C' : v <= 300 ? 'B' : v <= 600 ? 'A' : 'S'
  if (categoria === 'libro') return v <= 60 ? 'E' : v <= 100 ? 'D' : v <= 150 ? 'C' : v <= 300 ? 'B' : v <= 600 ? 'A' : 'S'
  return v <= 30 ? 'D' : v <= 100 ? 'C' : v <= 300 ? 'B' : v <= 1000 ? 'A' : 'S'
}

function rangoDaRigenVecchia(nomeAttributo, v) {
  if (nomeAttributo.indexOf('ars_nouveau') === 0) return v <= 3 ? 'D' : v <= 6 ? 'C' : 'B'  // Ars: valori interi (3, 4)
  return v <= 0.03 ? 'E' : v <= 0.06 ? 'D' : v <= 0.12 ? 'C' : v <= 0.2 ? 'B' : v <= 0.35 ? 'A' : 'S'
}

let classiMag = null
let erroreMag = false
const GIA_REGISTRATI = {}

function caricaMag() {
  if (classiMag !== null) return classiMag
  classiMag = {
    BuiltInRegistries: Java.loadClass('net.minecraft.core.registries.BuiltInRegistries'),
    ResourceLocation: Java.loadClass('net.minecraft.resources.ResourceLocation'),
    AttributeModifier: Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier'),
    Operation: Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier$Operation'),
    TensuraAttributes: Java.loadClass('io.github.manasmods.tensura.registry.attribute.TensuraAttributes'),
  }
  return classiMag
}

function segnalaMag(dove, err) {
  if (erroreMag) return
  erroreMag = true
  console.error('[accessori in Magicule] errore in ' + dove + ': ' + err)
}

// Valore nuovo per un modificatore di mana: {tipo: 'max'|'reg', amount}
function nuovoValore(idOggetto, categoria, nomeAttributo, vecchio) {
  var tipo = ATTRIBUTI_MAX.indexOf(nomeAttributo) >= 0 ? 'max' : 'reg'
  var rango = null
  for (var i = 0; i < REGOLE_RANGO.length; i++) {
    if (REGOLE_RANGO[i][0].test(idOggetto)) { rango = REGOLE_RANGO[i][1]; break }
  }
  if (rango === null) rango = tipo === 'max' ? rangoDaManaVecchio(categoria, vecchio) : rangoDaRigenVecchia(nomeAttributo, vecchio)
  var base = VALORI_RANGO[rango][tipo === 'max' ? 0 : 1] * FATTORE_CATEGORIA[categoria]
  var amount = tipo === 'max' ? Math.max(25, Math.round(base / 5) * 5) : Math.max(0.01, Math.round(base * 100) / 100)
  if (!GIA_REGISTRATI[idOggetto + tipo]) {
    GIA_REGISTRATI[idOggetto + tipo] = true
    console.info('[accessori in Magicule] ' + idOggetto + ' (' + categoria + ', rango ' + rango + '): ' + nomeAttributo + ' ' + vecchio + ' -> ' + tipo + ' ' + amount)
  }
  return { tipo: tipo, amount: amount }
}

function nuovoModificatore(c, idVecchio, valore) {
  var pulito = (String(idVecchio.getNamespace()) + '_' + String(idVecchio.getPath())).toLowerCase().replace(/[^a-z0-9_.\/-]/g, '_')
  var chiave = c.ResourceLocation.fromNamespaceAndPath('kubejs', 'magicule_' + pulito)
  return new c.AttributeModifier(chiave, valore.amount, c.Operation.ADD_VALUE)
}

function attributoTensura(c, tipo) {
  return tipo === 'max' ? c.TensuraAttributes.MAX_MAGICULE : c.TensuraAttributes.MAGICULE_REGENERATION_MULTIPLIER
}

function eDiMana(nome) {
  return ATTRIBUTI_MAX.indexOf(nome) >= 0 || ATTRIBUTI_REG.indexOf(nome) >= 0
}

// Armature, armi e oggetti in mano
function convertiOggetto(event) {
  var c = caricaMag()
  var voci = event.getModifiers().toArray()
  var idOggetto = null
  for (var i = 0; i < voci.length; i++) {
    var att = voci[i].attribute()
    var nome = String(att.getRegisteredName())
    if (!eDiMana(nome)) continue
    if (idOggetto === null) idOggetto = String(c.BuiltInRegistries.ITEM.getKey(event.getItemStack().getItem()))
    var mod = voci[i].modifier()
    var gruppo = String(voci[i].slot().getSerializedName())
    var categoria = SLOT_ARMATURA.indexOf(gruppo) >= 0 ? 'armatura' : 'arma'
    var valore = nuovoValore(idOggetto, categoria, nome, Math.abs(mod.amount()))
    event.removeModifier(att, mod.id())
    event.addModifier(attributoTensura(c, valore.tipo), nuovoModificatore(c, mod.id(), valore), voci[i].slot())
  }
}

// Tutti gli slot di Curios (anelli, collane, cinture, libri, omamori, ecc.)
function convertiCurio(event) {
  var c = caricaMag()
  var voci = event.getModifiers().entries().toArray()
  var idOggetto = null
  for (var i = 0; i < voci.length; i++) {
    var att = voci[i].getKey()
    var nome = String(att.getRegisteredName())
    if (!eDiMana(nome)) continue
    if (idOggetto === null) idOggetto = String(c.BuiltInRegistries.ITEM.getKey(event.getItemStack().getItem()))
    var mod = voci[i].getValue()
    var slot = String(event.getSlotContext().identifier())
    var categoria = slot === 'spellbook' ? 'libro' : (slot === 'omamori' ? 'omamori' : 'gioiello')
    var valore = nuovoValore(idOggetto, categoria, nome, Math.abs(mod.amount()))
    event.removeModifier(att, mod)
    event.addModifier(attributoTensura(c, valore.tipo), nuovoModificatore(c, mod.id(), valore))
  }
}

// Priorita' bassa: gira dopo gli altri mod (per esempio dopo le sfere di potenziamento di Iron's)
NativeEvents.onEvent(PrioritaMag.LOWEST, EventoOggettoMag, event => {
  try { convertiOggetto(event) } catch (err) { segnalaMag('oggetti', err) }
})

try {

  NativeEvents.onEvent(PrioritaMag.LOWEST, Java.loadClass('top.theillusivec4.curios.api.event.CurioAttributeModifierEvent'), event => {
    try { convertiCurio(event) } catch (err) { segnalaMag('curios', err) }
  })
} catch (err) {
  console.error('[accessori in Magicule] Curios non trovato: ' + err)
}
