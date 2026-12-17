# Task properties

Read mapped source data directly from the current GitHub sub-issue. Show the destination property and proposed value in the preview, recheck before writing and verify on reread. Skip absent or disabled mappings independently. Never populate an internal ID.

Use the GitHub issue number for `number`. Preserve the full GitHub timestamps for `createdAt` and `updatedAt`, including time zone. Refresh these source fields on updates under shared conflict review.

## Initial status

When `status` is mapped, read the current state and closure reason. Use the matching live option on creation only.

| GitHub | Notion |
| --- | --- |
| Open, including reopened | A fazer |
| Closed as completed | Finalizado |
| Closed as not planned | Cancelado |

If a closed issue has an unclear reason, flag it for review before assigning a status. On updates report discrepancies and retain the page status.

Show and preserve the template's assignee and notes, including any notes in the body. Leave them untouched on updates too.

## Initial category

For a mapped `category` on creation, read the complete current options from Tasks. Suggest one existing option and explain the fit using the sub-issue's scope. If none fits, warn in the preview and propose an empty category. Explicitly show any template default this would replace or clear. Apply the approved result after the template settles. Never create options. Preserve existing category choices on updates.
