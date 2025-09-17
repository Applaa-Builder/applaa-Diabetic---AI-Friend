import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Image } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Home, PieChart, MessageCircle, User, BookOpen, Camera, Droplet, Heart } from 'lucide-react-native';
import Colors from '@/constants/colors';

export default function HelpBasicsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => router.back()}
          accessibilityLabel="Go back"
        >
          <ArrowLeft size={28} color={Colors.primary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>How to Use This App</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content}>
        <Text style={styles.sectionTitle}>Welcome to DiabetesWell</Text>
        <Text style={styles.paragraph}>
          This app is designed to help you manage your diabetes with ease. Here's how to use the main features:
        </Text>

        <View style={styles.featureSection}>
          <View style={styles.featureHeader}>
            <Home size={28} color={Colors.primary} />
            <Text style={styles.featureTitle}>Home Screen</Text>
          </View>
          <Text style={styles.featureDescription}>
            The home screen shows your daily overview and quick access to important features. Tap on any card to open that feature.
          </Text>
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=1974&auto=format&fit=crop' }}
            style={styles.featureImage}
          />
        </View>

        <View style={styles.featureSection}>
          <View style={styles.featureHeader}>
            <Camera size={28} color={Colors.primary} />
            <Text style={styles.featureTitle}>Food Analysis</Text>
          </View>
          <Text style={styles.featureDescription}>
            Take a photo of your food to get nutritional information and diabetes-friendly alternatives.
          </Text>
          <View style={styles.steps}>
            <Text style={styles.step}>1. Tap the "Food Analysis" button on the home screen</Text>
            <Text style={styles.step}>2. Take a photo of your meal</Text>
            <Text style={styles.step}>3. Review the nutritional information</Text>
          </View>
        </View>

        <View style={styles.featureSection}>
          <View style={styles.featureHeader}>
            <PieChart size={28} color={Colors.primary} />
            <Text style={styles.featureTitle}>Track Progress</Text>
          </View>
          <Text style={styles.featureDescription}>
            Log and monitor your blood sugar, blood pressure, weight, and activity.
          </Text>
          <View style={styles.steps}>
            <Text style={styles.step}>1. Tap the "Track" tab at the bottom of the screen</Text>
            <Text style={styles.step}>2. Choose what you want to track</Text>
            <Text style={styles.step}>3. Enter your readings and save</Text>
          </View>
        </View>

        <View style={styles.featureSection}>
          <View style={styles.featureHeader}>
            <MessageCircle size={28} color={Colors.primary} />
            <Text style={styles.featureTitle}>AI Assistant</Text>
          </View>
          <Text style={styles.featureDescription}>
            Ask questions about diabetes management and get personalized advice.
          </Text>
          <View style={styles.steps}>
            <Text style={styles.step}>1. Tap the "Assistant" tab at the bottom of the screen</Text>
            <Text style={styles.step}>2. Type your question or choose from suggested topics</Text>
            <Text style={styles.step}>3. Get personalized answers from our AI</Text>
          </View>
        </View>

        <View style={styles.featureSection}>
          <View style={styles.featureHeader}>
            <BookOpen size={28} color={Colors.primary} />
            <Text style={styles.featureTitle}>Learn</Text>
          </View>
          <Text style={styles.featureDescription}>
            Access educational content about diabetes management, medications, and lifestyle tips.
          </Text>
          <View style={styles.steps}>
            <Text style={styles.step}>1. Tap the "Learn" tab at the bottom of the screen</Text>
            <Text style={styles.step}>2. Browse articles by category</Text>
            <Text style={styles.step}>3. Save articles to read later</Text>
          </View>
        </View>

        <View style={styles.featureSection}>
          <View style={styles.featureHeader}>
            <User size={28} color={Colors.primary} />
            <Text style={styles.featureTitle}>Profile</Text>
          </View>
          <Text style={styles.featureDescription}>
            Manage your account settings, personal information, and app preferences.
          </Text>
          <View style={styles.steps}>
            <Text style={styles.step}>1. Tap the "Profile" tab at the bottom of the screen</Text>
            <Text style={styles.step}>2. View and edit your personal information</Text>
            <Text style={styles.step}>3. Adjust app settings and notifications</Text>
          </View>
        </View>

        <TouchableOpacity 
          style={styles.helpButton}
          onPress={() => router.push('/help/contact')}
          accessibilityLabel="Contact support"
        >
          <Heart size={24} color="white" />
          <Text style={styles.helpButtonText}>Need More Help? Contact Support</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.senior.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray[200],
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 22, // Larger font for seniors
    fontWeight: '600',
    color: Colors.senior.text,
  },
  placeholder: {
    width: 44, // Same width as back button for centering
  },
  content: {
    flex: 1,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 28, // Larger font for seniors
    fontWeight: 'bold',
    color: Colors.senior.text,
    marginBottom: 16,
  },
  paragraph: {
    fontSize: 18, // Larger font for seniors
    color: Colors.senior.text,
    lineHeight: 28, // Increased line height for readability
    marginBottom: 24,
  },
  featureSection: {
    marginBottom: 32,
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  featureHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  featureTitle: {
    fontSize: 22, // Larger font for seniors
    fontWeight: '600',
    color: Colors.senior.text,
    marginLeft: 12,
  },
  featureDescription: {
    fontSize: 18, // Larger font for seniors
    color: Colors.senior.text,
    lineHeight: 26, // Increased line height for readability
    marginBottom: 16,
  },
  featureImage: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    marginTop: 8,
  },
  steps: {
    backgroundColor: Colors.primaryLight,
    borderRadius: 12,
    padding: 16,
  },
  step: {
    fontSize: 18, // Larger font for seniors
    color: Colors.senior.text,
    marginBottom: 12,
    lineHeight: 26, // Increased line height for readability
  },
  helpButton: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    marginTop: 8,
    marginBottom: 40,
  },
  helpButtonText: {
    color: 'white',
    fontSize: 18, // Larger font for seniors
    fontWeight: '600',
    marginLeft: 12,
  },
});