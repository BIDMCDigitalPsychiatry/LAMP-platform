import React from 'react';
import type { TourStep } from '@site/src/components/Tour';

const overview = require('../assets/tour_users_overview.png').default;
const cards = require('../assets/tour_users_cards.png').default;
const passive = require('../assets/tour_users_passive.png').default;
const active = require('../assets/tour_users_active.png').default;
const addMenu = require('../assets/tour_users_add_menu.png').default;
const newUserEmpty = require('../assets/tour_users_new_user_empty.png').default;
const newUserGroup = require('../assets/tour_users_new_user_group.png').default;
const created = require('../assets/tour_users_created.png').default;
const createdOpen = require('../assets/tour_users_created_open.png').default;
const aliasPencil = require('../assets/tour_users_alias_pencil.png').default;
const aliasEdit = require('../assets/tour_users_alias_edit.png').default;
const aliasSave = require('../assets/tour_users_alias_save.png').default;
const aliasDone = require('../assets/tour_users_alias_done.png').default;
const selected = require('../assets/tour_users_selected.png').default;
const deleteConfirm = require('../assets/tour_users_delete_confirm.png').default;
const filterOpen = require('../assets/tour_users_filter_open.png').default;
const filterIntervention = require('../assets/tour_users_filter_intervention.png').default;
const filterControl = require('../assets/tour_users_filter_control.png').default;

const overviewAlt = 'Users tab with one card per participant, a Filter Results menu, a search bar, and an Add button';
const cardsAlt = 'Four participant cards, each with a name, a group, Last Passive and Last Active indicators, and three icons';
const selectedAlt = 'Users tab with four participants checked and an action bar above the cards';

/* The steps for the Users Tab page, one list per task. Each list feeds both
   the tour and the written steps under it. */

export const cardSteps: TourStep[] = [
  {
    title: 'Open the Users tab',
    text: <>The <strong>Users</strong> tab lists the participants in every group under your account. Each participant has one card.</>,
    image: overview,
    alt: overviewAlt,
  },
  {
    title: 'Name',
    text: <>The first line shows the participant's alias. A participant with no alias is shown by participant ID, a "U" followed by digits.</>,
    image: cards,
    alt: cardsAlt,
    ring: { x: 6.0, y: 7.4, w: 15.4, h: 12.3 },
  },
  {
    title: 'Group',
    text: <>The second line shows the group the participant belongs to.</>,
    image: cards,
    alt: cardsAlt,
    ring: { x: 6.0, y: 19.1, w: 16.8, h: 9.2 },
  },
  {
    title: 'Last Passive and Last Active',
    text: (
      <>
        The two indicators show how recent the participant's data is. Green is within 2 days, yellow is within 7 days,
        red is within 30 days, and gray is older or never.
      </>
    ),
    image: cards,
    alt: cardsAlt,
    ring: { x: 6.2, y: 28.3, w: 19.9, h: 12.9 },
  },
  {
    title: 'Check passive data',
    text: (
      <>
        Hover over <strong>Last Passive</strong> to see when GPS and accelerometer data last arrived. The indicator is
        green only when both arrived within 2 days.
      </>
    ),
    image: passive,
    alt: 'Last Passive tooltip reading GPS: 12 hours ago, Accelerometer: 5 hours ago',
    ring: { x: 5.1, y: 78.8, w: 43.7, h: 17.1 },
  },
  {
    title: 'Check active data',
    text: (
      <>
        Hover over <strong>Last Active</strong> to see when the participant last completed an activity, and on which
        device.
      </>
    ),
    image: active,
    alt: 'Last Active tooltip reading 1 week ago on an unknown device',
    ring: { x: 12.0, y: 72.8, w: 57.6, h: 24.4 },
  },
  {
    title: 'Card icons',
    text: (
      <>
        The key icon opens <strong>Manage Credentials</strong>. The gear icon opens the participant profile, and the
        arrow icon opens the participant's data.
      </>
    ),
    image: cards,
    alt: cardsAlt,
    ring: { x: 34.0, y: 6.5, w: 14.2, h: 17.2 },
  },
];

export const addSteps: TourStep[] = [
  {
    title: 'Click + Add',
    text: <>In the <strong>Users</strong> tab, click <strong>+ Add</strong>.</>,
    image: overview,
    alt: overviewAlt,
    ring: { x: 83.9, y: 12.7, w: 7.3, h: 7.3 },
  },
  {
    title: 'Select "Add a user"',
    text: <>Select <strong>Add a user</strong>.</>,
    image: addMenu,
    alt: 'Add menu with three options: Add a user, Add a new group, and Add a new user and group',
    ring: { x: 16.0, y: 33.6, w: 45.3, h: 18.2 },
  },
  {
    title: 'Choose a group',
    text: (
      <>
        Open the <strong>Group</strong> list and choose the group for the new participant. <strong>Save</strong> is
        unavailable until a group is chosen.
      </>
    ),
    image: newUserEmpty,
    alt: 'Create a new user dialog with an empty Group list',
    ring: { x: 14.1, y: 41.1, w: 71.8, h: 27.2 },
  },
  {
    title: 'Save',
    text: <>Click <strong>Save</strong>.</>,
    image: newUserGroup,
    alt: 'Create a new user dialog with a group chosen',
    ring: { x: 69.8, y: 70.4, w: 13.9, h: 12.0 },
  },
  {
    title: 'Open the confirmation',
    text: <>A green message confirms the new participant. Click the arrow on the message to see the credentials.</>,
    image: created,
    alt: 'Green message: Successfully created Participant, with an expand arrow and a close button',
    ring: { x: 44.0, y: 72.5, w: 4.2, h: 10.4 },
  },
  {
    title: 'Copy the temporary credentials',
    text: (
      <>
        The message shows a temporary username under <strong>Temporary email address</strong>, and
        a <strong>Temporary password</strong>. Both are shown once, so copy them before closing the message.
      </>
    ),
    image: createdOpen,
    alt: 'Expanded message with Temporary email address and Temporary password fields, values blurred',
    ring: { x: 3.1, y: 61.2, w: 45.6, h: 34.5 },
  },
];

