# Mod a GLB

Web app che converte mod di auto in un file GLB per giochi Android. Si installa sul telefono e funziona senza internet: i file restano sul dispositivo.

**Apri l'app:** https://foto63472-alt.github.io/Mod-gbl/

## Cosa apre

- Assetto Corsa: `.kn5`
- GTA V: `.yft`, `.ytd` e `.rpf` non cifrati
- `.glb` da alleggerire
- Archivi ZIP, 7z e RAR che contengono questi file

## Installazione su Android

1. Apri il link qui sopra con Chrome.
2. Tocca **Installa l'app**, oppure menu ⋮ e **Aggiungi a schermata Home**.

## Cosa c'è nel GLB

- `INTERNI` e `*_INTERNI`: l'abitacolo, con la geometria originale. Si possono nascondere quando l'auto è lontana.
- `VISTA_GUIDA`: punto di vista del guidatore, con l'asse -Z verso il muso. È la posizione per la telecamera interna.
- Ruote, volante e porte restano nodi separati, se lo erano nella mod.
- Il resto è l'esterno, alleggerito entro la tolleranza indicata a fine conversione.

## Aggiornare l'app

Se cambi i file, aumenta il numero in `CACHE` dentro `sw.js`.

## Componenti usati

- [7-Zip](https://www.7-zip.org/) (GNU LGPL con restrizione unRAR) tramite [7z-wasm](https://github.com/use-strict/7z-wasm)
- [meshoptimizer](https://github.com/zeux/meshoptimizer) (MIT)
- [three.js](https://threejs.org/) (MIT)

Questo repository non contiene modelli. Le mod appartengono ai rispettivi autori.
