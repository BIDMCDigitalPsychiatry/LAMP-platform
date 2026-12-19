import React, {useMemo, useState} from 'react';
import Link from '@docusaurus/Link';
import styles from './CognitiveGames.module.css';

/**
 * Cognitive games catalog and per-game summary.
 *
 * Both components read src/data/cognitive-games.json, so the overview page and
 * the box at the top of each game page always state the same facts.
 */

type StudyRole = 'measure' | 'collected' | 'training' | 'feedback' | 'planned' | 'related';

interface Study {
  cite: string;
  url: string;
  group: string;
  sample: string;
  note: string;
  role: StudyRole;
}

interface Game {
  slug: string;
  name: string;
  spec: string;
  basedOn?: string;
  searchTerms?: string[];
  domains: string[];
  /** Which papers each domain label rests on. Kept for editors; not shown on the site. */
  domainSource?: string;
  does?: string;
  measures: string;
  output: string;
  length?: string;
  needs?: string[];
  cortex: 'yes' | 'raw' | 'none';
  playable: boolean;
  similar?: string[];
  added: 'established' | '2026';
  detail: 'full' | 'basic';
  studies?: Study[];
}

interface Domain {
  id: string;
  label: string;
  plain: string;
}

interface GamesData {
  studiesReviewedThrough: string;
  domains: Domain[];
  games: Game[];
}

// eslint-disable-next-line @typescript-eslint/no-var-requires
const data: GamesData = require('@site/src/data/cognitive-games.json');

const BASE = '/activities/reference/';
const domainById = new Map(data.domains.map((d) => [d.id, d]));
const gameBySlug = new Map(data.games.map((g) => [g.slug, g]));

const measureStudies = (g: Game) => (g.studies ?? []).filter((s) => s.role === 'measure');
const populationsOf = (g: Game) => [...new Set(measureStudies(g).map((s) => s.group))];

function toggle<T>(set: Set<T>, value: T): Set<T> {
  const next = new Set(set);
  if (next.has(value)) next.delete(value);
  else next.add(value);
  return next;
}

function EvidenceLine({game}: {game: Game}) {
  if ((game.studies ?? []).length === 0) return null;
  const populations = populationsOf(game).map(lowerUnlessName);
  return (
    <p className={styles.evidence}>
      <Link to={`${BASE}${game.slug}#published-studies`}>Published studies</Link>
      {populations.length > 0 && `: ${populations.join(', ')}`}
    </p>
  );
}

