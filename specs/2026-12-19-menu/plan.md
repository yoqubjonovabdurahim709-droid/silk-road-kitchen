# Plan — Phase 2 Menu

Implement only the Menu phase from `specs/roadmap.md`: mock menu data, menu
browsing, and dish details. Pre-order saving remains for Phase 4.

## Numbered task groups

1. **Add mock menu data**
   - Create `src/data/menu.ts` with 2 or 3 items in each of the Plov, Salads,
     and Drinks categories.
   - Follow the `MenuItem` fields: name, category, description, integer price
     in UZS, and `prepMinutes`.
   - Include the specified example values: a Plov item at 45 000 UZS and 60
     minutes, Achichuk salad at 18 000 UZS and 10 minutes, and Tea at 8 000 UZS
     and 5 minutes.

2. **Build the Menu screen**
   - Group menu items under Plov, Salads, and Drinks.
   - Show a “Photo” placeholder, name, UZS price, and a “+” button for each
     item.
   - Tapping an item opens its Dish details screen. The “+” button shows a
     short “Pre-order coming soon” message and does not save an item.

3. **Build Dish details**
   - Show the selected item's name, description, UZS price, and preparation
     time in minutes.
   - Add the quantity selector (`- 1 +`) and a large “Add to pre-order”
     button. These controls do not save anything in Phase 2; tapping the button
     shows “Pre-order coming soon”.
   - Provide a way to return to the Menu.

4. **Check the Phase 2 result**
   - Run `npx tsc --noEmit`.
   - Manually check the Menu and Dish details flow in Expo, including the
     category list, UZS prices, detail content, return navigation, and the
     “Pre-order coming soon” messages.

Apply the approved brand colours, minimum text and button sizes, and existing
stack rules in `specs/tech-stack.md`. Do not add libraries.
