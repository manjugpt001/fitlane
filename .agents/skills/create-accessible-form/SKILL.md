# Create Accessible Form

Use this skill when creating a form, dialog, search field, or filter control.

## Requirements

- Every input has a visible label or an appropriate accessible name.
- Group related controls with `fieldset` and `legend` when useful.
- Associate validation messages with controls using `aria-describedby`.
- Mark invalid fields with `aria-invalid` and provide clear, actionable messages.
- Use real buttons and submit behavior; do not replace controls with clickable non-semantic elements.
- Preserve keyboard focus and provide a visible focus style.
- Disable submit only when the user understands why, and prevent duplicate submissions.
