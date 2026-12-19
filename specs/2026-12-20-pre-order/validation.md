# Validation — Pre-order

## Manual checks

1. Create a booking through Book a table. Confirm the success state offers a
   way to continue to its pre-order and the existing booking number is kept.
2. Continue into Menu, including by opening `/menu?bookingId=<booking id>` in
   the browser. Confirm the booking context is present. Tap a dish's “+”
   action, change its quantity on Dish details, and add it to the pre-order.
   Confirm the app returns to Menu with the “Pre-order” button available.
3. Add multiple dishes and quantities. Open the summary and confirm each
   dish, quantity, line subtotal, and summed total are correct and shown in
   UZS.
4. Confirm a booking at least 120 minutes away allows the pre-order. Confirm
   a booking exactly 120 minutes away is allowed and one less than 120
   minutes away is blocked with a clear explanation.
5. Open a draft while eligible, then wait or change the clock so the booking
   is less than 120 minutes away before confirming. Confirm final confirmation
   is blocked, no pre-order is saved, and the booking remains `requested`.
6. Confirm an eligible pre-order. Verify the existing booking ID is shown as
   the confirmation number, the booking becomes `confirmed`, and the saved
   booking contains its dishes, quantities, total, and cooking start time.
7. Verify cooking start time equals the booking time minus the longest
   preparation time among the ordered dishes, including a case where it falls
   on the previous date.
8. Restart the app and confirm the booking and pre-order remain saved. Confirm
   an unfinished draft is not required to survive a restart.
9. Confirm the Booking confirmed screen shows booking number, date, time,
   guests, dishes, and total; it does not say an SMS was sent and introduces
   no SMS action or kitchen screen.
10. Check the required brand colors, minimum text and button sizes, UZS-only
    prices, and absence of ratings and favorites.

## Required check

- Run `npx tsc --noEmit` from the project root and confirm it exits
  successfully.

## Merge readiness

- All scoped behavior above is implemented and manually checked.
- The required TypeScript check passes.
- The change follows the mission, approved tech stack, and corrected design
  references, and the reviewed diff contains only intended Phase 4 work.
