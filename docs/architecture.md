# Architecture

Status: **proposed**. The website and demo workspace run entirely in the browser on sample productions. None of the AWS services below are deployed or connected.

## Today: browser-only demo

- Vite + React single-page app served as static files (`dist/`).
- Sample productions, script drafts and cue sheets live in `src/workspace`; revision comparison and the assistant are deterministic functions with unit tests.
- Demo state persists in `localStorage`. Roles are switched in the UI, not authenticated.

## Why AWS

A production goes through dozens of script drafts, and every cue must stay tied to the right line across all of them — live, for several departments at once. On AWS, storage, live sync, comparison jobs and model access run as managed services, and each company’s unreleased scripts stay isolated as they grow from one show to a season of touring productions.

## Proposed production service

| Stage | Services | What happens |
|---|---|---|
| 1. Import | Amazon S3, AWS Lambda | Each draft is uploaded and parsed into scenes and numbered lines, so cues point at moments rather than pages |
| 2. Plan | Amazon Aurora PostgreSQL, AWS AppSync | Lighting, sound and scene-change cues are anchored to lines and synced live across the prompt desk, designers and production office |
| 3. Compare | AWS Lambda, AWS Step Functions | A deterministic diff finds lines that were cut, moved or reworded, and flags every cue anchored to them |
| 4. Suggest | Amazon Bedrock | For a cue whose line changed, a model may suggest where the trigger now sits; a person must accept it |
| 5. Review & export | Amazon Cognito, Amazon SES | Reviews routed by department, signed off by the stage manager; department cue sheets exported |
| Across every stage | AWS Lambda, Amazon CloudWatch, AWS KMS | Processing, monitoring and alarms, company-specific encryption keys |

Website lead capture posts to HubSpot (see `docs/crm-plan.md`). If a server-side intake is needed later, Amazon API Gateway + Lambda can validate and forward submissions, with Amazon SES notifying the founders.

### Design rules

1. **People decide every cue.** Flags are reasons to look again; suggestions apply only when accepted.
2. **The script is never rewritten.** Stagewoven reads drafts; it does not write or edit them.
3. **Not a show-control system.** It plans and documents cues; it never fires desks, consoles or automation.
4. **Company isolation and confidentiality.** Every record carries a company identifier; model calls receive only the lines needed; scripts are never used for training.

## Roles, audit and assistant

- Roles (stage manager, deputy, designers, coordinators) are defined in `src/data/roles.ts`; the demo checks every action and production enforces the same rules on the server.
- Cue edits, comparisons, assignments, accepted suggestions and approvals go to an append-only audit log the stage manager can export.
- The assistant answers only from the production data the current role may see and lists the records it used.
