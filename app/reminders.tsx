import { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Switch, TextInput, Platform, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Plus, Trash2, Bell, Edit2, Lock } from 'lucide-react-native';
import { router } from 'expo-router';
import { useReminderStore } from '@/store/reminder-store';
import * as Haptics from 'expo-haptics';
import { useAuth } from '@/context/auth-context';

export default function RemindersScreen() {
  const { user, isAnonymous, promptSignUp } = useAuth();
  const { reminders, toggleReminder, updateReminder, addReminder, deleteReminder } = useReminderStore();
  const [editMode, setEditMode] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newReminder, setNewReminder] = useState({
    id: '',
    title: '',
    description: '',
    time: '',
    isEnabled: true,
  });
  
  const handleToggle = (id: string) => {
    if (isAnonymous) {
      promptSignUp("custom reminders");
      return;
    }
    
    if (Platform.OS !== 'web') {
      Haptics.selectionAsync();
    }
    toggleReminder(id);
  };
  
  const handleDelete = (id: string) => {
    if (isAnonymous) {
      promptSignUp("custom reminders");
      return;
    }
    
    Alert.alert(
      "Delete Reminder",
      "Are you sure you want to delete this reminder?",
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        { 
          text: "Delete", 
          onPress: () => deleteReminder(id),
          style: "destructive"
        }
      ]
    );
  };
  
  const handleAddReminder = () => {
    if (isAnonymous) {
      promptSignUp("custom reminders");
      return;
    }
    
    if (!newReminder.title || !newReminder.time) {
      Alert.alert("Error", "Title and time are required");
      return;
    }
    
    addReminder({
      ...newReminder,
      id: Date.now().toString(),
    });
    
    setNewReminder({
      id: '',
      title: '',
      description: '',
      time: '',
      isEnabled: true,
    });
    
    setShowAddForm(false);
  };
  
  const handleShowAddForm = () => {
    if (isAnonymous) {
      promptSignUp("custom reminders");
      return;
    }
    
    setShowAddForm(true);
  };
  
  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <ArrowLeft size={24} color="#0077cc" />
        </TouchableOpacity>
        
        <Text style={styles.headerTitle}>Reminders</Text>
        
        {!isAnonymous && (
          <TouchableOpacity 
            style={styles.editButton}
            onPress={() => setEditMode(!editMode)}
          >
            <Text style={styles.editButtonText}>{editMode ? 'Done' : 'Edit'}</Text>
          </TouchableOpacity>
        )}
      </View>
      
      <ScrollView style={styles.scrollView}>
        {isAnonymous && (
          <View style={styles.anonymousMessage}>
            <Lock size={20} color="#0077cc" />
            <Text style={styles.anonymousMessageText}>
              Create an account to customize and save your reminders
            </Text>
            <TouchableOpacity onPress={() => promptSignUp("custom reminders")}>
              <Text style={styles.signUpText}>Sign Up</Text>
            </TouchableOpacity>
          </View>
        )}
        
        <View style={styles.remindersList}>
          {reminders.map(reminder => (
            <View key={reminder.id} style={styles.reminderCard}>
              <View style={styles.reminderContent}>
                <View style={styles.reminderHeader}>
                  <Text style={styles.reminderTitle}>{reminder.title}</Text>
                  <Switch
                    value={isAnonymous ? false : reminder.isEnabled}
                    onValueChange={() => handleToggle(reminder.id)}
                    trackColor={{ false: '#e1e1e1', true: '#b3d9ff' }}
                    thumbColor={reminder.isEnabled && !isAnonymous ? '#0077cc' : '#f4f3f4'}
                    disabled={isAnonymous}
                  />
                </View>
                
                <Text style={styles.reminderDescription}>{reminder.description}</Text>
                <Text style={styles.reminderTime}>{reminder.time}</Text>
                
                {editMode && !isAnonymous && (
                  <View style={styles.editActions}>
                    <TouchableOpacity 
                      style={styles.editAction}
                      onPress={() => handleDelete(reminder.id)}
                    >
                      <Trash2 size={18} color="#ff3b30" />
                      <Text style={[styles.editActionText, styles.deleteText]}>Delete</Text>
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            </View>
          ))}
        </View>
        
        {showAddForm ? (
          <View style={styles.addForm}>
            <Text style={styles.formLabel}>Title</Text>
            <TextInput
              style={styles.input}
              value={newReminder.title}
              onChangeText={(text) => setNewReminder({...newReminder, title: text})}
              placeholder="Reminder title"
            />
            
            <Text style={styles.formLabel}>Description</Text>
            <TextInput
              style={styles.input}
              value={newReminder.description}
              onChangeText={(text) => setNewReminder({...newReminder, description: text})}
              placeholder="Brief description"
            />
            
            <Text style={styles.formLabel}>Time</Text>
            <TextInput
              style={styles.input}
              value={newReminder.time}
              onChangeText={(text) => setNewReminder({...newReminder, time: text})}
              placeholder="e.g., Before meals, Every 2 hours"
            />
            
            <View style={styles.formButtons}>
              <TouchableOpacity 
                style={[styles.formButton, styles.cancelButton]}
                onPress={() => setShowAddForm(false)}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.formButton, styles.saveButton]}
                onPress={handleAddReminder}
              >
                <Text style={styles.saveButtonText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <TouchableOpacity 
            style={styles.addButton}
            onPress={handleShowAddForm}
          >
            <Plus size={20} color="white" />
            <Text style={styles.addButtonText}>Add New Reminder</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f9fc',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e1e1e1',
    backgroundColor: 'white',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  editButton: {
    padding: 8,
  },
  editButtonText: {
    color: '#0077cc',
    fontSize: 16,
    fontWeight: '500',
  },
  scrollView: {
    flex: 1,
  },
  anonymousMessage: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e6f2ff',
    margin: 16,
    padding: 12,
    borderRadius: 12,
  },
  anonymousMessageText: {
    flex: 1,
    marginLeft: 8,
    fontSize: 14,
    color: '#555',
  },
  signUpText: {
    color: '#0077cc',
    fontWeight: '600',
    marginLeft: 8,
  },
  remindersList: {
    padding: 16,
  },
  reminderCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  reminderContent: {
    padding: 16,
  },
  reminderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  reminderTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  reminderDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
    lineHeight: 20,
  },
  reminderTime: {
    fontSize: 14,
    color: '#8e8e93',
  },
  editActions: {
    flexDirection: 'row',
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  editAction: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  editActionText: {
    marginLeft: 8,
    fontSize: 14,
    fontWeight: '500',
  },
  deleteText: {
    color: '#ff3b30',
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0077cc',
    borderRadius: 12,
    marginHorizontal: 16,
    marginBottom: 24,
    padding: 16,
  },
  addButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  addForm: {
    backgroundColor: 'white',
    borderRadius: 16,
    margin: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  formLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#555',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#f7f9fc',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 16,
  },
  formButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  formButton: {
    borderRadius: 8,
    padding: 12,
    width: '48%',
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#f0f0f0',
  },
  cancelButtonText: {
    color: '#666',
    fontSize: 16,
    fontWeight: '500',
  },
  saveButton: {
    backgroundColor: '#0077cc',
  },
  saveButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500',
  },
});