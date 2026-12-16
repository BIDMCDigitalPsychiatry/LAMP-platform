import React from 'react';
import type { TourStep } from '@site/src/components/Tour';

const users = require('./assets/tour_users_control_overview.png').default;
const dialog = require('./assets/tour_cred_dialog.png').default;
const plus = require('./assets/tour_cred_plus.png').default;
const formEmpty = require('./assets/tour_cred_form_empty.png').default;
const formFilled = require('./assets/tour_cred_form_filled.png').default;
const twoLogins = require('./assets/tour_cred_two_logins.png').default;
const menu = require('./assets/tour_cred_menu.png').default;
const resetEmpty = require('./assets/tour_cred_reset_empty.png').default;
const resetError = require('./assets/tour_cred_reset_error.png').default;
const resetFilled = require('./assets/tour_cred_reset_filled.png').default;

const usersAlt = 'Users tab, with a key icon, a gear icon, and an arrow icon on each participant card';
const dialogAlt = 'Manage Credentials dialog with one existing login and a plus button';
const formEmptyAlt = 'New login form with Name, Role, Username, Password, and Confirm Password fields';
const formFilledAlt = 'New login form with every field filled in';

/* The steps for the Credential Management page, one list per task. Each list
   feeds both the tour and the written steps under it. */

const openSteps: TourStep[] = [
  {
    title: 'Click the key icon',
    text: <>In the <strong>Users</strong> tab, click the key icon on the participant's card.</>,
    image: users,
    alt: usersAlt,
    ring: { x: 38.5, y: 24.0, w: 3.4, h: 6.8 },
  },
];

export const addLoginSteps: TourStep[] = [
  ...openSteps,
  {
    title: 'Existing logins',
    text: (
      <>
        <strong>Manage Credentials</strong> opens. Each existing login is a circle. Hover over a circle to see its
        name and username.
      </>
    ),
    image: dialog,
    alt: dialogAlt,
    ring: { x: 26.6, y: 37.7, w: 35.0, h: 44.6 },
  },
  {
    title: 'Click +',
    text: <>Click the <strong>+</strong> button, labeled <strong>Add Credentials</strong>.</>,
    image: plus,
    alt: 'Manage Credentials dialog with the Add Credentials tooltip on the plus button',
    ring: { x: 46.4, y: 37.7, w: 21.3, h: 41.5 },
  },
  {
    title: 'Enter a name and role',
    text: (
      <>
        <strong>Name</strong> is a label for this login: letters, numbers, and spaces, up to 50
        characters. <strong>Role</strong> is required.
      </>
    ),
    image: formEmpty,
    alt: formEmptyAlt,
    ring: { x: 10.6, y: 48.6, w: 78.9, h: 18.8 },
  },
  {
    title: 'Enter a username',
    text: (
      <>
        In <strong>Username</strong>, enter an email address, or a plain name of two or more letters, numbers,
        underscores, or hyphens.
      </>
    ),
    image: formEmpty,
    alt: formEmptyAlt,
    ring: { x: 10.6, y: 68.4, w: 78.9, h: 8.8 },
  },
  {
    title: 'Enter the password twice',
    text: (
      <>
        Type the password in <strong>Password</strong> and again in <strong>Confirm Password</strong>. It needs at
        least 8 characters, including an uppercase letter, a lowercase letter, a number, and a symbol.
      </>
    ),
    image: formFilled,
    alt: formFilledAlt,
    ring: { x: 10.6, y: 76.2, w: 78.9, h: 21.9 },
  },
  {
    title: 'Save',
    text: (
      <>
        Click the check mark at the end of the <strong>Password</strong> field. The check mark stays disabled until
        every field is valid.
      </>
    ),
    image: formFilled,
    alt: formFilledAlt,
    ring: { x: 82.3, y: 77.7, w: 5.9, h: 5.8 },
  },
  {
    title: 'The new login',
    text: <>The new login appears as another circle in <strong>Manage Credentials</strong>.</>,
    image: twoLogins,
    alt: 'Manage Credentials dialog with two logins, and a tooltip showing the name and username of the new one',
    ring: { x: 22.5, y: 37.7, w: 32.5, h: 44.6 },
  },
];

export const resetPasswordSteps: TourStep[] = [
  ...openSteps,
  {
    title: 'Click the login',
    text: <>In <strong>Manage Credentials</strong>, click the circle for the login you want to change.</>,
    image: dialog,
    alt: dialogAlt,
    ring: { x: 36.4, y: 37.7, w: 13.6, h: 27.7 },
  },
  {
    title: 'Select Reset Password',
    text: <>Select <strong>Reset Password</strong> from the menu.</>,
    image: menu,
    alt: 'Login menu with Update Photo & Role, Reset Password, and Delete',
    ring: { x: 36.6, y: 56.9, w: 36.4, h: 16.9 },
  },
  {
    title: 'Enter the new password twice',
    text: <>Type the new password in <strong>Password</strong> and again in <strong>Confirm Password</strong>.</>,
    image: resetEmpty,
    alt: 'Reset Password view with empty Password and Confirm Password fields',
    ring: { x: 10.6, y: 47.5, w: 78.9, h: 38.2 },
  },
  {
    title: 'Password rules',
    text: (
      <>
        A password that does not meet the rules turns the field red: at least 8 characters, including an uppercase
        letter, a lowercase letter, a number, and a symbol.
      </>
    ),
    image: resetError,
    alt: 'Reset Password view with the password rules shown in red under the Password field',
    ring: { x: 10.6, y: 43.0, w: 78.9, h: 26.1 },
  },
  {
    title: 'Save',
    text: <>Click the check mark at the end of the <strong>Password</strong> field.</>,
    image: resetFilled,
    alt: 'Reset Password view with both fields filled and a Save Credential tooltip on the check mark',
    ring: { x: 81.4, y: 50.7, w: 10.7, h: 20.9 },
  },
];
