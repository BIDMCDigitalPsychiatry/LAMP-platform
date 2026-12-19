---
slug: "/activities/reference/fragmented-letters"
sidebar_position: 16
sidebar_label: Fragmented Letters
title: "Fragmented Letters"
---

import {GameDomains, GameStudies} from '@site/src/components/CognitiveGames';

# Fragmented Letters

The participant identifies letters of the alphabet that have been partially "fragmented" — some pixels blend in with the background. Each session shows 10 letters, and each letter is 10% more fragmented than the one before. The participant says each letter aloud, and the recordings are scored afterward.

**ActivitySpec:** `lamp.fragmented_letters`

**Cognitive domain:** <GameDomains slug="fragmented-letters" />

## Try it

<iframe src="/play/play?game=fragmented-letters" title="Play Fragmented Letters" loading="lazy" style={{width: '100%', maxWidth: '420px', height: '740px', border: 'none'}}></iframe>

## Configuration

| Setting | Description |
|---------|-------------|
| **Starting Fragmentation** | How fragmented the first letter is: 30%, 40%, or 50% |

## Usage

Letters appear on screen one at a time, each more fragmented than the one before. The participant says each letter aloud, and the response is recorded. Fragmentation starts at the level set in the configuration and increases by 10% with each letter. The session ends after 10 letters. Responses are scored afterward from the recordings, not in the app.

<details>
<summary>References</summary>

1. Warrington, E. K. & James, M. (1991) The Visual Object and Space Perception Battery. Thames Valley Test Company.

</details>

## Published studies

<GameStudies slug="fragmented-letters" />

## Data

### static_data

No `static_data` is included in the normal completion payload. This is a known limitation — the activity records audio responses but does not evaluate correctness in-game.

### temporal_slices

One entry per level (up to 10 levels):

| Field | Type | Description |
|-------|------|-------------|
| `item` | string | The letter displayed (A-Z) |
| `value` | string | Base64-encoded audio recording of the participant's verbal response |
| `type` | null | Always null — correctness is not evaluated in-game (responses must be scored offline from the audio recordings) |
| `duration` | number | Time since previous recording completed (ms) |
| `level` | number | Fragmentation percentage at this level (increases by 10% per level) |

### Cortex Features

[`fragmented_letters`](/developer/cortex/features/raw-features) (raw). No primary or secondary Cortex features currently process Fragmented Letters data.

View in [Portal](/app/app-tabs/portal) | [Python SDK](/developer/api-sdks/python-sdk) | [API Reference](/activities/reference)
