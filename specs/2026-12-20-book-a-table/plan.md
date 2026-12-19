# Plan — Book a table

## Task group 1 — Table data and availability

1. Add the six mock tables from `requirements.md` to `src/data/tables.ts`.
2. Implement `Table.isFree(date, time)`/the matching availability logic using
   saved bookings: only the exact date and whole-hour time slot is occupied,
   and cancelled bookings do not occupy a table.
3. Implement `findFreeTable(date, time, guests)` to choose the free table with
   the fewest seats that can fit the party.
4. Implement suggestions from other available whole-hour slots when the chosen
   slot has no suitable free table.

## Task group 2 — Booking form and slot selection

1. Add the Book a table screen and its navigation entry from the Home screen,
   following the existing Expo Router structure and project design.
2. Offer date buttons for today and the next six days, and whole-hour time
   buttons from 12:00 through 22:00. Hide earlier times when today is selected.
3. Add the guest selector with `−` and `+` buttons, defaulting to 4 and limited
   to 1–8 guests.
4. Implement Check availability. Show the selected time as available when a
   suitable table exists; otherwise show available whole-hour suggestions.
   Selecting a suggestion returns to the booking form with that time selected.

## Task group 3 — Customer details and local booking storage

1. Collect the guest's name and phone after an available slot is found. Save
   these details in the local `Customer` record and prefill them on later
   bookings.
2. On Request booking, create a booking with `requested` status, the selected
   date/time and guest count, and its assigned table.
3. Persist the customer, booking, and next booking counter in AsyncStorage.
   Start the counter at 1001; use the booking ID as its booking number.
4. Show a short success message containing the booking number. Do not add the
   Phase 4 pre-order or booking-confirmed screen in this phase.

## Task group 4 — Review and validation

1. Check the implementation against `requirements.md` and the existing design
   and tech-stack rules.
2. Complete the manual checks in `validation.md` and run `npx tsc --noEmit`.
3. Review the diff and resolve any issues before merging the phase branch.
