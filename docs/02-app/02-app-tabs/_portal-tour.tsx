import React from 'react';
import type { TourStep } from '@site/src/components/Tour';

const activity = require('./assets/tour_portal_activity.png').default;
const datePicker = require('./assets/tour_portal_date_picker.png').default;
const activityPicker = require('./assets/tour_portal_activity_picker.png').default;
const summary = require('./assets/tour_portal_survey_summary.png').default;
const point = require('./assets/tour_portal_survey_point.png').default;
const questions = require('./assets/tour_portal_survey_questions.png').default;

const activityAlt = 'Portal tab showing a date range and activity cards with counts and how long ago data was collected';
const summaryAlt = 'Weekly Anxiety GAD7 summary with a line chart of the score over time';

/* The steps for the Activity section of the Portal page. The list feeds both the tour and the written steps under it. */
export const portalSteps: TourStep[] = [
  {
    title: 'Open the Portal',
    text: <>The Activity section shows a card for each activity that has data.</>,
    image: activity,
    alt: activityAlt,
  },
  {
    title: 'Read a card',
    text: <>Each card shows the activity name, the number of data points, and how long ago the most recent data was collected.</>,
    image: activity,
    alt: activityAlt,
    ring: { x: 3.5, y: 33.6, w: 93, h: 12.6 },
  },
  {
    title: 'Set the date range',
    text: <>The two dates at the top set the range of data shown. Tap either date to open a calendar.</>,
    image: activity,
    alt: activityAlt,
    ring: { x: 3, y: 26.4, w: 93.5, h: 6.3 },
  },
  {
    title: 'Pick a date',
    text: <>Select a new start or end date in the calendar.</>,
    image: datePicker,
    alt: 'Calendar open over the Portal, showing September 2026 with the 14th selected',
    ring: { x: 3.7, y: 31.8, w: 78, h: 51.2 },
  },
  {
    title: 'Open the activity picker',
    text: <>Tap the <strong>+</strong> button next to <strong>Activity</strong>.</>,
    image: activity,
    alt: activityAlt,
    ring: { x: 19.5, y: 21.3, w: 8, h: 4.4 },
  },
  {
    title: 'Choose which activities appear',
    text: <>The picker lists each activity with its number of data points. Select or deselect activities, then tap <strong>Done</strong>.</>,
    image: activityPicker,
    alt: 'Activity data picker listing six activities, each with a count, and a Done button',
    ring: { x: 14.5, y: 40.2, w: 71, h: 29.5 },
  },
  {
    title: 'Open an activity',
    text: <>Tap an activity card to see more detail. This example uses <strong>Weekly Anxiety GAD7</strong>.</>,
    image: activity,
    alt: activityAlt,
    ring: { x: 3.5, y: 47.5, w: 93, h: 12.6 },
  },
  {
    title: 'Read the summary chart',
    text: <>For a survey, the detail view shows a chart of the overall score over time.</>,
    image: summary,
    alt: summaryAlt,
    ring: { x: 0.5, y: 44, w: 99, h: 49 },
  },
  {
    title: 'Check a point',
    text: <>Tap a point on the chart to see its date and score.</>,
    image: point,
    alt: 'Summary chart with a label showing the date and score of one point',
    ring: { x: 18, y: 67.3, w: 42.5, h: 8.2 },
  },
  {
    title: 'Open the question view',
    text: <>Tap the grid icon to the left of the survey name.</>,
    image: summary,
    alt: summaryAlt,
    ring: { x: 5.5, y: 29.8, w: 8.5, h: 4.5 },
  },
  {
    title: 'Compare answers by question',
    text: <>A table lists each question with the answer given on each date. A chart under each question shows its answers over time.</>,
    image: questions,
    alt: 'Table listing each question of the survey with the answer given on three dates and a chart under each question',
  },
];
