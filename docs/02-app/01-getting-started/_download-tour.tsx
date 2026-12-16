import React from 'react';
import type { TourStep } from '@site/src/components/Tour';

const store = require('./assets/app_store.PNG').default;
const picker = require('./assets/app_org_picker.png').default;
const form = require('./assets/app_sign_in_form.png').default;
const location = require('./assets/app_location_prompt.png').default;
const health = require('./assets/app_health_access.png').default;
const healthAmount = require('./assets/app_health_share_amount.png').default;
const researchPrompt = require('./assets/app_popup_research.PNG').default;
const researchSetting = require('./assets/app_setting_research.PNG').default;
const battery = require('./assets/app_setting_battery.PNG').default;
const settings = require('./assets/app_setting_all.PNG').default;

/* Setup steps for iPhone. The list feeds both the tour and the written steps. */
export const iosSteps: TourStep[] = [
  {
    title: 'Download the app',
    text: (
      <>
        Download <a href="https://apps.apple.com/us/app/mindlamp/id1495947054">mindLAMP 2 from the App Store</a> and
        open it.
      </>
    ),
    image: store,
    ring: { x: 38, y: 20.3, w: 22, h: 5.2 },
    alt: 'mindLAMP 2 in the App Store',
  },
  {
    title: 'Choose your organization or study',
    text: <>Tap your organization or study on the first screen. See <a href="sign-in">Signing In</a> if yours is not listed.</>,
    image: picker,
    ring: { x: 9, y: 34.3, w: 81, h: 12.8 },
    alt: 'First screen: select your organization or study',
  },
  {
    title: 'Sign in',
    text: <>Enter the username and password from your study team and tap <strong>Login</strong>.</>,
    image: form,
    ring: { x: 22.5, y: 72.8, w: 53, h: 7.4 },
    alt: 'Sign-in form',
  },
  {
    title: 'Allow location',
    text: (
      <>
        The app asks for the permissions your study needs. Allow each one. For location, tap{' '}
        <strong>Allow While Using App</strong>. The prompt does not offer "Always", so that is set in Settings in the
        last step.
      </>
    ),
    image: location,
    ring: { x: 13, y: 68.8, w: 74, h: 7 },
    alt: "Location prompt with Allow Once, Allow While Using App, and Don't Allow",
  },
  {
    title: 'Allow Apple Health',
    text: <>On the Health Access screen, turn on every data type listed, or tap <strong>Select All</strong>. Then tap <strong>Allow</strong>.</>,
    image: health,
    ring: { x: 4.5, y: 40.8, w: 91, h: 7.4 },
    alt: 'Health Access screen listing the data types the study uses',
  },
  {
    title: 'Choose how much Health data to share',
    text: (
      <>
        Choose either sharing option and tap <strong>Allow</strong>. Do not choose <strong>Don't Allow</strong>, which
        turns off Health data collection.
      </>
    ),
    image: healthAmount,
    ring: { x: 4.5, y: 43, w: 91, h: 28 },
    alt: 'How much data would you like to share: Past 30 Days and Future Data, or All Recorded Data and Future Data',
  },
  {
    title: 'Open the research sensor setting',
    text: <>When the "Research Sensor & Usage Data Permission Required" prompt appears, tap <strong>Settings</strong>.</>,
    image: researchPrompt,
    ring: { x: 51, y: 55.8, w: 33, h: 5.6 },
    alt: 'Research Sensor & Usage Data permission prompt',
  },
  {
    title: 'Enable Sensor & Usage Data Collection',
    text: <>In Settings &gt; Privacy &gt; Research Sensor & Usage Data, enable <strong>Sensor & Usage Data Collection</strong>.</>,
    image: researchSetting,
    ring: { x: 3, y: 12.5, w: 94, h: 6 },
    alt: 'Research Sensor & Usage Data settings',
  },
  {
    title: 'Turn off Low Power Mode',
    text: <>In Settings &gt; Battery, disable <strong>Low Power Mode</strong>. Low Power Mode restricts background data collection.</>,
    image: battery,
    ring: { x: 3, y: 17.8, w: 94, h: 5.8 },
    alt: 'Battery settings with Low Power Mode off',
  },
  {
    title: 'Check the app settings',
    text: (
      <>
        Open Settings and find "mindLAMP 2". Set Location to <strong>Always</strong> with{' '}
        <strong>Precise Location</strong> on. Check that <strong>Motion & Fitness</strong>,{' '}
        <strong>Notifications</strong>, <strong>Background App Refresh</strong>, and <strong>Cellular Data</strong> (if
        applicable) are enabled.
      </>
    ),
    image: settings,
    ring: { x: 3, y: 15.1, w: 94, h: 49.5 },
    alt: 'mindLAMP 2 settings',
  },
];
