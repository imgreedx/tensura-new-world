// Tensura Modpack — correzioni di ricette rotte nelle mod originali

ServerEvents.recipes(event => {
  // Ender's Delight 1.3.1: la torta di chorus si taglia già con la sua ricetta buona
  // (endersdelight:cutting/chorus_pie). La vecchia endersdelight:chorus_pie_slice, rotta,
  // è disattivata in kubejs/data/endersdelight (strumenti/correzioni_dati_29_11.py).
  // Qui c'era un doppione identico (kubejs:cutting/chorus_pie_slice): tolto il 29/11.
})
