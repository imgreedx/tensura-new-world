// Tensura Modpack: gli accessori "fisici" danno anche Aura di Tensura (03/12/2026, richiesta dell'utente:
// "devono esserci anche accessori che potenziano l'aura e aumentano l'aura massima").
// Gemello di accessori_in_magicule.js: li' il mana diventa Magicule, qui forza, vita, armatura e velocita' portano Aura.
// Ogni accessorio Curios (anello, collana, guanto, cintura, scarpe...) che da' vita massima, attacco, armatura,
// robustezza, velocita' d'attacco o di movimento riceve IN PIU' (i bonus originali restano):
//   - tensura:max_aura                         (ADD_VALUE, valore del rango)
//   - tensura:aura_regeneration_multiplier     (ADD_VALUE, come la rigenerazione delle Magicule)
// Il rango viene da REGOLE_RANGO_AURA (per id) oppure dal bonus fisico piu' forte dell'oggetto.
// Stessa scala delle Magicule (VALORI_RANGO_AURA = VALORI_RANGO di accessori_in_magicule.js).
// Va in startup_scripts, sia sul client (testi) sia sul server.

const PrioritaAura = Java.loadClass('net.neoforged.bus.api.EventPriority')

const VALORI_RANGO_AURA = {
  E: [75, 0.03], D: [250, 0.05], C: [600, 0.08], B: [2000, 0.12],
  A: [6000, 0.20], S: [18000, 0.30], 'S+': [50000, 0.40],
}
const ORDINE_RANGHI = ['E', 'D', 'C', 'B', 'A', 'S', 'S+']

// [id dell'oggetto, rango]: valgono anche se l'oggetto non ha bonus fisici scritti come attributi
const REGOLE_RANGO_AURA = [
  [/^artifacts:(power_glove|crystal_heart|vampiric_glove)$/, 'B'],
  [/^artifacts:(feral_claws|fire_gauntlet|pocket_piston|steadfast_spikes|withered_bracelet|thorn_pendant)$/, 'C'],
  [/^artifacts:(running_shoes|bunny_hoppers|digging_claws|golden_hook)$/, 'D'],
]

// Soglie del bonus fisico -> rango, per attributo (valori ADD; MULTIPLY si confronta come percentuale x 10)
const SOGLIE_FISICHE = {
  'minecraft:generic.max_health': [[2, 'D'], [4, 'C'], [8, 'B'], [16, 'A'], [1e9, 'S']],
  'minecraft:generic.attack_damage': [[1, 'D'], [3, 'C'], [6, 'B'], [12, 'A'], [1e9, 'S']],
  'minecraft:generic.armor': [[2, 'D'], [4, 'C'], [8, 'B'], [16, 'A'], [1e9, 'S']],
  'minecraft:generic.armor_toughness': [[1, 'D'], [3, 'C'], [6, 'B'], [1e9, 'A']],
  'minecraft:generic.attack_speed': [[0.5, 'D'], [1, 'C'], [1e9, 'B']],
  'minecraft:generic.movement_speed': [[0.05, 'D'], [0.15, 'C'], [1e9, 'B']],
}

let classiAura = null
let erroreAura = false
const GIA_SCRITTI_AURA = {}

function caricaAura() {
  if (classiAura !== null) return classiAura
  classiAura = {
    BuiltInRegistries: Java.loadClass('net.minecraft.core.registries.BuiltInRegistries'),
    ResourceLocation: Java.loadClass('net.minecraft.resources.ResourceLocation'),
    AttributeModifier: Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier'),
    Operation: Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier$Operation'),
    TensuraAttributes: Java.loadClass('io.github.manasmods.tensura.registry.attribute.TensuraAttributes'),
  }
  return classiAura
}

function segnalaAura(err) {
  if (erroreAura) return
  erroreAura = true
  console.error('[accessori in Aura] errore: ' + err)
}

function rangoMaggiore(a, b) {
  if (a === null) return b
  if (b === null) return a
  return ORDINE_RANGHI.indexOf(a) >= ORDINE_RANGHI.indexOf(b) ? a : b
}

function rangoDaBonus(nome, mod) {
  var soglie = SOGLIE_FISICHE[nome]
  if (!soglie) return null
  var v = Math.abs(mod.amount())
  if (String(mod.operation().name()) !== 'ADD_VALUE') v = v * 10   // +10% ~ +1 punto
  for (var i = 0; i < soglie.length; i++) {
    if (v <= soglie[i][0]) return soglie[i][1]
  }
  return null
}

function aggiungiAura(event) {
  var c = caricaAura()
  var idOggetto = String(c.BuiltInRegistries.ITEM.getKey(event.getItemStack().getItem()))
  var rango = null
  for (var r = 0; r < REGOLE_RANGO_AURA.length; r++) {
    if (REGOLE_RANGO_AURA[r][0].test(idOggetto)) { rango = REGOLE_RANGO_AURA[r][1]; break }
  }
  if (rango === null) {
    var voci = event.getModifiers().entries().toArray()
    for (var i = 0; i < voci.length; i++) {
      rango = rangoMaggiore(rango, rangoDaBonus(String(voci[i].getKey().getRegisteredName()), voci[i].getValue()))
    }
  }
  if (rango === null) return
  var pulito = idOggetto.toLowerCase().replace(/[^a-z0-9_.\/-]/g, '_')
  var valori = VALORI_RANGO_AURA[rango]
  event.addModifier(c.TensuraAttributes.MAX_AURA,
    new c.AttributeModifier(c.ResourceLocation.fromNamespaceAndPath('kubejs', 'aura_max_' + pulito), valori[0], c.Operation.ADD_VALUE))
  event.addModifier(c.TensuraAttributes.AURA_REGENERATION_MULTIPLIER,
    new c.AttributeModifier(c.ResourceLocation.fromNamespaceAndPath('kubejs', 'aura_reg_' + pulito), valori[1], c.Operation.ADD_VALUE))
  if (!GIA_SCRITTI_AURA[idOggetto]) {
    GIA_SCRITTI_AURA[idOggetto] = true
    console.info('[accessori in Aura] ' + idOggetto + ' rango ' + rango + ': Aura massima +' + valori[0] + ', rigenerazione +' + valori[1])
  }
}

try {
  NativeEvents.onEvent(PrioritaAura.LOWEST, Java.loadClass('top.theillusivec4.curios.api.event.CurioAttributeModifierEvent'), event => {
    try { aggiungiAura(event) } catch (err) { segnalaAura(err) }
  })
} catch (err) {
  console.error('[accessori in Aura] Curios non trovato: ' + err)
}
