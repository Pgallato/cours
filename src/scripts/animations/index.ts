/**
 * Registre des animations. Chaque animation est un module chargé à la demande
 * (code-splitting) uniquement sur les pages qui l'utilisent.
 *
 * Pour en ajouter une : créer `mon-anim.ts` exportant `default (el, params) => void`,
 * puis l'ajouter ici. Dans le MDX : <Animation type="mon-anim" params={{ ... }} />
 */
export type Monteur = (scene: HTMLElement, params: Record<string, unknown>) => void;

const registre: Record<string, () => Promise<{ default: Monteur }>> = {
    'loi-discrete': () => import('./loi-discrete'),
    'binomiale-poisson': () => import('./binomiale-poisson'),
    densite: () => import('./densite'),
    'serie-fourier': () => import('./serie-fourier'),
    'poles-stabilite': () => import('./poles-stabilite'),
    encapsulation: () => import('./encapsulation'),
    'echange-sequence': () => import('./echange-sequence'),
    traceroute: () => import('./traceroute'),
    'resolution-dns': () => import('./resolution-dns'),
    'hub-switch': () => import('./hub-switch'),
    'codage-ligne': () => import('./codage-ligne'),
    'conversion-binaire': () => import('./conversion-binaire'),
    'masque-ip': () => import('./masque-ip'),
    permissions: () => import('./permissions'),
    'execution-instruction': () => import('./execution-instruction'),
    'entrainement-cidr': () => import('./entrainement-cidr'),
    'nature-adresse': () => import('./nature-adresse'),
    'interruption-z80': () => import('./interruption-z80'),
    'bascule-d': () => import('./bascule-d'),
    riemann: () => import('./riemann'),
    'aire-cumulee': () => import('./aire-cumulee'),
};

export function animationsDisponibles() {
    return Object.keys(registre);
}

export async function monterTout() {
    const figures = document.querySelectorAll<HTMLElement>('[data-animation]:not([data-montee])');
    for (const fig of figures) {
        fig.dataset.montee = '';
        const type = fig.dataset.animation!;
        const scene = fig.querySelector<HTMLElement>('.anim-scene')!;
        const charger = registre[type];
        if (!charger) {
            scene.textContent = `Animation inconnue : « ${type} ».`;
            continue;
        }
        try {
            const params = JSON.parse(fig.dataset.params || '{}');
            const mod = await charger();
            scene.replaceChildren();
            mod.default(scene, params);
        } catch (e) {
            console.error(e);
            scene.textContent = "Impossible d'afficher cette animation.";
        }
    }
}
