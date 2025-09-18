# DiabetesWell AI Companion

A comprehensive diabetes management app built with Expo and React Native, featuring AI-powered assistance, health tracking, and personalized insights.

## Features

### 🤖 AI Assistant
- Intelligent diabetes management guidance
- Medication information and recommendations
- Diet and nutrition advice
- Exercise and lifestyle tips
- 30 messages per month (with request option for more)

### 📊 Health Tracking
- **Glucose Monitoring**: Track blood sugar levels with notes
- **Blood Pressure**: Monitor systolic and diastolic readings
- **Weight Tracking**: Log weight changes over time
- **Activity Logging**: Record exercise and physical activities
- **Data Visualization**: Charts and trends for all metrics

### 💊 Medication Management
- Detailed medication information
- Reminder system for medications
- Drug interaction warnings
- Dosage tracking

### 🔔 Smart Reminders
- Apple Cider Vinegar reminders
- HIIT exercise prompts
- Hydration reminders
- Movement break alerts
- Customizable timing and frequency

### 📱 User Profile
- Personal information management
- Diabetes type tracking
- Contact information
- Profile customization

## Technology Stack

- **Framework**: Expo SDK 54
- **Language**: TypeScript
- **UI Library**: React Native Elements
- **State Management**: Zustand
- **Database**: SQLite (local storage)
- **Icons**: Lucide React Native
- **Styling**: NativeWind (Tailwind CSS for React Native)

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator (for iOS development)
- Android Studio (for Android development)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd diabetes-well-ai-companion
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm start
   # or
   yarn start
   ```

4. **Run on specific platforms**
   ```bash
   # iOS
   npm run ios
   
   # Android
   npm run android
   
   # Web
   npm run web
   ```

## Project Structure

```
├── app/                    # App screens and navigation
│   ├── (tabs)/            # Tab navigation screens
│   │   ├── ai-assistant.tsx
│   │   ├── index.tsx      # Dashboard
│   │   ├── learn.tsx      # Learning resources
│   │   ├── profile.tsx    # User profile
│   │   └── track.tsx      # Health tracking
│   ├── auth/              # Authentication screens
│   ├── help/              # Help and support
│   └── _layout.tsx        # Root layout
├── components/            # Reusable UI components
├── constants/             # App constants and colors
├── context/               # React context providers
├── lib/                   # Utility libraries
│   ├── database.ts        # SQLite database setup
│   └── mock-ai-service.ts # AI service (mock data)
├── store/                 # Zustand state stores
└── assets/                # Images and static assets
```

## Key Features Implementation

### AI Assistant
The AI assistant uses a mock service that provides intelligent responses based on diabetes management topics. It includes:
- Keyword-based response matching
- Contextual suggestions
- Safety warnings
- Educational content

### Health Tracking
All health data is stored locally using SQLite:
- Glucose readings with timestamps
- Blood pressure measurements
- Weight tracking
- Activity logging
- Data persistence across app sessions

### Offline-First Design
The app is designed to work completely offline:
- Local SQLite database
- Mock AI responses
- No external API dependencies
- Data synchronization ready for future implementation

## Development

### Available Scripts

- `npm start` - Start the Expo development server
- `npm run android` - Run on Android device/emulator
- `npm run ios` - Run on iOS device/simulator
- `npm run web` - Run in web browser
- `npm run build` - Build for production
- `npm run build:web` - Build web version

### Code Style

The project uses:
- TypeScript for type safety
- ESLint for code linting
- Prettier for code formatting
- Consistent naming conventions

## Database Schema

The app uses SQLite with the following tables:
- `users` - User profiles and settings
- `glucose_readings` - Blood sugar measurements
- `blood_pressure_readings` - Blood pressure data
- `weight_readings` - Weight tracking
- `activity_readings` - Exercise and activity logs
- `reminders` - Medication and health reminders
- `ai_usage` - AI message usage tracking

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions:
- Create an issue in the GitHub repository
- Check the help section in the app
- Contact support through the app's contact form

## Roadmap

- [ ] Real AI integration (OpenAI/Claude)
- [ ] Cloud data synchronization
- [ ] Advanced analytics and insights
- [ ] Integration with health devices
- [ ] Social features and community
- [ ] Healthcare provider integration
- [ ] Medication reminder notifications
- [ ] Advanced charting and reporting

## Acknowledgments

- Built with Expo and React Native
- Icons by Lucide
- UI components by React Native Elements
- Database powered by SQLite