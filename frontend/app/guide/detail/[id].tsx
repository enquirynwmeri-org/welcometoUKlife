import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { guideItems, guideCategories } from '../../../src/data/ukGuideData';
import { useAuth } from '../../../src/context/AuthContext';

export default function DetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { user, updateFavorites } = useAuth();

  const item = guideItems.find((i) => i.id === id);
  const category = item ? guideCategories.find((c) => c.id === item.category) : null;

  const isFavorite = user?.favorites?.includes(id as string) || false;

  const toggleFavorite = async () => {
    if (!user) {
      Alert.alert(
        'Sign In Required',
        'Please sign in to save favorites',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Sign In', onPress: () => router.push('/(auth)/login') },
        ]
      );
      return;
    }
    const action = isFavorite ? 'remove' : 'add';
    await updateFavorites(id as string, action);
  };

  const openLink = (url: string) => {
    Linking.openURL(url).catch(() => {
      Alert.alert('Error', 'Could not open link');
    });
  };

  if (!item || !category) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
        <Text style={styles.errorText}>Content not found</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.favoriteButton} onPress={toggleFavorite}>
          <Ionicons
            name={isFavorite ? 'heart' : 'heart-outline'}
            size={24}
            color={isFavorite ? '#EF4444' : '#FFFFFF'}
          />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Title Section */}
        <View style={styles.titleSection}>
          <View style={[styles.categoryBadge, { backgroundColor: `${category.color}20` }]}>
            <Text style={[styles.categoryBadgeText, { color: category.color }]}>
              {category.title}
            </Text>
          </View>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.summary}>{item.summary}</Text>
        </View>

        {/* Content */}
        <View style={styles.contentSection}>
          <Text style={styles.sectionTitle}>Overview</Text>
          {item.content.map((paragraph, index) => (
            <Text key={index} style={styles.paragraph}>
              {paragraph}
            </Text>
          ))}
        </View>

        {/* Tips */}
        {item.tips.length > 0 && (
          <View style={styles.tipsSection}>
            <View style={styles.tipHeader}>
              <Ionicons name="bulb" size={20} color="#FCD34D" />
              <Text style={styles.sectionTitle}>Tips</Text>
            </View>
            {item.tips.map((tip, index) => (
              <View key={index} style={styles.tipItem}>
                <Ionicons name="checkmark-circle" size={18} color="#10B981" />
                <Text style={styles.tipText}>{tip}</Text>
              </View>
            ))}
          </View>
        )}

        {/* Links */}
        {item.links.length > 0 && (
          <View style={styles.linksSection}>
            <Text style={styles.sectionTitle}>Useful Links</Text>
            {item.links.map((link, index) => (
              <TouchableOpacity
                key={index}
                style={styles.linkCard}
                onPress={() => openLink(link.url)}
              >
                <View style={styles.linkContent}>
                  <Ionicons name="link" size={20} color="#3B82F6" />
                  <Text style={styles.linkTitle}>{link.title}</Text>
                </View>
                <Ionicons name="open-outline" size={20} color="#64748B" />
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Share Section */}
        <View style={styles.shareSection}>
          <Text style={styles.shareTitle}>Found this helpful?</Text>
          <View style={styles.shareButtons}>
            <TouchableOpacity
              style={styles.shareButton}
              onPress={toggleFavorite}
            >
              <Ionicons
                name={isFavorite ? 'heart' : 'heart-outline'}
                size={20}
                color={isFavorite ? '#EF4444' : '#64748B'}
              />
              <Text style={[styles.shareButtonText, isFavorite && styles.shareButtonTextActive]}>
                {isFavorite ? 'Saved' : 'Save'}
              </Text>
            </TouchableOpacity>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 8,
  },
  backButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
  },
  favoriteButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  errorText: {
    fontSize: 16,
    color: '#EF4444',
    textAlign: 'center',
    marginTop: 40,
  },
  scrollView: {
    flex: 1,
  },
  titleSection: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  categoryBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    marginBottom: 12,
  },
  categoryBadgeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  summary: {
    fontSize: 16,
    color: '#94A3B8',
    lineHeight: 24,
  },
  contentSection: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 16,
  },
  paragraph: {
    fontSize: 15,
    color: '#E2E8F0',
    lineHeight: 24,
    marginBottom: 16,
  },
  tipsSection: {
    backgroundColor: 'rgba(252, 211, 77, 0.1)',
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
  },
  tipHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
    gap: 10,
  },
  tipText: {
    flex: 1,
    fontSize: 14,
    color: '#E2E8F0',
    lineHeight: 22,
  },
  linksSection: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  linkCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
  },
  linkContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 12,
  },
  linkTitle: {
    fontSize: 15,
    color: '#3B82F6',
    fontWeight: '500',
    flex: 1,
  },
  shareSection: {
    paddingHorizontal: 20,
    paddingBottom: 24,
    alignItems: 'center',
  },
  shareTitle: {
    fontSize: 14,
    color: '#94A3B8',
    marginBottom: 12,
  },
  shareButtons: {
    flexDirection: 'row',
    gap: 16,
  },
  shareButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    gap: 8,
  },
  shareButtonText: {
    color: '#64748B',
    fontSize: 14,
    fontWeight: '500',
  },
  shareButtonTextActive: {
    color: '#EF4444',
  },
  bottomPadding: {
    height: 20,
  },
});
