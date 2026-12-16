import React from 'react';
import type { TourStep } from '@site/src/components/Tour';

const overview = require('../assets/tour_act_overview.png').default;
const addMenu = require('../assets/tour_act_add_menu.png').default;
const importSelected = require('../assets/tour_act_import_selected.png').default;
const importPage = require('../assets/tour_act_import.png').default;
const importGroups = require('../assets/tour_act_import_groups.png').default;
const selected = require('../assets/tour_act_selected.png').default;
const deleteConfirm = require('../assets/tour_act_delete_confirm.png').default;
const editTooltip = require('../assets/tour_act_edit_tooltip.png').default;
const editForm = require('../assets/tour_act_edit_form.png').default;
const editSave = require('../assets/tour_act_edit_save.png').default;

const overviewAlt = 'Activities tab with one card per activity, each with a pencil icon and a calendar icon';
const addMenuAlt =
  'Add menu: Import activities, then Create a new Survey Instrument, Activity Group, or Activity Module, then Smartphone Cognitive Tests';
const importAlt = 'Import activities page with a Group list and a link to drag or select files';
const selectedAlt = 'Activities tab with two activities checked, and Export and Delete above the cards';
const editFormAlt =
  'Modify an existing activity page with group, title, tab, description, feed, streak popup, and activity settings';

/* The steps for the Activities Tab page, one list per task. Each list feeds
   both the tour and the written steps under it. */

const clickAdd: TourStep = {
  title: 'Click + Add',
  text: <>In the <strong>Activities</strong> tab, click <strong>+ Add</strong>.</>,
  image: overview,
  alt: overviewAlt,
  ring: { x: 83.9, y: 12.7, w: 7.3, h: 7.3 },
};

export const addSteps: TourStep[] = [
  clickAdd,
  {
    title: 'Import',
    text: <>To add activities from a file, select <strong>Import activities</strong>.</>,
    image: addMenu,
    alt: addMenuAlt,
    ring: { x: 11.5, y: 19.4, w: 80.8, h: 10.6 },
  },
  {
    title: 'Create a new activity',
    text: (
      <>
        To build an activity, select a type under <strong>Create a new...</strong>: <strong>Survey Instrument</strong>,{' '}
        <strong>Activity Group</strong>, or <strong>Activity Module</strong>.
      </>
    ),
    image: addMenu,
    alt: addMenuAlt,
    ring: { x: 11.5, y: 29.6, w: 80.8, h: 31.3 },
  },
  {
    title: 'Add a built-in activity',
    text: (
      <>
        The remaining activity types are listed under <strong>Smartphone Cognitive Tests</strong>. Scroll the menu to
        see them all, then select one.
      </>
    ),
    image: addMenu,
    alt: addMenuAlt,
    ring: { x: 11.5, y: 60.0, w: 80.8, h: 36.7 },
  },
];

export const importSteps: TourStep[] = [
  clickAdd,
  {
    title: 'Select Import activities',
    text: <>Select <strong>Import activities</strong>.</>,
    image: addMenu,
    alt: addMenuAlt,
    ring: { x: 11.5, y: 19.4, w: 80.8, h: 10.6 },
  },
  {
    title: 'Open the Group list',
    text: <>The <strong>Import activities</strong> page opens. Open the <strong>Group</strong> list.</>,
    image: importPage,
    alt: importAlt,
    ring: { x: 23.9, y: 46.7, w: 36.2, h: 25.5 },
  },
  {
    title: 'Choose a group',
    text: <>Choose the group that will receive the activities.</>,
    image: importGroups,
    alt: 'Import activities page with the Group list open, showing two groups',
    ring: { x: 23.9, y: 47.0, w: 36.3, h: 27.5 },
  },
  {
    title: 'Add the file',
    text: (
      <>
        Drag the exported file onto <strong>Drag files here, or click to select files</strong>, or click it and choose
        the file. The file can be up to 25 MB.
      </>
    ),
    image: importSelected,
    alt: 'Import activities page with a group selected and a link to drag or select files',
    ring: { x: 26.3, y: 77.5, w: 33, h: 10 },
  },
];

