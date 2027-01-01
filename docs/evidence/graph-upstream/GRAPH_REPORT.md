# Graph Report - appsrc  (2027-01-01)

## Corpus Check
- 38 files · ~6,197 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: (none) 1)

## Summary
- 184 nodes · 329 edges · 13 communities (8 shown, 5 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 8 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- client/package.json
- App.js
- api/index.js
- api/package.json
- Learn More
- Home.jsx
- src/index.js
- manifest.json

## God Nodes (most connected - your core abstractions)
1. `react` - 22 edges
2. `useAuthContext()` - 18 edges
3. `App()` - 13 edges
4. `react-router-dom` - 12 edges
5. `axios` - 9 edges
6. `validator` - 6 edges
7. `EditPost()` - 6 edges
8. `Home()` - 6 edges
9. `express` - 5 edges
10. `mongoose` - 5 edges

## Surprising Connections (you probably didn't know these)
- `App()` --calls--> `Home()`  [EXTRACTED]
  client/src/App.js → client/src/pages/Home.jsx
- `PostList()` --calls--> `useAuthContext()`  [EXTRACTED]
  client/src/components/PostList.jsx → client/src/hooks/useAuthContext.js
- `registerUser` --calls--> `generateAccessToken()`  [EXTRACTED]
  api/controllers/user.js → api/utils/authMiddleware.js
- `loginUser` --calls--> `generateAccessToken()`  [EXTRACTED]
  api/controllers/user.js → api/utils/authMiddleware.js
- `App()` --calls--> `Footer()`  [EXTRACTED]
  client/src/App.js → client/src/components/Footer.jsx

## Import Cycles
- None detected.

## Communities (13 total, 5 thin omitted)

### Community 0 - "client/package.json"
Cohesion: 0.06
Nodes (38): browserslist, development, production, dependencies, axios@^0.27.2, daisyui@^2.19.0, react@^18.2.0, react-router-dom@^6.3.0 (+30 more)

### Community 1 - "App.js"
Cohesion: 0.17
Nodes (15): App(), Footer(), Navbar(), useAuthContext(), useLogout(), About(), Admin(), Contact() (+7 more)

### Community 2 - "api/index.js"
Cohesion: 0.11
Nodes (22): createPost(), deletePost(), getPostById(), getPosts(), updatePost(), getUserData, loginUser, registerUser (+14 more)

### Community 3 - "api/package.json"
Cohesion: 0.09
Nodes (27): author, dependencies, bcrypt@^5.0.1, body-parser@^1.20.0, cookie-parser@^1.4.6, dotenv@^16.0.1, express-async-handler@^1.2.0, g@^2.0.1 (+19 more)

### Community 4 - "Learn More"
Cohesion: 0.14
Nodes (13): Advanced Configuration, Analyzing the Bundle Size, Available Scripts, Code Splitting, Deployment, Getting Started with Create React App, Learn More, Making a Progressive Web App (+5 more)

### Community 5 - "Home.jsx"
Cohesion: 0.31
Nodes (6): validator@^13.7.0, EmailCapture(), Hero(), PostList(), Home(), validator

### Community 6 - "src/index.js"
Cohesion: 0.28
Nodes (6): react-dom@^18.2.0, AuthContext, AuthContextProvider(), authReducer(), root, react-dom

### Community 7 - "manifest.json"
Cohesion: 0.25
Nodes (7): background_color, display, icons, name, short_name, start_url, theme_color

## Knowledge Gaps
- **2 isolated node(s):** `react-app`, `react-app/jest`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 58 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `App.js` to `client/package.json`, `Home.jsx`, `src/index.js`, `Featured.jsx`, `PostSearch.jsx`?**
  _High betweenness centrality (0.105) - this node is a cross-community bridge._
- **What connects `react-app`, `react-app/jest` to the rest of the system?**
  _2 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `client/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05975609756097561 - nodes in this community are weakly interconnected._
- **Why does `react-router-dom` connect `App.js` to `client/package.json`?**
  _High betweenness centrality (0.033) - this node is a cross-community bridge._
- **Should `api/index.js` be split into smaller, more focused modules?**
  _Cohesion score 0.11182795698924732 - nodes in this community are weakly interconnected._
- **Why does `dependencies` connect `client/package.json` to `Home.jsx`, `src/index.js`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._
- **Should `api/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.09259259259259259 - nodes in this community are weakly interconnected._