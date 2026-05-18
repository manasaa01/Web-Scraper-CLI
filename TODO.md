# TODO

## Phase 1 - Scaffold
- [x] Create backend FastAPI + Playwright project structure and minimal API endpoints
- [x] Create frontend React + Vite project structure and terminal UI that calls backend
- [x] Add root README with setup/run instructions

## Phase 2 - Core command loop
- [x] Implement backend browser session manager (Playwright browser/context + per-session pages)
- [x] Implement endpoints: `navigate`, `show code`, `capture`, `click`, `extract`, `screenshot`
- [x] Implement frontend command dispatcher + result rendering (text/html + screenshot preview)

## Phase 3 - Basic polish
- [ ] Add input validation + consistent response schema
- [x] Add example commands in README

## Phase 4 - Test
- [ ] Run backend
- [ ] Run frontend
- [ ] Verify command flow end-to-end
