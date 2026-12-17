# Shared publication rules

Follow [settings](settings.md), [resources](resources.md) and [validation](validation.md) for the effective issue repository. Delegate settings changes to setup-notion. Keep connectors read-only until explicit [preview approval](interaction.md#authorization). Apply these rules per publication, pausing affected items on uncertainty.

## Partial setup

If required settings are missing, offer setup-notion for just those settings and their prerequisites. Preserve the requested issue URLs, scope, publication language and pending answers. On confirmation, resume the same request and revalidate the destination. Setup confirmation never authorizes publication. On cancellation, stop the affected operation without external writes.

## Identity

On every lookup, query the mapped issue property for equality with the full canonical issue URL across the selected source only, regardless of view, title or project. Follow all continuations, even after an empty batch or a match. If access fails, results are truncated or completeness is uncertain, report the blocker and pause even with partial matches.

Only a confirmed zero allows proposing creation. Keep an uncertain earlier creation pending until non-creation is confirmed independently.

## Determine the layout for a new page

Only for creation, read the selected source's live default before drafting and again before creating. Require affirmative evidence of a blank default or a specific native template belonging to this source. Never infer either from a previous ID, similar name, empty list, partial read or temporarily empty page. For a structured default inspect the current title, initial properties and full nested layout. Check connector support for applying the default and safely editing the intended areas.

If the default is uncertain, inaccessible or unusable, stop creation. Show accessible resources and what failed. Distinguish temporary failure, denied access and deletion only when supported by evidence. Offer retry, access repair, a compatible connector, changing the default in Notion or partial setup to correct the destination. Never substitute a different template. Refresh the preview and obtain new approval if the default changes.

## Update

For comparison or update, use the selected page as the layout even if the creation default changed or is inaccessible. Before drafting, read its properties and all nested blocks through the last page of each child list. Pause on incomplete reads. Keep the page's headings, order, hierarchy and formatting. Identify editable areas by meaning and retain block identities, comments, anchors and dynamic elements for verification.

For updates, treat uncertain authorship as a possible manual edit. Ask separately for each conflict whether to keep the current value, replace it with the proposal or adjust it. Wait for the decision or cancellation. Reflect each choice in related passages, including existing criteria, without overriding other contributions. Resolve resulting conflicts individually. Highlight differences retained against GitHub in the full preview. Never copy changes back to the issue.

## Recheck before writing

Immediately before creation and each batch of page edits, including after a wait or interruption, reread the source issue or sub-issue title and body and repeat destination validation. Compare the destination, active properties, options, links, applicable layout and full proposed content with the approved version. Account for verified progress. Check the live default before creation and the actual page once created. If a selected option disappeared, stop before writing. Never substitute another option. Reopen only the affected choice under its original number if applicable or use shared recovery for an invalid fixed value. Pause on incompatibility. For any material change, including publication language, refresh affected choices, reconcile differences and obtain fresh approval of the complete preview before repeating these checks.

## Creation

Require support for setting the mapped issue property to the canonical URL in the same request that creates one page with the verified default. Retain the returned ID and link in the conversation. If the outcome is uncertain, go to recovery.

For asynchronous application, check available status and reread the page at increasing intervals (for example after 2, 5, 10 and 20 seconds). Even after a success signal, require the expected properties and full nested structure before editing. If still incomplete at the limit, pause for recovery with the page link. Never rebuild or reapply a template.
