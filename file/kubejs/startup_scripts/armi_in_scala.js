// Tensura Modpack: armi delle mod nuove riportate nella scala di Tensura (02/12/2026).
// Riferimenti Tensura: spada di ferro 6, netherite 8, katana di Low Magisteel 13, High Magisteel 21, Mithril 27.
//  - Sunreaver e Glacial Greatsword (Iron's Alchemy): da 25/24 a 21/20, come una katana di High Magisteel.
//    Crescono di nuovo con l'EP (gear_existence: +2/+4/+7 a 100k/225k/750k EP).
//  - Krafted Katanas di grado basso: la prima katana si fa col ferro e partiva da 9-10 danni.
//    Grado 0 a 7 (come la katana d'acciaio di Samurai Dynasty), grado 1 a 9-10, grado 2 meno 1.
//    Le Legendary (grado 3) restano uguali.
// Il danno base dell'oggetto viene sostituito (stesso id del modificatore vanilla), così il tooltip resta pulito.
// Le classi si cercano al primo uso: all'avvio caricare classi delle mod può rompere la registrazione.

const ItemAttributeModifierEventScala = Java.loadClass('net.neoforged.neoforge.event.ItemAttributeModifierEvent')

const RIDUZIONE_DANNO = {
  'irons_alchemy:sunreaver': 4,
  'irons_alchemy:glacial_greatsword': 4,
  'krafted_katanas:iron_katana': 2,
  'krafted_katanas:hagane_katana': 3,
  'krafted_katanas:sakura_katana': 2,
  'krafted_katanas:ashigaru_katana': 2,
  'krafted_katanas:kitsune_katana': 2,
  'krafted_katanas:raijin_katana': 2,
  'krafted_katanas:yuki_katana': 2,
  'krafted_katanas:kaze_katana': 2,
  'krafted_katanas:dokugiri_katana': 2,
  'krafted_katanas:tsukimi_katana': 2,
  'krafted_katanas:ryujin_katana': 1,
  'krafted_katanas:kage_katana': 1,
  'krafted_katanas:yurei_katana': 1,
  'krafted_katanas:chishio_katana': 1,
  'krafted_katanas:oni_katana': 1,
}

let classiScala = null
let erroreScala = false

function caricaScala() {
  if (classiScala !== null) return classiScala
  classiScala = {
    BuiltInRegistries: Java.loadClass('net.minecraft.core.registries.BuiltInRegistries'),
    AttributeModifier: Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier'),
    Attributes: Java.loadClass('net.minecraft.world.entity.ai.attributes.Attributes'),
    Item: Java.loadClass('net.minecraft.world.item.Item'),
  }
  return classiScala
}

function riportaInScala(event) {
  var c = caricaScala()
  var id = String(c.BuiltInRegistries.ITEM.getKey(event.getItemStack().getItem()))
  var riduzione = RIDUZIONE_DANNO[id]
  if (!riduzione) return
  var lista = event.getModifiers()
  for (var i = 0; i < lista.size(); i++) {
    var voce = lista.get(i)
    if (!voce.attribute().equals(c.Attributes.ATTACK_DAMAGE)) continue
    var mod = voce.modifier()
    if (!mod.id().equals(c.Item.BASE_ATTACK_DAMAGE_ID)) continue
    var nuovo = new c.AttributeModifier(mod.id(), mod.amount() - riduzione, mod.operation())
    event.replaceModifier(voce.attribute(), nuovo, voce.slot())
    return
  }
}

NativeEvents.onEvent(ItemAttributeModifierEventScala, event => {
  try {
    riportaInScala(event)
  } catch (err) {
    if (!erroreScala) {
      erroreScala = true
      console.error('[armi in scala] ' + err)
    }
  }
})
