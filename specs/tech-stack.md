# Tech Stack

| Layer           | Choice                                                                                  | Why                                                                        |
| --------------- | --------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| Language        | TypeScript                                                                              | Types catch mistakes early, and the agent writes better code with them     |
| Framework       | React Native with **Expo**                                                              | One codebase for Android and iPhone (Aziza's requirement)                  |
| Navigation      | Expo Router (file-based, tabs)                                                          | Comes with the default Expo template                                       |
| Data            | Mock data in TypeScript files (`src/data/menu.ts`, `src/data/tables.ts`), no server yet | Fast to build; same shape as the classes, so a server can replace it later |
| Saving bookings | AsyncStorage (`@react-native-async-storage/async-storage`)                              | Bookings stay on the phone after the app is closed                         |
| Styling         | React Native `StyleSheet`                                                               | Simple, no extra library                                                   |

## Design rules

- Brand colours: terracotta `#B5451B`, cream `#FFF8EE`, dark brown text `#3B2A20`
- Body text at least 18 pt; buttons at least 56 px high (older guests)
- Prices always shown in UZS, for example `45 000 UZS`
- Time is chosen with ready-made time buttons (17:00, 18:00, ...), not a
  date-picker library

## Data model

The data model follows the class diagram in `docs/uml/`:

- `Customer`: name, phone
- `Table`: number, seats; `isFree(date, time)`
- `Booking`: date, time, guests, status (`requested | confirmed | cancelled`);
  `confirm()`, `cancel()`
- `PreOrder`: items; `total()`, `startCookingTime()`
- `OrderItem`: quantity; `subtotal()`
- `MenuItem`: name, category, price (UZS), prepMinutes

## Running the app

- `npx expo start`, then scan the QR code with the Expo Go app,
  or press `w` to open the app in a web browser.

## What we are not using

- No backend server or database in the first version
- No login, no payment library
- No extra UI libraries, no date-picker library
