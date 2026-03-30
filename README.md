# Servio Mobile App

A React Native mobile application for the Servio platform.

## Project Overview

This is the mobile application component of the Servio ecosystem, built with React Native for cross-platform compatibility.

## Tech Stack

- **React Native** (^0.84.1) - Cross-platform mobile development
- **React Navigation** - Navigation library
- **Async Storage** - Local data persistence
- **React Native Gesture Handler** - Touch and gesture handling
- **React Native Reanimated** - Smooth animations
- **React Native Vector Icons** - Icon library

## Project Structure

```
ServioApp/
├── src/
│   ├── components/     # Reusable UI components
│   ├── data/          # Data models and utilities
│   └── screens/       # Application screens
├── android/           # Android-specific configuration
├── App.js            # Main application entry point
├── package.json      # Project dependencies
└── README.md         # This file
```

## Installation

### Prerequisites

- Node.js (version 16 or higher)
- React Native CLI
- Android SDK (already configured on this system)
- Java Development Kit (JDK)

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ServioApp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Android development environment**
   - Android SDK is already configured at `/home/dev/android-sdk`
   - Environment variables are set in `.bashrc`

4. **Run the application**
   ```bash
   npm start
   ```

## Development

### Available Scripts

- `npm start` - Start the Metro bundler
- `npm run android` - Build and run on Android device/emulator
- `npm run ios` - Build and run on iOS simulator (requires macOS)

### Building for Production

To build the Android APK:

```bash
cd android
./gradlew assembleRelease
```

## Configuration

### Environment Variables

The project uses the following environment variables (configured in the system):

- `ANDROID_HOME` - Android SDK location
- `ANDROID_SDK_ROOT` - Android SDK root directory
- `ANDROID_AVD_HOME` - Android Virtual Device directory
- `ANDROID_EMULATOR_HOME` - Android emulator directory

### Android Configuration

The Android project is configured with:
- Target SDK: 35
- Build tools: 35.0.0
- Gradle wrapper for automated builds

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For support and questions:
- Check the [Issues](https://github.com/your-username/servio-mobile-app/issues) section
- Contact the development team

## Notes

- This project is configured for headless VPS development
- Android Studio GUI requires X11 forwarding or VNC for display
- All Android development tools are accessible via command line