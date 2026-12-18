import { GlitchType, LocalizedText } from '../types';

export interface WikiDetail {
  technical: LocalizedText;
  gameplay: LocalizedText;
  counter: LocalizedText;
  accessibility?: LocalizedText;
}

/** Local, hand-written technical notes for every glitch effect. */
export const WIKI_DETAILS: Record<GlitchType, WikiDetail> = {
  GIANT: {
    technical: { en: 'Scales the player mesh and hitbox by 2.5×.', it: 'Scala mesh e hitbox del giocatore di 2,5×.' },
    gameplay: { en: 'More visible, but easier to hit.', it: 'Più visibile, ma più facile da colpire.' },
    counter: { en: 'Keep your distance and time your jumps.', it: 'Mantieni distanza e salta al momento giusto.' },
    accessibility: { en: 'Large objects can reduce visibility.', it: 'Oggetti grandi possono ridurre la visibilità.' }
  },
  TINY: {
    technical: { en: 'Scales the player mesh and hitbox to 0.4×.', it: 'Riduce mesh e hitbox del giocatore a 0,4×.' },
    gameplay: { en: 'A smaller target, but harder to track.', it: 'Bersaglio più piccolo, ma più difficile da seguire.' },
    counter: { en: 'Watch the lane markers and stay focused.', it: 'Osserva i segnavia e resta concentrato.' }
  },
  MOON_GRAVITY: {
    technical: { en: 'Multiplies gravity by 0.4 and softens jumps.', it: 'Moltiplica la gravità per 0,4 e ammorbidisce i salti.' },
    gameplay: { en: 'Floaty movement changes landing timing.', it: 'Il movimento fluttuante cambia i tempi di atterraggio.' },
    counter: { en: 'Plan jumps earlier and wait for the landing.', it: 'Pianifica i salti prima e attendi l’atterraggio.' }
  },
  HEAVY_METAL: {
    technical: { en: 'Doubles gravity and increases jump force.', it: 'Raddoppia la gravità e aumenta la forza del salto.' },
    gameplay: { en: 'Heavier landings and faster falls.', it: 'Atterraggi più pesanti e cadute più rapide.' },
    counter: { en: 'Use shorter, well-timed jumps.', it: 'Usa salti brevi e ben temporizzati.' }
  },
  DRUNK_CAM: {
    technical: { en: 'Adds sinusoidal camera rotation and lateral sway.', it: 'Aggiunge oscillazioni sinusoidali e oscillamenti laterali alla camera.' },
    gameplay: { en: 'The horizon moves while the lanes stay fixed.', it: 'L’orizzonte si muove mentre le corsie restano fisse.' },
    counter: { en: 'Use lane markers instead of the horizon.', it: 'Usa i segnavia invece dell’orizzonte.' },
    accessibility: { en: 'Camera motion can cause discomfort.', it: 'Il movimento della camera può causare fastidi.' }
  },
  WIDE_LENS: {
    technical: { en: 'Raises the camera field of view from 60° to 110°.', it: 'Porta il campo visivo della camera da 60° a 110°.' },
    gameplay: { en: 'A wider view makes distances harder to judge.', it: 'Una vista più ampia rende le distanze più difficili da valutare.' },
    counter: { en: 'Focus on object size and lane position.', it: 'Concentra l’attenzione su dimensioni e posizione della corsia.' }
  },
  DISCO: {
    technical: { en: 'Animates background and fog colors over time.', it: 'Anima i colori di sfondo e nebbia nel tempo.' },
    gameplay: { en: 'Changes the scene palette without changing collision.', it: 'Cambia la palette della scena senza modificare le collisioni.' },
    counter: { en: 'Keep your eyes on the player and lane geometry.', it: 'Tieni gli occhi sul giocatore e sulla geometria delle corsie.' },
    accessibility: { en: 'Contains changing colors and possible strobe-like effects.', it: 'Contiene colori che cambiano e possibili effetti stroboscopici.' }
  },
  SPEED_DEMON: {
    technical: { en: 'Multiplies speed by 1.2 and score gain by 2.', it: 'Moltiplica la velocità per 1,2 e il guadagno punti per 2.' },
    gameplay: { en: 'Higher risk with a higher score reward.', it: 'Rischio più alto con una ricompensa punti maggiore.' },
    counter: { en: 'Save a defensive skill for dense sections.', it: 'Riserva un’abilità difensiva per le sezioni più dense.' }
  },
  INVERTED_COLORS: {
    technical: { en: 'Applies an invert and hue-rotate CSS filter.', it: 'Applica un filtro CSS invert e hue-rotate.' },
    gameplay: { en: 'Colors flip while shapes and hitboxes remain readable.', it: 'I colori si invertono mentre forme e hitbox restano leggibili.' },
    counter: { en: 'Rely on shapes and positions, not color alone.', it: 'Affidati a forme e posizioni, non solo ai colori.' }
  },
  PIXEL_HELL: {
    technical: { en: 'Sets the renderer pixel ratio to 0.2 and boosts score.', it: 'Imposta il pixel ratio del renderer a 0,2 e aumenta i punti.' },
    gameplay: { en: 'Low resolution hides small details.', it: 'La bassa risoluzione nasconde piccoli dettagli.' },
    counter: { en: 'Look for large silhouettes and lane lines.', it: 'Cerca sagome grandi e linee delle corsie.' },
    accessibility: { en: 'Pixelation can reduce visual clarity.', it: 'La pixelazione può ridurre la chiarezza visiva.' }
  },
  WIRE_FRAME: {
    technical: { en: 'Switches mesh materials to wireframe and boosts score.', it: 'Passa i materiali delle mesh a wireframe e aumenta i punti.' },
    gameplay: { en: 'Outlines remain visible but surfaces disappear.', it: 'I contorni restano visibili ma le superfici spariscono.' },
    counter: { en: 'Track silhouettes and movement rather than fills.', it: 'Segui sagome e movimento invece delle superfici.' }
  },
  AUSTRALIA_MODE: {
    technical: { en: 'Rotates the camera by π and reverses left/right actions.', it: 'Ruota la camera di π e inverte le azioni sinistra/destra.' },
    gameplay: { en: 'The world is upside down and horizontal controls flip.', it: 'Il mondo è capovolto e i controlli orizzontali si invertono.' },
    counter: { en: 'Use the visible orientation and expect reversed input.', it: 'Usa l’orientamento visibile e attenditi a input invertiti.' }
  },
  EARTHQUAKE: {
    technical: { en: 'Adds random camera shake while playing.', it: 'Aggiunge tremolio casuale della camera durante il gioco.' },
    gameplay: { en: 'The view shakes without changing the collision system.', it: 'La vista trema senza modificare il sistema di collisione.' },
    counter: { en: 'Keep your focus on the player and obstacles.', it: 'Mantieni lo sguardo sul giocatore e sugli ostacoli.' },
    accessibility: { en: 'Contains continuous camera shake.', it: 'Contiene tremolio continuo della camera.' }
  }
};
