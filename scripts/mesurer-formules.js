// Contrôle « jamais de défilement sur une formule » — à exécuter DANS LE NAVIGATEUR (pas avec node) :
// après `npm run build` et `npm run preview`, ouvrir le site, coller ce fichier dans la console
// (ou le passer à l'outil javascript du navigateur intégré), puis :
//     await mesurerFormules()               // toutes les pages, 360 px de large
//     await mesurerFormules(['probabilites/tables-des-lois'], 1280)
// Résultat : liste des formules qui débordent encore (vide = OK). Chaque page est chargée dans une
// iframe de la largeur demandée, blocs repliés ouverts, après l'ajustement de src/scripts/formules.ts.
//   t = 'D' : formule centrée trop large même réduite ; r = réduction qu'il faudrait (< 0,7 : à réécrire)
//   t = 'I' : formule en ligne dont un morceau insécable dépasse son paragraphe (à passer en $$…$$
//            ou à réécrire avec des sommes coupables : \frac{1}{N}(a + b + …) plutôt qu'une grande fraction)
// Le panneau du navigateur doit être visible, sinon le chargement des iframes est très ralenti.
async function pagesDuSite() {
    const dp = new DOMParser();
    const lire = async (url) => dp.parseFromString(await (await fetch(url)).text(), 'text/html');
    const accueil = await lire('/');
    const cours = [...new Set([...accueil.querySelectorAll('a[href^="/cours/"]')].map((a) => a.getAttribute('href').split('/')[2]))];
    const pages = new Set();
    for (const c of cours) {
        (await lire(`/cours/${c}/`)).querySelectorAll(`a[href^="/cours/${c}/"]`).forEach((a) => {
            const s = a.getAttribute('href').split('/');
            if (s[3]) pages.add(`${c}/${s[3]}`);
        });
    }
    return [...pages];
}

async function mesurerFormules(pages, largeur = 360) {
    pages ??= await pagesDuSite();
    const resultats = [];
    const tex = (el) => (el.querySelector('annotation')?.textContent || '').replace(/\s+/g, ' ').replace(/^\\displaystyle /, '').slice(0, 140);
    for (const p of pages) {
        const f = document.createElement('iframe');
        f.style.cssText = `position:fixed;left:0;top:0;width:${largeur}px;height:900px;opacity:0;pointer-events:none`;
        document.body.appendChild(f);
        await new Promise((ok) => { f.onload = ok; f.src = `/cours/${p}/?mesure=${Date.now()}`; });
        const d = f.contentDocument;
        d.querySelectorAll('details').forEach((x) => (x.open = true));
        await new Promise((ok) => setTimeout(ok, 400));
        f.contentWindow.dispatchEvent(new Event('resize'));
        await new Promise((ok) => setTimeout(ok, 200));
        for (const b of d.querySelectorAll('.katex-display')) {
            const k = b.querySelector(':scope > .katex');
            if (!k || !b.clientWidth || k.scrollWidth <= b.clientWidth + 1) continue;
            const taille = k.style.fontSize;
            k.style.fontSize = '';
            const naturelle = k.scrollWidth;
            k.style.fontSize = taille;
            resultats.push({p, t: 'D', r: +(b.clientWidth / naturelle).toFixed(2), x: tex(b)});
        }
        const prose = d.querySelector('.prose-cours');
        for (const k of prose ? prose.querySelectorAll('.katex') : []) {
            if (k.closest('.katex-display') || k.closest('table')) continue;
            const largeurDispo = (k.closest('li, p, dd, td, .bloc-corps') || prose).clientWidth;
            if ([...k.querySelectorAll('.katex-html > .katex-base')].some((b) => b.getBoundingClientRect().width > largeurDispo + 1)) {
                resultats.push({p, t: 'I', x: tex(k)});
            }
        }
        f.remove();
    }
    return resultats;
}
