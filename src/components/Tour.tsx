import React, { useState } from 'react';
import styles from './Tour.module.css';

/**
 * A guided tour over real screenshots, in the style of the Community Hub tour:
 * one part of the screen is ringed, and a card explains it.
 *
 * A page defines its steps once and passes them to both <Tour> (the interactive
 * version at the top of the page) and <TourTranscript> (the same steps written
 * out with screenshots), so the two cannot drift apart.
 */
export interface TourStep {
  /** Short heading for the step. */
  title: string;
  /** The explanation. */
  text: React.ReactNode;
  /** Screenshot URL, e.g. require('./assets/example.png').default */
  image: string;
  /** Describes the screenshot for screen readers. */
  alt: string;
  /** Part of the screenshot to ring, in percent of the image: left, top, width, height. */
  ring?: { x: number; y: number; w: number; h: number };
}

export function Tour({ name, steps, phone = true }: { name: string; steps: TourStep[]; phone?: boolean }) {
  const [index, setIndex] = useState(0);
  const step = steps[index];
  const first = index === 0;
  const last = index === steps.length - 1;

  // Wide dashboard screenshots are shown smaller than life size, so the view moves in on the ringed part.
  const [wide, setWide] = useState(false);
  let stage: React.CSSProperties | undefined;
  if (!phone && wide && step.ring) {
    const r = step.ring;
    const z = Math.max(1, Math.min(1.5, 60 / r.w, 85 / r.h));
    const clamp = (v: number) => Math.min(0, Math.max(100 - 100 * z, v));
    const tx = clamp(50 - (r.x + r.w / 2) * z);
    const ty = clamp(50 - (r.y + r.h / 2) * z);
    stage = { transform: `translate(${tx}%, ${ty}%) scale(${z})` };
  }

  return (
    <div className={`${styles.tour} ${phone ? '' : styles.tourScreen}`} role="group" aria-label={`${name} tour`}>
      <div className={phone ? styles.phone : styles.screen}>
        <div className={styles.stage} style={stage}>
          <img
            key={step.image}
            src={step.image}
            alt={step.alt}
            className={styles.image}
            ref={(el) => {
              if (el && el.complete && el.naturalWidth) setWide(el.naturalWidth >= 1200);
            }}
            onLoad={(e) => setWide(e.currentTarget.naturalWidth >= 1200)}
          />
          {step.ring && (
            <span
              className={styles.ring}
              style={{ left: `${step.ring.x}%`, top: `${step.ring.y}%`, width: `${step.ring.w}%`, height: `${step.ring.h}%` }}
              aria-hidden="true"
            />
          )}
        </div>
      </div>

      <div className={styles.card}>
        <div className={styles.counter} aria-live="polite">
          {name}, {index + 1} of {steps.length}
        </div>
        <h3 className={styles.title}>{step.title}</h3>
        <div className={styles.text}>{step.text}</div>
        <div className={styles.bar}>
          {!first && (
            <button type="button" className={styles.ghost} onClick={() => setIndex(index - 1)}>
              Back
            </button>
          )}
          <button type="button" className={styles.button} onClick={() => setIndex(last ? 0 : index + 1)}>
            {last ? 'Start over' : first ? 'Start' : 'Next'}
          </button>
        </div>
      </div>
    </div>
  );
}

/** The same steps written out in order. A screenshot is shown whenever it changes. */
export function TourTranscript({ steps, phone = true }: { steps: TourStep[]; phone?: boolean }) {
  return (
    <ol className={styles.transcript}>
      {steps.map((step, i) => {
        const showImage = i === 0 || steps[i - 1].image !== step.image;
        return (
          <li key={i} className={styles.transcriptStep}>
            <div className={styles.transcriptText}>
              <strong>{step.title}.</strong> {step.text}
            </div>
            {showImage && <img src={step.image} alt={step.alt} className={phone ? styles.transcriptPhone : styles.transcriptScreen} />}
          </li>
        );
      })}
    </ol>
  );
}
