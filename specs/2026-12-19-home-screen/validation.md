# Validation — Phase 1 Home screen

The feature is ready to merge when all of the following are true:

1. `npx tsc --noEmit` completes successfully.
2. The app starts with `npx expo start` and the Home tab is shown first.
3. Home displays “Silk Road Kitchen”, “Open daily 11:00-23:00”, the temporary
   “Photo” box, and “Book a table” and “View menu” buttons.
4. Menu and My Bookings tabs each show a title and a short “Coming soon” line.
5. Tapping “View menu” switches to the Menu tab.
6. Tapping “Book a table” opens its placeholder screen with a title and a short
   “Coming soon” line.
7. The app uses the specified brand colours; body text is at least 18 pt and
   buttons are at least 56 px high.
8. The Home and placeholder screens use the existing approved stack, with no
   added libraries.

## How to inspect in the app

Start the app with `npx expo start` and open it in Expo Go. Check the Home tab,
tap “View menu”, tap the “My Bookings” tab, return Home, and tap “Book a table”.
