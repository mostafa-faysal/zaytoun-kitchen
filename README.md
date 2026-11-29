# Zaytoun Kitchen

Concept demo:  a fuller multi-page site. Pages: Home, Menu, Gallery, Private events, About, Contact, Reserve. Built by Devix as a **concept demo**. It is not a real business and not client work.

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
app/about/page.jsx
app/api/menu/route.js
app/api/reservations/route.js
app/contact/page.jsx
app/events/page.jsx
app/gallery/page.jsx
app/globals.css
app/layout.jsx
app/menu/page.jsx
app/page.jsx
app/reserve/page.jsx
components/about/TeamGrid.jsx
components/about/TeamMember.jsx
components/about/Timeline.jsx
components/about/TimelineItem.jsx
components/common/Button.jsx
components/common/Container.jsx
components/common/ErrorAlert.jsx
components/common/Field.jsx
components/common/Kicker.jsx
components/common/PageHead.jsx
components/common/Photo.jsx
components/common/SectionTitle.jsx
components/common/SelectInput.jsx
components/common/TextInput.jsx
components/contact/Faq.jsx
components/contact/FaqItem.jsx
components/contact/HoursTable.jsx
components/contact/MapBlock.jsx
components/events/PackageCard.jsx
components/events/PackageList.jsx
components/gallery/GalleryGrid.jsx
components/home/ChefSplit.jsx
components/home/DishCard.jsx
components/home/FullBleed.jsx
components/home/GalleryStrip.jsx
components/home/Hero.jsx
components/home/Intro.jsx
components/home/ReviewCard.jsx
components/home/Reviews.jsx
components/home/SignatureDishes.jsx
components/home/VisitBand.jsx
components/layout/Brand.jsx
components/layout/DemoBanner.jsx
components/layout/Footer.jsx
components/layout/FooterColumn.jsx
components/layout/Header.jsx
components/layout/NavLinks.jsx
components/layout/TopStrip.jsx
components/menu/MenuItem.jsx
components/menu/MenuList.jsx
components/menu/MenuSearch.jsx
components/menu/MenuSection.jsx
components/menu/MenuTabs.jsx
components/providers/QueryProvider.jsx
components/reserve/FormErrors.jsx
components/reserve/ReservationForm.jsx
components/reserve/ReservationResult.jsx
components/reserve/VisitFacts.jsx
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
