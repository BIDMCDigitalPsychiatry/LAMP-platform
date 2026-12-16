import React from 'react';
import type { TourStep } from '@site/src/components/Tour';

const grid = require('./assets/tour_learn_grid.png').default;
const launch = require('./assets/tour_learn_launch.png').default;
const sections = require('./assets/tour_learn_sections.png').default;
const diagram = require('./assets/tour_learn_section_diagram.png').default;
const traps = require('./assets/tour_learn_section_traps.png').default;
const launchVideo = require('./assets/tour_learn_launch_video.png').default;
const video = require('./assets/tour_learn_video.png').default;

const gridAlt = 'Learn tab showing three tip cards';
const trapsAlt = 'Section titled Thinking traps with expandable items, a Was this helpful today? rating, and a Mark Complete button';

/* The steps for the Learn section. The list feeds both the tour and the written steps under it. */
export const learnSteps: TourStep[] = [
  {
    title: 'Open the Learn tab',
    text: <>The Learn tab shows each tip as a card.</>,
    image: grid,
    alt: gridAlt,
  },
  {
    title: 'Choose a tip',
    text: <>Tap a tip card to open it.</>,
    image: grid,
    alt: gridAlt,
    ring: { x: 3.5, y: 14, w: 45, h: 23.2 },
  },
  {
    title: 'Begin the tip',
    text: <>A card shows the name of the tip and a short description. Tap <strong>Begin</strong>.</>,
    image: launch,
    alt: 'Card for the tip Understanding Thinking Traps with a description and a Begin button',
    ring: { x: 23.7, y: 64.4, w: 52.6, h: 7.2 },
  },
  {
    title: 'Choose a section',
    text: <>This tip has two sections. Tap a section to read it.</>,
    image: sections,
    alt: 'List of two sections: How thoughts, feelings, and behaviors connect, and Thinking traps',
    ring: { x: 3.5, y: 6.3, w: 93, h: 24.3 },
  },
  {
    title: 'Read the section',
    text: <>A section can include text and images. Tap the back arrow to return to the list of sections.</>,
    image: diagram,
    alt: 'Section titled How thoughts, feelings, and behaviors connect, with text and a diagram',
    ring: { x: 4, y: 0.8, w: 9.5, h: 4.4 },
  },
  {
    title: 'Expand an item',
    text: <>Open the next section. Some sections have items that expand. Tap an item to read more.</>,
    image: traps,
    alt: trapsAlt,
    ring: { x: 4.5, y: 41, w: 90, h: 24.3 },
  },
  {
    title: 'Mark the section complete',
    text: <>Under <strong>Was this helpful today?</strong>, tap <strong>Yes</strong> or <strong>No</strong>. Then tap <strong>Mark Complete</strong>.</>,
    image: traps,
    alt: trapsAlt,
    ring: { x: 22, y: 70.3, w: 56, h: 23 },
  },
  {
    title: 'Open a tip with a video',
    text: <>Other tips open the same way. Tap <strong>Begin</strong>.</>,
    image: launchVideo,
    alt: 'Card for the tip Grounding Exercise with a description and a Begin button',
    ring: { x: 23.7, y: 63.2, w: 52.6, h: 7.2 },
  },
  {
    title: 'Watch the video',
    text: <>This tip has an embedded video. Tap the play button to watch it.</>,
    image: video,
    alt: 'Tip titled Grounding exercise: 5-4-3-2-1 with text and an embedded video',
    ring: { x: 4.5, y: 42.6, w: 91, h: 45.4 },
  },
];
