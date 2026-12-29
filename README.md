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

## Aggiornare l'app

Se cambi i file, aumenta il numero in `CACHE` dentro `sw.js`.

## Componenti usati

- [7-Zip](https://www.7-zip.org/) (GNU LGPL con restrizione unRAR) tramite [7z-wasm](https://github.com/use-strict/7z-wasm)
- [meshoptimizer](https://github.com/zeux/meshoptimizer) (MIT)
- [three.js](https://threejs.org/) (MIT)

Questo repository non contiene modelli. Le mod appartengono ai rispettivi autori.
