# Plan — Pre-order

## Task group 1 — Carry the requested booking into the pre-order flow

1. After Phase 3 saves a booking as `requested`, provide a clear action to
   continue to its pre-order.
2. Carry the existing booking ID through Menu, Dish details, and Pre-order so
   the guest's order is attached to the right booking.
3. Keep the existing booking and booking-number counter; do not create a
   second booking or number for the pre-order.

## Task group 2 — Add dishes to an in-memory pre-order

1. Reuse the Dish details quantity selector and make “Add to pre-order” add
   the selected menu item and quantity to the current draft.
2. Return to Menu after each addition and show the Menu's “Pre-order” button
   when a draft has items.
3. Make the Menu button open the Pre-order summary for the current booking.
4. Keep the draft in memory until the guest confirms; do not persist an
   unfinished draft.

## Task group 3 — Calculate the summary and enforce timing

1. Show each chosen dish and quantity, each line subtotal, and the total in
   UZS.
2. Allow pre-order confirmation only when the booking starts at least 120
   minutes in the future; exactly 120 minutes is allowed.
3. Check the two-hour rule when entering the pre-order flow and again when
   confirming, so a draft cannot be confirmed after it becomes too late.
4. Calculate `startCookingTime()` as the booking time minus the longest
   preparation time among the ordered dishes.

## Task group 4 — Confirm and save the booking and pre-order

1. On “Confirm booking”, attach the pre-order and its cooking start time to
   the existing booking, change its status to `confirmed`, and save the
   updated booking in AsyncStorage.
2. Keep the booking ID as the confirmation number; do not increment the ID
   counter during confirmation.
3. Show a Booking confirmed screen with the booking number, booking details,
   ordered dishes, and total.
4. Do not send an SMS or add a kitchen screen.

## Task group 5 — Review and validation

1. Compare the implementation with `requirements.md`, the mission, tech
   stack, and applicable wireframes and UML model.
2. Complete the manual checks in `validation.md` and run `npx tsc --noEmit`.
3. Review the diff and resolve issues before merging the phase branch.
