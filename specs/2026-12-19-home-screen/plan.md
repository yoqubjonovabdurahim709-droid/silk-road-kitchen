# Plan — Phase 1 Home screen

Implement only the first roadmap phase: the app shell, tab navigation, Home
screen, and simple placeholders for features that will be built in later
phases.

## Numbered task groups

1. **Prepare the Expo app shell**
   - Remove the Expo template example code using the project reset script
     (`npm run reset-project`) as specified in the roadmap.
   - Keep the existing TypeScript, Expo, Expo Router and React Native
     `StyleSheet` stack. Do not add libraries.

2. **Set up the tab navigation**
   - Add Home, Menu and My Bookings tabs using Expo Router.
   - Make Home the initial tab.
   - Make Menu and My Bookings simple placeholder screens with a title and a
     short “Coming soon” line.

3. **Build the Home screen**
   - Show “Silk Road Kitchen” and “Open daily 11:00-23:00”.
   - Show a temporary photo placeholder: a plain box using the brand colours,
     with the text “Photo”. A real restaurant photo will replace it later.
   - Add “Book a table” and “View menu” buttons.
   - Make “View menu” switch to the Menu tab.
   - Make “Book a table” open a simple placeholder screen with a title and a
     short “Coming soon” line; Phase 3 will implement booking.

4. **Apply the design rules**
   - Use the brand colours and readable text sizes from `specs/tech-stack.md`.
   - Keep body text at least 18 pt and buttons at least 56 px high.

5. **Check the Phase 1 result**
   - Run the TypeScript check required by the project instructions.
   - Manually inspect the Home screen, tab switching, and the Book a table
     placeholder in the running app.
