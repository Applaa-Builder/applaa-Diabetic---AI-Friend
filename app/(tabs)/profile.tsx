import { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Switch, ScrollView, Alert, Platform, TextInput } from 'react-native';
import { useAuth } from '@/context/auth-context';
import { SafeAreaView } from 'react-native-safe-area-context';
import { User, Settings, Bell, Shield, HelpCircle, Edit } from 'lucide-react-native';
import { Image } from 'expo-image';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import Colors from '@/constants/colors';

export default function ProfileScreen() {
  const { user, updateProfile } = useAuth();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [darkModeEnabled, setDarkModeEnabled] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user?.name || '');
  const [diabetesType, setDiabetesType] = useState(user?.diabetes_type || '');
  
  const handleToggleNotifications = () => {
    if (Platform.OS !== 'web') {
      Haptics.selectionAsync();
    }
    setNotificationsEnabled(!notificationsEnabled);
  };
  
  const handleToggleDarkMode = () => {
    if (Platform.OS !== 'web') {
      Haptics.selectionAsync();
    }
    setDarkModeEnabled(!darkModeEnabled);
  };
  
  const handleSaveProfile = async () => {
    if (!name.trim()) {
      Alert.alert('Error', 'Name cannot be empty');
      return;
    }
    
    try {
      await updateProfile({
        name: name.trim(),
        diabetes_type: diabetesType.trim() || undefined
      });
      
      setIsEditing(false);
      Alert.alert('Success', 'Profile updated successfully');
    } catch (error) {
      console.error('Error updating profile:', error);
    }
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
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Profile</Text>
          <Text style={styles.headerSubtitle}>Manage your preferences</Text>
          <TouchableOpacity 
            style={styles.helpButton}
            onPress={showHelp}
          >
            <HelpCircle size={24} color={Colors.primary} />
          </TouchableOpacity>
        </View>
        
        {isEditing ? (
          <View style={styles.editProfileCard}>
            <View style={styles.formGroup}>
              <Text style={styles.label}>Name</Text>
              <TextInput
                style={styles.input}
                value={name}
                onChangeText={setName}
                placeholder="Your name"
              />
            </View>
            
            <View style={styles.formGroup}>
              <Text style={styles.label}>Diabetes Type</Text>
              <View style={styles.diabetesOptions}>
                {['Type 1', 'Type 2', 'Gestational', 'Prediabetes', 'None/Other'].map((type) => (
                  <TouchableOpacity
                    key={type}
                    style={[
                      styles.diabetesOption,
                      diabetesType === type && styles.selectedDiabetesOption
                    ]}
                    onPress={() => setDiabetesType(type)}
                  >
                    <Text style={[
                      styles.diabetesOptionText,
                      diabetesType === type && styles.selectedDiabetesOptionText
                    ]}>
                      {type}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
            
            <View style={styles.editButtons}>
              <TouchableOpacity 
                style={styles.cancelButton}
                onPress={() => {
                  setName(user?.name || '');
                  setDiabetesType(user?.diabetes_type || '');
                  setIsEditing(false);
                }}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.saveButton}
                onPress={handleSaveProfile}
              >
                <Text style={styles.saveButtonText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <View style={styles.profileCard}>
            <View style={styles.profileImageContainer}>
              <Image
                source={{ uri: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=2080&auto=format&fit=crop' }}
                style={styles.profileImage}
              />
            </View>
            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>{user?.name}</Text>
              {user?.diabetes_type && (
                <Text style={styles.diabetesType}>{user.diabetes_type}</Text>
              )}
            </View>
            <TouchableOpacity 
              style={styles.editProfileButton}
              onPress={() => setIsEditing(true)}
            >
              <Edit size={16} color="#0077cc" />
            </TouchableOpacity>
          </View>
        )}
        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Preferences</Text>
          
          <View style={styles.menuItem}>
            <View style={styles.menuIconContainer}>
              <Bell size={20} color="#0077cc" />
            </View>
            <View style={styles.menuTextContainer}>
              <Text style={styles.menuItemText}>Notifications</Text>
              <Text style={styles.menuItemSubtext}>Reminders and alerts</Text>
            </View>
            <Switch
              value={notificationsEnabled}
              onValueChange={handleToggleNotifications}
              trackColor={{ false: '#e1e1e1', true: '#b3d9ff' }}
              thumbColor={notificationsEnabled ? '#0077cc' : '#f4f3f4'}
            />
          </View>
          
          <View style={styles.menuItem}>
            <View style={styles.menuIconContainer}>
              <Settings size={20} color="#0077cc" />
            </View>
            <View style={styles.menuTextContainer}>
              <Text style={styles.menuItemText}>Dark Mode</Text>
              <Text style={styles.menuItemSubtext}>Change app appearance</Text>
            </View>
            <Switch
              value={darkModeEnabled}
              onValueChange={handleToggleDarkMode}
              trackColor={{ false: '#e1e1e1', true: '#b3d9ff' }}
              thumbColor={darkModeEnabled ? '#0077cc' : '#f4f3f4'}
            />
          </View>
        </View>
        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Support</Text>
          
          <TouchableOpacity 
            style={styles.menuItem}
            onPress={() => router.push('/help/basics')}
          >
            <View style={styles.menuIconContainer}>
              <HelpCircle size={20} color="#0077cc" />
            </View>
            <View style={styles.menuTextContainer}>
              <Text style={styles.menuItemText}>Help Center</Text>
              <Text style={styles.menuItemSubtext}>FAQs and support</Text>
            </View>
            <Text style={styles.menuItemAction}>Open</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.menuItem}
            onPress={() => router.push('/help/contact')}
          >
            <View style={styles.menuIconContainer}>
              <User size={20} color="#0077cc" />
            </View>
            <View style={styles.menuTextContainer}>
              <Text style={styles.menuItemText}>Contact Support</Text>
              <Text style={styles.menuItemSubtext}>Get help with issues</Text>
            </View>
            <Text style={styles.menuItemAction}>Contact</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuIconContainer}>
              <Shield size={20} color="#0077cc" />
            </View>
            <View style={styles.menuTextContainer}>
              <Text style={styles.menuItemText}>Privacy Policy</Text>
              <Text style={styles.menuItemSubtext}>How we protect your data</Text>
            </View>
            <Text style={styles.menuItemAction}>View</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuIconContainer}>
              <Settings size={20} color="#0077cc" />
            </View>
            <View style={styles.menuTextContainer}>
              <Text style={styles.menuItemText}>About DiabetesWell</Text>
              <Text style={styles.menuItemSubtext}>Version 1.0.0</Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f9fc',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 4,
  },
  helpButton: {
    padding: 8,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    marginHorizontal: 20,
    marginVertical: 16,
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  profileImageContainer: {
    marginRight: 16,
  },
  profileImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  diabetesType: {
    fontSize: 14,
    color: '#0077cc',
    marginBottom: 4,
  },
  editProfileButton: {
    backgroundColor: '#e6f2ff',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  editProfileCard: {
    backgroundColor: 'white',
    marginHorizontal: 20,
    marginVertical: 16,
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  formGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  diabetesOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
  },
  diabetesOption: {
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginRight: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  selectedDiabetesOption: {
    backgroundColor: '#e6f2ff',
    borderColor: '#0077cc',
  },
  diabetesOptionText: {
    color: '#666',
    fontSize: 16,
  },
  selectedDiabetesOptionText: {
    color: '#0077cc',
    fontWeight: '500',
  },
  editButtons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 16,
  },
  cancelButton: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginRight: 12,
  },
  cancelButtonText: {
    color: '#666',
    fontSize: 16,
    fontWeight: '500',
  },
  saveButton: {
    backgroundColor: '#0077cc',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  saveButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500',
  },
  section: {
    marginHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  menuIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#e6f2ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  menuTextContainer: {
    flex: 1,
  },
  menuItemText: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  menuItemSubtext: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  menuItemAction: {
    fontSize: 14,
    color: '#0077cc',
    fontWeight: '500',
  },
});