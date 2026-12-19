# Roadmap

Phases are small: each one is a slice of the app that can be built, checked
and merged on its own.

## Phase 1 — Home screen

- [ ] Remove the example code of the Expo template (`npm run reset-project`)
- [ ] Tab bar with Home, Menu and My Bookings
- [ ] Home screen as in `docs/wireframes/`: restaurant name, photo, opening
      hours, "Book a table" and "View menu" buttons

## Phase 2 — Menu

- [ ] Mock data for menu items, following the `MenuItem` class
- [ ] Menu screen grouped by category, with photo, name and price in UZS
- [ ] Dish details screen

## Phase 3 — Book a table

- [ ] Mock data for tables (number, seats), following the `Table` class
- [ ] Book a table screen as in `docs/wireframes/`: date, time buttons,
      guests selector (− / +)
- [ ] `isFree(date, time)` and `findFreeTable(date, time, guests)` logic,
      as in the sequence diagram
- [ ] "Check availability": show the time as available, or suggest other times
- [ ] Save the booking with status `requested` (AsyncStorage)

## Phase 4 — Pre-order

- [ ] Dish details: quantity selector and "Add to pre-order"
- [ ] Pre-order screen: dishes with quantities, total in UZS
- [ ] Pre-order allowed only if the booking is at least 2 hours away
- [ ] `total()` and `startCookingTime()` as in the class diagram
- [ ] "Confirm booking": status becomes `confirmed`, confirmation number shown
- [ ] Booking confirmed screen

## Phase 5 — My Bookings

- [ ] List of saved bookings (date, time, guests, status, pre-ordered dishes)
- [ ] Cancel a booking (status becomes `cancelled`)
- [ ] Bookings are still there after restarting the app

Later (not planned yet): online payment, reviews, loyalty points.
