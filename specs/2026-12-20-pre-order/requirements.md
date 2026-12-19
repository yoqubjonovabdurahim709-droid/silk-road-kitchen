# Requirements — Pre-order

## Goal and context

Implement Phase 4 of `specs/roadmap.md`: let a guest add dishes to an existing
requested booking, review the order, and confirm the booking with its
pre-order saved locally. The flow uses the existing booking number and ends
on a Booking confirmed screen.

Follow `specs/mission.md`, `specs/tech-stack.md`, and the corrected model and
flow described there. The app has no server, account, payment, or phone
messaging. The pre-order and its cooking start time are stored locally for the
kitchen staff; there is no kitchen screen.

## Scope

- Continue a booking created in Phase 3, which is initially saved with status
  `requested`. The guest can continue from the booking request success state
  into the Menu with that booking selected.
- Carry the selected booking ID through Menu, Dish details, the Pre-order
  summary, and confirmation. Attach at most one pre-order to the booking and
  use the existing booking ID as the confirmation number.
- On Dish details, use the existing quantity selector. “Add to pre-order”
  adds that dish and selected quantity to the active in-memory draft, then
  returns to Menu.
- Each dish's “+” action on Menu opens that dish's details, carrying the
  selected booking ID so the guest can choose a quantity and add it to the
  active pre-order. It must not be a placeholder action.
- Show the Menu's “Pre-order” button when the active draft has at least one
  item. That button opens the Pre-order summary.
- The summary shows chosen dishes, quantities, line subtotals, and the total
  in UZS. Calculate each subtotal as menu item price times quantity, and the
  total as the sum of the subtotals.
- Allow pre-order confirmation only when the booking is at least 120 minutes
  in the future. Exactly 120 minutes is allowed. Check eligibility when
  entering the pre-order flow and again when confirming.
- If the two-hour cutoff has passed, explain that the booking is too soon for
  a pre-order and do not save or confirm a pre-order. The existing booking
  remains `requested`.
- On “Confirm booking”, save the pre-order and its `startCookingTime()` on
  the existing booking, change the booking status to `confirmed`, and persist
  the updated booking in AsyncStorage. Do not allocate a new booking number.
- Show a Booking confirmed screen with the booking number, date, time, guest
  count, ordered dishes, and total in UZS.
- Keep an unfinished pre-order draft in memory only. It does not need to
  survive leaving the flow or restarting the app; the confirmed pre-order
  must survive app restarts through AsyncStorage.

## Decisions

- **Booking lifecycle:** use the existing Phase 3 requested booking. The guest
  adds a pre-order to it; confirming the pre-order changes that booking to
  `confirmed`. Preserve its original ID as its confirmation number.
- **Draft persistence:** keep an unfinished order in memory and save it with
  the booking only on confirmation.
- **Two-hour cutoff:** check both when entering the pre-order flow and when
  confirming. The comparison is against the booking's local date and time;
  an interval of exactly 120 minutes qualifies.
- **Cooking start time:** calculate `startCookingTime()` as the booking date
  and time minus the longest `prepMinutes` value among the ordered dishes.
  This assumes dishes can be cooked in parallel. Store the resulting date and
  time with the pre-order, including when it falls on the previous date.
- **Confirmation screen:** show booking number, date, time, guests, dishes,
  and total, using UZS for all prices.
- **SMS:** the SMS mention in `docs/wireframes/wireframes.jpg` is
  intentionally excluded per `specs/mission.md`, which says phone messages
  are not part of the MVP. Do not send or claim to send an SMS.
- **Design corrections:** follow the tech stack's whole-hour booking times,
  UZS prices, and no-ratings/no-favorites rules. Do not copy contradictory
  wireframe details.
- **Libraries and styling:** use the existing TypeScript, Expo, Expo Router,
  React Native `StyleSheet`, menu data, and AsyncStorage. Add no library.
  Use terracotta `#B5451B`, cream `#FFF8EE`, and dark brown `#3B2A20`; body
  text is at least 18 pt and buttons are at least 56 px high.

## Context

- `specs/mission.md` requires a pre-order at least two hours before booking,
  local storage of the order and cooking start time, and a booking
  confirmation number. It excludes SMS and a separate kitchen screen.
- `specs/tech-stack.md` defines `MenuItem.prepMinutes`, `OrderItem.quantity`,
  `PreOrder.total()`, and `PreOrder.startCookingTime()`. It specifies that
  booking confirmation stores the booking and pre-order together and returns
  the booking ID.
- `src/app/dish-details.tsx` already has a quantity selector and an
  “Add to pre-order” control. Phase 4 makes that control functional.
- `src/app/(tabs)/menu.tsx` is the category-grouped Menu screen. Phase 4 adds
  the active draft's “Pre-order” navigation there.
- `src/data/bookings.ts` stores Phase 3 bookings and the AsyncStorage counter.
  Update the existing booking record rather than generating a new ID.
- `docs/wireframes/wireframes.jpg` shows Menu, Dish details, Pre-order, and
  Booking confirmed screens. Apply the mission and tech-stack corrections
  where the wireframe conflicts with them.
- `docs/uml/class-diagram.jpg` shows the agreed Booking, PreOrder, OrderItem,
  and MenuItem relationships. The extra contradictory associations in the
  diagram are superseded by the corrected model in `specs/tech-stack.md`.
- `docs/uml/sequence-diagram.jpg` is an incorrect class diagram; follow the
  booking and pre-order flow in `specs/tech-stack.md` instead.

## Out of scope

- SMS, other phone messages, online payment, accounts, backend services, or a
  kitchen screen.
- Listing or cancelling bookings; those belong to Phase 5.
- Ratings, favorites, real dish photos, or additional UI/date-picker
  libraries.
