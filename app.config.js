module.exports = {
  name: "DiabetesWell",
  slug: "diabetes-well",
  version: "1.0.0",
  orientation: "portrait",
  icon: "./assets/images/icon.png",
  userInterfaceStyle: "light",
  splash: {
    image: "./assets/images/splash-icon.png",
    resizeMode: "contain",
    backgroundColor: "#ffffff"
  },
  assetBundlePatterns: [
    "**/*"
  ],
  ios: {
    supportsTablet: true,
    bundleIdentifier: "com.yourcompany.diabeteswell"
  },
  android: {
    adaptiveIcon: {
      foregroundImage: "./assets/images/adaptive-icon.png",
      backgroundColor: "#ffffff"
    },
    package: "com.yourcompany.diabeteswell"
  },
  web: {
    favicon: "./assets/images/favicon.png"
  },
  extra: {
    aiApiKey: process.env.EXPO_PUBLIC_AI_API_KEY || "sk-25c2c27026fa4844ba253209d9018ab0",
    eas: {
      projectId: "your-project-id"
    }
  },
  plugins: [
    "expo-router"
  ]
};