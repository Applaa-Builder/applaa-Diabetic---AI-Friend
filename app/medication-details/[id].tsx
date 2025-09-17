import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { Clock, AlertCircle, Heart, Pill, DollarSign, FileText } from 'lucide-react-native';

export default function MedicationDetailsScreen() {
  const { id } = useLocalSearchParams();
  
  // In a real app, you would fetch medication details from an API or database
  // This is mock data for demonstration purposes
  const medicationData = {
    id: id,
    name: id === '1' ? 'Empagliflozin (Jardiance)' : 'Semaglutide (Ozempic)',
    type: id === '1' ? 'SGLT2 Inhibitor' : 'GLP-1 Receptor Agonist',
    description: id === '1' 
      ? 'Empagliflozin (Jardiance) is an SGLT2 inhibitor that works by preventing the kidneys from reabsorbing sugar, which is then removed from the body in urine. It helps lower blood sugar levels and has shown benefits for heart and kidney health.'
      : 'Semaglutide (Ozempic) is a GLP-1 receptor agonist that helps the pancreas release insulin when blood sugar is high. It slows digestion, helps you feel full longer, and can lead to significant weight loss. It has shown cardiovascular benefits in clinical trials.',
    imageUrl: id === '1' 
      ? 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=2830&auto=format&fit=crop' 
      : 'https://images.unsplash.com/photo-1631549916768-4119b4220292?q=80&w=2429&auto=format&fit=crop',
    dosage: id === '1' ? '10mg or 25mg once daily' : '0.25mg to 1mg injection once weekly',
    sideEffects: id === '1' 
      ? ['Urinary tract infections', 'Genital yeast infections', 'Low blood pressure', 'Increased urination', 'Ketoacidosis (rare but serious)']
      : ['Nausea', 'Vomiting', 'Diarrhea', 'Abdominal pain', 'Decreased appetite', 'Injection site reactions'],
    benefits: id === '1'
      ? ['Lowers blood sugar', 'Reduces risk of heart failure hospitalization', 'Slows kidney disease progression', 'Modest weight loss', 'Low risk of hypoglycemia']
      : ['Significant blood sugar reduction', 'Substantial weight loss', 'Reduces cardiovascular events', 'Once-weekly dosing', 'Low risk of hypoglycemia'],
    costRange: id === '1' ? '$500-600 per month without insurance' : '$800-1000 per month without insurance',
    approvedYear: id === '1' ? '2014' : '2017',
  };
  
  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView style={styles.scrollView}>
        <Image
          source={{ uri: medicationData.imageUrl }}
          style={styles.medicationImage}
        />
        
        <View style={styles.contentContainer}>
          <Text style={styles.medicationName}>{medicationData.name}</Text>
          <View style={styles.typeBadge}>
            <Text style={styles.typeText}>{medicationData.type}</Text>
          </View>
          
          <Text style={styles.descriptionText}>{medicationData.description}</Text>
          
          <View style={styles.infoCard}>
            <View style={styles.infoRow}>
              <View style={styles.infoIconContainer}>
                <Pill size={20} color="#0077cc" />
              </View>
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Typical Dosage</Text>
                <Text style={styles.infoValue}>{medicationData.dosage}</Text>
              </View>
            </View>
            
            <View style={styles.infoRow}>
              <View style={styles.infoIconContainer}>
                <Clock size={20} color="#0077cc" />
              </View>
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>FDA Approved</Text>
                <Text style={styles.infoValue}>{medicationData.approvedYear}</Text>
              </View>
            </View>
            
            <View style={styles.infoRow}>
              <View style={styles.infoIconContainer}>
                <DollarSign size={20} color="#0077cc" />
              </View>
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Cost</Text>
                <Text style={styles.infoValue}>{medicationData.costRange}</Text>
              </View>
            </View>
          </View>
          
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Heart size={20} color="#0077cc" />
              <Text style={styles.sectionTitle}>Benefits</Text>
            </View>
            
            <View style={styles.listContainer}>
              {medicationData.benefits.map((benefit, index) => (
                <View key={index} style={styles.listItem}>
                  <Text style={styles.listBullet}>•</Text>
                  <Text style={styles.listText}>{benefit}</Text>
                </View>
              ))}
            </View>
          </View>
          
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <AlertCircle size={20} color="#0077cc" />
              <Text style={styles.sectionTitle}>Side Effects</Text>
            </View>
            
            <View style={styles.listContainer}>
              {medicationData.sideEffects.map((effect, index) => (
                <View key={index} style={styles.listItem}>
                  <Text style={styles.listBullet}>•</Text>
                  <Text style={styles.listText}>{effect}</Text>
                </View>
              ))}
            </View>
          </View>
          
          <View style={styles.disclaimerContainer}>
            <FileText size={16} color="#666" />
            <Text style={styles.disclaimerText}>
              This information is for educational purposes only and is not medical advice. 
              Always consult with your healthcare provider before starting or changing medications.
            </Text>
          </View>
          
          <TouchableOpacity style={styles.discussButton}>
            <Text style={styles.discussButtonText}>Discuss with AI Assistant</Text>
          </TouchableOpacity>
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
  medicationImage: {
    width: '100%',
    height: 200,
  },
  contentContainer: {
    padding: 20,
  },
  medicationName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  typeBadge: {
    backgroundColor: '#e6f2ff',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    alignSelf: 'flex-start',
    marginBottom: 16,
  },
  typeText: {
    color: '#0077cc',
    fontWeight: '500',
    fontSize: 14,
  },
  descriptionText: {
    fontSize: 16,
    color: '#555',
    lineHeight: 24,
    marginBottom: 24,
  },
  infoCard: {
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
  infoRow: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  infoIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#e6f2ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  infoContent: {
    flex: 1,
    justifyContent: 'center',
  },
  infoLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  section: {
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
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginLeft: 8,
  },
  listContainer: {
    marginLeft: 8,
  },
  listItem: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  listBullet: {
    fontSize: 16,
    color: '#0077cc',
    marginRight: 8,
    width: 16,
    textAlign: 'center',
  },
  listText: {
    flex: 1,
    fontSize: 16,
    color: '#555',
    lineHeight: 22,
  },
  disclaimerContainer: {
    flexDirection: 'row',
    backgroundColor: '#f0f0f0',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },
  disclaimerText: {
    flex: 1,
    fontSize: 14,
    color: '#666',
    marginLeft: 8,
    lineHeight: 20,
  },
  discussButton: {
    backgroundColor: '#0077cc',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 24,
  },
  discussButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});