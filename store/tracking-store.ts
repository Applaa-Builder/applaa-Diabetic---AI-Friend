import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { persist, createJSONStorage } from 'zustand/middleware';
import db, { 
  generateUUID, 
  formatDateForSQLite, 
  SQLTransaction, 
  SQLResultSet, 
  SQLError 
} from '@/lib/database';
import { Alert, Platform } from 'react-native';

type GlucoseReading = {
  id?: string;
  user_id?: string;
  value: number;
  timestamp: Date;
  note: string;
};

type BloodPressureReading = {
  id?: string;
  user_id?: string;
  systolic: number;
  diastolic: number;
  timestamp: Date;
  note: string;
};

type WeightReading = {
  id?: string;
  user_id?: string;
  value: number;
  timestamp: Date;
  note: string;
};

type ActivityReading = {
  id?: string;
  user_id?: string;
  minutes: number;
  type: string;
  timestamp: Date;
  note: string;
};

type TrackingState = {
  glucoseReadings: GlucoseReading[];
  bloodPressureReadings: BloodPressureReading[];
  weightReadings: WeightReading[];
  activityReadings: ActivityReading[];
  isLoading: boolean;
  error: string | null;
  fetchUserData: (userId: string) => Promise<void>;
  addGlucoseReading: (reading: GlucoseReading, userId?: string) => Promise<void>;
  addBloodPressureReading: (reading: BloodPressureReading, userId?: string) => Promise<void>;
  addWeightReading: (reading: WeightReading, userId?: string) => Promise<void>;
  addActivityReading: (reading: ActivityReading, userId?: string) => Promise<void>;
  deleteGlucoseReading: (readingId: string, userId?: string) => Promise<void>;
  deleteBloodPressureReading: (readingId: string, userId?: string) => Promise<void>;
  deleteWeightReading: (readingId: string, userId?: string) => Promise<void>;
  deleteActivityReading: (readingId: string, userId?: string) => Promise<void>;
};

// Create mock data with proper Date objects
const sixDaysAgo = new Date(Date.now() - 6 * 24 * 60 * 60 * 1000);
const fiveDaysAgo = new Date(Date.now() - 5 * 24 * 60 * 60 * 1000);
const fourDaysAgo = new Date(Date.now() - 4 * 24 * 60 * 60 * 1000);
const threeDaysAgo = new Date(Date.now() - 3 * 24 * 60 * 60 * 1000);
const twoDaysAgo = new Date(Date.now() - 2 * 24 * 60 * 60 * 1000);
const oneDayAgo = new Date(Date.now() - 1 * 24 * 60 * 60 * 1000);
const today = new Date();

