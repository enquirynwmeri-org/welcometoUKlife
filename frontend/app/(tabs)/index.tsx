import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../src/context/AuthContext';
import { guideCategories, checklistItems } from '../../src/data/ukGuideData';
import axios from 'axios';

const API_URL = process.env.EXPO_PUBLIC_BACKEND_URL || '';

export default function HomeScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const [weather, setWeather] = useState<any>(null);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchWeather();
  }, []);

  const fetchWeather = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/weather?city=London`);
      setWeather(response.data);
    } catch (error) {
      console.error('Error fetching weather:', error);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchWeather();
    setRefreshing(false);
  };

  const getProgress = () => {
    if (!user?.checklist_progress) return 0;
    const completed = Object.values(user.checklist_progress).filter(Boolean).length;
    return Math.round((completed / checklistItems.length) * 100);
  };

  const quickLinks = [
    { id: 'visa', title: 'Visa', icon: 'card', color: '#4F46E5' },
    { id: 'housing', title: 'Housing', icon: 'home', color: '#059669' },
    { id: 'healthcare', title: 'NHS', icon: 'medical', color: '#DC2626' },
    { id: 'banking', title: 'Banking', icon: 'card', color: '#7C3AED' },
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#3B82F6" />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>
              {user ? `Hello, ${user.name.split(' ')[0]}!` : 'Welcome!'}
            </Text>
            <Text style={styles.subGreeting}>Your UK journey starts here</Text>
          </View>
          <TouchableOpacity
            style={styles.notificationButton}
            onPress={() => router.push('/(tabs)/profile')}
          >
            <Ionicons name="notifications-outline" size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        {/* Weather Card */}
        {weather && (
          <View style={styles.weatherCard}>
            <View style={styles.weatherLeft}>
              <Ionicons
                name={weather.condition?.includes('Cloud') ? 'cloudy' : 'sunny'}
                size={40}
                color="#FCD34D"
              />
              <View style={styles.weatherInfo}>
                <Text style={styles.weatherTemp}>{weather.temp_c}°C</Text>
                <Text style={styles.weatherCondition}>{weather.condition}</Text>
              </View>
            </View>
            <View style={styles.weatherRight}>
              <Text style={styles.weatherCity}>{weather.city}</Text>
              <Text style={styles.weatherDetails}>Humidity: {weather.humidity}%</Text>
            </View>
          </View>
        )}

        {/* Progress Card */}
        {user && (
          <TouchableOpacity
            style={styles.progressCard}
            onPress={() => router.push('/(tabs)/checklist')}
          >
            <View style={styles.progressHeader}>
              <Text style={styles.progressTitle}>Settlement Progress</Text>
              <Text style={styles.progressPercentage}>{getProgress()}%</Text>
            </View>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${getProgress()}%` }]} />
            </View>
            <Text style={styles.progressSubtext}>
              {checklistItems.length - Object.values(user.checklist_progress || {}).filter(Boolean).length} tasks remaining
            </Text>
          </TouchableOpacity>
        )}

        {/* Quick Links */}
        <Text style={styles.sectionTitle}>Quick Access</Text>
        <View style={styles.quickLinksGrid}>
          {quickLinks.map((link) => (
            <TouchableOpacity
              key={link.id}
              style={styles.quickLinkCard}
              onPress={() => router.push(`/guide/${link.id}` as any)}
            >
              <View style={[styles.quickLinkIcon, { backgroundColor: `${link.color}20` }]}>
                <Ionicons name={link.icon as any} size={28} color={link.color} />
              </View>
              <Text style={styles.quickLinkTitle}>{link.title}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* All Categories */}
        <Text style={styles.sectionTitle}>Explore Categories</Text>
        <View style={styles.categoriesContainer}>
          {guideCategories.map((category) => (
            <TouchableOpacity
              key={category.id}
              style={styles.categoryCard}
              onPress={() => router.push(`/guide/${category.id}` as any)}
            >
              <View style={[styles.categoryIcon, { backgroundColor: `${category.color}20` }]}>
                <Ionicons name={getCategoryIcon(category.id)} size={24} color={category.color} />
              </View>
              <View style={styles.categoryInfo}>
                <Text style={styles.categoryTitle}>{category.title}</Text>
                <Text style={styles.categoryDescription}>{category.description}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#64748B" />
            </TouchableOpacity>
          ))}
        </View>

        {/* Emergency Info */}
        <View style={styles.emergencyCard}>
          <View style={styles.emergencyHeader}>
            <Ionicons name="warning" size={24} color="#EF4444" />
            <Text style={styles.emergencyTitle}>Emergency Numbers</Text>
          </View>
          <View style={styles.emergencyNumbers}>
            <View style={styles.emergencyItem}>
              <Text style={styles.emergencyNumber}>999</Text>
              <Text style={styles.emergencyLabel}>Emergency</Text>
            </View>
            <View style={styles.emergencyItem}>
              <Text style={styles.emergencyNumber}>111</Text>
              <Text style={styles.emergencyLabel}>NHS</Text>
            </View>
            <View style={styles.emergencyItem}>
              <Text style={styles.emergencyNumber}>101</Text>
              <Text style={styles.emergencyLabel}>Police</Text>
            </View>
          </View>
        </View>

        <View style={styles.bottomPadding} />
      </ScrollView>
    </SafeAreaView>
  );
}

function getCategoryIcon(id: string): any {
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
  };
  return icons[id] || 'help-circle';
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a1628',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 20,
  },
  greeting: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  subGreeting: {
    fontSize: 14,
    color: '#94A3B8',
    marginTop: 4,
  },
  notificationButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  weatherCard: {
    marginHorizontal: 20,
    backgroundColor: 'rgba(59, 130, 246, 0.15)',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  weatherLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  weatherInfo: {
    marginLeft: 12,
  },
  weatherTemp: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  weatherCondition: {
    fontSize: 14,
    color: '#94A3B8',
  },
  weatherRight: {
    alignItems: 'flex-end',
  },
  weatherCity: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  weatherDetails: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 4,
  },
  progressCard: {
    marginHorizontal: 20,
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  progressTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  progressPercentage: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#10B981',
  },
  progressBar: {
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#10B981',
    borderRadius: 4,
  },
  progressSubtext: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
    marginHorizontal: 20,
    marginBottom: 16,
  },
  quickLinksGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 12,
    marginBottom: 24,
  },
  quickLinkCard: {
    width: '25%',
    alignItems: 'center',
    paddingHorizontal: 8,
    marginBottom: 16,
  },
  quickLinkIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  quickLinkTitle: {
    fontSize: 12,
    fontWeight: '500',
    color: '#E2E8F0',
  },
  categoriesContainer: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  categoryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  categoryIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryInfo: {
    flex: 1,
    marginLeft: 12,
  },
  categoryTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  categoryDescription: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 2,
  },
  emergencyCard: {
    marginHorizontal: 20,
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.3)',
  },
  emergencyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  emergencyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginLeft: 8,
  },
  emergencyNumbers: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  emergencyItem: {
    alignItems: 'center',
  },
  emergencyNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#EF4444',
  },
  emergencyLabel: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 4,
  },
  bottomPadding: {
    height: 20,
  },
});
