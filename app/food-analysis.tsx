import { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, TextInput, ScrollView, ActivityIndicator, Platform } from 'react-native';
import { Camera, X, Upload, Check, Lock } from 'lucide-react-native';
import * as ImagePicker from 'expo-image-picker';
import { Image } from 'expo-image';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useAuth } from '@/context/auth-context';

export default function FoodAnalysisScreen() {
  const { user, isAnonymous, promptSignUp } = useAuth();
  const [image, setImage] = useState<string | null>(null);
  const [foodDescription, setFoodDescription] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<null | {
    name: string;
    carbs: number;
    protein: number;
    fat: number;
    calories: number;
    glycemicIndex: number;
    diabetesFriendly: boolean;
    alternatives: string[];
    tips: string[];
  }>(null);
  
  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
      setAnalysisResult(null);
    }
  };
  
  const takePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    
    if (status !== 'granted') {
      alert('Sorry, we need camera permissions to make this work!');
      return;
    }
    
    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });
    
    if (!result.canceled) {
      setImage(result.assets[0].uri);
      setAnalysisResult(null);
    }
  };
  
  const analyzeFood = () => {
    setIsAnalyzing(true);
    
    // Simulate API call with a timeout
    setTimeout(() => {
      // Mock analysis result
      const result = {
        name: image ? 'Grilled Salmon with Vegetables' : foodDescription,
        carbs: 12,
        protein: 28,
        fat: 15,
        calories: 320,
        glycemicIndex: 35,
        diabetesFriendly: true,
        alternatives: [
          'Baked cod with steamed vegetables',
          'Grilled chicken with roasted vegetables',
          'Tofu stir-fry with brown rice (reduce portion)'
        ],
        tips: [
          'This meal has a low glycemic index, making it suitable for diabetes management.',
          'The high protein content helps maintain satiety and stable blood sugar.',
          'Consider adding a small side of leafy greens for additional fiber.'
        ]
      };
      
      setAnalysisResult(result);
      setIsAnalyzing(false);
    }, 2000);
  };
  
  const resetAnalysis = () => {
    setImage(null);
    setFoodDescription('');
    setAnalysisResult(null);
  };
  
  const saveToMealLog = () => {
    if (isAnonymous) {
      promptSignUp("meal logging");
      return;
    }
    
    // In a real app, this would save to a database
    alert('Meal saved to your log!');
    router.back();
  };
  
  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Food Analysis</Text>
          <Text style={styles.headerSubtitle}>
            Take a photo of your food or describe it to get nutritional information
          </Text>
        </View>
        
        {isAnonymous && (
          <View style={styles.anonymousMessage}>
            <Lock size={20} color="#0077cc" />
            <Text style={styles.anonymousMessageText}>
              Create an account to save your food analysis and get personalized recommendations
            </Text>
            <TouchableOpacity onPress={() => promptSignUp("food analysis")}>
              <Text style={styles.signUpText}>Sign Up</Text>
            </TouchableOpacity>
          </View>
        )}
        
        {!analysisResult ? (
          <>
            {image ? (
              <View style={styles.imageContainer}>
                <Image
                  source={{ uri: image }}
                  style={styles.foodImage}
                />
                <TouchableOpacity 
                  style={styles.removeImageButton}
                  onPress={() => setImage(null)}
                >
                  <X size={20} color="white" />
                </TouchableOpacity>
              </View>
            ) : (
              <View style={styles.uploadContainer}>
                <View style={styles.uploadPlaceholder}>
                  <Upload size={40} color="#0077cc" />
                  <Text style={styles.uploadText}>Upload or take a photo</Text>
                </View>
                
                <View style={styles.uploadButtons}>
                  <TouchableOpacity 
                    style={styles.uploadButton}
                    onPress={pickImage}
                  >
                    <Upload size={20} color="#0077cc" />
                    <Text style={styles.uploadButtonText}>Upload</Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity 
                    style={styles.uploadButton}
                    onPress={takePhoto}
                  >
                    <Camera size={20} color="#0077cc" />
                    <Text style={styles.uploadButtonText}>Camera</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
            
            <View style={styles.orContainer}>
              <View style={styles.orLine} />
              <Text style={styles.orText}>OR</Text>
              <View style={styles.orLine} />
            </View>
            
            <View style={styles.descriptionContainer}>
              <Text style={styles.descriptionLabel}>Describe your food</Text>
              <TextInput
                style={styles.descriptionInput}
                placeholder="E.g., Grilled salmon with steamed vegetables and quinoa"
                value={foodDescription}
                onChangeText={setFoodDescription}
                multiline
              />
            </View>
            
            <TouchableOpacity 
              style={[
                styles.analyzeButton,
                (!image && !foodDescription) && styles.disabledButton
              ]}
              onPress={analyzeFood}
              disabled={!image && !foodDescription}
            >
              {isAnalyzing ? (
                <ActivityIndicator color="white" />
              ) : (
                <Text style={styles.analyzeButtonText}>Analyze Food</Text>
              )}
            </TouchableOpacity>
          </>
        ) : (
          <View style={styles.resultsContainer}>
            <View style={styles.resultHeader}>
              <Text style={styles.resultTitle}>{analysisResult.name}</Text>
              <View style={[
                styles.diabetesFriendlyBadge,
                !analysisResult.diabetesFriendly && styles.notDiabetesFriendlyBadge
              ]}>
                <Text style={[
                  styles.diabetesFriendlyText,
                  !analysisResult.diabetesFriendly && styles.notDiabetesFriendlyText
                ]}>
                  {analysisResult.diabetesFriendly ? 'Diabetes Friendly' : 'Use Caution'}
                </Text>
              </View>
            </View>
            
            <View style={styles.nutritionContainer}>
              <View style={styles.nutritionItem}>
                <Text style={styles.nutritionValue}>{analysisResult.carbs}g</Text>
                <Text style={styles.nutritionLabel}>Carbs</Text>
              </View>
              
              <View style={styles.nutritionItem}>
                <Text style={styles.nutritionValue}>{analysisResult.protein}g</Text>
                <Text style={styles.nutritionLabel}>Protein</Text>
              </View>
              
              <View style={styles.nutritionItem}>
                <Text style={styles.nutritionValue}>{analysisResult.fat}g</Text>
                <Text style={styles.nutritionLabel}>Fat</Text>
              </View>
              
              <View style={styles.nutritionItem}>
                <Text style={styles.nutritionValue}>{analysisResult.calories}</Text>
                <Text style={styles.nutritionLabel}>Calories</Text>
              </View>
            </View>
            
            <View style={styles.giContainer}>
              <Text style={styles.giLabel}>Glycemic Index</Text>
              <View style={styles.giBarContainer}>
                <View style={[
                  styles.giBar,
                  { width: `${Math.min(100, analysisResult.glycemicIndex)}%` },
                  analysisResult.glycemicIndex <= 55 ? styles.giLow :
                  analysisResult.glycemicIndex <= 70 ? styles.giMedium :
                  styles.giHigh
                ]} />
              </View>
              <View style={styles.giLabelsContainer}>
                <Text style={styles.giRangeLabel}>Low</Text>
                <Text style={styles.giRangeLabel}>Medium</Text>
                <Text style={styles.giRangeLabel}>High</Text>
              </View>
              <Text style={styles.giValue}>{analysisResult.glycemicIndex} - {
                analysisResult.glycemicIndex <= 55 ? 'Low' :
                analysisResult.glycemicIndex <= 70 ? 'Medium' :
                'High'
              }</Text>
            </View>
            
            <View style={styles.sectionContainer}>
              <Text style={styles.sectionTitle}>Healthier Alternatives</Text>
              {analysisResult.alternatives.map((alternative, index) => (
                <View key={index} style={styles.listItem}>
                  <Text style={styles.listItemNumber}>{index + 1}</Text>
                  <Text style={styles.listItemText}>{alternative}</Text>
                </View>
              ))}
            </View>
            
            <View style={styles.sectionContainer}>
              <Text style={styles.sectionTitle}>Tips for Blood Sugar Management</Text>
              {analysisResult.tips.map((tip, index) => (
                <View key={index} style={styles.listItem}>
                  <Check size={16} color="#34c759" style={styles.tipIcon} />
                  <Text style={styles.listItemText}>{tip}</Text>
                </View>
              ))}
            </View>
            
            <View style={styles.actionButtons}>
              <TouchableOpacity 
                style={styles.resetButton}
                onPress={resetAnalysis}
              >
                <Text style={styles.resetButtonText}>New Analysis</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.saveButton}
                onPress={saveToMealLog}
              >
                <Text style={styles.saveButtonText}>Save to Meal Log</Text>
              </TouchableOpacity>
            </View>
          </View>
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
  scrollView: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 16,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#666',
    lineHeight: 22,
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
  uploadContainer: {
    marginHorizontal: 20,
    marginBottom: 24,
  },
  uploadPlaceholder: {
    backgroundColor: '#e6f2ff',
    borderRadius: 16,
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  uploadText: {
    fontSize: 16,
    color: '#0077cc',
    marginTop: 12,
  },
  uploadButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  uploadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    width: '48%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  uploadButtonText: {
    fontSize: 16,
    color: '#0077cc',
    marginLeft: 8,
  },
  imageContainer: {
    marginHorizontal: 20,
    marginBottom: 24,
    position: 'relative',
  },
  foodImage: {
    width: '100%',
    height: 250,
    borderRadius: 16,
  },
  removeImageButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  orContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 24,
  },
  orLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#e1e1e1',
  },
  orText: {
    fontSize: 16,
    color: '#8e8e93',
    marginHorizontal: 12,
  },
  descriptionContainer: {
    marginHorizontal: 20,
    marginBottom: 24,
  },
  descriptionLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
    marginBottom: 8,
  },
  descriptionInput: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    minHeight: 100,
    textAlignVertical: 'top',
    borderWidth: 1,
    borderColor: '#e1e1e1',
  },
  analyzeButton: {
    backgroundColor: '#0077cc',
    borderRadius: 12,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 40,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  analyzeButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  disabledButton: {
    backgroundColor: '#b3d9ff',
  },
  resultsContainer: {
    marginHorizontal: 20,
    marginBottom: 40,
  },
  resultHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  resultTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  diabetesFriendlyBadge: {
    backgroundColor: '#e6ffed',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  diabetesFriendlyText: {
    color: '#34c759',
    fontWeight: '500',
  },
  notDiabetesFriendlyBadge: {
    backgroundColor: '#fff2f2',
  },
  notDiabetesFriendlyText: {
    color: '#ff3b30',
  },
  nutritionContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  nutritionItem: {
    alignItems: 'center',
  },
  nutritionValue: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  nutritionLabel: {
    fontSize: 14,
    color: '#666',
  },
  giContainer: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  giLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
    marginBottom: 12,
  },
  giBarContainer: {
    height: 12,
    backgroundColor: '#f0f0f0',
    borderRadius: 6,
    overflow: 'hidden',
    marginBottom: 8,
  },
  giBar: {
    height: '100%',
  },
  giLow: {
    backgroundColor: '#34c759',
  },
  giMedium: {
    backgroundColor: '#ff9500',
  },
  giHigh: {
    backgroundColor: '#ff3b30',
  },
  giLabelsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  giRangeLabel: {
    fontSize: 12,
    color: '#8e8e93',
  },
  giValue: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
    textAlign: 'center',
  },
  sectionContainer: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
    marginBottom: 12,
  },
  listItem: {
    flexDirection: 'row',
    marginBottom: 12,
    alignItems: 'flex-start',
  },
  listItemNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#e6f2ff',
    textAlign: 'center',
    lineHeight: 24,
    color: '#0077cc',
    fontWeight: '500',
    marginRight: 12,
  },
  tipIcon: {
    marginRight: 12,
    marginTop: 2,
  },
  listItemText: {
    flex: 1,
    fontSize: 14,
    color: '#555',
    lineHeight: 20,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  resetButton: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#0077cc',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    width: '48%',
    alignItems: 'center',
  },
  resetButtonText: {
    color: '#0077cc',
    fontSize: 16,
    fontWeight: '500',
  },
  saveButton: {
    backgroundColor: '#0077cc',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    width: '48%',
    alignItems: 'center',
  },
  saveButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500',
  },
});