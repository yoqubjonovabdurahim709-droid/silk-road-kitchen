# Requirements — Phase 2 Menu

## Scope

This feature implements the second roadmap phase:

- Mock menu data with 2 or 3 items in each of three categories: Plov, Salads,
  and Drinks.
- A Menu screen grouped by category. Each item row has a “Photo” placeholder,
  name, price in UZS, and a “+” button.
- A Dish details screen with the selected item's name, description, price in
  UZS, preparation time in minutes, a quantity selector (`- 1 +`), and a large
  “Add to pre-order” button.
- Navigation from Menu to Dish details and back to Menu.
- The “+” and “Add to pre-order” controls show a short “Pre-order coming
  soon” message and do not save anything. Pre-order saving belongs to Phase 4.

Pre-order storage, booking, login, a server, and real photos are outside this
phase.

## Decisions

- Store mock data in `src/data/menu.ts` and follow the `MenuItem` class fields:
  `name`, `category`, `description`, integer `price` in UZS, and `prepMinutes`.
- Include these examples: a Plov item priced at 45 000 UZS with 60 minutes
  preparation time; Achichuk salad at 18 000 UZS with 10 minutes; and Tea at
  8 000 UZS with 5 minutes.
- Use a plain photo placeholder box labeled “Photo” for each item. Real photos
  will be added later.
- Format displayed prices in UZS, for example `45 000 UZS`. Do not show dollar
  prices.
- Follow the wireframes for the Menu and Dish details layout, applying the
  documented corrections: no ratings, no favorites, and prices only in UZS.
- Follow the design rules in `specs/tech-stack.md`: terracotta `#B5451B`, cream
  `#FFF8EE`, dark brown text `#3B2A20`, body text at least 18 pt, and buttons
  at least 56 px high.
- Use the existing TypeScript, Expo, Expo Router, React Native `StyleSheet`,
  and mock-data approach. Add no libraries.

## Context

- `specs/mission.md` describes a mobile app where guests browse a menu with
  photos and prices, then later book and pre-order dishes.
- `specs/roadmap.md` defines Phase 2 as mock MenuItem data, a category-grouped
  Menu screen, and Dish details. Quantity and pre-order saving are scheduled
  for Phase 4; this phase only includes the requested visible controls and
  “coming soon” feedback.
- `specs/tech-stack.md` defines the `MenuItem` fields, approved libraries and
  styling rules, and explicitly excludes ratings and favorites.
- `docs/wireframes/wireframes.jpg` provides the Menu and Dish details layout.
  Its dollar price, rating, and favorite examples conflict with the approved
  requirements and are not included.
- `docs/uml/class-diagram.jpg` has extra lines that conflict with the agreed
  model. Follow the corrected model in `specs/tech-stack.md`.
- `docs/uml/sequence-diagram.jpg` is an incorrect class diagram; use the
  agreed flow in `specs/tech-stack.md` rather than treating it as a sequence
  flow.