export const selectSteps: TourStep[] = [
  {
    title: 'Check the box',
    text: <>Check the box on one or more activity cards. <strong>Export</strong> and <strong>Delete</strong> appear above the cards.</>,
    image: selected,
    alt: selectedAlt,
    ring: { x: 15.9, y: 34.7, w: 2.0, h: 4.1 },
  },
  {
    title: 'Export',
    text: (
      <>
        Click <strong>Export</strong> to download the selected activities as a file named <code>export.json</code>.
      </>
    ),
    image: selected,
    alt: selectedAlt,
    ring: { x: 14.4, y: 23.4, w: 6.9, h: 5.7 },
  },
  {
    title: 'Delete',
    text: <>To remove the selected activities, click <strong>Delete</strong>.</>,
    image: selected,
    alt: selectedAlt,
    ring: { x: 21.4, y: 23.7, w: 5.6, h: 5.1 },
  },
  {
    title: 'Confirm the deletion',
    text: <>Click <strong>Yes</strong> to confirm, or <strong>No</strong> to keep the activities.</>,
    image: deleteConfirm,
    alt: 'Confirmation dialog: Are you sure you want to delete this Activity, with No and Yes',
    ring: { x: 74.3, y: 63.5, w: 10.2, h: 14.9 },
  },
];

export const editSteps: TourStep[] = [
  {
    title: 'Click the pencil icon',
    text: <>In the <strong>Activities</strong> tab, click the pencil icon on the activity's card.</>,
    image: editTooltip,
    alt: 'Activity card with an Edit activity tooltip on the pencil icon',
    ring: { x: 40.5, y: 24.5, w: 5.5, h: 10.0 },
  },
  {
    title: 'Title, tab, and description',
    text: (
      <>
        The <strong>Modify an existing activity</strong> page opens. Change the <strong>Activity Title</strong> and{' '}
        <strong>Activity Description</strong>, and choose the tab the activity appears in.
      </>
    ),
    image: editForm,
    alt: editFormAlt,
    ring: { x: 31.6, y: 12.5, w: 46.1, h: 24.7 },
  },
  {
    title: 'Feed',
    text: (
      <>
        Check or clear <strong>Show activity in the participant feed?</strong>. It sets whether the activity appears
        in the Feed tab when scheduled.
      </>
    ),
    image: editForm,
    alt: editFormAlt,
    ring: { x: 31.6, y: 36.7, w: 17.7, h: 4.2 },
  },
  {
    title: 'Streak popup',
    text: (
      <>
        Under <strong>Streak popup settings</strong>, turn the popup on or off, and enter its title and description.
      </>
    ),
    image: editForm,
    alt: editFormAlt,
    ring: { x: 22.3, y: 42.1, w: 55.4, h: 23.8 },
  },
  {
    title: 'Activity settings',
    text: (
      <>
        The last fields belong to the activity type. Balloon Risk has <strong>Balloon Count</strong>,{' '}
        <strong>Breakpoint Mean</strong>, and <strong>Breakpoint Standard Deviation</strong>.
      </>
    ),
    image: editForm,
    alt: editFormAlt,
    ring: { x: 22.3, y: 68.7, w: 55.4, h: 12.5 },
  },
  {
    title: 'Save or duplicate',
    text: (
      <>
        Click <strong>Save</strong> to keep the changes. <strong>Duplicate</strong> becomes available after the title
        is changed, and creates a copy under the new title.
      </>
    ),
    image: editSave,
    alt: 'Modify an existing activity page with a changed title, and the Duplicate and Save buttons',
    ring: { x: 91.2, y: 83.2, w: 8.5, h: 12.9 },
  },
];
