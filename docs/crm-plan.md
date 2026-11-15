# CRM plan: demo requests and enquiries

Status: **proposed**. Without HubSpot configured, the form saves messages in the browser and offers a pre-filled email to the founders.

## Where leads come from

| Source | Tab | `enquiry_type` |
|---|---|---|
| `/contact` | General enquiry | `general` |
| `/contact?type=demo` (home early access, pricing buttons with `&plan=`) | Request a demo | `demo` |
| Home `#contact` | Links to both tabs | — |

## HubSpot set-up

1. Create one HubSpot form with the fields below and the custom contact properties marked *custom*.
2. Set `VITE_HUBSPOT_PORTAL_ID` and `VITE_HUBSPOT_FORM_GUID` (see `.env.example`), then rebuild.
3. Optional: create a "Product updates" subscription type and set `VITE_HUBSPOT_MARKETING_SUBSCRIPTION_ID`.
4. Update the privacy notice with the confirmed processor and retention period **before** going live.

| Form field | HubSpot property | Type | Tab |
|---|---|---|---|
| Full name | `firstname`, `lastname` | standard | both |
| Work email | `email` | standard | both |
| Company or production | `company` | standard | both (required for demo) |
| Topic | `contact_topic` | custom, dropdown (Product question, Pilot programme, Pricing, Partnership or integration, Technical or security question, Press or media, Other) | general |
| Company size | `company_size` | custom, dropdown (1–10, 11–50, 51–200, 201–1,000, 1,000+ people) | demo |
| Your role | `jobtitle` | standard | demo |
| Productions per year | `productions_per_year` | custom, dropdown | demo |
| Plan of interest | `plan_of_interest` | custom, dropdown | demo |
| Enquiry type | `enquiry_type` | custom, `general` / `demo` | both |
| Message | `enquiry_message` | custom, multi-line text | both |
| Consent (required) | `legalConsentOptions.consent` | sent as consent | both |

The hidden `website` field is a honeypot: if it is filled, nothing is sent.

## Pipelines (suggested)

- **Demo → pilot:** New request → Qualified (producing company, upcoming production) → Demo on own script → Pilot scoped (one production) → Pilot live → Customer.
- **Enquiries:** route by `contact_topic` — technical and security to the CTO, pricing, partnerships and press to the CEO.

Owner: Nneka Abdulrahman, Founder/CEO. Reply target: two working days.
