# Roadmap

Phases are small: each one is a slice of the app that can be built, checked
and merged on its own.

## Phase 1 — Home screen

- [x] Remove the example code of the Expo template (`npm run reset-project`)
- [x] Tab bar with Home, Menu and My Bookings
- [x] Home screen following the lab example: restaurant name, photo, opening
      hours, "Book a table" and "View menu" buttons. There is no Home wireframe
      photo yet; use this roadmap description.

## Phase 2 — Menu

- [x] Mock data for menu items, following the `MenuItem` class
- [x] Menu screen grouped by category, with photo, name and price in UZS
- [x] Dish details screen

## Phase 3 — Book a table

- [x] Mock data for tables (number, seats), following the `Table` class
- [x] Book a table screen: collect guest name and phone once, date, whole-hour
      time buttons from 12:00 to 22:00, and guests selector (− / +)
- [x] `chooseSlot(date, time, guests)` calls
      `findFreeTable(date, time, guests)`, which checks candidate tables with
      `isFree(date, time)`
- [x] "Check availability": show the selected time as available, or suggest
      other available times; choosing one returns to Book a table with that
      time selected
- [x] Save the booking and customer in AsyncStorage; start the local booking
      ID / confirmation-number counter at 1001

## Phase 4 — Pre-order

- [ ] Dish details: quantity selector and "Add to pre-order"
- [ ] After each "Add to pre-order", return to Menu; its "Pre-order" button
      opens the summary screen
- [ ] Pre-order screen: chosen dishes and quantities, total in UZS
- [ ] Allow pre-order when booking is at least 2 hours away (exactly 2 hours
      is allowed)
- [ ] `total()` and `startCookingTime()` as in the class diagram
- [ ] On "Confirm booking", `BookingService` creates the `Booking` and
      `PreOrder`, stores both locally with `startCookingTime`, and returns the
      booking ID as the confirmation number; status becomes `confirmed`
- [ ] Booking confirmed screen
- [ ] Do not send SMS or create a kitchen screen; local AsyncStorage is the
      MVP's only pre-order handoff to the kitchen

## Phase 5 — My Bookings

- [ ] List of saved bookings (date, time, guests, status, pre-ordered dishes)
- [ ] Cancel a booking (status becomes `cancelled`)
- [ ] Bookings are still there after restarting the app

Later (not planned yet): online payment, reviews, loyalty points.
