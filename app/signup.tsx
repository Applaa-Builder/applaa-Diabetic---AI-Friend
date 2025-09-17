import { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, ActivityIndicator, ScrollView, Image, Alert } from 'react-native';
import { router } from 'expo-router';
import { useAuth } from '@/context/auth-context';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, HelpCircle } from 'lucide-react-native';
import Colors from '@/constants/colors';

export default function SignupScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const { signUp, isLoading, signInWithGoogle, signInWithApple } = useAuth();

  const handleSignup = async () => {
    if (!name || !email || !password || !confirmPassword) {
      setError('Please fill in all fields');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    try {
      await signUp(name, email, password);
    } catch (err) {
      // Error is handled in the auth context
    }
  };

  const showHelp = () => {
    Alert.alert(
      "Need Help Signing Up?",
      "What can we help you with?",
      [
        {
          text: "I already have an account",
          onPress: () => router.push('/login')
        },
        {
          text: "Contact support",
          onPress: () => router.push('/help/contact')
        },
        {
          text: "Cancel",
          style: "cancel"
        }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardAvoid}
      >
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.headerRow}>
            <TouchableOpacity 
              style={styles.backButton}
              onPress={() => router.back()}
              accessibilityLabel="Go back"
            >
              <ArrowLeft size={28} color={Colors.primary} />
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.helpButton}
              onPress={showHelp}
              accessibilityLabel="Get help with signup"
            >
              <HelpCircle size={28} color={Colors.primary} />
            </TouchableOpacity>
          </View>
          
          <View style={styles.header}>
            <Text style={styles.title}>Create Account</Text>
            <Text style={styles.subtitle}>Join DiabetesWell to manage your health</Text>
          </View>
          
          <View style={styles.form}>
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Full Name</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your full name"
                value={name}
                onChangeText={setName}
                accessibilityLabel="Full name input field"
                placeholderTextColor={Colors.gray[400]}
              />
            </View>
            
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Email</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your email"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
                accessibilityLabel="Email input field"
                placeholderTextColor={Colors.gray[400]}
              />
            </View>
            
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Password</Text>
              <TextInput
                style={styles.input}
                placeholder="Create a password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                accessibilityLabel="Password input field"
                placeholderTextColor={Colors.gray[400]}
              />
              <Text style={styles.passwordHint}>
                Password must be at least 6 characters long
              </Text>
            </View>
            
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Confirm Password</Text>
              <TextInput
                style={styles.input}
                placeholder="Confirm your password"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry
                accessibilityLabel="Confirm password input field"
                placeholderTextColor={Colors.gray[400]}
              />
            </View>
            
            {error ? <Text style={styles.errorText}>{error}</Text> : null}
            
            <TouchableOpacity 
              style={styles.button}
              onPress={handleSignup}
              disabled={isLoading}
              accessibilityLabel="Create account button"
            >
              {isLoading ? (
                <ActivityIndicator color="white" size="large" />
              ) : (
                <Text style={styles.buttonText}>Create Account</Text>
              )}
            </TouchableOpacity>
            
            <View style={styles.divider}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>OR</Text>
              <View style={styles.dividerLine} />
            </View>
            
            <TouchableOpacity 
              style={styles.socialButton}
              onPress={signInWithGoogle}
              disabled={isLoading}
              accessibilityLabel="Continue with Google"
            >
              <Image 
                source={{ uri: 'https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg' }} 
                style={styles.socialIcon} 
              />
              <Text style={styles.socialButtonText}>Continue with Google</Text>
            </TouchableOpacity>
            
            {Platform.OS !== 'android' && (
              <TouchableOpacity 
                style={[styles.socialButton, styles.appleButton]}
                onPress={signInWithApple}
                disabled={isLoading}
                accessibilityLabel="Continue with Apple"
              >
                <Image 
                  source={{ uri: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg' }} 
                  style={styles.socialIcon} 
                />
                <Text style={[styles.socialButtonText, styles.appleButtonText]}>Continue with Apple</Text>
              </TouchableOpacity>
            )}
          </View>
          
          <View style={styles.footer}>
            <Text style={styles.footerText}>Already have an account? </Text>
            <TouchableOpacity 
              onPress={() => router.push('/login')}
              accessibilityLabel="Log in"
            >
              <Text style={styles.footerLink}>Log In</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.senior.background,
  },
  keyboardAvoid: {
    flex: 1,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingRight: 16,
  },
  backButton: {
    padding: 16,
  },
  helpButton: {
    padding: 16,
  },
  header: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  title: {
    fontSize: 32, // Larger font for seniors
    fontWeight: 'bold',
    color: Colors.senior.text,
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 20, // Larger font for seniors
    color: Colors.senior.textSecondary,
    lineHeight: 28, // Increased line height for readability
  },
  form: {
    paddingHorizontal: 24,
  },
  inputContainer: {
    marginBottom: 24, // More space between inputs
  },
  label: {
    fontSize: 18, // Larger font for seniors
    fontWeight: '500',
    color: Colors.senior.text,
    marginBottom: 8,
  },
  input: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    fontSize: 18, // Larger font for seniors
    borderWidth: 2, // Thicker border for better visibility
    borderColor: Colors.gray[300],
    height: 60, // Taller input for easier tapping
  },
  passwordHint: {
    fontSize: 16, // Larger font for seniors
    color: Colors.gray[500],
    marginTop: 8,
  },
  errorText: {
    color: Colors.danger,
    fontSize: 18, // Larger font for seniors
    marginBottom: 16,
  },
  button: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    height: 60, // Taller button for easier tapping
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonText: {
    color: 'white',
    fontSize: 22, // Larger font for seniors
    fontWeight: '600',
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.gray[300],
  },
  dividerText: {
    marginHorizontal: 16,
    color: Colors.gray[500],
    fontSize: 18, // Larger font for seniors
  },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    borderRadius: 12,
    height: 60, // Taller button for easier tapping
    marginBottom: 16,
    borderWidth: 2, // Thicker border for better visibility
    borderColor: Colors.gray[300],
  },
  appleButton: {
    backgroundColor: '#000',
  },
  socialIcon: {
    width: 28, // Larger icon
    height: 28, // Larger icon
    marginRight: 12,
  },
  socialButtonText: {
    fontSize: 18, // Larger font for seniors
    fontWeight: '600',
    color: Colors.senior.text,
  },
  appleButtonText: {
    color: 'white',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 32,
    marginBottom: 24,
  },
  footerText: {
    color: Colors.senior.textSecondary,
    fontSize: 18, // Larger font for seniors
  },
  footerLink: {
    color: Colors.primary,
    fontSize: 18, // Larger font for seniors
    fontWeight: '500',
    textDecorationLine: 'underline', // Make it clear it's a button
  },
});