import { useState, useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, TextInput, Platform } from 'react-native';
import { LineChart } from '@/components/LineChart';
import { useTrackingStore } from '@/store/tracking-store';
import { PlusCircle, TrendingUp, Droplet, Heart, Activity, Lock } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '@/context/auth-context';

export default function TrackScreen() {
  const { user, isAnonymous, promptSignUp } = useAuth();
  const { 
    glucoseReadings, 
    bloodPressureReadings,
    weightReadings,
    activityReadings,
    addGlucoseReading,
    addBloodPressureReading,
    addWeightReading,
    addActivityReading,
    fetchUserData,
    isLoading
  } = useTrackingStore();
  
  const [activeTab, setActiveTab] = useState('glucose');
  const [showAddForm, setShowAddForm] = useState(false);
  
  // Form states
  const [glucoseValue, setGlucoseValue] = useState('');
  const [systolic, setSystolic] = useState('');
  const [diastolic, setDiastolic] = useState('');
  const [weight, setWeight] = useState('');
  const [activityMinutes, setActivityMinutes] = useState('');
  const [activityType, setActivityType] = useState('walking');
  
  useEffect(() => {
    // Fetch user data if logged in
    if (user) {
      fetchUserData(user.id);
    }
  }, [user]);
  
  const handleAddReading = () => {
    if (isAnonymous) {
      promptSignUp("tracking");
      return;
    }
    
    const timestamp = new Date();
    
    if (activeTab === 'glucose' && glucoseValue) {
      addGlucoseReading({
        value: parseInt(glucoseValue),
        timestamp,
        note: ''
      }, user?.id);
      setGlucoseValue('');
    } 
    else if (activeTab === 'bloodPressure' && systolic && diastolic) {
      addBloodPressureReading({
        systolic: parseInt(systolic),
        diastolic: parseInt(diastolic),
        timestamp,
        note: ''
      }, user?.id);
      setSystolic('');
      setDiastolic('');
    }
    else if (activeTab === 'weight' && weight) {
      addWeightReading({
        value: parseFloat(weight),
        timestamp,
        note: ''
      }, user?.id);
      setWeight('');
    }
    else if (activeTab === 'activity' && activityMinutes) {
      addActivityReading({
        minutes: parseInt(activityMinutes),
        type: activityType,
        timestamp,
        note: ''
      }, user?.id);
      setActivityMinutes('');
    }
    
    setShowAddForm(false);
  };
  
  const handleShowAddForm = () => {
    if (isAnonymous) {
      promptSignUp("tracking");
      return;
    }
    
    setShowAddForm(true);
  };
  
  const renderAddForm = () => {
    if (!showAddForm) return null;
    
    switch (activeTab) {
      case 'glucose':
        return (
          <View style={styles.formContainer}>
            <Text style={styles.formLabel}>Blood Glucose (mg/dL)</Text>
            <TextInput
              style={styles.input}
              value={glucoseValue}
              onChangeText={setGlucoseValue}
              keyboardType="numeric"
              placeholder="Enter value"
            />
            <TouchableOpacity 
              style={styles.addButton}
              onPress={handleAddReading}
            >
              <Text style={styles.addButtonText}>Save Reading</Text>
            </TouchableOpacity>
          </View>
        );
        
      case 'bloodPressure':
        return (
          <View style={styles.formContainer}>
            <View style={styles.bpInputRow}>
              <View style={styles.bpInputContainer}>
                <Text style={styles.formLabel}>Systolic (mmHg)</Text>
                <TextInput
                  style={styles.input}
                  value={systolic}
                  onChangeText={setSystolic}
                  keyboardType="numeric"
                  placeholder="120"
                />
              </View>
              <View style={styles.bpInputContainer}>
                <Text style={styles.formLabel}>Diastolic (mmHg)</Text>
                <TextInput
                  style={styles.input}
                  value={diastolic}
                  onChangeText={setDiastolic}
                  keyboardType="numeric"
                  placeholder="80"
                />
              </View>
            </View>
            <TouchableOpacity 
              style={styles.addButton}
              onPress={handleAddReading}
            >
              <Text style={styles.addButtonText}>Save Reading</Text>
            </TouchableOpacity>
          </View>
        );
        
      case 'weight':
        return (
          <View style={styles.formContainer}>
            <Text style={styles.formLabel}>Weight (lbs)</Text>
            <TextInput
              style={styles.input}
              value={weight}
              onChangeText={setWeight}
              keyboardType="numeric"
              placeholder="Enter value"
            />
            <TouchableOpacity 
              style={styles.addButton}
              onPress={handleAddReading}
            >
              <Text style={styles.addButtonText}>Save Reading</Text>
            </TouchableOpacity>
          </View>
        );
        
      case 'activity':
        return (
          <View style={styles.formContainer}>
            <Text style={styles.formLabel}>Activity Type</Text>
            <View style={styles.activityTypeContainer}>
              {['walking', 'running', 'cycling', 'other'].map(type => (
                <TouchableOpacity
                  key={type}
                  style={[
                    styles.activityTypeButton,
                    activityType === type && styles.activityTypeButtonActive
                  ]}
                  onPress={() => setActivityType(type)}
                >
                  <Text style={[
                    styles.activityTypeText,
                    activityType === type && styles.activityTypeTextActive
                  ]}>
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            
            <Text style={styles.formLabel}>Duration (minutes)</Text>
            <TextInput
              style={styles.input}
              value={activityMinutes}
              onChangeText={setActivityMinutes}
              keyboardType="numeric"
              placeholder="Enter minutes"
            />
            <TouchableOpacity 
              style={styles.addButton}
              onPress={handleAddReading}
            >
              <Text style={styles.addButtonText}>Save Activity</Text>
            </TouchableOpacity>
          </View>
        );
        
      default:
        return null;
    }
  };
  
  const getChartData = () => {
    switch (activeTab) {
      case 'glucose':
        return {
          labels: glucoseReadings.slice(-7).map(r => 
            new Date(r.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
          ),
          datasets: [
            {
              data: glucoseReadings.slice(-7).map(r => r.value),
              color: () => '#0077cc',
              strokeWidth: 2
            }
          ]
        };
        
      case 'bloodPressure':
        return {
          labels: bloodPressureReadings.slice(-7).map(r => 
            new Date(r.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
          ),
          datasets: [
            {
              data: bloodPressureReadings.slice(-7).map(r => r.systolic),
              color: () => '#ff3b30',
              strokeWidth: 2
            },
            {
              data: bloodPressureReadings.slice(-7).map(r => r.diastolic),
              color: () => '#5856d6',
              strokeWidth: 2
            }
          ]
        };
        
      case 'weight':
        return {
          labels: weightReadings.slice(-7).map(r => 
            new Date(r.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
          ),
          datasets: [
            {
              data: weightReadings.slice(-7).map(r => r.value),
              color: () => '#34c759',
              strokeWidth: 2
            }
          ]
        };
        
      case 'activity':
        return {
          labels: activityReadings.slice(-7).map(r => 
            new Date(r.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
          ),
          datasets: [
            {
              data: activityReadings.slice(-7).map(r => r.minutes),
              color: () => '#ff9500',
              strokeWidth: 2
            }
          ]
        };
        
      default:
        return { labels: [], datasets: [{ data: [], color: () => '#000', strokeWidth: 2 }] };
    }
  };
  
  const getLatestReading = () => {
    switch (activeTab) {
      case 'glucose':
        return glucoseReadings.length > 0 
          ? `${glucoseReadings[glucoseReadings.length - 1].value} mg/dL` 
          : 'No data';
          
      case 'bloodPressure':
        return bloodPressureReadings.length > 0 
          ? `${bloodPressureReadings[bloodPressureReadings.length - 1].systolic}/${bloodPressureReadings[bloodPressureReadings.length - 1].diastolic} mmHg` 
          : 'No data';
          
      case 'weight':
        return weightReadings.length > 0 
          ? `${weightReadings[weightReadings.length - 1].value} lbs` 
          : 'No data';
          
      case 'activity':
        return activityReadings.length > 0 
          ? `${activityReadings[activityReadings.length - 1].minutes} mins` 
          : 'No data';
          
      default:
        return 'No data';
    }
  };
  
  const getTabIcon = (tab: string) => {
    switch (tab) {
      case 'glucose':
        return <Droplet size={20} color={activeTab === tab ? '#0077cc' : '#8e8e93'} />;
      case 'bloodPressure':
        return <Heart size={20} color={activeTab === tab ? '#0077cc' : '#8e8e93'} />;
      case 'weight':
        return <TrendingUp size={20} color={activeTab === tab ? '#0077cc' : '#8e8e93'} />;
      case 'activity':
        return <Activity size={20} color={activeTab === tab ? '#0077cc' : '#8e8e93'} />;
      default:
        return null;
    }
  };
  
  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Track Your Health</Text>
          <Text style={styles.headerSubtitle}>Monitor your progress over time</Text>
        </View>
        
        {isAnonymous && (
          <View style={styles.anonymousMessage}>
            <Lock size={20} color="#0077cc" />
            <Text style={styles.anonymousMessageText}>
              Create an account to track and save your health data
            </Text>
            <TouchableOpacity onPress={() => promptSignUp("tracking")}>
              <Text style={styles.signUpText}>Sign Up</Text>
            </TouchableOpacity>
          </View>
        )}
        
        <View style={styles.tabsContainer}>
          {['glucose', 'bloodPressure', 'weight', 'activity'].map(tab => (
            <TouchableOpacity
              key={tab}
              style={[styles.tab, activeTab === tab && styles.activeTab]}
              onPress={() => {
                setActiveTab(tab);
                setShowAddForm(false);
              }}
            >
              {getTabIcon(tab)}
              <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>
                {tab === 'bloodPressure' ? 'BP' : tab.charAt(0).toUpperCase() + tab.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        
        <View style={styles.chartCard}>
          <View style={styles.chartHeader}>
            <View>
              <Text style={styles.chartTitle}>
                {activeTab === 'bloodPressure' ? 'Blood Pressure' : 
                 activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
              </Text>
              <Text style={styles.latestReading}>Latest: {getLatestReading()}</Text>
            </View>
            <TouchableOpacity 
              style={styles.addReadingButton}
              onPress={handleShowAddForm}
            >
              <PlusCircle size={24} color="#0077cc" />
            </TouchableOpacity>
          </View>
          
          {renderAddForm()}
          
          {!showAddForm && (
            <View style={styles.chartContainer}>
              <LineChart
                data={getChartData()}
                width={Platform.OS === 'web' ? 600 : 350}
                height={220}
                chartConfig={{
                  backgroundColor: '#ffffff',
                  backgroundGradientFrom: '#ffffff',
                  backgroundGradientTo: '#ffffff',
                  decimalPlaces: 0,
                  color: (opacity = 1) => `rgba(0, 119, 204, ${opacity})`,
                  labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
                  style: {
                    borderRadius: 16
                  },
                  propsForDots: {
                    r: '6',
                    strokeWidth: '2',
                    stroke: '#ffa726'
                  }
                }}
                bezier
                style={styles.chart}
              />
            </View>
          )}
          
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Average</Text>
              <Text style={styles.statValue}>
                {activeTab === 'glucose' && glucoseReadings.length > 0 
                  ? Math.round(glucoseReadings.reduce((sum, r) => sum + r.value, 0) / glucoseReadings.length) + ' mg/dL'
                  : activeTab === 'bloodPressure' && bloodPressureReadings.length > 0
                  ? Math.round(bloodPressureReadings.reduce((sum, r) => sum + r.systolic, 0) / bloodPressureReadings.length) + '/' +
                    Math.round(bloodPressureReadings.reduce((sum, r) => sum + r.diastolic, 0) / bloodPressureReadings.length) + ' mmHg'
                  : activeTab === 'weight' && weightReadings.length > 0
                  ? (weightReadings.reduce((sum, r) => sum + r.value, 0) / weightReadings.length).toFixed(1) + ' lbs'
                  : activeTab === 'activity' && activityReadings.length > 0
                  ? Math.round(activityReadings.reduce((sum, r) => sum + r.minutes, 0) / activityReadings.length) + ' mins'
                  : 'N/A'}
              </Text>
            </View>
            
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Entries</Text>
              <Text style={styles.statValue}>
                {activeTab === 'glucose' ? glucoseReadings.length
                  : activeTab === 'bloodPressure' ? bloodPressureReadings.length
                  : activeTab === 'weight' ? weightReadings.length
                  : activityReadings.length}
              </Text>
            </View>
            
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>
                {activeTab === 'glucose' ? 'In Range %' 
                 : activeTab === 'bloodPressure' ? 'Normal %'
                 : activeTab === 'activity' ? 'Weekly'
                 : 'Trend'}
              </Text>
              <Text style={styles.statValue}>
                {activeTab === 'glucose' && glucoseReadings.length > 0
                  ? Math.round((glucoseReadings.filter(r => r.value >= 70 && r.value <= 180).length / glucoseReadings.length) * 100) + '%'
                  : activeTab === 'bloodPressure' && bloodPressureReadings.length > 0
                  ? Math.round((bloodPressureReadings.filter(r => r.systolic < 140 && r.diastolic < 90).length / bloodPressureReadings.length) * 100) + '%'
                  : activeTab === 'activity' && activityReadings.length > 0
                  ? activityReadings.filter(r => {
                      const now = new Date();
                      const weekAgo = new Date();
                      weekAgo.setDate(now.getDate() - 7);
                      return new Date(r.timestamp) >= weekAgo;
                    }).reduce((sum, r) => sum + r.minutes, 0) + ' mins'
                  : 'N/A'}
              </Text>
            </View>
          </View>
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
  anonymousMessage: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e6f2ff',
    marginHorizontal: 20,
    marginBottom: 16,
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
  tabsContainer: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginVertical: 16,
    backgroundColor: '#e6e6e6',
    borderRadius: 12,
    padding: 4,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 10,
  },
  activeTab: {
    backgroundColor: 'white',
  },
  tabText: {
    fontSize: 14,
    color: '#8e8e93',
    marginLeft: 4,
  },
  activeTabText: {
    color: '#0077cc',
    fontWeight: '500',
  },
  chartCard: {
    marginHorizontal: 20,
    marginBottom: 20,
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  chartHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  latestReading: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  addReadingButton: {
    padding: 8,
  },
  chartContainer: {
    alignItems: 'center',
    marginVertical: 16,
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  formContainer: {
    backgroundColor: '#f7f9fc',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  formLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#555',
    marginBottom: 8,
  },
  input: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#e1e1e1',
    marginBottom: 16,
  },
  addButton: {
    backgroundColor: '#0077cc',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  addButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500',
  },
  bpInputRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  bpInputContainer: {
    width: '48%',
  },
  activityTypeContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 16,
  },
  activityTypeButton: {
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    marginRight: 8,
    marginBottom: 8,
  },
  activityTypeButtonActive: {
    backgroundColor: '#0077cc',
  },
  activityTypeText: {
    color: '#555',
  },
  activityTypeTextActive: {
    color: 'white',
    fontWeight: '500',
  },
});