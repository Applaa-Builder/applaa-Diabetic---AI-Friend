import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { persist, createJSONStorage } from 'zustand/middleware';
import db, { 
  generateUUID, 
  getCurrentMonth, 
  SQLTransaction, 
  SQLResultSet, 
  SQLError 
} from '@/lib/database';
import { Platform } from 'react-native';

type AIMessageState = {
  messageCount: number;
  monthlyLimit: number;
  currentMonth: string;
  isLoading: boolean;
  incrementMessageCount: () => Promise<boolean>;
  resetMessageCount: () => Promise<void>;
  getMessageCount: () => Promise<number>;
  getRemainingMessages: () => Promise<number>;
};

export const useAIMessageStore = create<AIMessageState>()(
  persist(
    (set, get) => ({
      messageCount: 0,
      monthlyLimit: 30, // 30 messages per month
      currentMonth: getCurrentMonth(),
      isLoading: false,
      
      incrementMessageCount: async () => {
        const { messageCount, monthlyLimit, currentMonth } = get();
        
        // Check if we're in a new month
        const thisMonth = getCurrentMonth();
        if (thisMonth !== currentMonth) {
          // Reset for new month
          await get().resetMessageCount();
          set({ currentMonth: thisMonth, messageCount: 1 });
          return true; // Message allowed
        }
        
        // Check if we've hit the limit
        if (messageCount >= monthlyLimit) {
          return false; // Message not allowed
        }
        
        // Increment the count
        const newCount = messageCount + 1;
        set({ messageCount: newCount });
        
        // Update in SQLite if not on web
        if (Platform.OS !== 'web') {
          try {
            db.transaction((tx: SQLTransaction) => {
              // First check if we have a record for this month
              tx.executeSql(
                'SELECT * FROM ai_usage WHERE month = ?',
                [thisMonth],
                (_: SQLTransaction, result: SQLResultSet) => {
                  if (result.rows.length > 0) {
                    // Update existing record
                    tx.executeSql(
                      'UPDATE ai_usage SET message_count = ?, last_updated = ? WHERE month = ?',
                      [newCount, new Date().toISOString(), thisMonth],
                      () => {},
                      (_: SQLTransaction, error: SQLError) => {
                        console.error('Error updating AI usage:', error);
                        return false;
                      }
                    );
                  } else {
                    // Insert new record
                    tx.executeSql(
                      'INSERT INTO ai_usage (id, month, message_count, last_updated) VALUES (?, ?, ?, ?)',
                      [generateUUID(), thisMonth, newCount, new Date().toISOString()],
                      () => {},
                      (_: SQLTransaction, error: SQLError) => {
                        console.error('Error inserting AI usage:', error);
                        return false;
                      }
                    );
                  }
                },
                (_: SQLTransaction, error: SQLError) => {
                  console.error('Error checking AI usage:', error);
                  return false;
                }
              );
            });
          } catch (error: any) {
            console.error('Error updating AI message count:', error);
          }
        }
        
        return true; // Message allowed
      },
      
      resetMessageCount: async () => {
        set({ messageCount: 0 });
        
        // Reset in SQLite if not on web
        if (Platform.OS !== 'web') {
          try {
            const thisMonth = getCurrentMonth();
            db.transaction((tx: SQLTransaction) => {
              tx.executeSql(
                'UPDATE ai_usage SET message_count = 0, last_updated = ? WHERE month = ?',
                [new Date().toISOString(), thisMonth],
                () => {},
                (_: SQLTransaction, error: SQLError) => {
                  console.error('Error resetting AI usage:', error);
                  return false;
                }
              );
            });
          } catch (error: any) {
            console.error('Error resetting AI message count:', error);
          }
        }
      },
      
      getMessageCount: async () => {
        const { messageCount, currentMonth } = get();
        
        // Check if we're in a new month
        const thisMonth = getCurrentMonth();
        if (thisMonth !== currentMonth) {
          // Reset for new month
          await get().resetMessageCount();
          set({ currentMonth: thisMonth });
          return 0;
        }
        
        return messageCount;
      },
      
      getRemainingMessages: async () => {
        const { monthlyLimit } = get();
        const count = await get().getMessageCount();
        return Math.max(0, monthlyLimit - count);
      }
    }),
    {
      name: 'ai-message-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);