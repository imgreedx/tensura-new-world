// Tensura Modpack: regole del mondo impostate a ogni avvio (anche sul server multiplayer)

ServerEvents.loaded(event => {
  // Tensura disattiva di default la schivata a comando (tasto V): resta solo quella automatica.
  // Con questa regola si schiva premendo V insieme a una direzione (W/A/S/D), stando a terra.
  event.server.runCommandSilent('gamerule playerManualDodging true')
  // Inventario tenuto alla morte (per questo il pacchetto non ha mod di tombe o cadaveri)
  event.server.runCommandSilent('gamerule keepInventory true')
})
