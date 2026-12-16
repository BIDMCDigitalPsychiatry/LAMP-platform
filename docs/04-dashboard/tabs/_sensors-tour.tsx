import React from 'react';
import type { TourStep } from '@site/src/components/Tour';

const overview = require('../assets/tour_sens_overview.png').default;
const dialog = require('../assets/tour_sens_dialog.png').default;
const groups = require('../assets/tour_sens_groups.png').default;
const specs = require('../assets/tour_sens_specs.png').default;
const filled = require('../assets/tour_sens_filled.png').default;
const created = require('../assets/tour_sens_created_gps.png').default;

const filledAlt = 'Add Sensor dialog with a group, a name, and a sensor spec filled in, and the Add button available';
const dialogAlt = 'Add Sensor dialog with Group, Name, and Sensor spec fields and an Add button';

/* The steps for the Sensors Tab page. The list feeds both the tour and the
   written steps under it. */
export const addSensorSteps: TourStep[] = [
  {
    title: 'Click + Add',
    text: <>In the <strong>Sensors</strong> tab, click <strong>+ Add</strong>.</>,
    image: overview,
    alt: 'Sensors tab with one sensor card, a search bar, and an Add button',
    ring: { x: 83.9, y: 12.7, w: 7.3, h: 7.3 },
  },
  {
    title: 'The Add Sensor dialog',
    text: (
      <>
        <strong>Add Sensor</strong> has three fields: <strong>Group</strong>, <strong>Name</strong>,
        and <strong>Sensor spec</strong>. All three are required.
      </>
    ),
    image: dialog,
    alt: dialogAlt,
  },
  {
    title: 'Choose a group',
    text: <>Open <strong>Group</strong> and choose the group the sensor is added to.</>,
    image: groups,
    alt: 'Add Sensor dialog with the Group list open, showing two groups',
    ring: { x: 14.9, y: 22.0, w: 70.2, h: 16.3 },
  },
  {
    title: 'Name the sensor',
    text: (
      <>
        Type a name in <strong>Name</strong>, for example "GPS" or "Accelerometer".
      </>
    ),
    image: filled,
    alt: filledAlt,
    ring: { x: 9.5, y: 38.5, w: 81, h: 13 },
  },
  {
    title: 'Choose the sensor spec',
    text: <>Open <strong>Sensor spec</strong> and choose the sensor type from the list.</>,
    image: specs,
    alt: 'Sensor spec list open, showing the available sensor types',
    ring: { x: 14.9, y: 5.1, w: 70.2, h: 94.7 },
  },
  {
    title: 'Click Add',
    text: <>Click <strong>Add</strong>. The button is unavailable until all three fields are filled.</>,
    image: filled,
    alt: filledAlt,
    ring: { x: 32.5, y: 77.3, w: 35, h: 12.5 },
  },
  {
    title: 'The new sensor',
    text: <>A green message confirms the sensor was created. Its card shows the name, the sensor type, and the group.</>,
    image: created,
    alt: 'Sensors tab with a new GPS sensor card and a message: Successfully created a sensor',
    ring: { x: 14.3, y: 21.5, w: 35.7, h: 16.8 },
  },
];
