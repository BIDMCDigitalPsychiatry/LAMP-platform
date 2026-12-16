import React from 'react';
import type { TourStep } from '@site/src/components/Tour';

const grid = require('./assets/tour_assess_grid.png').default;
const launch = require('./assets/tour_assess_launch.png').default;
const question = require('./assets/tour_assess_question.png').default;
const answer = require('./assets/tour_assess_answer.png').default;
const streak = require('./assets/tour_streak.png').default;

const gridAlt = 'Assess tab showing six activity cards';
const answerAlt = 'Question 1 of 7 with the answer Several days selected and a Next button';

/* The steps for the Assess section. The list feeds both the tour and the written steps under it. */
export const assessSteps: TourStep[] = [
  {
    title: 'Open the Assess tab',
    text: <>The Assess tab shows each activity as a card.</>,
    image: grid,
    alt: gridAlt,
  },
  {
    title: 'Choose an activity',
    text: <>Tap an activity card to open it. This example uses the <strong>Weekly Anxiety GAD7</strong> survey.</>,
    image: grid,
    alt: gridAlt,
    ring: { x: 51.5, y: 14, w: 45, h: 23.2 },
  },
  {
    title: 'Start the survey',
    text: <>A card shows the number of questions and a short description. Tap <strong>Start Survey</strong>.</>,
    image: launch,
    alt: 'Card for Weekly Anxiety GAD7 showing 7 questions and a Start Survey button',
    ring: { x: 24.2, y: 62.8, w: 51.6, h: 7.4 },
  },
  {
    title: 'Read the question',
    text: <>The survey shows one question at a time. The line above the question shows your place in the survey, here <strong>Question 1 of 7</strong>.</>,
    image: question,
    alt: 'Question 1 of 7 with four answer choices, none selected',
    ring: { x: 31, y: 8.8, w: 38, h: 4.8 },
  },
  {
    title: 'Choose an answer',
    text: <>Tap an answer to select it.</>,
    image: answer,
    alt: answerAlt,
    ring: { x: 9, y: 26.5, w: 60, h: 39.5 },
  },
  {
    title: 'Go to the next question',
    text: <>Tap <strong>Next</strong>. Answer the remaining questions the same way.</>,
    image: answer,
    alt: answerAlt,
    ring: { x: 28.5, y: 79.3, w: 43, h: 8.4 },
  },
  {
    title: 'Finish',
    text: <>If the study has the streak pop-up turned on for the survey, a pop-up shows the current streak in days after it is submitted. Tap the <strong>X</strong> to close it.</>,
    image: streak,
    alt: 'Pop-up reading: Nice work! You\'re on a streak, keep it going. 9 days',
    ring: { x: 80, y: 17, w: 8.5, h: 4.5 },
  },
];
