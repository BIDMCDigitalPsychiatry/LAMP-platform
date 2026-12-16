import React from 'react';
import type { TourStep } from '@site/src/components/Tour';

const grid = require('./assets/tour_manage_grid.png').default;
const entry = require('./assets/tour_manage_journal_entry.png').default;
const list = require('./assets/tour_manage_journal_list.png').default;
const breathe = require('./assets/tour_manage_breathe.png').default;

const gridAlt = 'Manage tab showing activity cards, including Journal and Breathe';
const entryAlt = 'Journal entry being typed, with a character count, How do you feel today? Good and Bad, and the keyboard open';

/* The steps for the Manage section. The list feeds both the tour and the written steps under it. */
export const manageSteps: TourStep[] = [
  {
    title: 'Open the Manage tab',
    text: <>The Manage tab shows each activity as a card.</>,
    image: grid,
    alt: gridAlt,
  },
  {
    title: 'Open the Journal',
    text: <>Tap <strong>Journal</strong>.</>,
    image: grid,
    alt: gridAlt,
    ring: { x: 3.5, y: 14, w: 45, h: 23.2 },
  },
  {
    title: 'Write an entry',
    text: <>Type your entry. The count under the text shows how many of the 800 characters are used.</>,
    image: entry,
    alt: entryAlt,
    ring: { x: 6, y: 5.5, w: 89, h: 37 },
  },
  {
    title: 'Say how you feel',
    text: <>Under <strong>How do you feel today?</strong>, tap <strong>Good</strong> or <strong>Bad</strong>.</>,
    image: entry,
    alt: entryAlt,
    ring: { x: 29, y: 43.6, w: 43, h: 11.6 },
  },
  {
    title: 'Save the entry',
    text: <>Tap the check mark above the keyboard to close the keyboard. Then tap <strong>Submit</strong>. An entry that is not submitted is lost.</>,
    image: entry,
    alt: entryAlt,
    ring: { x: 84, y: 52, w: 11.5, h: 5.6 },
  },
  {
    title: 'Read past entries',
    text: <>Past entries are viewable in the Portal tab, each with its date and time. The week view at the top marks the days that have an entry.</>,
    image: list,
    alt: 'Journal screen listing four past entries with dates and times under a week view',
    ring: { x: 1.5, y: 14.5, w: 97, h: 7.5 },
  },
  {
    title: 'Open Breathe',
    text: <>On the Manage tab, tap <strong>Breathe</strong>.</>,
    image: grid,
    alt: gridAlt,
    ring: { x: 51.5, y: 14, w: 45, h: 23.2 },
  },
  {
    title: 'Start the exercise',
    text: <>Get comfortable. When you are ready, tap <strong>Start</strong>.</>,
    image: breathe,
    alt: 'Breathe screen reading Get ready, with a Start button',
    ring: { x: 24.2, y: 66.5, w: 51.6, h: 8 },
  },
];
