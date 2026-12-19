---
sidebar_label: Overview
title: "Cognitive Games"
description: "mindLAMP's 30 cognitive games, grouped by domain — attention, working memory, processing speed, executive function, learning & memory, spatial cognition, language, social cognition, and decision-making."
slug: /activities/reference/cognitive-games
---

import {GamesCatalog} from '@site/src/components/CognitiveGames';

# Cognitive Games

> For a high-level overview of data collection capabilities, see [Collect Rich Data](/capabilities/collect).

mindLAMP includes **30 cognitive games**: brief, tap-based tasks built on established tests from cognitive psychology and neuropsychology.

<GamesCatalog />

## Data & scoring

Every game produces an [**ActivityEvent**](/activities/data) with a session-level summary (`static_data`) and per-action detail (`temporal_slices`), so both the outcome and the process behind it are available in the raw data export. Each game's main output is computed in-app and stored on each event (Fragmented Letters is the exception — it is scored offline from its audio responses).

A subset of the games — Jewels A and B, Spatial Span, Cats and Dogs, Pop the Bubbles, and Balloon Risk — also feed derived **Cortex** features for longitudinal analysis. The [Activity Reference](/activities/reference) lists each game's ActivitySpec identifier and its current Cortex status.

## Used in research

mindLAMP's cognitive games have been validated against gold-standard neuropsychological measures: the Jewels Trail Tests (digital Trail Making analogs) have been validated against the paper Trail Making Test in schizophrenia ([Shvetz et al., 2021](https://doi.org/10.1038/s41537-021-00194-9)) and in major depression ([Thérond, 2021](https://hdl.handle.net/20.500.14718/41234)). The broader smartphone battery has been evaluated in multi-site schizophrenia cohorts ([Castillo et al., 2025](https://doi.org/10.1038/s41537-025-00660-8)).

These assessments have also been used in longitudinal digital-phenotyping research across schizophrenia ([Liu et al., 2019](https://doi.org/10.1016/j.scog.2019.100144)), Parkinson's disease ([Weizenbaum et al., 2021](https://doi.org/10.1017/s1355617721000503)), and first-episode psychosis ([Lakhtakia et al., 2022](https://doi.org/10.1177/20552076221133758)).

For the full list of studies, see [Publications](/publications).
