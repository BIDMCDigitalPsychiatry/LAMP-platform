import React from 'react';
import type { TourStep } from '@site/src/components/Tour';

const picker = require('./assets/app_org_picker.png').default;
const otherServer = require('./assets/app_org_other_server.png').default;
const serverAddress = require('./assets/app_server_address.png').default;
const form = require('./assets/app_sign_in_form.png').default;
const languages = require('./assets/app_language_list.png').default;
const filled = require('./assets/app_sign_in_filled.png').default;

const pickerAlt = 'First screen: select your organization or study to continue';
const formAlt = 'Sign-in form showing the server, language, username, and password';

/* The steps for the Signing In page, one list per path. Each list feeds both
   the tour and the written steps under it. */

/* Shared by both paths: everything after the server has been chosen. */
const formSteps: TourStep[] = [
  {
    title: 'Check the server',
    text: <>The sign-in form shows the server you chose. Tap <strong>Change</strong> to go back and choose a different one.</>,
    image: form,
    alt: formAlt,
    ring: { x: 7, y: 35.6, w: 86, h: 7.6 },
  },
  {
    title: 'Choose a language',
    text: <>The language is set before signing in. Tabs, built-in labels, and system text are shown in the language chosen here.</>,
    image: form,
    alt: formAlt,
    ring: { x: 7, y: 43.2, w: 86, h: 8.5 },
  },
  {
    title: 'Supported languages',
    text: <>mindLAMP supports 10 languages: English, Spanish, French, Hindi, German, Italian, Korean, Danish, Chinese (Simplified), and Chinese (Traditional).</>,
    image: languages,
    alt: 'Language list showing the supported languages',
    ring: { x: 1, y: 31.2, w: 98, h: 62.8 },
  },
  {
    title: 'Enter your username and password',
    text: (
      <>
        Enter the username and password your study team gave you. The username is not case-sensitive. The password
        is. Tap the eye icon to check what you typed.
      </>
    ),
    image: filled,
    alt: 'Sign-in form with a username and password entered',
    ring: { x: 7, y: 52.3, w: 86, h: 17.7 },
  },
  {
    title: 'Log in',
    text: <>Tap <strong>Login</strong>. On a phone, the app stays signed in afterward and continues collecting data in the background.</>,
    image: filled,
    alt: 'Sign-in form with a username and password entered',
    ring: { x: 22, y: 72.7, w: 56, h: 7.6 },
  },
];

export const bidmcSteps: TourStep[] = [
  {
    title: 'Open mindLAMP',
    text: <>Open the mindLAMP app. The first screen asks you to select your organization or study.</>,
    image: picker,
    alt: pickerAlt,
  },
  {
    title: 'Choose mindLAMP',
    text: <>Tap <strong>mindLAMP</strong>, listed under Beth Israel Deaconess Medical Center.</>,
    image: picker,
    alt: pickerAlt,
    ring: { x: 7, y: 34.3, w: 86, h: 12.6 },
  },
  ...formSteps,
];

export const selfHostedSteps: TourStep[] = [
  {
    title: 'Open mindLAMP',
    text: <>Open the mindLAMP app. The first screen lists organizations and studies. If yours is listed, tap it and continue from the sign-in form.</>,
    image: picker,
    alt: pickerAlt,
  },
  {
    title: 'Tap "Connect to a different server"',
    text: <>If your organization is not listed, scroll to the bottom and tap <strong>Connect to a different server</strong>.</>,
    image: otherServer,
    alt: 'Bottom of the list, showing the Connect to a different server link',
    ring: { x: 20, y: 86.4, w: 60, h: 6.0 },
  },
  {
    title: 'Enter the server address',
    text: <>Type the server address your study team gave you, then tap <strong>Connect</strong>.</>,
    image: serverAddress,
    alt: 'Server Address field with a Connect button',
    ring: { x: 7, y: 74.9, w: 86, h: 15.8 },
  },
  ...formSteps,
];
