## Setup

```
npm install
cd frontend && npm install && cd ..
npm test
npm run dev
cd frontend && npm run dev && cd ..
```

- View the app over http://localhost:5173/

## Assumptions

- Users "log in" by selecting a role (hardcoded).
- Leave balance is tracked per employee.
- Date format: YYYY-MM-DD.
- Overlapping leave = any day overlap with existing _approved_ or _pending_ leave.

## Approach

- In-memory data store.
- Role enforced via mock user ID in request header.
- Simple validation on backend; UI feedback on errors.
