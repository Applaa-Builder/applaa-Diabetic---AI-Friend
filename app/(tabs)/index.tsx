import { useState, useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, RefreshControl, Platform, Alert } from 'react-native';
import { router } from 'expo-router';
import { useAuth } from '@/context/auth-context';
import { 
  Camera, 
  TrendingUp, 
  Utensils, 
  Clock, 
  Heart, 
  Activity, 
  Pill, 
  Droplet, 
  MessageCircle,
  Zap,
  Apple,
  Timer,
  Coffee,
  HelpCircle
} from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useDashboardStore } from '@/store/dashboard-store';
import ContentTile from '@/components/ContentTile';
import ReminderCard from '@/components/ReminderCard';
import { useReminderStore } from '@/store/reminder-store';
import Colors from '@/constants/colors';

export default function DashboardScreen() {
  const { user } = useAuth();
  const [refreshing, setRefreshing] = useState(false);
  const { glucoseReadings, lastMeal, fetchDashboardData } = useDashboardStore();
  const { reminders, toggleReminder } = useReminderStore();
  
  useEffect(() => {
    fetchDashboardData();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchDashboardData();
    setRefreshing(false);
  };

  const getTimeOfDay = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'morning';
    if (hour < 18) return 'afternoon';
    return 'evening';
  };

  const showHelp = () => {
    Alert.alert(
      "Need Help?",
      "What would you like help with?",
      [
        {
          text: "How to use this app",
          onPress: () => router.push('/help/basics')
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
    <ScrollView 
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>
            Good {getTimeOfDay()}, {user ? user.name : 'User'}
          </Text>
          <Text style={styles.date}>
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </Text>
        </View>
        <TouchableOpacity 
          style={styles.helpButton}
          onPress={showHelp}
        >
          <HelpCircle size={28} color={Colors.primary} />
        </TouchableOpacity>
      </View>

      <View style={styles.quickActions}>
        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => router.push('/food-analysis')}
          accessibilityLabel="Analyze Food with Camera"
          accessibilityHint="Takes a photo of your food to analyze it"
        >
          <View style={styles.actionIcon}>
            <Camera size={32} color={Colors.primary} />
          </View>
          <Text style={styles.actionText}>Food Analysis</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => router.push('/(tabs)/track')}
          accessibilityLabel="Log Blood Sugar"
          accessibilityHint="Record your blood sugar reading"
        >
          <View style={styles.actionIcon}>
            <TrendingUp size={32} color={Colors.primary} />
          </View>
          <Text style={styles.actionText}>Log Sugar</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => router.push('/(tabs)/ai-assistant')}
          accessibilityLabel="Ask AI Assistant"
          accessibilityHint="Get help from the AI assistant"
        >
          <View style={styles.actionIcon}>
            <MessageCircle size={32} color={Colors.primary} />
          </View>
          <Text style={styles.actionText}>Ask AI</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Daily Reminders</Text>
        <TouchableOpacity 
          onPress={() => router.push('/reminders')}
          accessibilityLabel="Manage Reminders"
        >
          <Text style={styles.seeAllText}>Manage</Text>
        </TouchableOpacity>
      </View>

      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.remindersContainer}
      >
        <ReminderCard
          title="Apple Cider Vinegar"
          description="1 tbsp before meals improves insulin sensitivity"
          icon={<Apple size={28} color="#ff9500" />}
          time="Before meals"
          color="#fff2e6"
          iconColor="#ff9500"
          isEnabled={reminders.find(r => r.id === 'acv')?.isEnabled || false}
          onToggle={() => toggleReminder('acv')}
        />
        
        <ReminderCard
          title="2-Min HIIT"
          description="Short bursts of activity reduce blood sugar spikes"
          icon={<Zap size={28} color="#34c759" />}
          time="After meals"
          color="#e6ffe6"
          iconColor="#34c759"
          isEnabled={reminders.find(r => r.id === 'hiit')?.isEnabled || false}
          onToggle={() => toggleReminder('hiit')}
        />
        
        <ReminderCard
          title="Drink Water"
          description="Stay hydrated to help regulate blood sugar"
          icon={<Droplet size={28} color={Colors.primary} />}
          time="Every 2 hours"
          color="#e6f2ff"
          iconColor={Colors.primary}
          isEnabled={reminders.find(r => r.id === 'water')?.isEnabled || false}
          onToggle={() => toggleReminder('water')}
        />
      </ScrollView>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Daily Management</Text>
      </View>

      <View style={styles.tilesContainer}>
        <ContentTile
          title="Food Analysis"
          description="Take a photo of your meal to get nutritional info and diabetes-friendly alternatives"
          imageUrl="https://images.unsplash.com/photo-1498837167922-ddd27525d352?q=80&w=2940&auto=format&fit=crop"
          icon={<Utensils size={28} color="white" />}
          onPress={() => router.push('/food-analysis')}
          size="medium"
        />

        <ContentTile
          title="Blood Sugar Log"
          description="Track your glucose levels and identify patterns"
          imageUrl="https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2880&auto=format&fit=crop"
          icon={<Droplet size={28} color="white" />}
          onPress={() => router.push('/(tabs)/track')}
          size="medium"
        />

        <ContentTile
          title="Latest Medications: SGLT2 Inhibitors"
          description="Learn about the newest diabetes medications that can protect your heart and kidneys"
          imageUrl="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=2830&auto=format&fit=crop"
          icon={<Pill size={28} color="white" />}
          onPress={() => router.push('/medication-details/1')}
          size="medium"
        />
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Quick Tips</Text>
      </View>

      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.tipsScrollContainer}
      >
        <View style={styles.tipCard}>
          <View style={[styles.tipIcon, { backgroundColor: '#e6f7ff' }]}>
            <Timer size={28} color={Colors.primary} />
          </View>
          <Text style={styles.tipTitle}>Take a 2-min walk</Text>
          <Text style={styles.tipText}>
            After meals, a short walk can reduce blood sugar spikes by up to 22%
          </Text>
        </View>

        <View style={styles.tipCard}>
          <View style={[styles.tipIcon, { backgroundColor: '#fff2e6' }]}>
            <Apple size={28} color="#ff9500" />
          </View>
          <Text style={styles.tipTitle}>Apple Cider Vinegar</Text>
          <Text style={styles.tipText}>
            1 tbsp before meals may improve insulin sensitivity
          </Text>
        </View>

        <View style={styles.tipCard}>
          <View style={[styles.tipIcon, { backgroundColor: '#e6ffe6' }]}>
            <Coffee size={28} color="#34c759" />
          </View>
          <Text style={styles.tipTitle}>Cinnamon Tea</Text>
          <Text style={styles.tipText}>
            May help lower blood sugar and improve insulin sensitivity
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          DiabetesWell • Your AI Companion for Diabetes Management
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.senior.background,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  greeting: {
    fontSize: 28, // Larger font for seniors
    fontWeight: 'bold',
    color: Colors.senior.text,
  },
  date: {
    fontSize: 18, // Larger font for seniors
    color: Colors.senior.textSecondary,
    marginTop: 4,
  },
  helpButton: {
    padding: 8,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: 8,
    marginBottom: 24,
  },
  actionButton: {
    alignItems: 'center',
    width: '30%',
  },
  actionIcon: {
    width: 70, // Larger touch target
    height: 70, // Larger touch target
    borderRadius: 35,
    backgroundColor: '#e6f2ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  actionText: {
    fontSize: 16, // Larger font for seniors
    color: Colors.senior.text,
    textAlign: 'center',
    fontWeight: '500', // Slightly bolder for better readability
  },
  sectionHeader: {
    paddingHorizontal: 20,
    marginBottom: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 24, // Larger font for seniors
    fontWeight: '600',
    color: Colors.senior.text,
  },
  seeAllText: {
    fontSize: 18, // Larger font for seniors
    color: Colors.primary,
    fontWeight: '500',
  },
  remindersContainer: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  tilesContainer: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  tipsScrollContainer: {
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  tipCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20, // More padding for easier reading
    marginRight: 16,
    width: 220, // Wider cards for more content
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  tipIcon: {
    width: 56, // Larger icon
    height: 56, // Larger icon
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  tipTitle: {
    fontSize: 18, // Larger font for seniors
    fontWeight: '600',
    color: Colors.senior.text,
    marginBottom: 8,
  },
  tipText: {
    fontSize: 16, // Larger font for seniors
    color: Colors.senior.textSecondary,
    lineHeight: 22, // Increased line height for readability
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 24,
    paddingHorizontal: 20,
  },
  footerText: {
    fontSize: 16, // Larger font for seniors
    color: Colors.gray[400],
    textAlign: 'center',
  },
});