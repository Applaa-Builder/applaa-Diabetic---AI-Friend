import { useEffect } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity, Alert } from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth } from '@/context/auth-context';
import { SafeAreaView } from 'react-native-safe-area-context';
import Colors from '@/constants/colors';

export default function WelcomeScreen() {
  const { user, isAnonymous, isLoading } = useAuth();

  useEffect(() => {
    if ((user || isAnonymous) && !isLoading) {
      router.replace('/(tabs)');
    }
  }, [user, isAnonymous, isLoading]);

  const handleGuestContinue = () => {
    Alert.alert(
      "Continue as Guest?",
      "You can use basic features without an account, but your data won't be saved. You can create an account later.",
      [
        {
          text: "Go Back",
          style: "cancel"
        },
        {
          text: "Continue as Guest",
          onPress: () => router.replace('/(tabs)')
        }
      ]
    );
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={[Colors.senior.background, '#e6f2ff']}
        style={styles.background}
      />
      
      <View style={styles.logoContainer}>
        <Image 
          source={{ uri: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=1470&auto=format&fit=crop' }} 
          style={styles.logo}
        />
      </View>
      
      <View style={styles.contentContainer}>
        <Text style={styles.title}>DiabetesWell</Text>
        <Text style={styles.subtitle}>Your AI Companion for Diabetes Management</Text>
        
        <View style={styles.featureContainer}>
          <Text style={styles.featureItem}>• Personalized AI guidance</Text>
          <Text style={styles.featureItem}>• Food analysis with camera</Text>
          <Text style={styles.featureItem}>• Latest medication information</Text>
          <Text style={styles.featureItem}>• Diabetic-friendly diet plans</Text>
          <Text style={styles.featureItem}>• Track progress with wearables</Text>
        </View>
      </View>
      
      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          style={styles.button}
          onPress={() => router.push('/login')}
          accessibilityLabel="Log In"
          accessibilityHint="Log in to your existing account"
        >
          <Text style={styles.buttonText}>Log In</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.button, styles.secondaryButton]}
          onPress={() => router.push('/signup')}
          accessibilityLabel="Sign Up"
          accessibilityHint="Create a new account"
        >
          <Text style={styles.secondaryButtonText}>Sign Up</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.guestButton}
          onPress={handleGuestContinue}
          accessibilityLabel="Continue as Guest"
          accessibilityHint="Use the app without creating an account"
        >
          <Text style={styles.guestButtonText}>Continue as Guest</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 22, // Larger font for seniors
    color: Colors.primary,
  },
  logoContainer: {
    alignItems: 'center',
    marginTop: 60,
  },
  logo: {
    width: 140, // Larger logo
    height: 140, // Larger logo
    borderRadius: 70,
  },
  contentContainer: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 24,
    marginTop: 40,
  },
  title: {
    fontSize: 36, // Larger title for seniors
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 22, // Larger subtitle for seniors
    color: Colors.senior.text,
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: 30, // Increased line height for readability
  },
  featureContainer: {
    alignSelf: 'stretch',
    marginLeft: 40,
  },
  featureItem: {
    fontSize: 20, // Larger text for seniors
    color: Colors.senior.text,
    marginBottom: 16, // More space between items
    lineHeight: 28, // Increased line height for readability
  },
  buttonContainer: {
    width: '100%',
    paddingHorizontal: 24,
    marginBottom: 40,
  },
  button: {
    backgroundColor: Colors.primary,
    borderRadius: 16,
    height: 64, // Taller buttons for easier tapping
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonText: {
    color: 'white',
    fontSize: 22, // Larger text for seniors
    fontWeight: '600',
  },
  secondaryButton: {
    backgroundColor: 'white',
    borderWidth: 2, // Thicker border for better visibility
    borderColor: Colors.primary,
  },
  secondaryButtonText: {
    color: Colors.primary,
    fontSize: 22, // Larger text for seniors
    fontWeight: '600',
  },
  guestButton: {
    marginTop: 12,
    alignItems: 'center',
    padding: 12, // Larger touch target
  },
  guestButtonText: {
    color: Colors.gray[600],
    fontSize: 18, // Larger text for seniors
    textDecorationLine: 'underline', // Make it clear it's a button
  },
});