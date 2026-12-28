---
sidebar_position: 7
sidebar_label: Telephony
title: "Telephony"
---

# Telephony (`lamp.telephony`)

Records call metadata (not content): whether each call was incoming, outgoing, or missed, and how long it lasted. No phone number or contact name is recorded.

## Configuration

- **SensorSpec:** `lamp.telephony`
- **Sampling:** Continuous (one event per call)
- **Platform:** iOS, Android

## Usage

Call events are recorded automatically. No participant action is required. Only metadata is captured — call audio content is never recorded by this sensor.

## Data

### Fields

| Field | Type | Description |
|-------|------|-------------|
| `type` | string | `"incoming"`, `"outgoing"`, or `"missed"`. iOS records only calls that connected, so `"missed"` comes from Android only. |
| `duration` | number | Call duration. Units depend on the app: Android sends milliseconds. The iOS app up to version 2023.5.2 sends whole seconds; newer iOS builds send milliseconds. Check the app version in [`lamp.analytics`](/sensors-data/reference/analytics) before combining data across platforms. |

### Example

```json
{
  "timestamp": 1649864919743,
  "sensor": "lamp.telephony",
  "data": {
    "type": "incoming",
    "duration": 24000
  }
}
```

### Cortex Features

[`telephony`](/developer/cortex/features/raw-features) (raw) → [`call_number`](/developer/cortex/features/secondary-features#communication), [`call_duration`](/developer/cortex/features/secondary-features#communication) (secondary)

Call features accept a `call_direction` parameter: `"all"`, `"incoming"`, or `"outgoing"`.

:::note
Text message features (`text_number`, `text_degree`) depend on the `messages_usage` raw feature from iOS SensorKit — not on `lamp.telephony`. See [Communication features](/developer/cortex/features/secondary-features#communication) for details.
:::

View in [Portal](/app/app-tabs/portal) | [Python SDK](/developer/api-sdks/python-sdk) | [API Reference](/sensors-data/reference)
