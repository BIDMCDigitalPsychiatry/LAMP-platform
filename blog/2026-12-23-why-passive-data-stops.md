---
slug: why-passive-data-stops
title: "Keeping Passive Data Collection Running: Research Findings and Recommendations"
description: "Why sensor collection drops off, what two published analyses of mindLAMP data found, and the setup, scheduling, and monitoring steps we recommend."
authors: [edenrozenblit]
tags: [research]
---

Passive data collection depends on the phone allowing mindLAMP to run in the background, and a phone's operating system will stop background collection for an app that has gone unused for a while. As a result, sensor data can thin out or stop when a participant goes several days without completing anything in the app.

Two published papers have looked at this in mindLAMP data. Their main findings are below, followed by the steps we recommend for your own study.

<!-- truncate -->

## What the research found

[Currey and Torous (2023)](https://doi.org/10.1136/bmjment-2023-300718) analyzed data from 1,178 participants across mindLAMP studies. Three days after a participant last completed an activity in the app, data coverage (the amount of data collected, compared with the amount expected) had decreased by 19% on average for GPS and the accelerometer. After a week it had decreased by about a third. Low Power Mode is a second cause: while it is on, the phone is likely to revoke an app's sensor permissions temporarily.

Gaps matter because measures such as home time are calculated from the raw readings. [Calvert et al. (2026)](https://doi.org/10.1038/s41598-026-41435-0) found that on days when GPS coverage was below about 50%, those measures became much less reliable.

The same paper describes a four-part framework for preventing gaps, called LINC:

- **Launch:** set up each phone with the participant, working from a checklist.
- **Interact:** give participants a short survey every day.
- **Notify:** check each participant's incoming data every day.
- **Correct:** send troubleshooting steps to anyone whose data drop.

In a study of 373 young adults that used LINC, median GPS coverage was 92%. Earlier mindLAMP studies had medians between 12% and 80%.

![Bar chart of median GPS coverage in seven mindLAMP studies. Six earlier studies range from 12% to 80%. The study that used the LINC framework reached 92%.](./assets/2026-12-passive-data/gps-coverage-seven-studies.png)

*Median GPS coverage in the LINC study and six earlier mindLAMP studies, from Table 1 of Calvert et al. (2026). \*This study reported the mean percentage of the day with GPS data, a different measure from the others.*

Most participants who were contacted about low coverage got back above 50%, and the most common fix was turning off Low Power Mode. The authors note that the framework was not the only difference from the earlier studies: this one was shorter, its participants were non-clinical young adults, and the app had improved since.

## Recommendations for your study

These combine the steps used in the LINC study with our own setup guidance.

**Set up each phone with the participant.** The [Download & Set Up](/app/getting-started/download) walkthrough covers every screen. On an iPhone, check two settings screens before the participant leaves. Under Battery, Low Power Mode should be off. Under mindLAMP 2, Location should be set to Always, and Motion & Fitness, Background App Refresh, and Cellular Data should be on. On Android, turn off Battery Saver, and make sure mindLAMP's background use is not restricted in the phone's battery settings.

![Two iPhone settings screens: Battery, with Low Power Mode off, and mindLAMP 2, with Location set to Always and Motion & Fitness, Background App Refresh, and Cellular Data on](./assets/2026-12-passive-data/iphone-settings.png)

*The settings to check are Low Power Mode (left) and Location, Motion & Fitness, Background App Refresh, and Cellular Data (right).*

**Schedule regular activities.** The LINC study used a daily survey. We recommend at least one activity every three days or so, and more often where the study allows, since coverage is already falling by the third day.

**Check incoming data on a schedule, and decide in advance when to contact a participant.** The LINC study checked every day and contacted a participant when any of three things happened. Here is how to check each one:

- No GPS data for 24 hours: hover over **Last Passive** on the [Users tab](/dashboard/users-tab#data-collection-status), which shows when GPS data last arrived, or run the sensor query from the [Data Portal queries tutorial](/blog/check-sensors-from-the-dashboard) with `$maxHours` set to 24.
- No survey in three days: hover over **Last Active** on the Users tab to see when the participant last completed an activity, or run the tutorial's survey query with `$days` set to 3.
- GPS coverage below 50%: the dashboard does not show coverage, so this one needs [Cortex](/developer/cortex), mindLAMP's Python package for data analysis. Its [`data_quality`](/sensors-data/usage#data-quality-monitoring) feature calculates coverage the same way the study did.

**When data stop, ask for the same three things the study did.** Ask the participant to turn off Low Power Mode or Battery Saver, confirm that mindLAMP still has its permissions, and open the app and complete an activity. If the app was swiped closed or crashed, opening it again restarts background collection. The [troubleshooting steps](/sensors-data/usage#troubleshooting) list the settings for iPhone and Android.

Both papers give the full methods and results. The 2026 paper's supplementary materials include its setup checklists, monitoring scripts, and email templates, written to be adapted by other studies.
