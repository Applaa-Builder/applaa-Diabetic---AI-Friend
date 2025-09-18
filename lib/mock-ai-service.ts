// Mock AI service to replace API calls
// This provides realistic responses for diabetes management

export interface AIMessage {
  id: string;
  content: string;
  timestamp: Date;
  isUser: boolean;
}

export interface AIResponse {
  message: string;
  suggestions?: string[];
  warnings?: string[];
}

// Mock AI responses based on common diabetes management scenarios
const mockResponses = [
  {
    keywords: ['glucose', 'blood sugar', 'high', 'low'],
    responses: [
      "Your blood sugar levels are important to monitor. If you're experiencing high readings, consider checking your meal timing and carbohydrate intake.",
      "For high blood sugar, try taking a short walk after meals and staying hydrated. Monitor your levels closely.",
      "Low blood sugar can be dangerous. If you feel shaky or dizzy, check your levels and have a quick-acting carbohydrate ready."
    ]
  },
  {
    keywords: ['meal', 'food', 'eat', 'diet', 'carb'],
    responses: [
      "Focus on balanced meals with lean proteins, complex carbohydrates, and healthy fats. Portion control is key.",
      "Consider the glycemic index of foods. Lower GI foods help maintain more stable blood sugar levels.",
      "Try to eat at consistent times each day to help regulate your blood sugar patterns."
    ]
  },
  {
    keywords: ['exercise', 'workout', 'activity', 'walk'],
    responses: [
      "Regular physical activity helps improve insulin sensitivity. Even 10-15 minutes after meals can make a difference.",
      "Aim for at least 150 minutes of moderate exercise per week. Walking is a great place to start.",
      "Exercise can lower blood sugar, so monitor your levels before and after activity."
    ]
  },
  {
    keywords: ['medication', 'insulin', 'metformin', 'pills'],
    responses: [
      "Always take your medications as prescribed by your healthcare provider. Never adjust doses without consulting them.",
      "If you're having side effects from your medication, discuss this with your doctor at your next appointment.",
      "Keep track of when you take your medications to ensure consistency."
    ]
  },
  {
    keywords: ['stress', 'anxiety', 'worry', 'tired'],
    responses: [
      "Stress can affect blood sugar levels. Try deep breathing exercises or meditation to help manage stress.",
      "Getting adequate sleep is important for diabetes management. Aim for 7-9 hours per night.",
      "Don't hesitate to reach out to your healthcare team if you're feeling overwhelmed."
    ]
  },
  {
    keywords: ['weight', 'lose', 'gain', 'bmi'],
    responses: [
      "Maintaining a healthy weight can help improve blood sugar control. Focus on sustainable lifestyle changes.",
      "Even modest weight loss (5-10% of body weight) can significantly improve diabetes management.",
      "Work with a registered dietitian to create a meal plan that supports your weight goals."
    ]
  }
];

// Default responses for general questions
const defaultResponses = [
  "I'm here to help with your diabetes management. Feel free to ask about blood sugar, meals, exercise, or any concerns you have.",
  "Managing diabetes is a journey. What specific aspect would you like to discuss today?",
  "I can help you understand your readings, suggest lifestyle changes, or answer questions about diabetes management.",
  "Remember to always consult with your healthcare provider for medical advice. I'm here for general guidance and support."
];

export class MockAIService {
  private messageHistory: AIMessage[] = [];

  async sendMessage(userMessage: string): Promise<AIResponse> {
    // Add user message to history
    const userMsg: AIMessage = {
      id: this.generateId(),
      content: userMessage,
      timestamp: new Date(),
      isUser: true
    };
    this.messageHistory.push(userMsg);

    // Generate AI response
    const response = this.generateResponse(userMessage);
    
    // Add AI response to history
    const aiMsg: AIMessage = {
      id: this.generateId(),
      content: response.message,
      timestamp: new Date(),
      isUser: false
    };
    this.messageHistory.push(aiMsg);

    return response;
  }

  private generateResponse(userMessage: string): AIResponse {
    const message = userMessage.toLowerCase();
    
    // Find matching response category
    for (const category of mockResponses) {
      const hasKeyword = category.keywords.some(keyword => 
        message.includes(keyword.toLowerCase())
      );
      
      if (hasKeyword) {
        const randomResponse = category.responses[
          Math.floor(Math.random() * category.responses.length)
        ];
        
        return {
          message: randomResponse,
          suggestions: this.generateSuggestions(category.keywords[0]),
          warnings: this.generateWarnings(category.keywords[0])
        };
      }
    }

    // Return default response if no keywords match
    const randomDefault = defaultResponses[
      Math.floor(Math.random() * defaultResponses.length)
    ];
    
    return {
      message: randomDefault,
      suggestions: ['Ask about blood sugar management', 'Get meal planning tips', 'Learn about exercise benefits']
    };
  }

  private generateSuggestions(keyword: string): string[] {
    const suggestionMap: { [key: string]: string[] } = {
      'glucose': ['Check your levels 2 hours after meals', 'Keep a glucose log', 'Know your target ranges'],
      'meal': ['Plan meals ahead of time', 'Use smaller plates', 'Include fiber in every meal'],
      'exercise': ['Start with 10-minute walks', 'Try strength training twice a week', 'Find activities you enjoy'],
      'medication': ['Set phone reminders', 'Keep a medication log', 'Never skip doses'],
      'stress': ['Practice deep breathing', 'Try meditation apps', 'Get adequate sleep'],
      'weight': ['Focus on portion control', 'Eat mindfully', 'Track your progress']
    };
    
    return suggestionMap[keyword] || ['Stay consistent with your routine', 'Monitor your progress', 'Stay positive'];
  }

  private generateWarnings(keyword: string): string[] {
    const warningMap: { [key: string]: string[] } = {
      'glucose': ['Seek immediate medical attention if blood sugar is very high or very low', 'Always carry glucose tablets for emergencies'],
      'medication': ['Never adjust medication doses without doctor approval', 'Report any side effects immediately'],
      'exercise': ['Check blood sugar before and after exercise', 'Stop if you feel dizzy or unwell']
    };
    
    return warningMap[keyword] || [];
  }

  getMessageHistory(): AIMessage[] {
    return [...this.messageHistory];
  }

  clearHistory(): void {
    this.messageHistory = [];
  }

  private generateId(): string {
    return Math.random().toString(36).substr(2, 9);
  }
}

// Export a singleton instance
export const mockAIService = new MockAIService();
