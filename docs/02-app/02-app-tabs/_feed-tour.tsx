import React from 'react';
import type { TourStep } from '@site/src/components/Tour';

const todo = require('./assets/tour_feed_todo.png').default;
const completed = require('./assets/tour_feed_completed.png').default;

const todoAlt = 'Feed tab with a week view and five scheduled activity cards, none completed';

/* The steps for the Feed page. The list feeds both the tour and the written steps under it. */
export const feedSteps: TourStep[] = [
  {
    title: 'Open the Feed',
    text: <>The Feed lists the activities scheduled for the selected day. Each card shows the scheduled time, the activity name, and an icon.</>,
    image: todo,
    alt: todoAlt,
  },
  {
    title: 'Choose a day',
    text: <>The week view at the top shows the days of the week. Tap a day to see its schedule.</>,
    image: todo,
    alt: todoAlt,
    ring: { x: 0.5, y: 10.5, w: 99, h: 8 },
  },
  {
    title: 'Start an activity',
    text: <>Tap an activity card to begin it. A card responds to taps once its scheduled time arrives.</>,
    image: todo,
    alt: todoAlt,
    ring: { x: 2.5, y: 34.4, w: 94.5, h: 11.2 },
  },
  {
    title: 'Check what is done',
    text: <>A completed activity has an outlined card and a check mark on the timeline. Here four activities are completed and <strong>Breathe</strong> is not.</>,
    image: completed,
    alt: 'Feed tab with four completed activities shown as outlined cards with check marks',
    ring: { x: 2.5, y: 34.4, w: 95.5, h: 48.8 },
  },
];
