# MongoDB Schema - trinity 

## Connection: `trinity`

### Databases:
- `admin` (not used)
- `trinity` (we are working only with this)

### Collections inside `trinity`:
1. `applications`
2. `contactsubmissions`
3. `jobs`
4. `paymentstatuses`
5. `selectedcandidates`
6. `users`

---

⚡ Rules for Development:
- Always use only the above collections.
- Do not create extra collections.
- Do not auto-generate extra fields unless explicitly defined.
- Backend (Node.js/Express/Mongoose) code should always map models to these exact collection names.
