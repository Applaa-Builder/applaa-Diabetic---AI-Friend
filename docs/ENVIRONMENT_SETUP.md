# Environment Setup Guide for DiabetesWell

This guide will help you set up your development environment for the DiabetesWell app.

## Prerequisites

- Node.js (v14 or newer)
- npm or yarn
- Expo CLI
- A code editor (VS Code recommended)
- Git

## Setting Up Environment Variables

1. Create a `.env` file in the root of your project:
   ```
   cp .env.example .env
   ```

2. Open the `.env` file and add your Supabase credentials:
   ```
   EXPO_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
   EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```

   You can find these values in your Supabase dashboard under Project Settings > API.

## Installing Dependencies

1. Install project dependencies:
   ```
   npm install
   ```
   or
   ```
   yarn install
   ```

## Running the App

1. Start the development server:
   ```
   npx expo start
   ```

2. Use the Expo Go app on your mobile device to scan the QR code, or press:
   - `i` to open in iOS simulator
   - `a` to open in Android emulator
   - `w` to open in web browser

## Development Workflow

1. The app will automatically reload when you save changes to your code
2. Check the terminal for any errors or warnings
3. Use the Expo Developer Tools in your browser to:
   - View logs
   - Publish updates
   - Configure settings

## Testing Authentication

1. Create a test user through the app's signup process
2. Verify that you can log in with the created user
3. Test social logins if configured

## Debugging

1. For React Native debugging:
   - Shake your device or press `Cmd+D` (iOS) or `Ctrl+M` (Android) in the simulator
   - Select "Debug JS Remotely" to open the Chrome DevTools

2. For Supabase-specific issues:
   - Check the Network tab in Chrome DevTools to see API requests
   - Look at the Supabase dashboard for authentication logs and database queries

## Building for Production

1. Configure app.json with your app's information
2. Build for iOS:
   ```
   eas build --platform ios
   ```

3. Build for Android:
   ```
   eas build --platform android
   ```

## Additional Resources

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Documentation](https://reactnative.dev/docs/getting-started)
- [Supabase Documentation](https://supabase.com/docs)