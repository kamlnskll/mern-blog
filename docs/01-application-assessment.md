# Application security assessment

Subject: [kamlnskll/mern-blog](https://github.com/kamlnskll/mern-blog) at commit `3505579`.
Method: source reading and `npm audit` on the lockfiles, 2027-01-01. The application has not been run yet, so behaviour described below is read from the code and still needs confirming at runtime.

## How it is built

- API: Express 4, Mongoose 6, entry `api/index.js`, port 8080. Routes `/api/posts` and `/api/users`.
- Client: React 18 with Create React App, Tailwind. API address `http://localhost:8080` is hard-coded in several files.
- Auth: JWT (15 minutes) returned in the response body and kept in `localStorage`.

## Findings

| ID | Severity | Finding | Location | Planned action |
|---|---|---|---|---|
| A1 | Critical | Registration takes `isAdmin` from the request body, so anyone can create an administrator | `api/controllers/user.js` | Ignore the field; seed the admin |
| A2 | Critical | `.env` with database and JWT secret variables is committed | `api/.env` | Do not import it; never reuse the values; scan history for secrets |
| A3 | High | Post update passes the whole request body to `$set`, and create passes it to the model | `api/controllers/post.js` | Allow-list fields and validate |
| A4 | High | `requireAdmin` sends no response to non-admins, so requests hang | `api/utils/authMiddleware.js` | Return 403 |
| A5 | Medium | Token is signed with `id` but read as `_id`, so `req.user` is not the caller | `api/utils/authMiddleware.js` | Use one claim name |
| A6 | Medium | Token stored in `localStorage`, readable by any injected script | `client/src` | Assess moving to an HttpOnly cookie |
| A7 | Medium | CORS allows every origin; no rate limiting or request validation | `api/index.js`, routes | Restrict, limit, validate |
| A8 | Medium | Errors are re-thrown from async handlers with no error handler | controllers | Central error handling |
| A9 | Low | `node_modules` is committed (2,293 files) | `api/node_modules` | Do not import it |
| A10 | Low | Unneeded packages named `-` and `g`; `nodemon` used as the production start command | `api/package.json` | Remove; start with `node` |
| A11 | Low | `shortDesc` is declared as `{ string: String }` | `api/models/Posts.js` | Fix the schema |

## Dependency vulnerabilities (`npm audit`)

| Package set | Critical | High | Moderate | Low | Total |
|---|---|---|---|---|---|
| API | 4 | 15 | 1 | 4 | 24 |
| Client | 8 | 47 | 24 | 14 | 93 |

The client figure includes build tooling, because Create React App (`react-scripts`) is listed as a runtime dependency. A gate on High and Critical would fail on day one. Plan: upgrade the API packages, move the client to Vite, and record any remaining exceptions with a reason and expiry date.

## Remediation (2027-01-01)

The sections above describe the upstream code. This is what changed.

| ID | Status | Change | Checked by |
|---|---|---|---|
| A1 | Fixed | `isAdmin` is ignored at registration; `npm run seed:admin` creates the administrator; checkbox removed | `api/test/api.test.js` |
| A2 | Partly fixed | `.env` removed from the tree; `.env.example` added. The values remain in upstream history (gitleaks: 2 findings) and must be treated as compromised | gitleaks |
| A3 | Fixed | Allow-listed, type-checked post fields with schema validation | API tests |
| A4 | Fixed | Non-admins get 403 | API tests |
| A5 | Fixed | Token uses `sub`; the role is read from the database | API tests |
| A6 | Open | Token is still in `localStorage` | |
| A7 | Fixed | CORS removed (same origin through a proxy), rate limit on auth routes, input checks, `helmet` | API tests |
| A8 | Fixed | Central error handler that hides internal details | Code review |
| A9 | Fixed | `node_modules` removed from the tree | `git status` |
| A10 | Fixed | Junk packages and `nodemon` removed | `package.json` |
| A11 | Fixed | `shortDesc` is a string | API tests |
| A12 | Fixed | Found during the work: the client printed the login token to the browser console | Source search |
| A13 | Open | The client does not log out when the 15 minute token expires | |
| A14 | Open | Images are loaded from `placeimg.com`, an external placeholder service | |

`npm audit` after the upgrade: API 0 (was 24), client 0 (was 93). The client moved from Create React App to Vite 8.

## Licence

The repository has no licence file, so reuse rights are not granted beyond what GitHub's terms allow (viewing and forking). Fork it with attribution, or ask the author for a licence.

## Code map

`graphify` (code only) found 184 nodes, 329 edges and 13 communities: [report](evidence/graph-upstream/GRAPH_REPORT.md), [interactive graph](evidence/graph-upstream/graph.html). Five JSX files had parse errors and are only partly represented.
