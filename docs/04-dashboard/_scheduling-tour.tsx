import React from 'react';
import type { TourStep } from '@site/src/components/Tour';

const calendar = require('./assets/tour_sched_calendar.png').default;
const dialog = require('./assets/tour_sched_dialog.png').default;
const newRow = require('./assets/tour_sched_new_row.png').default;
const date = require('./assets/tour_sched_date.png').default;
const time = require('./assets/tour_sched_time.png').default;
const repeat = require('./assets/tour_sched_repeat.png').default;
const notifEmpty = require('./assets/tour_sched_notif_empty.png').default;
const notifFilled = require('./assets/tour_sched_notif_filled.png').default;
const saved = require('./assets/tour_sched_saved.png').default;
const two = require('./assets/tour_sched_two.png').default;

const notifFilledAlt = 'Schedule entry with a date, a time, Every day, and a notification message typed in';

/* The steps for the Scheduling page. The list feeds both the tour and the
   written steps under it. */
export const scheduleSteps: TourStep[] = [
  {
    title: 'Click the calendar icon',
    text: <>In the <strong>Activities</strong> tab, click the calendar icon on the activity you want to schedule.</>,
    image: calendar,
    alt: 'Activities tab with a Schedule activity tooltip on the calendar icon of the first card',
    ring: { x: 44.5, y: 25.4, w: 8.5, h: 17.7 },
  },
  {
    title: 'Click + Add',
    text: <>The schedule opens. An activity with no schedule has an empty list. Click <strong>+ Add</strong>.</>,
    image: dialog,
    alt: 'Empty schedule with an Add button and the columns Start date, Time, Repeat Interval, Custom Times, and Actions',
    ring: { x: 6.0, y: 27.5, w: 10.5, h: 24.8 },
  },
  {
    title: 'A new entry',
    text: (
      <>
        A new row appears. <strong>Start date</strong>, <strong>Time</strong>, and <strong>Repeat Interval</strong> are
        required.
      </>
    ),
    image: newRow,
    alt: 'New schedule row with empty Start date, Time, and Repeat Interval fields outlined in red',
    ring: { x: 6.9, y: 45.1, w: 55.2, h: 36.4 },
  },
  {
    title: 'Set the start date',
    text: <>Click the calendar icon in <strong>Start date</strong> and choose the day the schedule begins.</>,
    image: date,
    alt: 'Date picker open under the Start date field',
    ring: { x: 3.5, y: 32.5, w: 28.9, h: 65.8 },
  },
  {
    title: 'Set the time',
    text: <>Click the icon in <strong>Time</strong> and choose the time of day the activity is delivered.</>,
    image: time,
    alt: 'Time picker open under the Time field, showing 09:00 AM',
    ring: { x: 16.5, y: 32.5, w: 30.6, h: 65.8 },
  },
  {
    title: 'Choose a repeat interval',
    text: (
      <>
        Open <strong>Repeat Interval</strong> and choose how often the activity repeats. <strong>Do not repeat</strong>{' '}
        delivers it once.
      </>
    ),
    image: repeat,
    alt: 'Repeat Interval list, from Every hour to Do not repeat',
    ring: { x: 44.3, y: 20.0, w: 32.8, h: 78.3 },
  },
  {
    title: 'Open Notification Text',
    text: <>The <strong>Notification Text</strong> box opens below the row. Once an entry has a notification, a bell icon under <strong>Actions</strong> opens the box again.</>,
    image: notifEmpty,
    alt: 'Schedule entry with an empty Notification Text box below the row',
    ring: { x: 6.9, y: 55.9, w: 75.2, h: 31.9 },
  },
  {
    title: 'Type the notification text',
    text: <>Type the message for the notification, up to 250 characters.</>,
    image: notifFilled,
    alt: notifFilledAlt,
    ring: { x: 6.9, y: 55.9, w: 75.2, h: 31.9 },
  },
  {
    title: 'Save the entry',
    text: <>Click the check mark to the right of the <strong>Notification Text</strong> box to save the entry.</>,
    image: notifFilled,
    alt: notifFilledAlt,
    ring: { x: 83.1, y: 69.0, w: 5.1, h: 11.2 },
  },
  {
    title: 'The saved entry',
    text: <>The entry is listed in the schedule. Use the pencil to edit it or the trash can to delete it.</>,
    image: saved,
    alt: 'Schedule with one saved entry: December 14, 2026, 9:00 AM, daily',
    ring: { x: 6.0, y: 61.7, w: 80.5, h: 19.5 },
  },
  {
    title: 'Add another entry',
    text: <>To deliver the activity at another time, click <strong>+ Add</strong> again. Each entry has its own row.</>,
    image: two,
    alt: 'Schedule with two saved entries, one daily at 9:00 AM and one weekly at 9:00 PM',
    ring: { x: 5.7, y: 17.5, w: 11.0, h: 16.5 },
  },
];