export const aliasSteps: TourStep[] = [
  {
    title: 'Click the pencil icon',
    text: <>Click the pencil icon next to the participant's name.</>,
    image: aliasPencil,
    alt: 'Participant card with a pencil icon next to the name',
    ring: { x: 28.5, y: 15.0, w: 6.7, h: 20.0 },
  },
  {
    title: 'Type the alias',
    text: <>The name becomes a text box labeled with the participant ID. Type the alias.</>,
    image: aliasEdit,
    alt: 'Participant card with the name in an editable box labeled with the participant ID',
    ring: { x: 13.0, y: 10.6, w: 47.8, h: 32.8 },
  },
  {
    title: 'Save',
    text: <>Click the check mark in the box. To remove an alias, clear the box and click the check mark.</>,
    image: aliasSave,
    alt: 'Check mark in the alias box, with a tooltip explaining that saving an empty box resets the value',
    ring: { x: 50.6, y: 17.2, w: 9.4, h: 24.4 },
  },
  {
    title: 'Confirmation',
    text: <>A green message confirms the change, and the card shows the new alias.</>,
    image: aliasDone,
    alt: 'Users tab with a green message confirming the alias, and the card showing the new alias',
    ring: { x: 1.1, y: 93.1, w: 21.6, h: 6.9 },
  },
];

export const selectSteps: TourStep[] = [
  {
    title: 'Check the box',
    text: <>Check the box on one or more participant cards. An action bar appears above the cards.</>,
    image: selected,
    alt: selectedAlt,
    ring: { x: 15.8, y: 35.4, w: 2.3, h: 4.6 },
  },
  {
    title: 'Turn the Feed on or off',
    text: (
      <>
        Check or clear <strong>Show scheduled activities in the selected participant feed?</strong>, then
        click <strong>Update</strong>. When it is off, the Feed tab tells the participant that the managing researcher
        has disabled it.
      </>
    ),
    image: selected,
    alt: selectedAlt,
    ring: { x: 14.0, y: 24.0, w: 40.3, h: 5.7 },
  },
  {
    title: 'Delete',
    text: <>To remove the selected participants, click <strong>Delete</strong>.</>,
    image: selected,
    alt: selectedAlt,
    ring: { x: 78.5, y: 24.3, w: 5.9, h: 5.1 },
  },
  {
    title: 'Confirm the deletion',
    text: (
      <>
        Click <strong>Yes</strong> to confirm. The participant is removed permanently, and all associated data is
        irrecoverable.
      </>
    ),
    image: deleteConfirm,
    alt: 'Confirmation dialog: Are you sure you want to delete this Participant, with No and Yes',
    ring: { x: 75.8, y: 63.5, w: 10.9, h: 14.9 },
  },
];

export const filterSteps: TourStep[] = [
  {
    title: 'Click Filter Results',
    text: <>In the <strong>Users</strong> tab, click <strong>Filter Results</strong>.</>,
    image: overview,
    alt: overviewAlt,
    ring: { x: 34.1, y: 13.1, w: 10.7, h: 6.5 },
  },
  {
    title: 'Group bubbles',
    text: <>Each group appears as a bubble with its number of participants. A filled bubble is included in the list.</>,
    image: filterOpen,
    alt: 'Filter Results open, with Select All, Deselect All, and one bubble per group',
    ring: { x: 30.0, y: 73.8, w: 32.2, h: 19.5 },
  },
  {
    title: 'Choose a group',
    text: (
      <>
        Click the bubbles so that only the groups you want are filled. Here
        only <strong>Demo Intervention Arm</strong> is filled, and the list shows its five participants.
      </>
    ),
    image: filterIntervention,
    alt: 'Users tab filtered to the Demo Intervention Arm group, showing five participants',
    ring: { x: 37.3, y: 29.4, w: 13.3, h: 5.1 },
  },
  {
    title: 'Change the group',
    text: <>Change the selection at any time. Here only <strong>Demo Control Group</strong> is filled.</>,
    image: filterControl,
    alt: 'Users tab filtered to the Demo Control Group, showing its participants',
    ring: { x: 50.6, y: 29.4, w: 12.1, h: 5.1 },
  },
];
