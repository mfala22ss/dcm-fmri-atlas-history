import { ATLAS } from "./atlas.jsx";
import { CLOSING } from "./closing.jsx";
import { MODEL } from "./model.jsx";
import { OPENING } from "./opening.jsx";
import { SIGNAL } from "./signal.jsx";
import { SOFTWARE } from "./software.jsx";

export const SLIDES = [...OPENING, ...SIGNAL, ...SOFTWARE, ...ATLAS, ...MODEL, ...CLOSING];
