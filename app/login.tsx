import { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, ActivityIndicator, Image, Alert } from 'react-native';
import { router } from 'expo-router';
import { useAuth } from '@/context/auth-context';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, HelpCircle } from 'lucide-react-native';
import Colors from '@/constants/colors';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { signIn, isLoading, signInWithGoogle, signInWithApple } = useAuth();

  const handleLogin = async () => {
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    try {
      await signIn(email, password);
    } catch (err) {
      // Error is handled in the auth context
    }
  };

  const showHelp = () => {
    Alert.alert(
      "Need Help Logging In?",
      "What can we help you with?",
      [
        {
          text: "I forgot my password",
          onPress: () => router.push('/forgot-password')
        },
        {
          text: "I don't have an account",
          onPress: () => router.push('/signup')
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
            accessibilityLabel="Get help with login"
          >
            <HelpCircle size={28} color={Colors.primary} />
          </TouchableOpacity>
        </View>
        
        <View style={styles.header}>
          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}>Log in to your DiabetesWell account</Text>
        </View>
        
        <View style={styles.form}>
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
              placeholder="Enter your password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              accessibilityLabel="Password input field"
              placeholderTextColor={Colors.gray[400]}
            />
          </View>
          
          {error ? <Text style={styles.errorText}>{error}</Text> : null}
          
          <TouchableOpacity 
            style={styles.forgotPassword}
            onPress={() => router.push('/forgot-password')}
            accessibilityLabel="Forgot password"
          >
            <Text style={styles.forgotPasswordText}>Forgot password?</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.button}
            onPress={handleLogin}
            disabled={isLoading}
            accessibilityLabel="Log in button"
          >
            {isLoading ? (
              <ActivityIndicator color="white" size="large" />
            ) : (
              <Text style={styles.buttonText}>Log In</Text>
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
          <Text style={styles.footerText}>Don't have an account? </Text>
          <TouchableOpacity 
            onPress={() => router.push('/signup')}
            accessibilityLabel="Sign up"
          >
            <Text style={styles.footerLink}>Sign Up</Text>
          </TouchableOpacity>
        </View>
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
  errorText: {
    color: Colors.danger,
    fontSize: 18, // Larger font for seniors
    marginBottom: 16,
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginBottom: 24,
    padding: 8, // Larger touch target
  },
  forgotPasswordText: {
    color: Colors.primary,
    fontSize: 18, // Larger font for seniors
    textDecorationLine: 'underline', // Make it clear it's a button
  },
  button: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    height: 60, // Taller button for easier tapping
    justifyContent: 'center',
    alignItems: 'center',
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
    marginTop: 40,
    marginBottom: 20,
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