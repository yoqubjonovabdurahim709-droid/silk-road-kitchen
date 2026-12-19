# Requirements — Book a table

## Goal and context

Implement Phase 3 of `specs/roadmap.md`: let a guest choose a date, time, and
party size, find a suitable free table, and save a booking locally. This phase
ends with a `requested` booking and a short message containing its booking
number. The pre-order and booking-confirmed screen belong to Phase 4.

The app follows `specs/mission.md`, `specs/tech-stack.md`, and the agreed
associations and booking flow documented in the tech stack. In particular,
there is no account, server, SMS, or payment. AsyncStorage is the local source
of saved customers, bookings, and the booking counter.

## Scope

- Add mock table data in `src/data/tables.ts`:

  | Table number | Seats |
  | --- | ---: |
  | 1 | 2 |
  | 2 | 2 |
  | 3 | 4 |
  | 4 | 4 |
  | 5 | 6 |
  | 6 | 8 |

- Add a Book a table screen reachable from Home.
- Offer date buttons for today and the following six days, inclusive.
- Offer whole-hour time buttons from 12:00 to 22:00 inclusive. When today is
  selected, do not offer times that have already passed.
- Provide a guest count selector from 1 to 8, defaulting to 4.
- On Check availability, find a free table that seats the requested party.
  Choose the suitable free table with the fewest seats.
- If the selected slot is available, show that time as available, then show
  name and phone fields and a large Request booking button.
- If no suitable table is available, suggest other available whole-hour times.
  Selecting a suggestion returns to the Book a table screen with that time
  selected.
- Save the guest's name and phone in the Customer record. Prefill those details
  for subsequent bookings.
- Request booking saves a booking with status `requested`, linked to its
  customer and assigned table. Show a short message with its booking number.
- Generate booking IDs locally from an AsyncStorage counter starting at 1001.
  The booking ID is the booking number/confirmation number. Increment it for
  each new booking.
- Availability applies to one exact date and whole-hour time slot. A booking
  occupies its assigned table for that slot only. A cancelled booking does not
  occupy a table.

## Decisions and context

- Keep the implementation within the current TypeScript, React Native, Expo
  Router, StyleSheet, mock-data, and AsyncStorage stack. AsyncStorage is already
  listed in `specs/tech-stack.md`; add no other library.
- Follow the agreed model: each booking belongs to one customer and reserves
  one table. A customer can have multiple bookings. Booking status is
  `requested | confirmed | cancelled`.
- The booking flow in this phase stops at `requested`. Pre-order creation and
  the confirmed screen are Phase 4 work, even though the wireframe illustrates
  them.
- Follow the tech-stack design rules: terracotta `#B5451B`, cream `#FFF8EE`,
  dark brown `#3B2A20`, body text at least 18 pt, and buttons at least 56 px
  high. Show money in UZS only; this phase has no price display requirement.
- The wireframe's half-hour times and dollar prices conflict with the tech
  stack; use whole-hour slots and UZS wherever prices appear.
- Keep the screen and logic simple to read, and follow the existing Expo Router
  and screen patterns in the project.

## Out of scope

- Pre-orders, cooking start times, and the booking-confirmed screen (Phase 4).
- Listing, viewing, or cancelling saved bookings (Phase 5).
- Login, backend services, SMS, online payment, ratings, and favorites.
