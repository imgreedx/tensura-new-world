# Aggiorna Tensura New World
# Confronta i file del modpack con l'elenco pubblicato su GitHub e scarica solo quelli cambiati.
# Le mod di CurseForge arrivano da CurseForge, i file nostri da GitHub. Ogni file sostituito o tolto
# finisce prima in "aggiornamenti-backup" dentro la cartella del modpack.

$ErrorActionPreference = 'Stop'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$Base = 'https://raw.githubusercontent.com/imgreedx/tensura-new-world/main'
$Dati = [IO.Path]::Combine($env:APPDATA, 'TensuraUpdater')
$FileImpost = [IO.Path]::Combine($Dati, 'impostazioni.json')
$FileStato = [IO.Path]::Combine($Dati, 'stato.json')
[void][IO.Directory]::CreateDirectory($Dati)
$Host.UI.RawUI.WindowTitle = 'Aggiorna Tensura New World'

function Scrivi([string]$testo, [string]$colore = 'White') { Write-Host $testo -ForegroundColor $colore }

function Leggi-Json([string]$percorso) {
    $testo = [IO.File]::ReadAllText($percorso, [Text.Encoding]::UTF8)
    return $testo | ConvertFrom-Json
}

function Salva-Json($oggetto, [string]$percorso) {
    $testo = $oggetto | ConvertTo-Json -Depth 4 -Compress
    [IO.File]::WriteAllText($percorso, $testo, (New-Object Text.UTF8Encoding($false)))
}

function Radici-CurseForge {
    # la cartella dei modpack che CurseForge usa davvero (si può spostare dalle impostazioni) + quella normale
    $radici = @([IO.Path]::Combine($env:USERPROFILE, 'curseforge\minecraft'))
    try {
        $impostazioniCf = [IO.Path]::Combine($env:APPDATA, 'CurseForge\storage.json')
        if ([IO.File]::Exists($impostazioniCf)) {
            $mc = (Leggi-Json $impostazioniCf).'minecraft-settings'
            if ($mc -is [string]) { $mc = $mc | ConvertFrom-Json }
            if ($mc.minecraftRoot) { $radici = @([string]$mc.minecraftRoot) + $radici }
        }
    } catch { }
    return $radici | Select-Object -Unique
}

function Ultima-Partita([string]$cartella) {
    # data dell'ultima partita scritta da CurseForge; se manca, la data di modifica della cartella mods
    try {
        $info = Leggi-Json ([IO.Path]::Combine($cartella, 'minecraftinstance.json'))
        if ($info.lastPlayed) { return [DateTime]$info.lastPlayed }
    } catch { }
    return [IO.Directory]::GetLastWriteTime([IO.Path]::Combine($cartella, 'mods'))
}

function Trova-Istanza {
    $salvata = $null
    if ([IO.File]::Exists($FileImpost)) { $salvata = (Leggi-Json $FileImpost).istanza }
    $trovate = @()
    foreach ($radice in Radici-CurseForge) {
        $istanze = [IO.Path]::Combine($radice, 'Instances')
        if (-not [IO.Directory]::Exists($istanze)) { continue }
        $trovate += @([IO.Directory]::GetDirectories($istanze) | Where-Object {
            [IO.Path]::GetFileName($_) -like 'Tensura New World*' -and [IO.Directory]::Exists([IO.Path]::Combine($_, 'mods'))
        })
    }
    if ($salvata -and [IO.Directory]::Exists([IO.Path]::Combine($salvata, 'mods'))) { $trovate += $salvata }
    $trovate = @($trovate | Select-Object -Unique)
    if ($trovate.Count -ge 1) {
        $scelta = @($trovate | Sort-Object { Ultima-Partita $_ } -Descending)[0]
        if ($trovate.Count -gt 1) { Scrivi "Ho trovato $($trovate.Count) modpack Tensura: aggiorno quello giocato per ultimo." Yellow }
        if ($salvata -and $salvata -ne $scelta) { Scrivi 'La cartella del modpack è cambiata rispetto all''ultima volta.' Yellow }
    } else {
        Scrivi 'Non trovo da solo la cartella del modpack: sceglila nella finestra che si apre.' Yellow
        Add-Type -AssemblyName System.Windows.Forms
        $finestra = New-Object System.Windows.Forms.FolderBrowserDialog
        $finestra.Description = 'Scegli la cartella del modpack Tensura New World (quella che contiene la cartella mods)'
        if ($finestra.ShowDialog() -ne [System.Windows.Forms.DialogResult]::OK) { throw 'Nessuna cartella scelta.' }
        $scelta = $finestra.SelectedPath
    }
    if (-not [IO.Directory]::Exists([IO.Path]::Combine($scelta, 'mods'))) { throw "Nella cartella $scelta non c'è la cartella mods." }
    Salva-Json @{ istanza = $scelta } $FileImpost
    return $scelta
}

