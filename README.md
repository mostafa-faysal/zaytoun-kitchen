# Zaytoun Kitchen

Concept demo: a multi-page restaurant site (warm cream editorial design) with a working menu search and reservations API. Built by Devix as a **concept demo**. It is not a real business and not client work.

**Stack:** Next.js, Tailwind CSS + DaisyUI (custom theme), Axios + React Query, Zustand.

## API

GET /api/menu?q=, GET and POST /api/reservations. Data is in memory, so it resets when the server restarts.

## Run

```bash
npm install
npm run dev
```

## Structure

One component per file. Shared pieces live in `components/common`.

```
.gitignore
README.md
app/api-docs/page.jsx
app/api/menu/route.js
app/api/reservations/route.js
app/globals.css
app/layout.jsx
app/menu/page.jsx
app/page.jsx
app/reserve/page.jsx
app/story/page.jsx
components/common/ApiTester.jsx
components/common/Button.jsx
components/common/Container.jsx
components/common/ErrorAlert.jsx
components/common/Field.jsx
components/common/Kicker.jsx
components/common/PageHead.jsx
components/common/SelectInput.jsx
components/common/TextInput.jsx
components/home/Approach.jsx
components/home/Band.jsx
components/home/DishCard.jsx
components/home/FeaturedDishes.jsx
components/home/Hero.jsx
components/home/LeafArch.jsx
components/layout/Brand.jsx
components/layout/DemoBanner.jsx
components/layout/Footer.jsx
components/layout/FooterColumn.jsx
components/layout/Header.jsx
components/layout/NavLinks.jsx
components/menu/MenuItem.jsx
components/menu/MenuList.jsx
components/menu/MenuSearch.jsx
components/menu/MenuSection.jsx
components/providers/QueryProvider.jsx
components/reserve/FormErrors.jsx
components/reserve/ReservationForm.jsx
components/reserve/ReservationResult.jsx
components/reserve/VisitFacts.jsx
components/story/TeamGrid.jsx
components/story/TeamMember.jsx
components/story/Timeline.jsx
components/story/TimelineItem.jsx
hooks/useCreateReservation.js
hooks/useMenu.js
jsconfig.json
lib/menuData.js
lib/store.js
next.config.mjs
package.json
postcss.config.mjs
services/http.js
services/menuService.js
services/reservationService.js
stores/useMenuStore.js
stores/useReservationStore.js
```
