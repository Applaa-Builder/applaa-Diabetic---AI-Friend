import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ImageBackground, Alert } from 'react-native';
import { useAuth } from '@/context/auth-context';
import PremiumBadge from './PremiumBadge';
import Colors from '@/constants/colors';
import { router } from 'expo-router';

type ContentTileProps = {
  title: string;
  description: string;
  imageUrl: string;
  isPremium?: boolean;
  icon?: React.ReactNode;
  onPress: () => void;
  size?: 'small' | 'medium' | 'large';
};

export default function ContentTile({ 
  title, 
  description, 
  imageUrl, 
  isPremium = false,
  icon,
  onPress,
  size = 'medium'
}: ContentTileProps) {
  const { user, isAnonymous, promptSignUp } = useAuth();
  const canAccess = !isPremium || (user && user.isPremium);
  
  const handlePress = () => {
    if (canAccess) {
      onPress();
    } else if (isAnonymous) {
      // Prompt anonymous users to sign up
      promptSignUp(title);
    } else {
      // Show upgrade prompt for registered users
      Alert.alert(
        "Premium Feature",
        "This feature requires a premium subscription. Would you like to upgrade your account?",
        [
          {
            text: "Not Now",
            style: "cancel"
          },
          {
            text: "Learn More",
            onPress: () => router.push('/premium')
          }
        ]
      );
    }
  };

  return (
    <TouchableOpacity 
      style={[
        styles.container,
        size === 'small' && styles.containerSmall,
        size === 'large' && styles.containerLarge,
        !canAccess && styles.lockedContainer
      ]}
      onPress={handlePress}
      activeOpacity={0.8}
      accessibilityLabel={title}
      accessibilityHint={isPremium && !canAccess ? "Premium feature, requires upgrade" : description}
    >
      <ImageBackground
        source={{ uri: imageUrl }}
        style={styles.background}
        imageStyle={styles.backgroundImage}
      >
        <View style={styles.overlay} />
        
        {isPremium && (
          <View style={styles.premiumBadgeContainer}>
            <PremiumBadge size={size === 'small' ? 'small' : 'medium'} />
          </View>
        )}
        
        <View style={styles.content}>
          {icon && <View style={styles.iconContainer}>{icon}</View>}
          
          <Text 
            style={[
              styles.title,
              size === 'small' && styles.titleSmall,
              size === 'large' && styles.titleLarge
            ]}
            numberOfLines={2}
          >
            {title}
          </Text>
          
          <Text 
            style={[
              styles.description,
              size === 'small' && styles.descriptionSmall,
              size === 'large' && styles.descriptionLarge
            ]}
            numberOfLines={size === 'small' ? 2 : 3}
          >
            {description}
          </Text>
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 180,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  containerSmall: {
    height: 140,
    width: '48%', // Allow two tiles side by side with a small gap
  },
  containerLarge: {
    height: 220,
  },
  lockedContainer: {
    opacity: 0.8,
  },
  background: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backgroundImage: {
    borderRadius: 16,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Darker overlay for better text contrast
    borderRadius: 16,
  },
  premiumBadgeContainer: {
    position: 'absolute',
    top: 12,
    right: 12,
    zIndex: 10,
  },
  content: {
    padding: 16,
  },
  iconContainer: {
    marginBottom: 8,
  },
  title: {
    fontSize: 20, // Larger font for seniors
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 6,
    textShadowColor: 'rgba(0, 0, 0, 0.75)', // Text shadow for better readability
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  titleSmall: {
    fontSize: 18, // Larger font for seniors
  },
  titleLarge: {
    fontSize: 24, // Larger font for seniors
  },
  description: {
    fontSize: 16, // Larger font for seniors
    color: 'rgba(255, 255, 255, 0.9)',
    lineHeight: 22, // Increased line height for readability
    textShadowColor: 'rgba(0, 0, 0, 0.75)', // Text shadow for better readability
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  descriptionSmall: {
    fontSize: 14, // Larger font for seniors
  },
  descriptionLarge: {
    fontSize: 18, // Larger font for seniors
  },
});