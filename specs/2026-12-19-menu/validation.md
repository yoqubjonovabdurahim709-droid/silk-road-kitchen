# Validation — Phase 2 Menu

The feature is ready to merge when all of the following are true:

1. `npx tsc --noEmit` completes successfully.
2. The app starts with `npx expo start` and the Menu tab displays the menu.
3. The Menu screen shows Plov, Salads, and Drinks as separate categories, with
   2 or 3 mock items in each.
4. Every menu item shows a “Photo” placeholder, name, and price formatted in
   UZS (for example, `45 000 UZS`). No dollar sign or dollar price appears.
5. No ratings or favorites appear anywhere in the menu flow.
6. Tapping a menu item opens Dish details for that item, showing its
   description, UZS price, and preparation time in minutes.
7. Dish details shows a quantity selector (`- 1 +`) and a large “Add to
   pre-order” button. Tapping the button shows “Pre-order coming soon” and does
   not save a pre-order. Tapping “+” on a menu row also shows that message and
   does not save an item.
8. Dish details can return to the Menu screen.
9. The screens follow the approved brand colours, body text is at least 18 pt,
   and buttons are at least 56 px high.
10. No library has been added.

## How to inspect in the app

Start the app with `npx expo start` and open it in Expo Go. Open the Menu tab,
check each category and its prices, tap a menu item, verify the Dish details,
then return to Menu. Try the “+” and “Add to pre-order” buttons and confirm
each displays the short coming-soon message without saving anything.
