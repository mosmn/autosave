# AutoSave Analytics & GTM Event Reference

AutoSave uses a unified client-side conversion tracker (`src/lib/analytics.ts`) loaded globally via `src/layouts/BaseLayout.astro`.

Every tracked event is:
1. Pushed to `window.dataLayer` as `{ event: '<event_name>', ...params }` for Google Tag Manager (`GTM-K9P6ZHLC`).
2. Sent to Google Analytics 4 (`G-9467XFRGK1`) via `window.gtag('event', '<event_name>', { ...params, transport_type: 'beacon' })`.

All analytics calls are wrapped in silent guards so ad blockers, blocked `googletagmanager.com` requests, or strict browser privacy modes never throw uncaught exceptions or delay WhatsApp navigation.

## Privacy Guardrails (Zero PII)

Event payloads intentionally exclude:
- Phone numbers
- User-typed search queries or free text
- Full WhatsApp prefilled message strings
- URL query parameters and hash fragments (`page_path` uses `window.location.pathname` only)

---

## Custom Events

### 1. `whatsapp_click`

Fired in the `document` **capture phase** on every WhatsApp CTA click (Arabic and English `wa.me` / `whatsapp.com` / `api.whatsapp` anchors and `#whatsapp-float-btn`), running before bubble-phase `e.stopPropagation()` handlers in `BaseLayout.astro` and `WhatsAppFloat.astro`.

| Parameter | Type | Required | Values / Examples |
| :--- | :--- | :--- | :--- |
| `language` | `string` | Yes | `'ar'` or `'en'` |
| `page_path` | `string` | Yes | Pathname only, e.g. `'/tools/ac-diagnostic/'`, `'/en/'` |
| `cta_location` | `string` | Yes | `'floating_button'`, `'programmatic_cta_primary'`, `'programmatic_cta_secondary'`, `'tool_cta'`, `'tool_empty_state_cta'`, `'header'`, `'footer'`, `'inline_link'` |
| `tool_name` | `string` | Conditional | Included on tool widget CTAs (`'ac_diagnostic'`, `'freon_calculator'`, `'repair_cost_calculator'`, `'obd_code_lookup'`, `'fuel_ac_calculator'`) |
| `has_prefilled_message` | `boolean` | Yes | `true` if the target WhatsApp URL includes a non-empty `text` query parameter; otherwise `false` |

### 2. `tool_result_generated`

Fired when a visitor completes an interactive diagnosis, lookup, or calculation in one of the five tool widgets.

| Parameter | Type | Required | Values / Examples |
| :--- | :--- | :--- | :--- |
| `tool_name` | `string` | Yes | `'ac_diagnostic'`, `'freon_calculator'`, `'repair_cost_calculator'`, `'obd_code_lookup'`, `'fuel_ac_calculator'` |
| `language` | `string` | Yes | `'ar'` or `'en'` |
| `page_path` | `string` | Yes | Pathname only |
| `result_category` | `string` | Yes | Non-PII category enum: diagnostic result ID (e.g. `'zero-gas-or-electrical'`), vehicle/gas spec (e.g. `'sedan_R134a'`), repair selection (e.g. `'sedan_compressor_denso'`), OBD filter/match state (e.g. `'pressure'`, `'false-alarm'`, `'search_match'`, `'no_match'`), or engine/fuel tier (e.g. `'4cyl_91'`) |

### 3. `tool_booking_click`

Fired when a visitor clicks a WhatsApp booking CTA inside one of the five interactive tool widgets.

| Parameter | Type | Required | Values / Examples |
| :--- | :--- | :--- | :--- |
| `tool_name` | `string` | Yes | Matching `tool_name` from `tool_result_generated` |
| `language` | `string` | Yes | `'ar'` or `'en'` |
| `page_path` | `string` | Yes | Pathname only |
| `result_category` | `string` | Yes | Non-PII category of the active result or OBD code category |
| `cta_location` | `string` | Yes | `'tool_cta'` or `'tool_empty_state_cta'` |

---

## Recommended GTM Workspace Configuration

> Note: GTM workspace tags are managed externally in Google Tag Manager (`GTM-K9P6ZHLC`).

1. **Data Layer Variables** (Version 2):
   - `DLV - language` -> `language`
   - `DLV - page_path` -> `page_path`
   - `DLV - cta_location` -> `cta_location`
   - `DLV - tool_name` -> `tool_name`
   - `DLV - has_prefilled_message` -> `has_prefilled_message`
   - `DLV - result_category` -> `result_category`
2. **Custom Event Triggers**:
   - `CE - whatsapp_click` -> Event name: `whatsapp_click`
   - `CE - tool_result_generated` -> Event name: `tool_result_generated`
   - `CE - tool_booking_click` -> Event name: `tool_booking_click`
3. **GA4 Conversion Setup**:
   - Since `src/lib/analytics.ts` already invokes `gtag('event', ...)` directly for `G-9467XFRGK1`, avoid firing duplicate GA4 Event tags for `G-9467XFRGK1` in GTM unless migrating GA4 exclusively to GTM. Use the GTM triggers above for Google Ads conversions, Meta/Snap/TikTok pixels, or server-side tagging.
