/**
 * Registre des générateurs de questions (questions dont les valeurs sont tirées au hasard).
 * Un module par cours, chargé à la demande : il exporte `generateurs: Record<string, Generateur>`.
 * Une question y fait référence par `generateur: '<cours>/<nom>'` (voir tirage() dans src/lib/revision.ts).
 */
import type {Generateur} from '~/lib/revision';

const modules: Record<string, () => Promise<{generateurs: Record<string, Generateur>}>> = {
    microprocesseurs: () => import('../../content/cours/microprocesseurs/revision/generateurs'),
    integrales: () => import('../../content/cours/integrales/revision/generateurs'),
};

export async function chargerGenerateur(id: string): Promise<Generateur | undefined> {
    const [cours, nom] = id.split('/');
    try {
        const mod = await modules[cours]?.();
        return mod?.generateurs[nom];
    } catch (e) {
        console.error(e);
        return undefined;
    }
}
