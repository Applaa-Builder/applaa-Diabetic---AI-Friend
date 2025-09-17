import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Switch, Platform } from 'react-native';
import * as Haptics from 'expo-haptics';

type ReminderCardProps = {
  title: string;
  description: string;
  icon: React.ReactNode;
  time: string;
  color: string;
  iconColor: string;
  isEnabled: boolean;
  onToggle: () => void;
};

export default function ReminderCard({
  title,
  description,
  icon,
  time,
  color,
  iconColor,
  isEnabled,
  onToggle
}: ReminderCardProps) {
  
  const handleToggle = () => {
    if (Platform.OS !== 'web') {
      Haptics.selectionAsync();
    }
    onToggle();
  };
  
  return (
    <View style={[styles.container, { backgroundColor: 'white' }]}>
      <View style={[styles.iconContainer, { backgroundColor: color }]}>
        {icon}
      </View>
      
      <View style={styles.contentContainer}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description} numberOfLines={2}>{description}</Text>
        <Text style={styles.time}>{time}</Text>
      </View>
      
      <Switch
        value={isEnabled}
        onValueChange={handleToggle}
        trackColor={{ false: '#e1e1e1', true: '#b3d9ff' }}
        thumbColor={isEnabled ? iconColor : '#f4f3f4'}
        style={styles.switch}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    marginRight: 16,
    width: 280,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  contentContainer: {
    flex: 1,
    marginRight: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
    lineHeight: 18,
  },
  time: {
    fontSize: 12,
    color: '#8e8e93',
  },
  switch: {
    marginLeft: 'auto',
  },
});