# Validation — Book a table

## Manual checks

1. Open Book a table from Home. Confirm the date buttons show today and the
   next six days. Confirm time choices are whole hours from 12:00 to 22:00,
   and past times are hidden for today.
2. Confirm the guest selector starts at 4, cannot go below 1 or above 8, and
   changes by one for each `−` or `+` press.
3. Select a date, time, and guest count, then check availability. Confirm the
   smallest suitable free table is selected and the available state exposes
   name and phone fields plus Request booking.
4. Request a booking. Confirm it is saved with `requested` status and the
   selected customer, table, date, time, and guest count, and the success
   message includes booking number 1001 for the first booking.
5. Make another booking and confirm its number is 1002. Restart the app and
   confirm the saved customer and bookings remain available to the booking
   flow; confirm the customer fields are prefilled.
6. Fill all tables that can seat a party for the same date and time (for
   example, book tables 5 and 6 for parties of 6 or more). Confirm another
   request for 6 guests at that exact slot is unavailable and other available
   whole-hour times are suggested. Choose a suggestion and confirm the form
   returns with that time selected.
7. Confirm a booking at a different time remains available for the same table,
   and a cancelled booking no longer occupies its assigned slot.
8. Confirm the screen follows the required brand colours and minimum text and
   button sizes, and displays no dollar prices.

## Required check

- Run `npx tsc --noEmit` from the project root and confirm it exits
  successfully.

## Merge readiness

- All scoped behavior above is implemented and manually checked.
- The required TypeScript check passes.
- The change follows the existing design and tech stack, and the reviewed diff
  contains only the intended Phase 3 work.
