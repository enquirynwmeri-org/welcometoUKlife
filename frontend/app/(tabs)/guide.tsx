import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { guideCategories } from '../../src/data/ukGuideData';

export default function GuideScreen() {
  const router = useRouter();

  const getCategoryIcon = (id: string): any => {
    const icons: Record<string, string> = {
      visa: 'document-text',
      housing: 'home',
      healthcare: 'medical',
      banking: 'card',
      work: 'briefcase',
      transport: 'bus',
      legal: 'shield-checkmark',
      useful: 'information-circle',
    };
    return icons[id] || 'help-circle';
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>UK Guide</Text>
        <Text style={styles.subtitle}>Everything you need to know</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.categoriesGrid}>
          {guideCategories.map((category) => (
            <TouchableOpacity
              key={category.id}
              style={styles.categoryCard}
              onPress={() => router.push(`/guide/${category.id}` as any)}
            >
              <View style={[styles.categoryIcon, { backgroundColor: `${category.color}20` }]}>
                <Ionicons name={getCategoryIcon(category.id)} size={32} color={category.color} />
              </View>
              <Text style={styles.categoryTitle}>{category.title}</Text>
              <Text style={styles.categoryDescription} numberOfLines={2}>
                {category.description}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Quick Tips Section */}
        <View style={styles.tipsSection}>
          <Text style={styles.sectionTitle}>Quick Tips</Text>
          <View style={styles.tipCard}>
            <Ionicons name="bulb" size={24} color="#FCD34D" />
            <View style={styles.tipContent}>
              <Text style={styles.tipTitle}>Register with a GP First</Text>
              <Text style={styles.tipText}>
                Healthcare registration should be one of your first priorities after arrival.
              </Text>
            </View>
          </View>
          <View style={styles.tipCard}>
            <Ionicons name="bulb" size={24} color="#FCD34D" />
            <View style={styles.tipContent}>
              <Text style={styles.tipTitle}>Open a Bank Account Early</Text>
              <Text style={styles.tipText}>
                Digital banks like Monzo or Starling are easier for newcomers to open.
              </Text>
            </View>
          </View>
          <View style={styles.tipCard}>
            <Ionicons name="bulb" size={24} color="#FCD34D" />
            <View style={styles.tipContent}>
              <Text style={styles.tipTitle}>Apply for NI Number</Text>
              <Text style={styles.tipText}>
                You can start working without it, but apply as soon as possible.
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.bottomPadding} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a1628',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  subtitle: {
    fontSize: 14,
    color: '#94A3B8',
    marginTop: 4,
  },
  scrollView: {
    flex: 1,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 12,
  },
  categoryCard: {
    width: '50%',
    padding: 8,
  },
  categoryCardInner: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
  },
  categoryIcon: {
    width: 64,
    height: 64,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    alignSelf: 'center',
  },
  categoryTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 4,
  },
  categoryDescription: {
    fontSize: 12,
    color: '#94A3B8',
    textAlign: 'center',
    lineHeight: 16,
  },
  tipsSection: {
    paddingHorizontal: 20,
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 16,
  },
  tipCard: {
    flexDirection: 'row',
    backgroundColor: 'rgba(252, 211, 77, 0.1)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  tipContent: {
    flex: 1,
    marginLeft: 12,
  },
  tipTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  tipText: {
    fontSize: 12,
    color: '#94A3B8',
    lineHeight: 18,
  },
  bottomPadding: {
    height: 20,
  },
});
