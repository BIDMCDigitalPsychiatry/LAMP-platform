import React from 'react';
import type { TourStep } from '@site/src/components/Tour';

const addClosed = require('../assets/tour_grp_add_closed.png').default;
const addOpen = require('../assets/tour_grp_add_open.png').default;
const nameTyped = require('../assets/tour_grp_name.png').default;
const duplicateOpen = require('../assets/tour_grp_duplicate_open.png').default;
const filledNew = require('../assets/tour_grp_filled_new.png').default;
const createdNew = require('../assets/tour_grp_created_new.png').default;
const created = require('../assets/tour_grp_created.png').default;
const pencil = require('../assets/tour_grp_pencil.png').default;
const edit = require('../assets/tour_grp_edit.png').default;
const save = require('../assets/tour_grp_save.png').default;
const renamed = require('../assets/tour_grp_renamed.png').default;
const deleteConfirm = require('../assets/tour_grp_delete_confirm.png').default;

const addMenuAlt = 'Groups tab with the Add menu open, showing Add a new group';
const filledAlt = 'Create a new group dialog with a name entered and Create a new user under this group checked';
const createdAlt = 'Groups tab with three group cards, each with a pencil icon and a trash can icon';

/* The steps for the Groups Tab page, one list per task. Each list feeds both
   the tour and the written steps under it. */

export const createSteps: TourStep[] = [
  {
    title: 'Click + Add',
    text: <>In the <strong>Groups</strong> tab, click <strong>+ Add</strong>.</>,
    image: addClosed,
    alt: 'Groups tab with one group card, a search bar, and an Add button',
    ring: { x: 83.2, y: 20, w: 9, h: 16.5 },
  },
  {
    title: 'Select "Add a new group"',
    text: <>Select <strong>Add a new group</strong>.</>,
    image: addOpen,
    alt: addMenuAlt,
    ring: { x: 77, y: 38.5, w: 15, h: 26 },
  },
  {
    title: 'Enter a group name',
    text: (
      <>
        Type a name in <strong>Group Name</strong>.
      </>
    ),
    image: nameTyped,
    alt: 'Create a new group dialog with a name typed in Group Name, a Duplicate from list, and a checkbox',
    ring: { x: 9, y: 23.5, w: 82.5, h: 18 },
  },
  {
    title: 'Duplicate from another group',
    text: (
      <>
        To copy the activities and sensors of an existing group, choose it under <strong>Duplicate from</strong>.
        Otherwise leave it empty or choose <strong>None</strong>.
      </>
    ),
    image: duplicateOpen,
    alt: 'Duplicate from list open, showing None and the existing group',
    ring: { x: 9, y: 42.5, w: 82.5, h: 29 },
  },
  {
    title: 'Add a first participant',
    text: (
      <>
        To add a participant with the group, check <strong>Create a new user under this group</strong>. The group name
        and the user name will be the same.
      </>
    ),
    image: filledNew,
    alt: filledAlt,
    ring: { x: 9, y: 58, w: 66, h: 16 },
  },
  {
    title: 'Confirm',
    text: <>Click <strong>Confirm</strong>.</>,
    image: filledNew,
    alt: filledAlt,
    ring: { x: 70, y: 78.3, w: 19, h: 8.3 },
  },
  {
    title: 'The new group',
    text: <>The new group appears in the <strong>Groups</strong> tab. If you added a participant, a green message confirms it.</>,
    image: createdNew,
    alt: 'Groups tab with the new group card beside the existing one, and a message that a participant was created',
    ring: { x: 15, y: 22.5, w: 35, h: 10 },
  },
];

export const renameSteps: TourStep[] = [
  {
    title: 'Click the pencil icon',
    text: <>In the <strong>Groups</strong> tab, click the pencil icon on the group's card.</>,
    image: pencil,
    alt: 'Groups tab with two group cards, each with a pencil icon and a trash can icon',
    ring: { x: 38.5, y: 41.9, w: 3.9, h: 18.5 },
  },
  {
    title: 'Type the new name',
    text: (
      <>
        The name becomes a text box. Type the new name.
      </>
    ),
    image: edit,
    alt: 'Group card with the name in an editable box',
    ring: { x: 7.6, y: 41.5, w: 20.9, h: 21.9 },
  },
  {
    title: 'Save',
    text: <>Click the check mark in the box.</>,
    image: save,
    alt: 'Check mark in the group name box, with an Update Group name tooltip',
    ring: { x: 24.2, y: 45.4, w: 4.1, h: 17.7 },
  },
  {
    title: 'Confirmation',
    text: <>A green message reads <strong>Group name updated</strong>, and the card shows the new name.</>,
    image: renamed,
    alt: 'Groups tab with the renamed group and a message: Group name updated',
    ring: { x: 1.1, y: 93.1, w: 20.1, h: 6.9 },
  },
];

export const deleteSteps: TourStep[] = [
  {
    title: 'Click the trash can icon',
    text: <>In the <strong>Groups</strong> tab, click the trash can icon on the group's card.</>,
    image: created,
    alt: createdAlt,
    ring: { x: 40.6, y: 35.9, w: 3.4, h: 11.7 },
  },
  {
    title: 'Confirm the deletion',
    text: (
      <>
        Click <strong>Delete</strong> to confirm. Deleting a group removes all participants and their data within that
        group, and it cannot be undone.
      </>
    ),
    image: deleteConfirm,
    alt: 'Confirmation dialog: Are you sure you want to delete this group, with Delete and Cancel',
    ring: { x: 34.1, y: 50.4, w: 16.5, h: 19.9 },
  },
];
