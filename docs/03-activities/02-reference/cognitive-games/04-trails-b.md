---
slug: "/activities/reference/trails-b"
sidebar_position: 4
sidebar_label: Trails B
title: "Trails B"
---

import {GameDomains, GameStudies} from '@site/src/components/CognitiveGames';

# Trails B


Trails B is a digital adaptation of Part B of the Trail Making Test. The participant selects dots containing numbers and letters in ascending order, alternating between numbers and letters (1-A-2-B-3-C...). Unlike the paper-and-pencil version, participants tap each dot discretely rather than drawing a continuous line.

**ActivitySpec:** `lamp.trails_b`

**Cognitive domain:** <GameDomains slug="trails-b" />

## Try it

<iframe src="/play/play?game=trails-b" title="Play Trails B" loading="lazy" style={{width: '100%', maxWidth: '420px', height: '740px', border: 'none'}}></iframe>

## Configuration

1. Navigate to the Activities tab and click **+ Add**.
2. Select **Trails B**.
3. Configure the following settings:

| Setting | Description |
|---------|-------------|
| **Number of dots for Level 1** | 10 or 12 |
| **Timeout period for Level 1** | Time limit in seconds |
| **Number of dots for Level 2** | 20 or 24 |
| **Timeout period for Level 2** | Time limit in seconds |

**Configuring Trails B in the dashboard:**
<img src="/img/cognitive-games/trails-b-customization.png" alt="Trails B dashboard configuration" style={{width: "100%", maxWidth: "760px"}} />

### Sample Instructions

*"For this game, you will alternate between tapping on numbers and letters in increasing order: for instance, 1-A-2-B etc."*

## Usage

The participant sees an array of dots containing numbers and letters and must tap them in ascending order, alternating between numbers and letters (1, A, 2, B, and so on). The game has three levels, and all three alternate numbers and letters. The first level uses the Level 1 dot count, and the second and third use the Level 2 dot count. Five mistakes end the game.

### Scoring

Scoring is based on the accuracy with which the user taps out each sequence.

<details>
<summary>References</summary>

1. Army Individual Test Battery (1984)

</details>

## Published studies

<GameStudies slug="trails-b" />

## Data

### static_data

| Field | Type | Description |
|-------|------|-------------|
| `score` | number | Overall score |
| `correct_answers` | number | Correct taps |
| `wrong_answers` | number | Incorrect taps |
| `total_questions` | number | Total items |
| `total_taps` | number | Total taps made |
| `total_items` | number | Total dots to connect |
| `percentageCorrectOverall` | number | Overall accuracy percentage |
| `total_levels` | number | Number of levels completed |
| `end_reason` | string | "completed", "timeout", "too_many_mistakes", or "manual_exit" |
| `point` | number | Score indicator |
| `level_summaries` | array | Per-level breakdown (see below) |
| `questionnaire` | object | Post-game ratings: clarity (1-5), happiness (1-5) |

Each entry in `level_summaries`:

| Field | Type | Description |
|-------|------|-------------|
| `duration_ms` | number | Time spent on this level (ms) |
| `correct_taps` | number | Correct dot taps |
| `wrong_taps` | number | Incorrect taps |
| `total_items` | number | Total dots in this level |
| `sequence` | string | Expected sequence type |
| `dot_positions` | array | Dot coordinates |

### temporal_slices

| Field | Type | Description |
|-------|------|-------------|
| `item` | string | Label of the dot tapped |
| `type` | boolean | `true` = correct, `false` = incorrect |
| `value` | null | Unused |
| `duration` | number | Time since last tap (ms) |
| `level` | number | Game level (1-3) |
| `tapped` | string | What was tapped |
| `expected` | string | What should have been tapped |
| `correct` | boolean | Whether the tap was correct |

### Cortex Features

[`trails_b`](/developer/cortex/features/raw-features) (raw). No primary or secondary Cortex features currently process Trails B data.

View in [Portal](/app/app-tabs/portal) | [Python SDK](/developer/api-sdks/python-sdk) | [API Reference](/activities/reference)
