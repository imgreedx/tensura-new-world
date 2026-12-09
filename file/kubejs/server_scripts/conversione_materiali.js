// Tensura Modpack - un solo materiale per tipo (09/12/2026).
// Utente: "lingotti di bronzo di diverse mod [...] devono essere sempre di una sola, ma utilizzabili per tutte le mod,
// chi possiede lingotti o altro di altre mod, non devono perderli [...] convertiti".
//
// Almost Unified (config/almostunified/unification/materials.json) sceglie per ogni tag c:ingots/*, c:nuggets/*,
// c:dusts/*, c:storage_blocks/* ecc. l'oggetto principale (ordine mod_priorities: tensura, create, mekanism...) e
// rifà ricette e bottini perché diano solo quello; le ricette accettano il tag, quindi vale per tutte le mod.
// Quello che i giocatori hanno già in tasca però resta dell'altra mod: qui ogni oggetto "variante" che entra
// nell'inventario diventa quello principale, stessa quantità. All'entrata si controllano anche inventario ed
// ender chest. Niente ricette di conversione: una ricetta da 1 lingotto si scontrerebbe con lingotto -> pepite.
// API: binding AlmostUnified (com.almostreliable.unified.compat.kube.AlmostKube.getVariantItemTarget).

const CONVERSIONE_LOG = '[Tensura] conversione materiali: '

function convertiContenitore(contenitore, giocatore, dove) {
  var cambiati = 0
  for (var i = 0; i < contenitore.getContainerSize(); i++) {
    var pila = contenitore.getItem(i)
    if (pila.isEmpty()) continue
    var principale = AlmostUnified.getVariantItemTarget(pila)
    if (principale.isEmpty() || principale.getItem() == pila.getItem()) continue
    console.info(CONVERSIONE_LOG + giocatore.username + ' ' + dove + ': ' + pila.count + ' ' + pila.id + ' -> ' + principale.id)
    contenitore.setItem(i, principale.copyWithCount(pila.count))
    cambiati++
  }
  return cambiati
}

function convertiGiocatore(giocatore, ancheEnder) {
  if (typeof AlmostUnified === 'undefined') return
  try {
    var n = convertiContenitore(giocatore.inventory, giocatore, 'inventario')
    if (ancheEnder) n += convertiContenitore(giocatore.enderChestInventory, giocatore, 'ender chest')
    if (n > 0) giocatore.inventoryMenu.broadcastChanges()
  } catch (e) {
    console.error(CONVERSIONE_LOG + 'errore per ' + giocatore.username + ': ' + e)
  }
}

PlayerEvents.loggedIn(event => convertiGiocatore(event.player, true))

PlayerEvents.inventoryChanged(event => {
  if (typeof AlmostUnified === 'undefined' || event.item.isEmpty()) return
  var principale = AlmostUnified.getVariantItemTarget(event.item)
  if (principale.isEmpty() || principale.getItem() == event.item.getItem()) return
  convertiGiocatore(event.player, false)
})
