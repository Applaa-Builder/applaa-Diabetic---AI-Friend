import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Send, Phone, Mail } from 'lucide-react-native';
import Colors from '@/constants/colors';

export default function ContactSupportScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = () => {
    if (!name.trim() || !email.trim() || !message.trim()) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    if (!email.includes('@') || !email.includes('.')) {
      Alert.alert('Error', 'Please enter a valid email address');
      return;
    }

    setIsLoading(true);
    
    // Simulate sending the message
    setTimeout(() => {
      setIsLoading(false);
      Alert.alert(
        'Message Sent',
        'Thank you for contacting support. We will get back to you within 24 hours.',
        [
          {
            text: 'OK',
            onPress: () => {
              setName('');
              setEmail('');
              setMessage('');
              router.back();
            }
          }
        ]
      );
    }, 1500);
  };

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
        <Text style={styles.headerTitle}>Contact Support</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content}>
        <Text style={styles.subtitle}>
          We're here to help! Send us a message and we'll respond within 24 hours.
        </Text>

        <View style={styles.contactOptions}>
          <View style={styles.contactOption}>
            <View style={styles.contactIconContainer}>
              <Phone size={28} color={Colors.primary} />
            </View>
            <View>
              <Text style={styles.contactLabel}>Phone Support</Text>
              <Text style={styles.contactValue}>1-800-DIABETES</Text>
              <Text style={styles.contactHours}>Mon-Fri: 9am - 5pm EST</Text>
            </View>
          </View>

          <View style={styles.contactOption}>
            <View style={styles.contactIconContainer}>
              <Mail size={28} color={Colors.primary} />
            </View>
            <View>
              <Text style={styles.contactLabel}>Email Support</Text>
              <Text style={styles.contactValue}>support@diabeteswell.com</Text>
              <Text style={styles.contactHours}>Response within 24 hours</Text>
            </View>
          </View>
        </View>

        <Text style={styles.formTitle}>Send a Message</Text>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Your Name</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Enter your full name"
            placeholderTextColor={Colors.gray[400]}
            accessibilityLabel="Your name input field"
            fontSize={18} // Larger font for seniors
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Your Email</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            placeholder="Enter your email address"
            keyboardType="email-address"
            autoCapitalize="none"
            placeholderTextColor={Colors.gray[400]}
            accessibilityLabel="Your email input field"
            fontSize={18} // Larger font for seniors
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Your Message</Text>
          <TextInput
            style={styles.messageInput}
            value={message}
            onChangeText={setMessage}
            placeholder="How can we help you?"
            multiline
            numberOfLines={6}
            textAlignVertical="top"
            placeholderTextColor={Colors.gray[400]}
            accessibilityLabel="Your message input field"
            fontSize={18} // Larger font for seniors
          />
        </View>

        <TouchableOpacity 
          style={styles.submitButton}
          onPress={handleSubmit}
          disabled={isLoading}
          accessibilityLabel="Send message button"
        >
          {isLoading ? (
            <ActivityIndicator color="white" size="large" />
          ) : (
            <>
              <Send size={24} color="white" />
              <Text style={styles.submitButtonText}>Send Message</Text>
            </>
          )}
        </TouchableOpacity>

        <Text style={styles.privacyNote}>
          Your information is protected by our Privacy Policy. We will only use your contact details to respond to your inquiry.
        </Text>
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
  subtitle: {
    fontSize: 18, // Larger font for seniors
    color: Colors.senior.text,
    lineHeight: 28, // Increased line height for readability
    marginBottom: 24,
  },
  contactOptions: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  contactOption: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  contactIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  contactLabel: {
    fontSize: 18, // Larger font for seniors
    fontWeight: '600',
    color: Colors.senior.text,
    marginBottom: 4,
  },
  contactValue: {
    fontSize: 18, // Larger font for seniors
    color: Colors.primary,
    marginBottom: 4,
  },
  contactHours: {
    fontSize: 16, // Larger font for seniors
    color: Colors.gray[500],
  },
  formTitle: {
    fontSize: 22, // Larger font for seniors
    fontWeight: '600',
    color: Colors.senior.text,
    marginBottom: 16,
  },
  formGroup: {
    marginBottom: 20,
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
    borderWidth: 2, // Thicker border for better visibility
    borderColor: Colors.gray[300],
    height: 60, // Taller input for easier tapping
  },
  messageInput: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    borderWidth: 2, // Thicker border for better visibility
    borderColor: Colors.gray[300],
    height: 160, // Taller input for easier tapping
    textAlignVertical: 'top',
  },
  submitButton: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    height: 60, // Taller button for easier tapping
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  submitButtonText: {
    color: 'white',
    fontSize: 20, // Larger font for seniors
    fontWeight: '600',
    marginLeft: 12,
  },
  privacyNote: {
    fontSize: 16, // Larger font for seniors
    color: Colors.gray[500],
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: 24, // Increased line height for readability
  },
});