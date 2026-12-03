// Tensura Modpack: armature fuori scala riportate nello stadio del loro ramo (sistema armature, 02/12/2026).
// Metro di Tensura (somma dei 4 pezzi): High Magisteel 4/7/9/4 = 24 (stadio C), Mithril 6/9/11/6 = 32 (stadio B).
//  - Ebonlord (Threateningly Mobs): era 7/12/16/10 = 45, quasi adamantite. Ora come il Mithril, robustezza 4.
//  - Veil Dragons (24 set wyrmplate, plumeguard, hookmail, deepshell): erano 18-20, armature da diamante per draghi
//    di rango B/A. Ora come l'High Magisteel (stadio C), robustezza 4.
// Si cambia solo il valore base dell'oggetto (modificatori "armor.<pezzo>" di ArmorItem): i bonus che il pezzo
// guadagna con l'EP (evoluzioni uniche di Tensura) restano a parte.
// Le classi si cercano al primo uso: all'avvio caricare classi delle mod può rompere la registrazione.

const ItemAttributeModifierEventArmature = Java.loadClass('net.neoforged.neoforge.event.ItemAttributeModifierEvent')

const VALORI_ARMATURE = [
  // [regola sull'id, {pezzo: armatura}, robustezza]
  [/^threateningly_mobs:ebonlord_armor_/, { helmet: 6, chestplate: 9, leggings: 11, boots: 6 }, 4],
  [/^veildragons:.*_(helmet|chestplate|leggings|boots)$/, { helmet: 4, chestplate: 7, leggings: 9, boots: 4 }, 4],
]
// stesso ordine dei pezzi nel valore: elmo, petto, gambali, stivali
const PEZZI_ARMATURE = ['helmet', 'chestplate', 'leggings', 'boots']

let classiArmature = null
let erroreArmature = false

function caricaArmature() {
  if (classiArmature !== null) return classiArmature
  classiArmature = {
    BuiltInRegistries: Java.loadClass('net.minecraft.core.registries.BuiltInRegistries'),
    AttributeModifier: Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier'),
    Attributes: Java.loadClass('net.minecraft.world.entity.ai.attributes.Attributes'),
  }
  return classiArmature
}

function pezzoDi(id) {
  for (var k = 0; k < PEZZI_ARMATURE.length; k++) {
    if (id.indexOf(PEZZI_ARMATURE[k]) >= 0) return PEZZI_ARMATURE[k]
  }
  if (id.indexOf('_chest') >= 0) return 'chestplate'
  if (id.indexOf('_legs') >= 0) return 'leggings'
  if (id.indexOf('_feet') >= 0 || id.indexOf('_shoes') >= 0) return 'boots'
  if (id.indexOf('_head') >= 0 || id.indexOf('_helm') >= 0) return 'helmet'
  return null
}

function armatureInScala(event) {
  var c = caricaArmature()
  var id = String(c.BuiltInRegistries.ITEM.getKey(event.getItemStack().getItem()))
  var regola = null
  for (var k = 0; k < VALORI_ARMATURE.length; k++) {
    if (VALORI_ARMATURE[k][0].test(id)) { regola = VALORI_ARMATURE[k]; break }
  }
  if (regola === null) return
  var pezzo = pezzoDi(id)
  if (pezzo === null) return
  var lista = event.getModifiers()
  var cambi = []
  for (var i = 0; i < lista.size(); i++) {
    var voce = lista.get(i)
    var mod = voce.modifier()
    var mid = mod.id()
    if (String(mid.getNamespace()) !== 'minecraft' || String(mid.getPath()).indexOf('armor.') !== 0) continue
    if (voce.attribute().equals(c.Attributes.ARMOR)) {
      cambi.push([voce.attribute(), new c.AttributeModifier(mid, regola[1][pezzo], mod.operation()), voce.slot()])
    } else if (voce.attribute().equals(c.Attributes.ARMOR_TOUGHNESS)) {
      cambi.push([voce.attribute(), new c.AttributeModifier(mid, regola[2], mod.operation()), voce.slot()])
    }
  }
  for (var k = 0; k < cambi.length; k++) event.replaceModifier(cambi[k][0], cambi[k][1], cambi[k][2])
}

NativeEvents.onEvent(ItemAttributeModifierEventArmature, event => {
  try {
    armatureInScala(event)
  } catch (err) {
    if (!erroreArmature) {
      erroreArmature = true
      console.error('[armature in scala] ' + err)
    }
  }
})
