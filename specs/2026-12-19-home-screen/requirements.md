# Requirements — Phase 1 Home screen

## Scope

This feature delivers the Home screen and the initial navigation shell:

- A tab bar with Home, Menu and My Bookings.
- A Home screen with the restaurant name, opening hours, temporary photo
  placeholder, and the two requested buttons.
- Simple Menu, My Bookings and Book a table placeholder screens.
- Expo template example code is removed using the reset script listed in the
  roadmap.

Menu browsing, dish details, table booking, booking storage and pre-orders are
outside this phase and remain for later roadmap phases.

## Decisions

- Home is the initial tab.
- Menu and My Bookings tabs each show a title and a short “Coming soon” line.
- “View menu” switches to the Menu tab.
- “Book a table” opens a placeholder screen with a title and a short “Coming
  soon” line. Booking itself is planned for Phase 3.
- The Home content is “Silk Road Kitchen” and “Open daily 11:00-23:00”.
- There is no Home wireframe photo. Use a plain colored box in the brand colours
  with the text “Photo” as a temporary photo placeholder. A real restaurant
  photo will replace it later.
- Follow `specs/tech-stack.md`: terracotta `#B5451B`, cream `#FFF8EE`, dark
  brown text `#3B2A20`, body text at least 18 pt, and buttons at least 56 px
  high.
- Use TypeScript, Expo, Expo Router and React Native `StyleSheet`; add no
  libraries.

## Context

- `specs/mission.md` calls for a simple mobile app for guests, including older
  people, with clear navigation and large buttons.
- `specs/roadmap.md` defines this as Phase 1 and specifies the Home content and
  tab bar. It says to follow the lab example because no Home wireframe photo
  exists.
- The existing photos in `docs/wireframes/` cover other screens and are
  reference material; they do not add ratings or favorites to this phase.
