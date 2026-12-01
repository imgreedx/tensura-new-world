// Tensura Modpack: elenca le abilità la cui icona non esiste (texture viola e nera).
// Scrive kubejs/icone_mancanti.json; poi strumenti/icone_mancanti.py crea le icone nel pack "Tensura ITA".
// Gira una volta per avvio, al primo ingresso in un mondo. Non cambia nulla nel gioco.
// (logica in una funzione con var: Rhino sbaglia con const/let dentro try nei gestori di eventi)

const SkillCompat = Java.loadClass('com.sjyueluo.tensura_skill_books.util.SkillCompat')
let iconeControllate = false

function elencaIconeMancanti() {
  var registro = SkillCompat.getSkillRegistry()
  var risorse = Client.getResourceManager()
  var mancanti = {}
  var it = registro.keySet().iterator()
  while (it.hasNext()) {
    var id = it.next()
    var icona = SkillCompat.getSkillIcon(registro.get(id))
    if (icona && !risorse.getResource(icona).isPresent()) mancanti[String(id)] = String(icona)
  }
  JsonIO.write('kubejs/icone_mancanti.json', mancanti)
  console.info('[icone] abilità senza icona: ' + Object.keys(mancanti).length)
}

ClientEvents.loggedIn(event => {
  if (iconeControllate) return
  iconeControllate = true
  try {
    elencaIconeMancanti()
  } catch (err) {
    console.error('[icone] controllo non riuscito: ' + err)
  }
})
