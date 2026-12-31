---
slug: cortex-new-features
title: "New Features to Cortex: What to Expect"
description: "A preview of the new and revised GPS and accelerometer measurements, and the data quality checks, coming to Cortex."
authors: [henryrenninger, alikargarandehkordi, edenrozenblit]
tags: [updates]
---

New development has been ongoing to improve and expand the capabilities of Cortex as a research tool for data processing and analyses. The focus is on improving data quality control and new features spanning GPS and accelerometer data streams. These features cover areas of spatial and trajectory processing, home anchoring, and circadian movement. Here is a preview of what’s on the way.

<!-- truncate -->

## New and Revised GPS Research Measurements

- **Home Time:** the amount of time someone is observed to stay at home in a day.
- **Trip Distance:** the total distance traveled between places of significance.
- **Location & Home-Away Entropy:** how evenly someone’s time is spent across the places they visit.
- **Circadian Spectral Energy:** how closely someone’s movement follows a 24-hour rhythm.

Home Time and Trip Distance already exist in Cortex and are calculated in a new way. The next two sections describe the changes.

### How Home Time Is Calculated

The new version first identifies a home location for each participant and then adds up the time spent there each day. Home is the place where the participant spends the most time between midnight and 6 a.m. over their whole record. A home is assigned only when that place accounts for at least half of the participant's nighttime data. The version of Cortex in use today treats the place with the most GPS readings, at any time of day, as home.

Home Time counts only the hours when the phone sent GPS data. When data is missing for part of a day, those hours are not counted as time at home, so Home Time for that day can be lower than the time the participant really spent there.

![Left: a bar for each of 14 nights showing where one participant spent the hours from midnight to 6 a.m. Right: a bar showing 22.1 hours at home on day 11.](./assets/2026-12-cortex-preview/home-time-nights-and-day.png)

*One participant's nights over a 14-day stretch of their record (left) and the hours at home on day 11 (right). Orange marks time at home, and blue marks time away from home. Light gray marks nighttime hours that were not assigned to any place. “Supported” hours are hours covered by GPS data. The participant spent night 8 at another place. One night away does not change which place counts as home, because home is identified from the whole record.*

### How Trip Distance Is Calculated

A trip is the travel between one stay at a place and the next, and a trip can end at the place where it started. Trip Distance is the length of the path a participant travels during trips. Small errors in GPS position make a path look longer than it was, so the new version smooths the GPS readings before adding up the distance.

Two related measurements describe the same trips in other ways. Trip Count is the number of trips in a day. Geographic Displacement is the straight-line distance between the place where a trip starts and the place where it ends, added up over the day's trips. A participant who leaves home, walks 2 km around the neighborhood, and returns home has one trip and 2 km of Trip Distance, with no Geographic Displacement.

![A winding line from Place 3 to Place 1 labeled 4.45 km, and a straight dashed line between the same two places labeled 3.01 km.](./assets/2026-12-cortex-preview/trip-two-measures.png)

*One trip measured two ways. The blue line is the path traveled (4.45 km), which is what Trip Distance adds up. The dashed line is the straight line between the start and the end of the trip (3.01 km), which is what Geographic Displacement adds up.*

### How Much GPS Data Each Measurement Needs

The GPS measurements do not all need the same amount of data. Each one was tested on data from two studies, with GPS readings made less frequent and with parts of each day removed. The table gives the recommended minimums from those tests.

| Measurement | A GPS reading at least every | GPS data for at least this share of the day |
|---|---|---|
| Home location | 3 hours | 25% |
| Home Time | 5 minutes | 95% |
| Significant locations | 1 minute | 90% |
| Trip Count | 30 seconds | 90% |
| Trip Distance | 10 seconds | 95% |
| Geographic Displacement | 2 minutes | 90% |

For home location, the 3-hour rate and the 25% share were tested separately.

Finding where home is takes much less data than measuring the time spent there. With one GPS reading every three hours, 98.2% of home locations were still within 25 meters of the location found from the full data.

For a study that plans to use all three trip measurements, the recommendation is a GPS reading every 10 seconds and GPS data for at least 95% of each day. The mindLAMP app requests a GPS reading every second, and phones often deliver fewer when the app is in the background: roughly one reading every 10 seconds, and sometimes less often. That makes Trip Distance the most demanding measurement in the table to collect data for.

These are recommendations for reliable values, and they are stricter than the minimum that Cortex needs before it reports a value. With the default configurations listed at the end of this post, Cortex reports Home Time for any day with at least 6 hours of GPS data.

## New Accelerometer Research Development

- **Movement Intensity**: how much a phone moved over a short window.
- **Jerk**: how quickly acceleration changes, capturing sudden or abrupt motion.

Jerk already exists in Cortex. The new calculation uses the same unit across phones and is less affected by irregular sampling. Both measurements are calculated over short windows, which are 10 seconds long by default.

## Data Quality Control Observability

- **Individual readings:** removes readings with missing fields, invalid data, and duplicate timestamps.
- **Time between readings:** flags movement with long gaps, weak accuracies, and impossible speeds.
- **Individual features:** applies data requirements and quality gates specific to each feature.

## Default Configurations

| Setting | Definition | Default |
|---|---|---|
| Maximum GPS gap | Longest time between GPS readings that still counts as continuous data | 60 seconds |
| Maximum accelerometer gap | Longest time between accelerometer readings that still counts as continuous data | 1 second |
| Maximum speed | Speed of movement that is considered implausible | 1,000 km/hr |
| Maximum accuracy | Filter for imprecise GPS readings | Default off |
| Minimum daily data | Required GPS data in a 24-hour window to report Home Time | 6 hours |
| Home confidence | Share of nighttime data required to identify a home | 50% |
