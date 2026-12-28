---
slug: check-sensors-from-the-dashboard
title: "Using Data Portal Queries to Monitor Data Collection"
description: "Two queries you can paste into the dashboard's Data Portal to see when each participant's sensors last sent data and how many surveys they have submitted."
authors: [edenrozenblit]
tags: [tutorials]
---

The [Users tab](/dashboard/users-tab#data-collection-status) shows when each participant's GPS and accelerometer data last arrived and when they last completed an activity. To check the other sensors, or to see every participant's sensors in one list without hovering over each card, you can run a query in the dashboard's [Data Portal](/dashboard/data-portal).

This tutorial gives two queries. The first lists the hours since each sensor's last reading for every participant in a group. The second counts the surveys each participant has submitted in the past seven days. Neither query changes anything in your study, and there is nothing to install.

<!-- truncate -->

## Step 1: Open the Data Portal in Terminal mode

1. Sign in to the dashboard and open the **Data Portal** tab.
2. Click **Change Viewing Mode**, choose **Terminal**, and click **Set Viewing Mode**.

![The Data Portal in Terminal mode, with an empty query box above a results box and a Run Query button](@site/docs/04-dashboard/assets/data_portal_terminal.png)

*Queries go in the top box, and results appear in the box below it.*

## Step 2: Paste the sensor query

Copy the query below and paste it into the top box.

```
(
  $group := 'PASTE_GROUP_ID';
  $maxHours := 48;
  $now := $millis();
  $sensors := $LAMP.Sensor.list($group);
  [$LAMP.Participant.list($group).(
    $pid := id;
    $readings := $sensors.(
      $spec := spec;
      $last := $LAMP.SensorEvent.list($pid, $spec, null, null, 1);
      $never := $count($last) = 0;
      $hours := $never
        ? "never"
        : $round(($now - $last[0].timestamp) / 3600000, 1);
      {
        "sensor": $spec,
        "hours": $hours,
        "overdue": $never ? true : $hours > $maxHours
      }
    );
    {
      "participant": $pid,
      "name": $LAMP.Tag.get($pid, 'lamp.name'),
      "sensors_without_recent_data": [$readings[overdue].sensor],
      "hours_since_last_reading": $merge(
        $readings.{ sensor: hours }
      )
    }
  )]
)
```

Paste only the query. Any text after the final parenthesis causes a syntax error.

## Step 3: Add your group's ID

The query needs the ID of the group you want to check. The Data Portal calls a group a study.

1. In the panel on the left, click the arrow on your account's card to expand it.
2. Click the arrow beside **Study** to list your groups.
3. Find the group and click the copy icon on its row. When you hover over the icon, it reads **Copy Study ID to clipboard**.
4. In the query, select `PASTE_GROUP_ID` and paste the ID over it, keeping the quotation marks around it.

The copy icon beside your account name copies your account's ID, which the query can't use. An ID that doesn't match one of your groups returns `404.resource-not-found`.

## Step 4: Run the query and read the results

Click **Run Query**. Because the query checks every sensor for every participant, a large group takes longer to run.

The results list one entry per participant, like this one:

```json
{
  "participant": "U1234567890",
  "name": "101",
  "sensors_without_recent_data": ["lamp.steps"],
  "hours_since_last_reading": {
    "lamp.gps": 0.4,
    "lamp.steps": 61.2,
    "lamp.device_state": 2
  }
}
```

- `name` is the name you gave the participant on the Users tab. It is empty (`null`) if you haven't given one.
- `sensors_without_recent_data` lists the sensors whose last reading is more than 48 hours old, or that have no readings at all. An empty list, `[]`, means every sensor has sent data in the last 48 hours. The 48-hour cutoff matches the Users tab, where an indicator stays green for two days. To use a different cutoff, change the number on the `$maxHours` line.
- `hours_since_last_reading` gives the hours since each sensor's most recent reading. `"never"` means no reading from that sensor has arrived from this participant's phone. This can mean its permission was not granted during setup, or that the phone doesn't have that sensor.

In the example, readings from GPS and device state (`lamp.device_state`, which records when the screen turns on and off) arrived within the last two hours, so the phone is sending data. Only step count is behind: its last reading arrived about two and a half days ago.

GPS and the accelerometer record continuously, so 48 hours without a reading from either one means collection has stopped. Some other sensors, such as device state and step count, record only when something happens, so a gap in one of them can also mean the participant hasn't done that thing, such as walking with the phone.

When one sensor is on the list and the others are recent, as in the example, the phone is still sending data and the question is about that one sensor. If the gap is longer than the participant's routine would explain, check that mindLAMP still has that sensor's permission on the phone. The [Download & Set Up](/app/getting-started/download) walkthrough shows each permission screen. Step count comes from the phone's pedometer or its health app (Apple Health on iPhone, Health Connect on Android), so also check that mindLAMP has access to step data there.

When every sensor is on the list, the phone has stopped sending data, and the steps under [If a phone has stopped sending data](#if-a-phone-has-stopped-sending-data) apply.

The query looks only at each sensor's most recent reading. It shows whether a sensor is still sending data, not how much of each day it covered.

To keep a copy of the results, select the text in the results box, copy it, and paste it into a file.

## Check survey completion

The second query counts the surveys each participant has submitted in the last seven days. Clear the query box, paste this query in, and add your group's ID the same way. To count over a different number of days, change the number on the `$days` line.

```
(
  $group := 'PASTE_GROUP_ID';
  $days := 7;
  $now := $millis();
  $since := $now - ($days * 86400000);
  $surveys := [
    $LAMP.Activity.list($group)[spec = 'lamp.survey'].id
  ];
  [$LAMP.Participant.list($group).(
    $pid := id;
    $done := $LAMP.ActivityEvent.list(
      $pid, null, $since, null, 1000
    )[activity in $surveys];
    {
      "participant": $pid,
      "name": $LAMP.Tag.get($pid, 'lamp.name'),
      "surveys_submitted": $count($done),
      "hours_since_last_survey": $count($done) > 0
        ? $round(($now - $max($done.timestamp)) / 3600000, 1)
        : "none in the last " & $days & " days"
    }
  )]
)
```

Each entry looks like this:

```json
{
  "participant": "U1234567890",
  "name": "101",
  "surveys_submitted": 5,
  "hours_since_last_survey": 14.5
}
```

`surveys_submitted` is the number of survey responses in that period, to compare with the number you scheduled. `hours_since_last_survey` is the time since the most recent one.

Comparing the two results helps narrow down the cause of a gap. If a participant's sensor data have stopped but they are still submitting surveys, they are opening the app, so start with the phone's settings. If both have stopped, the participant has probably stopped opening the app.

## If a phone has stopped sending data

Ask the participant to do three things:

1. Turn off Low Power Mode (iPhone) or Battery Saver (Android).
2. Confirm that mindLAMP still has its permissions.
3. Open the app and complete an activity. If the app was swiped closed, opening it again restarts background collection.

The [troubleshooting steps](/sensors-data/usage#troubleshooting) list the settings for iPhone and Android.

You can also run the sensor query after a participant finishes the study. If it still shows recent readings a day or two after their last day, their phone is still sending data, and they need to log out of the app or delete it.

## If you write your own queries

You can change the numbers on the `$maxHours` and `$days` lines without affecting anything else. If you go further and write your own queries in [JSONata](/developer/api-sdks/jsonata), two things to know:

- To test whether a lookup returned anything, count the results, as the sensor query does with `$count($last) = 0`. `$exists(...)` is true even for an empty list, so a check written with it reports every sensor as sending data.
- Assign a field to a variable before passing it to a `$LAMP` function, as the queries above do with `$pid := id` and `$spec := spec`. If you pass the field directly, the lookup returns nothing.

For checks that run on a schedule, or that measure how much of each day a sensor covered, use [Cortex](/developer/cortex), mindLAMP's Python package for data analysis.
