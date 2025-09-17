import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { persist, createJSONStorage } from 'zustand/middleware';

type GlucoseReading = {
  time: string;
  value: number;
};

type Meal = {
  name: string;
  time: string;
  carbs: number;
  protein: number;
  fat: number;
};

type DashboardState = {
  glucoseReadings: GlucoseReading[];
  lastMeal: Meal | null;
  fetchDashboardData: () => Promise<void>;
};

export const useDashboardStore = create<DashboardState>()(
  persist(
    (set) => ({
      glucoseReadings: [
        { time: '7:00 AM', value: 120 },
        { time: '12:00 PM', value: 145 },
        { time: '3:00 PM', value: 110 },
        { time: '7:00 PM', value: 130 },
      ],
      lastMeal: {
        name: 'Grilled Chicken Salad',
        time: '1 hour ago',
        carbs: 15,
        protein: 30,
        fat: 12,
      },
      fetchDashboardData: async () => {
        // In a real app, you would fetch data from an API
        // For demo purposes, we'll just simulate a delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        set({
          glucoseReadings: [
            { time: '7:00 AM', value: 120 },
            { time: '12:00 PM', value: 145 },
            { time: '3:00 PM', value: 110 },
            { time: '7:00 PM', value: 130 },
          ],
          lastMeal: {
            name: 'Grilled Chicken Salad',
            time: '1 hour ago',
            carbs: 15,
            protein: 30,
            fat: 12,
          },
        });
      },
    }),
    {
      name: 'dashboard-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);