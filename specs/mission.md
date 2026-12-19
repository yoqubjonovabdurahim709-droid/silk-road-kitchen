# Mission

## Why

Silk Road Kitchen loses money every busy evening: some guests book and do not
come, and others wait too long for dishes that take an hour to cook.
The app lets guests book a table and order their main dishes in advance, so the
kitchen starts cooking on time, guests wait less, and fewer tables stay empty.

## What the app does

A mobile app where guests browse the menu, book a table, and pre-order their
dishes so the food is ready when they arrive.

## Who it serves

- **Guests** — families and friends in Tashkent, including older people. They
  want to see the menu with photos and prices, pick a time, and know for sure
  that their table is booked.
- **Kitchen staff** — the head chef needs every pre-ordered dish with its
  quantity, and the time when cooking must start. In the MVP, the pre-order
  and its cooking start time are stored locally; there is no kitchen screen or
  server.
- **Manager and owner** — the manager needs a simple app with big buttons and
  few steps; the owner wants fewer no-shows.

## Scope of the first version (MVP)

- Browse the menu with photos and prices in UZS
- Dish details (description, price, preparation time)
- Book a table: date, time, number of guests, with a free-table check
- Collect the guest's name and phone number once when booking and store them
  in the `Customer` record; this does not require an account or login
- Pre-order dishes (dish and quantity, total in UZS) at least 2 hours before
  the booking; exactly 2 hours is allowed
- Booking confirmation with a confirmation number
- My bookings: see and cancel bookings
- Store bookings and pre-orders locally, including each pre-order's cooking
  start time; the confirmation number is the booking identifier

The booking identifier and confirmation number are generated locally from an
AsyncStorage counter that starts at 1001.

## Not in the first version

- Online payment
- User accounts and login
- A real server or database (data is mock data and local storage)
- Ratings, favorites, reviews and loyalty points
- A separate app or screen for the kitchen staff
- SMS or other phone messages

## What success looks like

Within 3 months of launch, no-shows fall by 30% and at least half of the Friday
and Saturday bookings include a pre-order. The restaurant measures both targets
manually; the MVP does not track these metrics.
