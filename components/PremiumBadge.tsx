import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Lock } from 'lucide-react-native';

type PremiumBadgeProps = {
  size?: 'small' | 'medium' | 'large';
};

export default function PremiumBadge({ size = 'medium' }: PremiumBadgeProps) {
  return (
    <View style={[
      styles.container,
      size === 'small' && styles.containerSmall,
      size === 'large' && styles.containerLarge,
    ]}>
      <Lock 
        size={size === 'small' ? 10 : size === 'large' ? 16 : 12} 
        color="#fff" 
        style={styles.icon} 
      />
      <Text style={[
        styles.text,
        size === 'small' && styles.textSmall,
        size === 'large' && styles.textLarge,
      ]}>
        PREMIUM
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFB700',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  containerSmall: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  containerLarge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
  },
  icon: {
    marginRight: 4,
  },
  text: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  textSmall: {
    fontSize: 10,
  },
  textLarge: {
    fontSize: 14,
  },
});