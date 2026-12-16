// Banc d'essai du service edge-tts : débit (secondes d'audio produites par seconde) selon le nombre de
// requêtes simultanées. Usage : node scripts/banc-tts.mjs [1,2,4,8,…] [requêtes par connexion]
import {MsEdgeTTS, OUTPUT_FORMAT} from 'msedge-tts';

const TEXTE =
    "On rencontre des intégrales partout en école d'ingénieur. Une probabilité, c'est l'aire sous une densité. " +
    "L'énergie d'un signal, c'est l'intégrale de son carré. Un coefficient de Fourier est une intégrale, et une " +
    "distance parcourue est l'intégrale d'une vitesse. Ce cours reprend la notion depuis le début, pour qu'elle " +
    "devienne un outil familier. D'abord, comprendre ce que mesure une intégrale. Ensuite, savoir la calculer avec " +
    'les bonnes techniques. Enfin, aller plus loin, avec les intégrales sur des intervalles infinis et les applications.\n' +
    "Chaque chapitre suit le même plan : une idée intuitive, les énoncés précis, des exemples entièrement résolus, les " +
    'pièges classiques, des exercices corrigés classés du plus facile au plus difficile, un quiz pour vérifier, et une ' +
    'fiche récapitulative.';
const OCTETS_PAR_SECONDE = 6000;

async function requete() {
    const tts = new MsEdgeTTS();
    const debut = performance.now();
    try {
        await tts.setMetadata('fr-FR-HenriNeural', OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
        const {audioStream} = tts.toStream(TEXTE);
        let octets = 0;
        for await (const d of audioStream) octets += d.length;
        if (!octets) throw new Error('réponse vide');
        return {octets, ms: performance.now() - debut};
    } finally {
        tts.close();
    }
}

const niveaux = (process.argv[2] ?? '1,2,4,8,12,16,24,32').split(',').map(Number);
const parConnexion = Number(process.argv[3] ?? 3);
console.log('simultanées | débit (s audio / s) | latence moy. | échecs');
for (const n of niveaux) {
    let octets = 0, echecs = 0, latence = 0, reussies = 0;
    const debut = performance.now();
    await Promise.all(Array.from({length: n}, async () => {
        for (let i = 0; i < parConnexion; i++) {
            try {
                const r = await requete();
                octets += r.octets;
                latence += r.ms;
                reussies++;
            } catch {
                echecs++;
            }
        }
    }));
    const duree = (performance.now() - debut) / 1000;
    const debit = octets / OCTETS_PAR_SECONDE / duree;
    console.log(`${String(n).padStart(11)} | ${debit.toFixed(1).padStart(19)} | ${(latence / Math.max(1, reussies) / 1000).toFixed(1).padStart(10)} s | ${echecs}/${n * parConnexion}`);
    await new Promise((r) => setTimeout(r, 3000)); // laisser le service respirer entre deux paliers
}
