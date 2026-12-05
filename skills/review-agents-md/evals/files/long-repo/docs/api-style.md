# API style
- Validate every request body with a zod schema in apps/api/src/schemas/.
- Errors are JSON: { "error": { "code": string, "message": string } }.
- Routes are plural nouns: /users, /orders/:id.
