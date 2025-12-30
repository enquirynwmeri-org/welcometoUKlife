import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { guideCategories, guideItems } from '../../src/data/ukGuideData';
import { useAuth } from '../../src/context/AuthContext';

export default function CategoryScreen() {
  const { category } = useLocalSearchParams();
  const router = useRouter();
  const { user, updateFavorites } = useAuth();

  const categoryData = guideCategories.find((c) => c.id === category);
  const items = guideItems.filter((item) => item.category === category);

  const isFavorite = (itemId: string) => {
    return user?.favorites?.includes(itemId) || false;
  };

  const toggleFavorite = async (itemId: string) => {
    if (!user) return;
    const action = isFavorite(itemId) ? 'remove' : 'add';
    await updateFavorites(itemId, action);
  };

  const getCategoryIcon = (): any => {
    const icons: Record<string, string> = {
      visa: 'document-text',
      housing: 'home',
      healthcare: 'medical',
      banking: 'card',
      work: 'briefcase',
      education: 'school',
      family: 'people',
      transport: 'bus',
      daily: 'cart',
      community: 'people-circle',
      legal: 'shield-checkmark',
      useful: 'information-circle',
      wellbeing: 'heart',
    };
    return icons[category as string] || 'help-circle';
  };

  const getItemIcon = (iconName: string): any => {
    const iconMap: Record<string, string> = {
      'qrcode': 'qr-code',
      'passport': 'document',
      'home': 'home',
      'flash': 'flash',
      'office-building': 'business',
      'delete': 'trash',
      'home-analytics': 'analytics',
      'account-tie': 'person',
      'hospital': 'medkit',
      'stethoscope': 'fitness',
      'pill': 'medical',
      'school': 'school',
      'school-outline': 'school-outline',
      'magnify': 'search',
      'clipboard-check': 'clipboard',
      'translate': 'language',
      'book-education': 'book',
      'baby-carriage': 'happy',
      'gift': 'gift',
      'cash': 'cash',
      'human-pregnant': 'woman',
      'heart-pulse': 'heart',
      'certificate': 'document-text',
      'cart': 'cart',
      'cellphone': 'phone-portrait',
      'email': 'mail',
      'tea': 'cafe',
      'calendar-star': 'calendar',
      'weather-partly-cloudy': 'partly-sunny',
      'library': 'library',
      'account-group': 'people',
      'hand-heart': 'heart',
      'lifebuoy': 'help-buoy',
      'paw': 'paw',
      'motorbike': 'bicycle',
      'bike': 'bicycle',
      'bicycle-electric': 'bicycle',
      'car-side': 'car-sport',
      'card': 'card',
      'teach': 'person',
      'card-account-details': 'card',
      'bank-outline': 'wallet',
      'bank': 'business',
      'cellphone-link': 'phone-portrait',
      'bank-transfer': 'swap-horizontal',
      'briefcase-outline': 'briefcase',
      'card-account-details-outline': 'card',
      'shield-check': 'shield-checkmark',
      'calculator': 'calculator',
      'cash-refund': 'cash',
      'account-check': 'checkmark-circle',
      'bus': 'bus',
      'piggy-bank': 'wallet',
      'car': 'car',
      'shield-account': 'shield',
      'gavel': 'hammer',
      'phone': 'call',
      'flag': 'flag',
      'home-account': 'home',
      'store': 'storefront',
    };
    return iconMap[iconName] || 'document-text';
  };

  if (!categoryData) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.errorText}>Category not found</Text>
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
        <View style={styles.headerContent}>
          <View style={[styles.categoryIcon, { backgroundColor: `${categoryData.color}20` }]}>
            <Ionicons name={getCategoryIcon()} size={28} color={categoryData.color} />
          </View>
          <View style={styles.headerText}>
            <Text style={styles.title}>{categoryData.title}</Text>
            <Text style={styles.subtitle}>{categoryData.description}</Text>
          </View>
        </View>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.itemsContainer}>
          {items.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.itemCard}
              onPress={() => router.push(`/guide/detail/${item.id}` as any)}
            >
              <View style={styles.itemHeader}>
                <View style={[styles.itemIcon, { backgroundColor: `${categoryData.color}15` }]}>
                  <Ionicons name={getItemIcon(item.icon)} size={24} color={categoryData.color} />
                </View>
                {user && (
                  <TouchableOpacity
                    style={styles.favoriteButton}
                    onPress={() => toggleFavorite(item.id)}
                  >
                    <Ionicons
                      name={isFavorite(item.id) ? 'heart' : 'heart-outline'}
                      size={22}
                      color={isFavorite(item.id) ? '#EF4444' : '#64748B'}
                    />
                  </TouchableOpacity>
                )}
              </View>
              <Text style={styles.itemTitle}>{item.title}</Text>
              <Text style={styles.itemSummary} numberOfLines={2}>
                {item.summary}
              </Text>
              <View style={styles.itemFooter}>
                <Text style={styles.readMore}>Read more</Text>
                <Ionicons name="arrow-forward" size={16} color="#3B82F6" />
              </View>
            </TouchableOpacity>
          ))}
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
    paddingTop: 8,
    paddingBottom: 20,
  },
  backButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  categoryIcon: {
    width: 56,
    height: 56,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerText: {
    flex: 1,
    marginLeft: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  subtitle: {
    fontSize: 14,
    color: '#94A3B8',
    marginTop: 4,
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
  itemsContainer: {
    paddingHorizontal: 20,
  },
  itemCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  itemIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  favoriteButton: {
    padding: 4,
  },
  itemTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  itemSummary: {
    fontSize: 14,
    color: '#94A3B8',
    lineHeight: 20,
    marginBottom: 12,
  },
  itemFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  readMore: {
    fontSize: 14,
    color: '#3B82F6',
    fontWeight: '500',
  },
  bottomPadding: {
    height: 20,
  },
});
