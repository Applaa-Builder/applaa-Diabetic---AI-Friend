import { useState, useRef, useCallback, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, FlatList, KeyboardAvoidingView, Platform, ActivityIndicator, Alert, Modal, ScrollView } from 'react-native';
import { Send, Camera, X, AlertCircle, HelpCircle } from 'lucide-react-native';
import * as ImagePicker from 'expo-image-picker';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { useAuth } from '@/context/auth-context';
import Constants from 'expo-constants';
import { useAIMessageStore } from '@/store/ai-message-store';
import Colors from '@/constants/colors';

type MessageType = {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string | Array<{type: 'text' | 'image', text?: string, image?: string}>;
};

// Get API key from environment variables
const AI_API_KEY = Constants.expoConfig?.extra?.aiApiKey || 'sk-25c2c27026fa4844ba253209d9018ab0';

export default function AIAssistantScreen() {
  const { user, requestMoreAIMessages } = useAuth();
  const { incrementMessageCount, getRemainingMessages } = useAIMessageStore();
  
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<MessageType[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Hello! I'm your DiabetesWell AI assistant. I can help you with diabetes management, medication information, diet recommendations, and more. How can I assist you today?"
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [remainingMessages, setRemainingMessages] = useState(30);
  const [showLimitModal, setShowLimitModal] = useState(false);
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [requestEmail, setRequestEmail] = useState(user?.email || '');
  const [requestCount, setRequestCount] = useState('50');
  const [requestBudget, setRequestBudget] = useState('$5-10 per month');
  
  const flatListRef = useRef<FlatList>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    // Load remaining message count
    const loadRemainingMessages = async () => {
      const remaining = await getRemainingMessages();
      setRemainingMessages(remaining);
    };
    
    loadRemainingMessages();
  }, []);

  const handleSend = async () => {
    if (input.trim() === '' && !selectedImage) return;
    
    // Check if we've hit the monthly limit
    const canSendMessage = await incrementMessageCount();
    if (!canSendMessage) {
      setShowLimitModal(true);
      return;
    }
    
    // Update remaining messages
    const remaining = await getRemainingMessages();
    setRemainingMessages(remaining);
    
    const userMessage: MessageType = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setSelectedImage(null);
    
    try {
      setIsLoading(true);
      
      // Prepare messages for API call
      const apiMessages = messages.map(msg => ({
        role: msg.role,
        content: msg.content
      }));
      
      // Add system message for context
      apiMessages.unshift({
        role: 'system',
        content: "You are a helpful AI assistant for DiabetesWell, a diabetes management app. Provide accurate, helpful information about diabetes management, medications, diet, exercise, and monitoring. Keep responses concise and easy to understand. If you're unsure about something, acknowledge it and suggest consulting a healthcare provider."
      });
      
      // Add user's new message
      apiMessages.push({
        role: 'user',
        content: input.trim()
      });
      
      // Call Qwen3 API
      try {
        const response = await fetch('https://api.qwen.ai/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${AI_API_KEY}`
          },
          body: JSON.stringify({
            model: 'qwen3-30b-a3b',
            messages: apiMessages,
            temperature: 0.7,
            max_tokens: 800
          })
        });
        
        if (!response.ok) {
          throw new Error(`API error: ${response.status}`);
        }
        
        const data = await response.json();
        const aiResponse = data.choices[0].message.content;
        
        // Add AI response to messages
        setMessages(prev => [
          ...prev,
          {
            id: (Date.now() + 1).toString(),
            role: 'assistant',
            content: aiResponse
          }
        ]);
      } catch (error) {
        console.error('Error calling AI API:', error);
        
        // Fallback to mock responses if API fails
        const aiResponse: MessageType = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: getAIResponse(input.trim())
        };
        
        setMessages(prev => [...prev, aiResponse]);
      }
      
    } catch (error) {
      console.error('Error getting AI response:', error);
      
      // Add error message
      setMessages(prev => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: "I'm sorry, I encountered an error. Please try again."
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const pickImage = async () => {
    // Check if we've hit the monthly limit
    const canSendMessage = await incrementMessageCount();
    if (!canSendMessage) {
      setShowLimitModal(true);
      return;
    }
    
    // Update remaining messages
    const remaining = await getRemainingMessages();
    setRemainingMessages(remaining);
    
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
      
      // For now, just add a message that image analysis is not available
      // In a real app, you would send the image to the API for analysis
      setMessages(prev => [
        ...prev,
        {
          id: Date.now().toString(),
          role: 'user',
          content: "I've uploaded an image for analysis."
        },
        {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: "I see you've uploaded an image. Currently, image analysis is in development. Please describe what you'd like to know about the image, and I'll do my best to help."
        }
      ]);
    }
  };

  const getAIResponse = (query: string) => {
    // Mock AI responses based on common diabetes questions
    const lowerQuery = query.toLowerCase();
    
    if (lowerQuery.includes('sglt2') || lowerQuery.includes('inhibitor')) {
      return "SGLT2 inhibitors are a class of medications that help lower blood sugar by causing the kidneys to remove sugar from the body through urine. They include medications like Jardiance (empagliflozin), Invokana (canagliflozin), and Farxiga (dapagliflozin). They've shown benefits for heart and kidney health beyond just glucose control. Always consult your doctor before starting any medication.";
    } 
    else if (lowerQuery.includes('glp-1') || lowerQuery.includes('glp1') || lowerQuery.includes('ozempic') || lowerQuery.includes('wegovy')) {
      return "GLP-1 receptor agonists like Ozempic (semaglutide), Trulicity (dulaglutide), and Victoza (liraglutide) mimic the hormone GLP-1 to increase insulin production, slow digestion, and reduce appetite. They're effective for blood sugar control and often lead to weight loss. Some newer options like semaglutide have shown significant cardiovascular benefits. These medications are typically injected weekly or daily depending on the specific drug.";
    }
    else if (lowerQuery.includes('diet') || lowerQuery.includes('food') || lowerQuery.includes('eat')) {
      return "A diabetes-friendly diet typically includes: 1) Non-starchy vegetables like leafy greens, broccoli, and peppers, 2) Lean proteins such as chicken, fish, tofu, and legumes, 3) Healthy fats from avocados, nuts, and olive oil, 4) Limited refined carbs and added sugars, 5) Whole grains like quinoa and brown rice in moderate portions. The plate method (½ non-starchy vegetables, ¼ protein, ¼ whole grains) is a simple way to plan meals. Consider working with a registered dietitian for personalized guidance.";
    }
    else if (lowerQuery.includes('exercise') || lowerQuery.includes('workout') || lowerQuery.includes('activity')) {
      return "Regular physical activity is crucial for diabetes management. Aim for 150 minutes of moderate exercise weekly, spread across at least 3 days. Include both aerobic activities (walking, swimming, cycling) and strength training. Even short 10-minute walks after meals can significantly reduce blood sugar spikes. Always carry fast-acting carbs during exercise in case of low blood sugar, and check your glucose before, during, and after longer workouts.";
    }
    else if (lowerQuery.includes('wearable') || lowerQuery.includes('cgm') || lowerQuery.includes('monitor')) {
      return "Continuous Glucose Monitors (CGMs) like Dexcom G6, FreeStyle Libre, and Guardian Connect provide real-time glucose readings without frequent finger pricks. They use a small sensor inserted under the skin that measures glucose levels in interstitial fluid. Many can send data to your smartphone and alert you to high or low levels. Some advanced insulin pumps can integrate with CGMs for automated insulin delivery. These devices can help you understand how food, activity, and medications affect your glucose levels.";
    }
    else {
      return "Thank you for your question. As your diabetes management assistant, I'm here to help with information about medications, diet, exercise, glucose monitoring, and general diabetes care. Could you provide more details about what specific aspect of diabetes management you'd like to learn about?";
    }
  };

  const scrollToBottom = useCallback(() => {
    if (flatListRef.current && messages.length > 0) {
      flatListRef.current.scrollToEnd({ animated: true });
    }
  }, [messages.length]);

  const renderMessage = ({ item }: { item: MessageType }) => {
    const isUser = item.role === 'user';
    
    return (
      <View style={[
        styles.messageBubble,
        isUser ? styles.userBubble : styles.aiBubble
      ]}>
        <Text style={[
          styles.messageText,
          isUser ? styles.userText : styles.aiText
        ]}>
          {typeof item.content === 'string' ? item.content : ''}
        </Text>
      </View>
    );
  };

  const handleRequestMoreMessages = () => {
    if (!requestEmail.trim()) {
      Alert.alert("Email Required", "Please enter your email address so we can contact you.");
      return;
    }
    
    requestMoreAIMessages(requestEmail, parseInt(requestCount), requestBudget);
    setShowRequestModal(false);
  };

  const showRequestForm = () => {
    setShowLimitModal(false);
    setShowRequestModal(true);
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboardAvoid}
        keyboardVerticalOffset={80}
      >
        <View style={styles.header}>
          <Text style={styles.headerTitle}>AI Assistant</Text>
          <Text style={styles.headerSubtitle}>
            {remainingMessages} messages remaining this month
          </Text>
          <TouchableOpacity 
            style={styles.helpButton}
            onPress={() => Alert.alert(
              "About AI Assistant",
              "The AI Assistant can answer questions about diabetes management, medications, diet, and more. You have 30 messages per month. If you need more, you can request additional messages."
            )}
          >
            <HelpCircle size={20} color={Colors.primary} />
          </TouchableOpacity>
        </View>
        
        <FlatList
          ref={flatListRef}
          data={messages}
          renderItem={renderMessage}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.messageList}
          onContentSizeChange={scrollToBottom}
          onLayout={scrollToBottom}
        />
        
        {isLoading && (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="small" color="#0077cc" />
            <Text style={styles.loadingText}>Thinking...</Text>
          </View>
        )}
        
        {selectedImage && (
          <View style={styles.selectedImageContainer}>
            <Image
              source={{ uri: selectedImage }}
              style={styles.selectedImage}
            />
            <TouchableOpacity 
              style={styles.removeImageButton}
              onPress={() => setSelectedImage(null)}
            >
              <Text style={styles.removeImageText}>×</Text>
            </TouchableOpacity>
          </View>
        )}
        
        <View style={styles.inputContainer}>
          <TouchableOpacity style={styles.iconButton} onPress={pickImage}>
            <Camera size={22} color="#0077cc" />
          </TouchableOpacity>
          
          <TextInput
            style={styles.input}
            placeholder="Ask about diabetes management..."
            value={input}
            onChangeText={setInput}
            multiline
          />
          
          <TouchableOpacity 
            style={[styles.sendButton, (!input.trim() && !selectedImage) && styles.sendButtonDisabled]}
            onPress={handleSend}
            disabled={!input.trim() && !selectedImage}
          >
            <Send size={20} color="white" />
          </TouchableOpacity>
        </View>
        
        <View style={styles.messageCounter}>
          <Text style={styles.messageCounterText}>
            {remainingMessages} {remainingMessages === 1 ? 'message' : 'messages'} remaining this month
          </Text>
        </View>
        
        {/* Monthly Limit Modal */}
        <Modal
          visible={showLimitModal}
          transparent={true}
          animationType="fade"
          onRequestClose={() => setShowLimitModal(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <AlertCircle size={28} color="#ff3b30" />
                <Text style={styles.modalTitle}>Monthly Limit Reached</Text>
                <TouchableOpacity 
                  style={styles.closeButton}
                  onPress={() => setShowLimitModal(false)}
                >
                  <X size={24} color="#666" />
                </TouchableOpacity>
              </View>
              
              <Text style={styles.modalText}>
                You've used all 30 of your monthly AI messages. Your limit will reset at the beginning of next month.
              </Text>
              
              <Text style={styles.modalText}>
                If you need more messages now, you can request additional capacity.
              </Text>
              
              <View style={styles.modalButtons}>
                <TouchableOpacity 
                  style={styles.cancelButton}
                  onPress={() => setShowLimitModal(false)}
                >
                  <Text style={styles.cancelButtonText}>Close</Text>
                </TouchableOpacity>
                
                <TouchableOpacity 
                  style={styles.requestButton}
                  onPress={showRequestForm}
                >
                  <Text style={styles.requestButtonText}>Request More</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
        
        {/* Request More Messages Modal */}
        <Modal
          visible={showRequestModal}
          transparent={true}
          animationType="fade"
          onRequestClose={() => setShowRequestModal(false)}
        >
          <View style={styles.modalOverlay}>
            <ScrollView contentContainerStyle={styles.scrollModalContent}>
              <View style={styles.modalContent}>
                <View style={styles.modalHeader}>
                  <Text style={styles.modalTitle}>Request More Messages</Text>
                  <TouchableOpacity 
                    style={styles.closeButton}
                    onPress={() => setShowRequestModal(false)}
                  >
                    <X size={24} color="#666" />
                  </TouchableOpacity>
                </View>
                
                <Text style={styles.modalText}>
                  Please fill out this form to request additional AI messages. Our team will contact you with options.
                </Text>
                
                <View style={styles.formGroup}>
                  <Text style={styles.label}>Email Address</Text>
                  <TextInput
                    style={styles.formInput}
                    value={requestEmail}
                    onChangeText={setRequestEmail}
                    placeholder="your@email.com"
                    keyboardType="email-address"
                    autoCapitalize="none"
                  />
                </View>
                
                <View style={styles.formGroup}>
                  <Text style={styles.label}>How many messages do you need?</Text>
                  <TextInput
                    style={styles.formInput}
                    value={requestCount}
                    onChangeText={setRequestCount}
                    placeholder="50"
                    keyboardType="number-pad"
                  />
                </View>
                
                <View style={styles.formGroup}>
                  <Text style={styles.label}>Budget (per month)</Text>
                  <View style={styles.budgetOptions}>
                    {['$1-5', '$5-10', '$10-20', 'Not sure'].map((option) => (
                      <TouchableOpacity
                        key={option}
                        style={[
                          styles.budgetOption,
                          requestBudget === option && styles.selectedBudgetOption
                        ]}
                        onPress={() => setRequestBudget(option)}
                      >
                        <Text style={[
                          styles.budgetOptionText,
                          requestBudget === option && styles.selectedBudgetOptionText
                        ]}>
                          {option}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>
                
                <View style={styles.modalButtons}>
                  <TouchableOpacity 
                    style={styles.cancelButton}
                    onPress={() => setShowRequestModal(false)}
                  >
                    <Text style={styles.cancelButtonText}>Cancel</Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity 
                    style={styles.requestButton}
                    onPress={handleRequestMoreMessages}
                  >
                    <Text style={styles.requestButtonText}>Submit Request</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </ScrollView>
          </View>
        </Modal>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f9fc',
  },
  keyboardAvoid: {
    flex: 1,
  },
  header: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e1e1e1',
    backgroundColor: 'white',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#666',
  },
  helpButton: {
    padding: 8,
  },
  messageList: {
    padding: 16,
    paddingBottom: 24,
  },
  messageBubble: {
    maxWidth: '80%',
    padding: 12,
    borderRadius: 18,
    marginBottom: 12,
  },
  userBubble: {
    backgroundColor: '#0077cc',
    alignSelf: 'flex-end',
    borderBottomRightRadius: 4,
  },
  aiBubble: {
    backgroundColor: '#e6f2ff',
    alignSelf: 'flex-start',
    borderBottomLeftRadius: 4,
  },
  messageText: {
    fontSize: 16,
    lineHeight: 22,
  },
  userText: {
    color: 'white',
  },
  aiText: {
    color: '#333',
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#e6f2ff',
    padding: 12,
    borderRadius: 18,
    marginLeft: 16,
    marginBottom: 12,
  },
  loadingText: {
    marginLeft: 8,
    color: '#0077cc',
    fontSize: 16,
  },
  selectedImageContainer: {
    margin: 16,
    marginTop: 0,
    position: 'relative',
    alignSelf: 'flex-start',
  },
  selectedImage: {
    width: 120,
    height: 120,
    borderRadius: 12,
  },
  removeImageButton: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: '#ff3b30',
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  removeImageText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#e1e1e1',
  },
  iconButton: {
    padding: 8,
  },
  input: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginHorizontal: 8,
    maxHeight: 120,
    fontSize: 16,
  },
  sendButton: {
    backgroundColor: '#0077cc',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonDisabled: {
    backgroundColor: '#b3d9ff',
  },
  messageCounter: {
    alignItems: 'center',
    paddingVertical: 8,
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  messageCounterText: {
    fontSize: 12,
    color: '#666',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    width: '100%',
    maxWidth: 500,
  },
  scrollModalContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
    marginLeft: 8,
  },
  closeButton: {
    padding: 4,
  },
  modalText: {
    fontSize: 16,
    color: '#666',
    marginBottom: 16,
    lineHeight: 22,
  },
  modalButtons: {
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
  requestButton: {
    backgroundColor: '#0077cc',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  requestButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500',
  },
  formGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
    marginBottom: 8,
  },
  formInput: {
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  budgetOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
  },
  budgetOption: {
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginRight: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  selectedBudgetOption: {
    backgroundColor: '#e6f2ff',
    borderColor: '#0077cc',
  },
  budgetOptionText: {
    color: '#666',
    fontSize: 16,
  },
  selectedBudgetOptionText: {
    color: '#0077cc',
    fontWeight: '500',
  },
});