# Tech Stack

| Layer           | Choice                                                                                  | Why                                                                        |
| --------------- | --------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| Language        | TypeScript                                                                              | Types catch mistakes early, and the agent writes better code with them     |
| Framework       | React Native with **Expo**                                                              | One codebase for Android and iPhone (Aziza's requirement)                  |
| Navigation      | Expo Router (file-based, tabs)                                                          | Comes with the default Expo template                                       |
| Data            | Mock data in TypeScript files (`src/data/menu.ts`, `src/data/tables.ts`), no server yet | Fast to build; same shape as the classes, so a server can replace it later |
| Saving bookings | AsyncStorage (`@react-native-async-storage/async-storage`)                              | Bookings and pre-orders stay on the phone after the app is closed           |
| Styling         | React Native `StyleSheet`                                                               | Simple, no extra library                                                   |

## Design rules

- Brand colours: terracotta `#B5451B`, cream `#FFF8EE`, dark brown text `#3B2A20`
- Body text at least 18 pt; buttons at least 56 px high (older guests)
- Prices always shown in UZS on every screen, for example `45 000 UZS`; dollar
  prices shown in the wireframe are mistakes
- Booking time is chosen with ready-made whole-hour buttons from `12:00` to
  `22:00`; half-hour times shown in the wireframe are mistakes
- Do not add ratings or favorites from the reference wireframe to the MVP

## Data model

The data model follows the correct associations in `docs/uml/class-diagram.jpg`;
ignore extra lines in that image that contradict these associations. The
`docs/uml/sequence-diagram.jpg` currently contains an incorrect class diagram;
use the agreed flow below until it is replaced:

- `Customer`: name, phone; one customer can have zero or more bookings
- `Table`: number, seats; `isFree(date, time)`; a booking reserves one table,
  and a table can be associated with zero or more bookings
- `Booking`: date, time, guests, status (`requested | confirmed | cancelled`);
  `confirm()`, `cancel()`; each booking belongs to one customer and has zero or
  one pre-order
- `PreOrder`: items; `total()`, `startCookingTime()`; each pre-order belongs
  to one booking and contains one or more order items
- `OrderItem`: quantity; `subtotal()`
- `MenuItem`: name, category, price (UZS), prepMinutes

Each order item refers to one menu item, and a menu item can appear in zero or
more order items. Booking identifier and confirmation number are the same
locally generated number. Store a counter in AsyncStorage, starting at 1001.

## Booking and pre-order flow

`chooseSlot(date, time, guests)` calls
`findFreeTable(date, time, guests)`, which checks candidate tables with
`isFree(date, time)`. If a table is found, show the selected time as available;
otherwise, suggest other available times. Choosing a suggestion returns the
guest to the Book a table screen with that time selected. The guest adds dishes
one at a time and returns to the Menu after each addition. The Menu's
"Pre-order" button opens the pre-order summary. On confirmation,
`BookingService` creates the `Booking` and `PreOrder`, stores them locally in
AsyncStorage with the pre-order's `startCookingTime`, and returns the
confirmation number. This local storage is the MVP's only handoff to the
kitchen; there is no server, SMS, or kitchen screen.

## Running the app

- `npx expo start`, then scan the QR code with the Expo Go app,
  or press `w` to open the app in a web browser.

## What we are not using

- No backend server or database in the first version
- No login, SMS, or payment library
- No extra UI libraries, no date-picker library
- No ratings or favorites in the MVP
