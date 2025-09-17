import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { persist, createJSONStorage } from 'zustand/middleware';

type Reminder = {
  id: string;
  title: string;
  description: string;
  time: string;
  isEnabled: boolean;
};

type ReminderState = {
  reminders: Reminder[];
  toggleReminder: (id: string) => void;
  updateReminder: (id: string, data: Partial<Reminder>) => void;
  addReminder: (reminder: Reminder) => void;
  deleteReminder: (id: string) => void;
};

export const useReminderStore = create<ReminderState>()(
  persist(
    (set) => ({
      reminders: [
        {
          id: 'acv',
          title: 'Apple Cider Vinegar',
          description: '1 tbsp before meals improves insulin sensitivity',
          time: 'Before meals',
          isEnabled: true,
        },
        {
          id: 'hiit',
          title: '2-Min HIIT',
          description: 'Short bursts of activity reduce blood sugar spikes',
          time: 'After meals',
          isEnabled: false,
        },
        {
          id: 'water',
          title: 'Drink Water',
          description: 'Stay hydrated to help regulate blood sugar',
          time: 'Every 2 hours',
          isEnabled: true,
        },
        {
          id: 'movement',
          title: 'Movement Break',
          description: 'Take a break from sitting every hour',
          time: 'Hourly',
          isEnabled: false,
        },
      ],
      toggleReminder: (id) => 
        set((state) => ({
          reminders: state.reminders.map(reminder => 
            reminder.id === id 
              ? { ...reminder, isEnabled: !reminder.isEnabled } 
              : reminder
          )
        })),
      updateReminder: (id, data) => 
        set((state) => ({
          reminders: state.reminders.map(reminder => 
            reminder.id === id 
              ? { ...reminder, ...data } 
              : reminder
          )
        })),
      addReminder: (reminder) => 
        set((state) => ({
          reminders: [...state.reminders, reminder]
        })),
      deleteReminder: (id) => 
        set((state) => ({
          reminders: state.reminders.filter(reminder => reminder.id !== id)
        })),
    }),
    {
      name: 'reminders-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);