/** Filterable catalog of every cognitive game. Used on the Cognitive Games overview. */
export function GamesCatalog(): JSX.Element {
  const [query, setQuery] = useState('');
  const [domains, setDomains] = useState<Set<string>>(new Set());
  const [populations, setPopulations] = useState<Set<string>>(new Set());

  const allPopulations = useMemo(
    () => [...new Set(data.games.flatMap(populationsOf))].sort(),
    [],
  );

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return data.games.filter((g) => {
      if (domains.size > 0 && !g.domains.some((d) => domains.has(d))) return false;
      if (populations.size > 0 && !populationsOf(g).some((p) => populations.has(p))) return false;
      if (!q) return true;
      const haystack = [
        g.name,
        g.basedOn,
        ...(g.searchTerms ?? []),
        g.measures,
        g.output,
        g.does,
        ...g.domains.map((d) => domainById.get(d)?.label),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, domains, populations]);

  const filtered = query !== '' || domains.size > 0 || populations.size > 0;
  const reset = () => {
    setQuery('');
    setDomains(new Set());
    setPopulations(new Set());
  };

  return (
    <div className={styles.catalog}>
      <div className={styles.filters}>
        <input
          type="search"
          className={styles.search}
          placeholder="Search games or classic tests (e.g., Trail Making, BART)"
          aria-label="Search cognitive games"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <fieldset className={styles.group}>
          <legend>What do you want to measure?</legend>
          <div className={styles.domainGrid}>
            {data.domains.map((d) => (
              <button
                key={d.id}
                type="button"
                aria-pressed={domains.has(d.id)}
                className={`${styles.domainBtn} ${domains.has(d.id) ? styles.on : ''}`}
                onClick={() => setDomains(toggle(domains, d.id))}
              >
                <span className={styles.domainLabel}>{d.label}</span>
                <span className={styles.domainPlain}>{d.plain}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className={styles.group}>
          <legend>Studied with mindLAMP in</legend>
          <div className={styles.chips}>
            {allPopulations.map((p) => (
              <button
                key={p}
                type="button"
                aria-pressed={populations.has(p)}
                className={`${styles.chip} ${populations.has(p) ? styles.on : ''}`}
                onClick={() => setPopulations(toggle(populations, p))}
              >
                {p}
              </button>
            ))}
          </div>
        </fieldset>

        <p className={styles.count} aria-live="polite">
          Showing {shown.length} of {data.games.length} games
          {filtered && (
            <button type="button" className={styles.reset} onClick={reset}>
              Clear filters
            </button>
          )}
        </p>
      </div>

      <div className={styles.grid}>
        {shown.map((g) => (
          <article key={g.slug} id={g.slug} className={styles.card}>
            <header className={styles.cardHead}>
              <h3 className={styles.cardTitle}>
                <Link to={`${BASE}${g.slug}`}>{g.name}</Link>
              </h3>
              {g.added === '2026' && <span className={styles.newPill}>New in 2026</span>}
            </header>
            {g.basedOn && <p className={styles.basedOn}>Based on: {g.basedOn}</p>}
            {g.does && <p className={styles.does}>The participant {lowerFirst(g.does)}</p>}

            {g.domains.length > 0 && (
              <div className={styles.tags}>
                {g.domains.map((d) => (
                  <span key={d} className={styles.tag}>
                    {domainById.get(d)?.label ?? d}
                  </span>
                ))}
              </div>
            )}

            <dl className={styles.facts}>
              <dt>Measures</dt>
              <dd>{g.measures}</dd>
              <dt>Main output</dt>
              <dd>{g.output}</dd>
              {g.length && (
                <>
                  <dt>Length</dt>
                  <dd>{g.length}</dd>
                </>
              )}
              {g.needs && g.needs.length > 0 && (
                <>
                  <dt>Needs</dt>
                  <dd>{g.needs.join(' ')}</dd>
                </>
              )}
            </dl>

            <EvidenceLine game={g} />

            <p className={styles.cardLinks}>
              <Link to={`${BASE}${g.slug}`}>Details and data</Link>
              {g.playable && (
                <>
                  {' · '}
                  <Link to={`${BASE}${g.slug}#try-it`}>Try it in the browser</Link>
                </>
              )}
            </p>
          </article>
        ))}
      </div>

      {shown.length === 0 && (
        <div className={styles.empty}>
          <p>No games match these filters.</p>
          <button type="button" className={styles.reset} onClick={reset}>
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}

/** Lower-case a population label for mid-sentence use, keeping names such as Parkinson's capitalized. */
function lowerUnlessName(text: string): string {
  return /^(Parkinson|Alzheimer)/.test(text) ? text : lowerFirst(text);
}

function lowerFirst(text: string): string {
  return text.charAt(0).toLowerCase() + text.slice(1);
}

/** Year a citation such as "Liu et al., 2019" was published, for ordering the list of papers. */
const yearOf = (s: Study): number => Number((s.cite.match(/\b(19|20)\d{2}\b/) ?? ['0'])[0]);

function gameFor(slug: string, component: string): Game {
  const game = gameBySlug.get(slug);
  if (!game) {
    throw new Error(`${component}: no game with slug "${slug}" in src/data/cognitive-games.json`);
  }
  return game;
}

/** A game's cognitive domains as inline text, for the "Cognitive domain" line on its page. */
export function GameDomains({slug}: {slug: string}): JSX.Element {
  const game = gameFor(slug, 'GameDomains');
  return <>{game.domains.map((d) => domainById.get(d)?.label ?? d).join(', ')}</>;
}

/** A game's published papers, oldest first, for the "Published studies" section of its page. */
export function GameStudies({slug}: {slug: string}): JSX.Element | null {
  const studies = gameFor(slug, 'GameStudies').studies ?? [];
  if (studies.length === 0) return null;
  return (
    <ul>
      {[...studies]
        .sort((a, b) => yearOf(a) - yearOf(b))
        .map((s) => (
          <li key={s.cite + s.note}>
            <a href={s.url} target="_blank" rel="noopener noreferrer">
              {s.cite}
            </a>
            {': '}
            {s.sample}. {s.note}
          </li>
        ))}
    </ul>
  );
}