export const useTrackingStore = create<TrackingState>()(
  persist(
    (set, get) => ({
      glucoseReadings: [
        { id: generateUUID(), value: 120, timestamp: sixDaysAgo, note: "" },
        { id: generateUUID(), value: 135, timestamp: fiveDaysAgo, note: "After breakfast" },
        { id: generateUUID(), value: 110, timestamp: fourDaysAgo, note: "" },
        { id: generateUUID(), value: 145, timestamp: threeDaysAgo, note: "After pasta lunch" },
        { id: generateUUID(), value: 125, timestamp: twoDaysAgo, note: "" },
        { id: generateUUID(), value: 118, timestamp: oneDayAgo, note: "" },
        { id: generateUUID(), value: 130, timestamp: today, note: "Morning reading" },
      ],
      bloodPressureReadings: [
        { id: generateUUID(), systolic: 125, diastolic: 82, timestamp: sixDaysAgo, note: "" },
        { id: generateUUID(), systolic: 128, diastolic: 84, timestamp: fiveDaysAgo, note: "" },
        { id: generateUUID(), systolic: 130, diastolic: 85, timestamp: fourDaysAgo, note: "After exercise" },
        { id: generateUUID(), systolic: 122, diastolic: 80, timestamp: threeDaysAgo, note: "" },
        { id: generateUUID(), systolic: 126, diastolic: 83, timestamp: twoDaysAgo, note: "" },
        { id: generateUUID(), systolic: 124, diastolic: 81, timestamp: oneDayAgo, note: "" },
        { id: generateUUID(), systolic: 120, diastolic: 80, timestamp: today, note: "Morning reading" },
      ],
      weightReadings: [
        { id: generateUUID(), value: 182.5, timestamp: sixDaysAgo, note: "" },
        { id: generateUUID(), value: 182.0, timestamp: fiveDaysAgo, note: "" },
        { id: generateUUID(), value: 181.5, timestamp: fourDaysAgo, note: "" },
        { id: generateUUID(), value: 181.0, timestamp: threeDaysAgo, note: "After starting new diet" },
        { id: generateUUID(), value: 180.5, timestamp: twoDaysAgo, note: "" },
        { id: generateUUID(), value: 180.0, timestamp: oneDayAgo, note: "" },
        { id: generateUUID(), value: 179.5, timestamp: today, note: "Morning weight" },
      ],
      activityReadings: [
        { id: generateUUID(), minutes: 20, type: "walking", timestamp: sixDaysAgo, note: "" },
        { id: generateUUID(), minutes: 30, type: "cycling", timestamp: fiveDaysAgo, note: "" },
        { id: generateUUID(), minutes: 15, type: "walking", timestamp: fourDaysAgo, note: "" },
        { id: generateUUID(), minutes: 45, type: "running", timestamp: threeDaysAgo, note: "Felt great" },
        { id: generateUUID(), minutes: 25, type: "walking", timestamp: twoDaysAgo, note: "" },
        { id: generateUUID(), minutes: 35, type: "cycling", timestamp: oneDayAgo, note: "" },
        { id: generateUUID(), minutes: 30, type: "walking", timestamp: today, note: "Morning walk" },
      ],
      isLoading: false,
      error: null,
      
      fetchUserData: async (userId: string) => {
        if (!userId) return;
        
        if (Platform.OS === 'web') {
          // Web doesn't support SQLite, so we'll use the mock data
          return;
        }
        
        set({ isLoading: true, error: null });
        
        try {
          // Fetch data from SQLite database
          db.transaction((tx: SQLTransaction) => {
            // Fetch glucose readings
            tx.executeSql(
              'SELECT * FROM glucose_readings ORDER BY timestamp DESC',
              [],
              (_: SQLTransaction, result: SQLResultSet) => {
                const readings: GlucoseReading[] = [];
                for (let i = 0; i < result.rows.length; i++) {
                  const row = result.rows.item(i);
                  readings.push({
                    id: row.id,
                    user_id: row.user_id,
                    value: row.value,
                    timestamp: new Date(row.timestamp),
                    note: row.note || ""
                  });
                }
                set({ glucoseReadings: readings });
              }
            );
            
            // Fetch blood pressure readings
            tx.executeSql(
              'SELECT * FROM blood_pressure_readings ORDER BY timestamp DESC',
              [],
              (_: SQLTransaction, result: SQLResultSet) => {
                const readings: BloodPressureReading[] = [];
                for (let i = 0; i < result.rows.length; i++) {
                  const row = result.rows.item(i);
                  readings.push({
                    id: row.id,
                    user_id: row.user_id,
                    systolic: row.systolic,
                    diastolic: row.diastolic,
                    timestamp: new Date(row.timestamp),
                    note: row.note || ""
                  });
                }
                set({ bloodPressureReadings: readings });
              }
            );
            
            // Fetch weight readings
            tx.executeSql(
              'SELECT * FROM weight_readings ORDER BY timestamp DESC',
              [],
              (_: SQLTransaction, result: SQLResultSet) => {
                const readings: WeightReading[] = [];
                for (let i = 0; i < result.rows.length; i++) {
                  const row = result.rows.item(i);
                  readings.push({
                    id: row.id,
                    user_id: row.user_id,
                    value: row.value,
                    timestamp: new Date(row.timestamp),
                    note: row.note || ""
                  });
                }
                set({ weightReadings: readings });
              }
            );
            
            // Fetch activity readings
            tx.executeSql(
              'SELECT * FROM activity_readings ORDER BY timestamp DESC',
              [],
              (_: SQLTransaction, result: SQLResultSet) => {
                const readings: ActivityReading[] = [];
                for (let i = 0; i < result.rows.length; i++) {
                  const row = result.rows.item(i);
                  readings.push({
                    id: row.id,
                    user_id: row.user_id,
                    minutes: row.minutes,
                    type: row.type,
                    timestamp: new Date(row.timestamp),
                    note: row.note || ""
                  });
                }
                set({ activityReadings: readings });
              }
            );
          }, (error: SQLError) => {
            console.error('Error fetching data:', error);
            set({ error: 'Failed to fetch data', isLoading: false });
          }, () => {
            set({ isLoading: false });
          });
        } catch (error: any) {
          console.error('Error fetching user data:', error);
          set({ 
            error: error.message || 'Failed to fetch data',
            isLoading: false
          });
        }
      },
      
      addGlucoseReading: async (reading, userId) => {
        // Generate an ID for the reading
        const readingWithId = { ...reading, id: generateUUID() };
        
        // Add to local state first for immediate feedback
        set((state) => ({ 
          glucoseReadings: [...state.glucoseReadings, readingWithId].sort((a, b) => 
            b.timestamp.getTime() - a.timestamp.getTime()
          )
        }));
        
        // If not on web, save to SQLite
        if (Platform.OS !== 'web') {
          try {
            db.transaction((tx: SQLTransaction) => {
              tx.executeSql(
                'INSERT INTO glucose_readings (id, user_id, value, timestamp, note, created_at) VALUES (?, ?, ?, ?, ?, ?)',
                [
                  readingWithId.id,
                  userId || null,
                  readingWithId.value,
                  formatDateForSQLite(readingWithId.timestamp),
                  readingWithId.note,
                  formatDateForSQLite(new Date())
                ],
                (_: SQLTransaction, result: SQLResultSet) => {
                  console.log('Glucose reading saved to database');
                },
                (_: SQLTransaction, error: SQLError) => {
                  console.error('Error saving glucose reading:', error);
                  Alert.alert(
                    "Error Saving Data",
                    "There was a problem saving your glucose reading. Please try again later.",
                    [{ text: "OK" }]
                  );
                  return false;
                }
              );
            });
          } catch (error: any) {
            console.error('Error adding glucose reading:', error);
            Alert.alert(
              "Error Saving Data",
              "There was a problem saving your glucose reading. Please try again later.",
              [{ text: "OK" }]
            );
          }
        }
      },
      
      addBloodPressureReading: async (reading, userId) => {
        // Generate an ID for the reading
        const readingWithId = { ...reading, id: generateUUID() };
        
        // Add to local state first for immediate feedback
        set((state) => ({ 
          bloodPressureReadings: [...state.bloodPressureReadings, readingWithId].sort((a, b) => 
            b.timestamp.getTime() - a.timestamp.getTime()
          )
        }));
        
        // If not on web, save to SQLite
        if (Platform.OS !== 'web') {
          try {
            db.transaction((tx: SQLTransaction) => {
              tx.executeSql(
                'INSERT INTO blood_pressure_readings (id, user_id, systolic, diastolic, timestamp, note, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
                [
                  readingWithId.id,
                  userId || null,
                  readingWithId.systolic,
                  readingWithId.diastolic,
                  formatDateForSQLite(readingWithId.timestamp),
                  readingWithId.note,
                  formatDateForSQLite(new Date())
                ],
                (_: SQLTransaction, result: SQLResultSet) => {
                  console.log('Blood pressure reading saved to database');
                },
                (_: SQLTransaction, error: SQLError) => {
                  console.error('Error saving blood pressure reading:', error);
                  Alert.alert(
                    "Error Saving Data",
                    "There was a problem saving your blood pressure reading. Please try again later.",
                    [{ text: "OK" }]
                  );
                  return false;
                }
              );
            });
          } catch (error: any) {
            console.error('Error adding blood pressure reading:', error);
            Alert.alert(
              "Error Saving Data",
              "There was a problem saving your blood pressure reading. Please try again later.",
              [{ text: "OK" }]
            );
          }
        }
      },
      
      addWeightReading: async (reading, userId) => {
        // Generate an ID for the reading
        const readingWithId = { ...reading, id: generateUUID() };
        
        // Add to local state first for immediate feedback
        set((state) => ({ 
          weightReadings: [...state.weightReadings, readingWithId].sort((a, b) => 
            b.timestamp.getTime() - a.timestamp.getTime()
          )
        }));
        
        // If not on web, save to SQLite
        if (Platform.OS !== 'web') {
          try {
            db.transaction((tx: SQLTransaction) => {
              tx.executeSql(
                'INSERT INTO weight_readings (id, user_id, value, timestamp, note, created_at) VALUES (?, ?, ?, ?, ?, ?)',
                [
                  readingWithId.id,
                  userId || null,
                  readingWithId.value,
                  formatDateForSQLite(readingWithId.timestamp),
                  readingWithId.note,
                  formatDateForSQLite(new Date())
                ],
                (_: SQLTransaction, result: SQLResultSet) => {
                  console.log('Weight reading saved to database');
                },
                (_: SQLTransaction, error: SQLError) => {
                  console.error('Error saving weight reading:', error);
                  Alert.alert(
                    "Error Saving Data",
                    "There was a problem saving your weight reading. Please try again later.",
                    [{ text: "OK" }]
                  );
                  return false;
                }
              );
            });
          } catch (error: any) {
            console.error('Error adding weight reading:', error);
            Alert.alert(
              "Error Saving Data",
              "There was a problem saving your weight reading. Please try again later.",
              [{ text: "OK" }]
            );
          }
        }
      },
      
      addActivityReading: async (reading, userId) => {
        // Generate an ID for the reading
        const readingWithId = { ...reading, id: generateUUID() };
        
        // Add to local state first for immediate feedback
        set((state) => ({ 
          activityReadings: [...state.activityReadings, readingWithId].sort((a, b) => 
            b.timestamp.getTime() - a.timestamp.getTime()
          )
        }));
        
        // If not on web, save to SQLite
        if (Platform.OS !== 'web') {
          try {
            db.transaction((tx: SQLTransaction) => {
              tx.executeSql(
                'INSERT INTO activity_readings (id, user_id, minutes, type, timestamp, note, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
                [
                  readingWithId.id,
                  userId || null,
                  readingWithId.minutes,
                  readingWithId.type,
                  formatDateForSQLite(readingWithId.timestamp),
                  readingWithId.note,
                  formatDateForSQLite(new Date())
                ],
                (_: SQLTransaction, result: SQLResultSet) => {
                  console.log('Activity reading saved to database');
                },
                (_: SQLTransaction, error: SQLError) => {
                  console.error('Error saving activity reading:', error);
                  Alert.alert(
                    "Error Saving Data",
                    "There was a problem saving your activity reading. Please try again later.",
                    [{ text: "OK" }]
                  );
                  return false;
                }
              );
            });
          } catch (error: any) {
            console.error('Error adding activity reading:', error);
            Alert.alert(
              "Error Saving Data",
              "There was a problem saving your activity reading. Please try again later.",
              [{ text: "OK" }]
            );
          }
        }
      },
      
      deleteGlucoseReading: async (readingId, userId) => {
        // Remove from local state first for immediate feedback
        set((state) => ({
          glucoseReadings: state.glucoseReadings.filter(r => r.id !== readingId)
        }));
        
        // If not on web, delete from SQLite
        if (Platform.OS !== 'web') {
          try {
            db.transaction((tx: SQLTransaction) => {
              tx.executeSql(
                'DELETE FROM glucose_readings WHERE id = ?',
                [readingId],
                (_: SQLTransaction, result: SQLResultSet) => {
                  console.log('Glucose reading deleted from database');
                },
                (_: SQLTransaction, error: SQLError) => {
                  console.error('Error deleting glucose reading:', error);
                  Alert.alert(
                    "Error Deleting Data",
                    "There was a problem deleting your glucose reading. Please try again later.",
                    [{ text: "OK" }]
                  );
                  return false;
                }
              );
            });
          } catch (error: any) {
            console.error('Error deleting glucose reading:', error);
            Alert.alert(
              "Error Deleting Data",
              "There was a problem deleting your glucose reading. Please try again later.",
              [{ text: "OK" }]
            );
          }
        }
      },
      
      deleteBloodPressureReading: async (readingId, userId) => {
        // Remove from local state first for immediate feedback
        set((state) => ({
          bloodPressureReadings: state.bloodPressureReadings.filter(r => r.id !== readingId)
        }));
        
        // If not on web, delete from SQLite
        if (Platform.OS !== 'web') {
          try {
            db.transaction((tx: SQLTransaction) => {
              tx.executeSql(
                'DELETE FROM blood_pressure_readings WHERE id = ?',
                [readingId],
                (_: SQLTransaction, result: SQLResultSet) => {
                  console.log('Blood pressure reading deleted from database');
                },
                (_: SQLTransaction, error: SQLError) => {
                  console.error('Error deleting blood pressure reading:', error);
                  Alert.alert(
                    "Error Deleting Data",
                    "There was a problem deleting your blood pressure reading. Please try again later.",
                    [{ text: "OK" }]
                  );
                  return false;
                }
              );
            });
          } catch (error: any) {
            console.error('Error deleting blood pressure reading:', error);
            Alert.alert(
              "Error Deleting Data",
              "There was a problem deleting your blood pressure reading. Please try again later.",
              [{ text: "OK" }]
            );
          }
        }
      },
      
      deleteWeightReading: async (readingId, userId) => {
        // Remove from local state first for immediate feedback
        set((state) => ({
          weightReadings: state.weightReadings.filter(r => r.id !== readingId)
        }));
        
        // If not on web, delete from SQLite
        if (Platform.OS !== 'web') {
          try {
            db.transaction((tx: SQLTransaction) => {
              tx.executeSql(
                'DELETE FROM weight_readings WHERE id = ?',
                [readingId],
                (_: SQLTransaction, result: SQLResultSet) => {
                  console.log('Weight reading deleted from database');
                },
                (_: SQLTransaction, error: SQLError) => {
                  console.error('Error deleting weight reading:', error);
                  Alert.alert(
                    "Error Deleting Data",
                    "There was a problem deleting your weight reading. Please try again later.",
                    [{ text: "OK" }]
                  );
                  return false;
                }
              );
            });
          } catch (error: any) {
            console.error('Error deleting weight reading:', error);
            Alert.alert(
              "Error Deleting Data",
              "There was a problem deleting your weight reading. Please try again later.",
              [{ text: "OK" }]
            );
          }
        }
      },
      
      deleteActivityReading: async (readingId, userId) => {
        // Remove from local state first for immediate feedback
        set((state) => ({
          activityReadings: state.activityReadings.filter(r => r.id !== readingId)
        }));
        
        // If not on web, delete from SQLite
        if (Platform.OS !== 'web') {
          try {
            db.transaction((tx: SQLTransaction) => {
              tx.executeSql(
                'DELETE FROM activity_readings WHERE id = ?',
                [readingId],
                (_: SQLTransaction, result: SQLResultSet) => {
                  console.log('Activity reading deleted from database');
                },
                (_: SQLTransaction, error: SQLError) => {
                  console.error('Error deleting activity reading:', error);
                  Alert.alert(
                    "Error Deleting Data",
                    "There was a problem deleting your activity reading. Please try again later.",
                    [{ text: "OK" }]
                  );
                  return false;
                }
              );
            });
          } catch (error: any) {
            console.error('Error deleting activity reading:', error);
            Alert.alert(
              "Error Deleting Data",
              "There was a problem deleting your activity reading. Please try again later.",
              [{ text: "OK" }]
            );
          }
        }
      },
    }),
    {
      name: 'tracking-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);