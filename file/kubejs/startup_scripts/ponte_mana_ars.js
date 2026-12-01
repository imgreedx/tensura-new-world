// Tensura Modpack: Ars Nouveau usa le Magicule di Tensura come unica fonte di mana.
// Stesso principio dell'addon tensura_iron_spells per Iron's Spells:
//  - mana massimo di Ars = Magicule massime / RAPPORTO
//  - Ars non si rigenera da solo: il suo mana segue le Magicule (che si rigenerano con Tensura)
//  - lettura e consumo del mana li fa in diretta la mod tensura_voci (MixinManaArsMagicula, stesso RAPPORTO):
//    qui restano solo massimo, rigenerazione 0 e danni (la vecchia sincronizzazione a tick scalava la magicula due volte)
//  - i danni degli incantesimi di Ars sono moltiplicati come quelli di Iron's, per stare alla pari con Tensura
// Va in startup_scripts: gli eventi nativi vanno registrati una sola volta, all'avvio del gioco.

const RAPPORTO = 50          // Magicule per 1 punto di mana (uguale a manaConversionMultiplier di Iron's)
const MOLTIPLICATORE_DANNI = 10 // uguale a spellDamageMultiplier di Iron's

// TensuraAttributes NON va caricata all'avvio: la sua inizializzazione legge la config di Tensura,
// che a quel punto non esiste ancora, e il crash rompe la registrazione di altre mod (Immersive Armors).
let TensuraAttributes = null

let erroreSegnalato = false

function segnala(dove, err) {
  if (erroreSegnalato) return
  erroreSegnalato = true
  console.error(`[ponte mana Ars-Tensura] errore in ${dove}: ${err}`)
}

function magiculeMassime(player) {
  if (TensuraAttributes === null) TensuraAttributes = Java.loadClass('io.github.manasmods.tensura.registry.attribute.TensuraAttributes')
  return player.getAttributeValue(TensuraAttributes.MAX_MAGICULE)
}

NativeEvents.onEvent(Java.loadClass('com.hollingsworth.arsnouveau.api.event.MaxManaCalcEvent'), event => {
  try {
    var chiCalcola = event.getEntity()
    if (!chiCalcola.isPlayer()) return
    event.setMax(Math.max(1, Math.floor(magiculeMassime(chiCalcola) / RAPPORTO)))
  } catch (err) { segnala('MaxManaCalcEvent', err) }
})

NativeEvents.onEvent(Java.loadClass('com.hollingsworth.arsnouveau.api.event.ManaRegenCalcEvent'), event => {
  try {
    if (event.getEntity().isPlayer()) event.setRegen(0)
  } catch (err) { segnala('ManaRegenCalcEvent', err) }
})

NativeEvents.onEvent(Java.loadClass('com.hollingsworth.arsnouveau.api.event.SpellDamageEvent$Pre'), event => {
  try {
    if (event.caster && event.caster.isPlayer()) event.damage = event.damage * MOLTIPLICATORE_DANNI
  } catch (err) { segnala('SpellDamageEvent', err) }
})
