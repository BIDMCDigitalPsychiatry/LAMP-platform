---
slug: "/activities/reference/cats-and-dogs"
sidebar_position: 7
sidebar_label: Cats and Dogs
title: "Cats and Dogs"
---

import {GameDomains, GameStudies} from '@site/src/components/CognitiveGames';

# Cats and Dogs


Cats and Dogs is a simple memory task. Boxes on the screen briefly lift to show a dog, a cat, or nothing, and the participant then taps the boxes that hid the animal named in the instruction. The instruction changes between levels. In a study of people with schizophrenia, Castillo et al. (2025) grouped the game under working memory and attention.

**ActivitySpec:** `lamp.cats_and_dogs`

**Cognitive domain:** <GameDomains slug="cats-and-dogs" />

## Configuration

The game automatically progresses as levels are completed. No researcher-defined customization is necessary.

### Sample Instructions

*"In this game, you will see a screen with many boxes. These boxes will 'lift', revealing either a dog, cat, or nothing behind them. Your task is to tap the correct boxes, based on what is behind each box. The instructions for which boxes are correct will change depending on the level, so pay attention to the animals!"*

## Usage

Boxes on the screen temporarily disappear, revealing dogs or cats behind some of them. After the boxes reappear, the participant must select the boxes with the correct animal. As the game progresses, the instructions change — the participant must switch between selecting cats or dogs. Later trials require remembering more cues.

### Scoring

Scoring is based on the number of correct selections within the timeframe of the game.

<details>
<summary>References</summary>

1. Castillo, J. et al. (2025) Mobile cognitive remote assessment of schizophrenia: a global multi-site pilot study. Schizophrenia, 11, 144. DOI: [10.1038/s41537-025-00660-8](https://doi.org/10.1038/s41537-025-00660-8)

</details>

### Demo

<iframe width="560" height="315" src="https://www.youtube.com/embed/1EXixCUWfSQ?si=Ar06fr-daP7VCzNO" title="Cats and Dogs gameplay" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

### Screenshots

<img src="/img/cognitive-games/cats-and-dogs-gameplay.png" alt="Cats and Dogs gameplay" width="280" />

## Published studies

<GameStudies slug="cats-and-dogs" />

## Data

### static_data

| Field | Type | Description |
|-------|------|-------------|
| `point` | number | `2` if all correct, else `1` |
| `correct_answers` | number | Total correct taps |
| `wrong_answers` | number | Total incorrect taps |
| `total_questions` | number | Total trials (always 45) |
| `is_favorite` | boolean | Whether the participant favorited this activity |

### temporal_slices

| Field | Type | Description |
|-------|------|-------------|
| `item` | number | Box number (1–10) |
| `type` | boolean | `true` = correct, `false` = incorrect |
| `duration` | number | Time since last tap (ms) |
| `level` | number | Game level (1–3) |
| `value` | null | Unused |

### Cortex Features

[`cats_and_dogs`](/developer/cortex/features/raw-features) (raw) → [`game_level_scores`](/developer/cortex/features/primary-features#game-level-scores) (primary) → [`game_results`](/developer/cortex/features/secondary-features#assessment-results) (secondary)

Game results returns average tap time per level.

View in [Portal](/app/app-tabs/portal) | [Python SDK](/developer/api-sdks/python-sdk) | [API Reference](/activities/reference)
