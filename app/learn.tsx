import { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Image } from 'react-native';
import { Search, BookOpen, Pill, Utensils, Activity, ChevronRight } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TextInput } from 'react-native-gesture-handler';

const categories = [
  { id: 'all', name: 'All', icon: BookOpen },
  { id: 'medications', name: 'Medications', icon: Pill },
  { id: 'diet', name: 'Diet', icon: Utensils },
  { id: 'exercise', name: 'Exercise', icon: Activity },
];

const articles = [
  {
    id: '1',
    title: 'Understanding SGLT2 Inhibitors',
    category: 'medications',
    readTime: '5 min read',
    imageUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=2830&auto=format&fit=crop',
    summary: 'Learn how SGLT2 inhibitors work to lower blood sugar and their benefits beyond glucose control.',
  },
  {
    id: '2',
    title: 'GLP-1 Receptor Agonists: The Latest Advances',
    category: 'medications',
    readTime: '7 min read',
    imageUrl: 'https://images.unsplash.com/photo-1631549916768-4119b4220292?q=80&w=2429&auto=format&fit=crop',
    summary: "Discover the newest GLP-1 medications and how they are changing diabetes management.",
  },
  {
    id: '3',
    title: 'The Mediterranean Diet for Diabetes',
    category: 'diet',
    readTime: '6 min read',
    imageUrl: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=2853&auto=format&fit=crop',
    summary: 'How the Mediterranean diet can help manage blood sugar and improve overall health.',
  },
  {
    id: '4',
    title: 'Low-Carb Meal Planning Made Simple',
    category: 'diet',
    readTime: '8 min read',
    imageUrl: 'https://images.unsplash.com/photo-1494390248081-4e521a5940db?q=80&w=2906&auto=format&fit=crop',
    summary: 'Practical tips for creating delicious low-carb meals that help control blood sugar.',
  },
  {
    id: '5',
    title: 'Exercise Timing for Better Glucose Control',
    category: 'exercise',
    readTime: '4 min read',
    imageUrl: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?q=80&w=2574&auto=format&fit=crop',
    summary: 'When to exercise for optimal blood sugar management and how to prevent lows during workouts.',
  },
  {
    id: '6',
    title: 'Strength Training Benefits for Diabetes',
    category: 'exercise',
    readTime: '5 min read',
    imageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2670&auto=format&fit=crop',
    summary: 'How resistance training improves insulin sensitivity and overall diabetes management.',
  },
];

export default function LearnScreen() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  const filteredArticles = articles.filter(article => {
    const matchesCategory = selectedCategory === 'all' || article.category === selectedCategory;
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          article.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });
  
  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Learn</Text>
          <Text style={styles.headerSubtitle}>Stay informed with the latest diabetes knowledge</Text>
        </View>
        
        <View style={styles.searchContainer}>
          <Search size={20} color="#8e8e93" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search articles..."
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
        
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesContainer}
        >
          {categories.map(category => (
            <TouchableOpacity
              key={category.id}
              style={[
                styles.categoryButton,
                selectedCategory === category.id && styles.selectedCategoryButton
              ]}
              onPress={() => setSelectedCategory(category.id)}
            >
              <category.icon 
                size={18} 
                color={selectedCategory === category.id ? 'white' : '#0077cc'} 
              />
              <Text 
                style={[
                  styles.categoryText,
                  selectedCategory === category.id && styles.selectedCategoryText
                ]}
              >
                {category.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        
        <View style={styles.featuredSection}>
          <Text style={styles.sectionTitle}>Featured Articles</Text>
          
          {filteredArticles.map(article => (
            <TouchableOpacity key={article.id} style={styles.articleCard}>
              <Image
                source={{ uri: article.imageUrl }}
                style={styles.articleImage}
              />
              <View style={styles.articleContent}>
                <View style={styles.articleMeta}>
                  <Text style={styles.articleCategory}>
                    {categories.find(c => c.id === article.category)?.name}
                  </Text>
                  <Text style={styles.articleReadTime}>{article.readTime}</Text>
                </View>
                <Text style={styles.articleTitle}>{article.title}</Text>
                <Text style={styles.articleSummary} numberOfLines={2}>
                  {article.summary}
                </Text>
                <View style={styles.readMoreContainer}>
                  <Text style={styles.readMoreText}>Read more</Text>
                  <ChevronRight size={16} color="#0077cc" />
                </View>
              </View>
            </TouchableOpacity>
          ))}
          
          {filteredArticles.length === 0 && (
            <View style={styles.noResultsContainer}>
              <Text style={styles.noResultsText}>No articles found</Text>
              <Text style={styles.noResultsSubtext}>
                Try adjusting your search or category filter
              </Text>
            </View>
          )}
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
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    marginHorizontal: 20,
    marginVertical: 16,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  categoriesContainer: {
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e6f2ff',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 12,
  },
  selectedCategoryButton: {
    backgroundColor: '#0077cc',
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#0077cc',
    marginLeft: 6,
  },
  selectedCategoryText: {
    color: 'white',
  },
  featuredSection: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
  },
  articleCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  articleImage: {
    width: '100%',
    height: 160,
  },
  articleContent: {
    padding: 16,
  },
  articleMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  articleCategory: {
    fontSize: 14,
    color: '#0077cc',
    fontWeight: '500',
  },
  articleReadTime: {
    fontSize: 14,
    color: '#8e8e93',
  },
  articleTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  articleSummary: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 12,
  },
  readMoreContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  readMoreText: {
    fontSize: 14,
    color: '#0077cc',
    fontWeight: '500',
    marginRight: 4,
  },
  noResultsContainer: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  noResultsText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  noResultsSubtext: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
});