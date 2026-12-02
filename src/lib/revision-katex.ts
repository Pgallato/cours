/**
 * Active le rendu KaTeX des formules `$…$` dans les textes des composants de révision (Quiz, Flashcards,
 * Ordonner, Checklist). Importé uniquement côté serveur (frontmatter des composants) : le navigateur ne charge
 * KaTeX que si une question générée en contient (voir src/scripts/revision/quiz.ts).
 */
import katex from 'katex';
import {definirRenduMath} from './revision';

definirRenduMath((tex) => katex.renderToString(tex, {throwOnError: false, output: 'html'}));
