# Westeros Wiki

A Game of Thrones / A Song of Ice and Fire wiki built with **React 19**, **React Router**, **Vite** and **Tailwind CSS 4**.
The character, house and book records come live from [An API of Ice and Fire](https://anapioficeandfire.com).

**Live demo:**   https://westeros-wiki.vercel.app/
**Repository:**  https://github.com/Denkovic/westeros-wiki

## Run locally

```bash
npm install
npm run dev      # development server
npm run build    # production build in dist/
```

## Features

- Nine great-house arms on the home page, followed by character search, featured characters and recently viewed entries
- Three listing pages (Books, Characters, Houses) with grid layout and pagination
- Three detail pages with dynamic routes (`/books/:id`, `/characters/:id`, `/houses/:id`) and related items resolved from API links
- Debounced text search plus filters and sorting on every list; state lives in the URL so views can be shared and the back button works
- Favorites saved in localStorage, shown in a Favorites page and a navbar counter
- Loading skeletons, error messages with retry, empty states, 404 page
- Responsive layout with a collapsible mobile menu, visible keyboard focus, reduced-motion support

## Project structure

```
src/
  components/  reusable UI (Navbar, Footer, cards, SearchBar, Pagination, ...)
  pages/       one component per route
  hooks/       useAsync, useCollection, useResources, useListParams, useDebounce, ...
  services/    api.js, the only place that calls fetch
  context/     FavoritesContext
  utils/       pure helpers and localStorage wrappers
```

## Design decisions

- **Why the whole collection is loaded:** the API only supports exact-match filters, so partial-text search is impossible on the server. `fetchCollection` loads all pages in parallel batches, shows results as they arrive, and caches them for the session.
- **Caching:** a URL-keyed in-memory cache means a related item is never fetched twice.
- **Aborted requests:** hooks abort in-flight requests on unmount, so slow responses cannot overwrite newer ones.
- **Images:** Local WebP files are keyed by API resource ID. Character pages prioritize show portraits, followed by book-world artwork (including artist illustrations). House pages use heraldic arms. Select the caption on a detail page for the image source. Entries without matched artwork display their initials.

## Reading and genealogy

Character biographies distinguish the novels from television appearances. Each book has its own reading overview. Genealogies use locally stored family relationships from A Wiki of Ice and Fire and the API. Published diagrams support name selection and scrolling. Supplemental profiles and trees load on demand.

## World map, swords and dragons

The map uses Leaflet with local tiles from Adam Whitehead’s 10,000 × 8,300 map of the known world. The map includes a place selector, keyboard panning and touch zoom. Sword and dragon profiles link to their lore and illustration sources. Dragon accounts follow the books unless a television detail is explicitly labelled.

## Test evidence

Chromium browser checks on the local production build, 27 November 2026. The browser replayed saved An API of Ice and Fire responses. The error test deliberately returned HTTP 503 before restoring the character response.

| What was tested | Expected result | Observed result |
| --- | --- | --- |
| Search Characters for Jon Snow and open the result | The matching character profile opens. | Passed. The heading was Jon Snow and the route was `/characters/583`. |
| Select Dorne in the Houses region filter and check both pages | Every matching house appears once, and all belong to Dorne. | Passed. The 24 entries on page one and 5 on page two matched all 29 Dorne house IDs in the API data. |
| Add Jon Snow to Favorites, open Favorites and reload | The saved character remains available after reload. | Passed. Jon Snow remained in Favorites with a link to his profile. |
| Return HTTP 503 for Arya Stark, restore the response and select Try again | The page explains the failure and can recover. | Passed. The error alert appeared, then the Arya Stark profile loaded after retry. |
| At 390 × 830, jump to Winterfell and select Reset map | Detailed tiles load at Winterfell, and reset restores the overview without horizontal page overflow. | Passed. High-detail tiles loaded, the selector returned to World overview and the page fit the viewport. |

## Deployment

Vercel: import the repo, framework preset *Vite*. `vercel.json` rewrites all routes to `index.html` so deep links work.