$Sha = [Security.Cryptography.SHA1]::Create()
function Sha1([string]$percorso) {
    $flusso = [IO.File]::OpenRead($percorso)
    try { return (($Sha.ComputeHash($flusso) | ForEach-Object { $_.ToString('x2') }) -join '') }
    finally { $flusso.Dispose() }
}

function Metti-Da-Parte([string]$percorso, [string]$relativo, [string]$cartellaBackup) {
    $copia = [IO.Path]::Combine($cartellaBackup, $relativo.Replace('/', '\'))
    [void][IO.Directory]::CreateDirectory([IO.Path]::GetDirectoryName($copia))
    if ([IO.File]::Exists($copia)) { [IO.File]::Delete($copia) }
    [IO.File]::Move($percorso, $copia)
}

function Sostituisci-File([string]$nuovo, [string]$destinazione, [string]$relativo, [string]$cartellaBackup) {
    # Il file vecchio si copia nel backup e si sovrascrive sul posto, senza mai toglierlo: se CurseForge è aperto e
    # vede sparire un .jar lo segna come disinstallato, e cancella anche quello nuovo con lo stesso nome.
    if ([IO.File]::Exists($destinazione)) {
        $copia = [IO.Path]::Combine($cartellaBackup, $relativo.Replace('/', '\'))
        [void][IO.Directory]::CreateDirectory([IO.Path]::GetDirectoryName($copia))
        [IO.File]::Copy($destinazione, $copia, $true)
        [IO.File]::SetAttributes($destinazione, [IO.FileAttributes]::Normal)
    }
    [IO.File]::Copy($nuovo, $destinazione, $true)
    [IO.File]::Delete($nuovo)
}

function Scarica-File($f, [string]$istanza, [string]$cartellaBackup) {
    # scarica un file del modpack, lo controlla e lo mette al suo posto; restituisce la voce da salvare nello stato
    $relativo = [string]$f.p
    $destinazione = [IO.Path]::Combine($istanza, $relativo.Replace('/', '\'))
    $temporaneo = $destinazione + '.scaricamento'
    try {
        [void][IO.Directory]::CreateDirectory([IO.Path]::GetDirectoryName($destinazione))
        $client.Headers.Set('User-Agent', 'TensuraUpdater')
        $client.DownloadFile([string]$f.u, $temporaneo)
        if ((Sha1 $temporaneo) -ne $f.s) { throw 'il file scaricato non corrisponde' }
        Sostituisci-File $temporaneo $destinazione $relativo $cartellaBackup
        $info = New-Object IO.FileInfo($destinazione)
        return @{ s = $f.s; l = $info.Length; t = $info.LastWriteTimeUtc.Ticks }
    } finally {
        if ([IO.File]::Exists($temporaneo)) { [IO.File]::Delete($temporaneo) }
    }
}

function Mod-Mancanti($voci, [string]$istanza) {
    return @($voci | Where-Object { -not [IO.File]::Exists([IO.Path]::Combine($istanza, ([string]$_.p).Replace('/', '\'))) })
}

try {
    Scrivi '=== Aggiorna Tensura New World ===' Cyan
    $istanza = Trova-Istanza
    Scrivi "Cartella del modpack: $istanza" White
    Scrivi 'È quella giusta? Se no, premi C entro 4 secondi per sceglierla tu.' DarkGray
    $scadenza = [DateTime]::Now.AddSeconds(4); $cambia = $false
    while ([DateTime]::Now -lt $scadenza) {
        if ([Console]::KeyAvailable) { $tasto = [Console]::ReadKey($true); if ($tasto.Key -eq 'C') { $cambia = $true; break } }
        Start-Sleep -Milliseconds 100
    }
    if ($cambia) {
        Add-Type -AssemblyName System.Windows.Forms
        $finestra = New-Object System.Windows.Forms.FolderBrowserDialog
        $finestra.Description = 'Scegli la cartella del modpack: in CurseForge tasto destro sul modpack, poi "Apri cartella". È quella che contiene mods e config.'
        $finestra.SelectedPath = $istanza
        if ($finestra.ShowDialog() -eq [System.Windows.Forms.DialogResult]::OK) {
            if (-not [IO.Directory]::Exists([IO.Path]::Combine($finestra.SelectedPath, 'mods'))) { throw "Nella cartella scelta non c'è la cartella mods: non è quella del modpack." }
            $istanza = $finestra.SelectedPath
            Salva-Json @{ istanza = $istanza } $FileImpost
            Scrivi "Nuova cartella del modpack: $istanza" Green
        }
    }

    while (Get-Process -Name javaw -ErrorAction SilentlyContinue) {
        Scrivi 'Minecraft è ancora aperto. Chiudilo, poi premi Invio.' Yellow
        [void](Read-Host)
    }

    Scrivi 'Controllo se ci sono aggiornamenti...' Cyan
    $client = New-Object Net.WebClient
    $client.Encoding = [Text.Encoding]::UTF8
    $client.Headers.Add('User-Agent', 'TensuraUpdater')
    $elenco = $client.DownloadString("$Base/manifest.json?t=" + [DateTime]::UtcNow.Ticks) | ConvertFrom-Json
    $avvisato = $false

    $stato = @{}
    if ([IO.File]::Exists($FileStato)) {
        $letto = Leggi-Json $FileStato
        if ($letto.istanza -eq $istanza) {
            foreach ($voce in $letto.file.PSObject.Properties) {
                $stato[$voce.Name] = @{ s = $voce.Value.s; l = [long]$voce.Value.l; t = [long]$voce.Value.t }
            }
        }
    }

    if ($stato.Count -eq 0) {
        Scrivi 'Primo controllo su questo PC: ci vogliono alcuni minuti. Non chiudere la finestra finché non compare "Premi Invio".' Yellow
    }
    # prima i file ospitati da noi (le nostre mod), poi quelli di CurseForge: se qualcosa si interrompe, i nostri ci sono già
    $ordinati = @($elenco.file | Where-Object { ([string]$_.u).StartsWith($Base) }) + @($elenco.file | Where-Object { -not ([string]$_.u).StartsWith($Base) })

    $cartellaBackup = [IO.Path]::Combine($istanza, 'aggiornamenti-backup', (Get-Date -Format 'yyyy-MM-dd_HH-mm'))
    $scaricati = 0; $tenuti = 0; $tolti = 0; $errori = @{}; $modCambiate = $false
    $totale = $elenco.file.Count; $contati = 0

    foreach ($f in $ordinati) {
        $contati++
        if ($contati % 100 -eq 0) {
            Write-Progress -Activity 'Controllo i file' -Status "$contati di $totale" -PercentComplete ([int]($contati * 100 / $totale))
            if ($contati % 1000 -eq 0) { Scrivi ("  controllati " + $contati + " file su " + $totale + "...") DarkGray }
        }
        $relativo = [string]$f.p
        $destinazione = [IO.Path]::Combine($istanza, $relativo.Replace('/', '\'))
        $prima = $stato[$relativo]

        if ([IO.File]::Exists($destinazione)) {
            $info = New-Object IO.FileInfo($destinazione)
            if ($prima -and $prima.s -eq $f.s -and $prima.l -eq $info.Length -and $prima.t -eq $info.LastWriteTimeUtc.Ticks) { continue }
            $locale = Sha1 $destinazione
            $registra = @{ s = $f.s; l = $info.Length; t = $info.LastWriteTimeUtc.Ticks }
            if ($locale -eq $f.s) { $stato[$relativo] = $registra; continue }
            # una config cambiata dal giocatore resta com'è, finché non la cambiamo noi
            if ($prima -and $prima.s -eq $f.s -and -not $relativo.StartsWith('mods/')) { $stato[$relativo] = $registra; $tenuti++; continue }
        }

        if (-not $avvisato) { Scrivi 'È disponibile un aggiornamento. Lo scarico...' Yellow; $avvisato = $true }
        try {
            $stato[$relativo] = Scarica-File $f $istanza $cartellaBackup
            $scaricati++
            if ($relativo.StartsWith('mods/')) { $modCambiate = $true }
        } catch {
            $errori[$relativo] = $_.Exception.Message
        }
    }
    Write-Progress -Activity 'Controllo i file' -Completed

    foreach ($relativo in $elenco.rimuovi) {
        $percorso = [IO.Path]::Combine($istanza, ([string]$relativo).Replace('/', '\'))
        if ([IO.File]::Exists($percorso)) {
            if (-not $avvisato) { Scrivi 'È disponibile un aggiornamento. Lo scarico...' Yellow; $avvisato = $true }
            Metti-Da-Parte $percorso $relativo $cartellaBackup
            $stato.Remove([string]$relativo)
            $tolti++
        }
    }

    # Cartella mods pulita: ogni .jar che non fa parte del modpack (mod aggiunte a mano, versioni aggiornate da
    # CurseForge, mod rimaste da vecchie versioni) va in backup, altrimenti il server rifiuta l'ingresso.
    # Se l'elenco scaricato sembra incompleto (meno di 100 mod) non si tocca niente.
    $modDelPack = New-Object 'System.Collections.Generic.HashSet[string]' ([StringComparer]::OrdinalIgnoreCase)
    foreach ($f in $elenco.file) {
        $p = [string]$f.p
        if ($p.StartsWith('mods/') -and $p.IndexOf('/', 5) -lt 0) { [void]$modDelPack.Add($p.Substring(5)) }
    }
    $modTolte = @()
    if ($modDelPack.Count -ge 100) {
        foreach ($jar in [IO.Directory]::GetFiles([IO.Path]::Combine($istanza, 'mods'), '*.jar')) {
            $nome = [IO.Path]::GetFileName($jar)
            if (-not $nome.EndsWith('.jar', [StringComparison]::OrdinalIgnoreCase) -or $modDelPack.Contains($nome)) { continue }
            Metti-Da-Parte $jar ('mods-non-del-pack/' + $nome) $cartellaBackup
            $stato.Remove('mods/' + $nome)
            $modTolte += $nome
            $tolti++
        }
        if ($modTolte.Count -gt 0) {
            Scrivi ("Ho tolto " + $modTolte.Count + " mod che non fanno parte del modpack (copia in " + $cartellaBackup + "\mods-non-del-pack):") Yellow
            foreach ($nome in $modTolte) { Scrivi ("  - " + $nome) DarkGray }
        }
    } else {
        Scrivi "L'elenco delle mod scaricato sembra incompleto: la cartella mods non è stata pulita." Yellow
    }

    # Controllo finale: le mod devono esserci tutte. Quelle sparite nel frattempo si riscaricano, al massimo 3 volte.
    $vociMod = @($elenco.file | Where-Object { ([string]$_.p).StartsWith('mods/') })
    if ($modCambiate -or $tolti -gt 0) {
        Scrivi 'Controllo che le mod ci siano tutte...' Cyan
        for ($giro = 1; $giro -le 3; $giro++) {
            Start-Sleep -Seconds 5
            $mancanti = @(Mod-Mancanti $vociMod $istanza)
            if ($mancanti.Count -eq 0) { break }
            Scrivi ("Mancano " + $mancanti.Count + " mod: le riscarico.") Yellow
            foreach ($f in $mancanti) {
                try {
                    $stato[[string]$f.p] = Scarica-File $f $istanza $cartellaBackup
                    $errori.Remove([string]$f.p)
                } catch { $errori[[string]$f.p] = $_.Exception.Message }
            }
        }
        Start-Sleep -Seconds 2
        foreach ($f in @(Mod-Mancanti $vociMod $istanza)) {
            $stato.Remove([string]$f.p)
            if (-not $errori.ContainsKey([string]$f.p)) { $errori[[string]$f.p] = 'cancellata da un altro programma: chiudi CurseForge e riprova' }
        }
    }

    Salva-Json @{ istanza = $istanza; file = $stato } $FileStato

    Scrivi ''
    if ($errori.Count -gt 0) {
        Scrivi "Non sono riuscito a scaricare tutto l'aggiornamento. Controlla la connessione, chiudi CurseForge e riprova tra qualche minuto." Red
        $errori.Keys | Select-Object -First 10 | ForEach-Object { Scrivi ("  - " + $_ + " (" + $errori[$_] + ")") DarkGray }
        $errori.Keys | ForEach-Object { $_ + ' (' + $errori[$_] + ')' } | Out-File -FilePath ([IO.Path]::Combine($Dati, 'ultimo-errore.txt')) -Encoding UTF8
    } else {
        if ($scaricati -eq 0 -and $tolti -eq 0) { Scrivi 'Il modpack è aggiornato.' Green }
        else { Scrivi 'Aggiornamento completato: il modpack è aggiornato.' Green }
        Scrivi ("Ultimo aggiornamento: " + $elenco.data) White
        $curseforge = [IO.Path]::Combine($env:LOCALAPPDATA, 'Programs\CurseForge Windows\CurseForge.exe')
        if (Get-Process -Name CurseForge -ErrorAction SilentlyContinue) {
            Scrivi 'CurseForge è già aperto: premi Gioca su Tensura New World.' Cyan
        } elseif ([IO.File]::Exists($curseforge)) {
            Scrivi 'Apro CurseForge: premi Gioca su Tensura New World.' Cyan
            # avviato tramite Esplora risorse, così i messaggi di CurseForge non finiscono in questa finestra
            Start-Process -FilePath 'explorer.exe' -ArgumentList ('"' + $curseforge + '"')
        } else {
            Scrivi 'Ora apri il tuo launcher e premi Gioca su Tensura New World.' Cyan
        }
    }
} catch {
    Scrivi ''
    Scrivi ("Qualcosa è andato storto: " + $_.Exception.Message) Red
    Scrivi 'Il modpack non è stato toccato oltre a questo punto. Riprova, o manda questo messaggio a chi gestisce il server.' Red
}
Scrivi ''
[void](Read-Host 'Premi Invio per chiudere')
