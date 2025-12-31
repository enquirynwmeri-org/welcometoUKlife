import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '../src/context/AuthContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function Index() {
  const router = useRouter();
  const { user, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading && user) {
      router.replace('/(tabs)');
    }
  }, [user, isLoading]);

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#3B82F6" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Section */}
        <View style={styles.heroSection}>
          {/* Animated Logo */}
          <View style={styles.logoContainer}>
            <View style={styles.logoOuter}>
              <View style={styles.logoInner}>
                <Text style={styles.flagEmoji}>🇬🇧</Text>
              </View>
              <View style={styles.crownBadge}>
                <Text style={styles.crownEmoji}>👑</Text>
              </View>
            </View>
          </View>
          
          {/* Main Title */}
          <Text style={styles.welcomeText}>Welcome to</Text>
          <Text style={styles.title}>Life in UK.</Text>
          
          {/* Tagline */}
          <Text style={styles.tagline}>
            Your trusted companion for building a successful life in the United Kingdom
          </Text>
        </View>

        {/* Value Proposition */}
        <View style={styles.valueSection}>
          <View style={styles.freeBadge}>
            <Ionicons name="star" size={16} color="#FCD34D" />
            <Text style={styles.freeBadgeText}>100% FREE • PRO-LEVEL SERVICE</Text>
            <Ionicons name="star" size={16} color="#FCD34D" />
          </View>
          
          <Text style={styles.valueText}>
            Everything you need to thrive in the UK — completely free, no hidden costs, no premium tiers.
          </Text>
        </View>

        {/* Features Grid */}
        <View style={styles.featuresSection}>
          <Text style={styles.sectionTitle}>Everything You Need</Text>
          
          <View style={styles.featureGrid}>
            <View style={styles.featureCard}>
              <View style={[styles.featureIcon, { backgroundColor: 'rgba(16, 185, 129, 0.15)' }]}>
                <Ionicons name="compass" size={24} color="#10B981" />
              </View>
              <Text style={styles.featureTitle}>Step-by-Step Journey</Text>
              <Text style={styles.featureDesc}>Guided path from arrival to settlement</Text>
            </View>
            
            <View style={styles.featureCard}>
              <View style={[styles.featureIcon, { backgroundColor: 'rgba(239, 68, 68, 0.15)' }]}>
                <Ionicons name="medical" size={24} color="#EF4444" />
              </View>
              <Text style={styles.featureTitle}>NHS & Healthcare</Text>
              <Text style={styles.featureDesc}>GP registration, prescriptions & more</Text>
            </View>
            
            <View style={styles.featureCard}>
              <View style={[styles.featureIcon, { backgroundColor: 'rgba(139, 92, 246, 0.15)' }]}>
                <Ionicons name="card" size={24} color="#8B5CF6" />
              </View>
              <Text style={styles.featureTitle}>Banking Made Easy</Text>
              <Text style={styles.featureDesc}>Open accounts, transfer money</Text>
            </View>
            
            <View style={styles.featureCard}>
              <View style={[styles.featureIcon, { backgroundColor: 'rgba(6, 182, 212, 0.15)' }]}>
                <Ionicons name="car" size={24} color="#06B6D4" />
              </View>
              <Text style={styles.featureTitle}>Transport & Driving</Text>
              <Text style={styles.featureDesc}>Licence, buses, trains & more</Text>
            </View>
            
            <View style={styles.featureCard}>
              <View style={[styles.featureIcon, { backgroundColor: 'rgba(245, 158, 11, 0.15)' }]}>
                <Ionicons name="briefcase" size={24} color="#F59E0B" />
              </View>
              <Text style={styles.featureTitle}>Work & Career</Text>
              <Text style={styles.featureDesc}>NI number, taxes, job hunting</Text>
            </View>
            
            <View style={styles.featureCard}>
              <View style={[styles.featureIcon, { backgroundColor: 'rgba(236, 72, 153, 0.15)' }]}>
                <Ionicons name="home" size={24} color="#EC4899" />
              </View>
              <Text style={styles.featureTitle}>Housing & Home</Text>
              <Text style={styles.featureDesc}>Renting, utilities, council tax</Text>
            </View>
          </View>
        </View>

        {/* Social Proof */}
        <View style={styles.socialProof}>
          <View style={styles.proofItem}>
            <Text style={styles.proofNumber}>50+</Text>
            <Text style={styles.proofLabel}>Detailed Guides</Text>
          </View>
          <View style={styles.proofDivider} />
          <View style={styles.proofItem}>
            <Text style={styles.proofNumber}>24/7</Text>
            <Text style={styles.proofLabel}>Always Available</Text>
          </View>
          <View style={styles.proofDivider} />
          <View style={styles.proofItem}>
            <Text style={styles.proofNumber}>100%</Text>
            <Text style={styles.proofLabel}>Free Forever</Text>
          </View>
        </View>

        {/* CTA Section */}
        <View style={styles.ctaSection}>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => router.push('/(auth)/register')}
          >
            <Text style={styles.primaryButtonText}>Start Your UK Journey</Text>
            <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => router.push('/(auth)/login')}
          >
            <Text style={styles.secondaryButtonText}>Already have an account? Sign In</Text>
          </TouchableOpacity>
          
          <Text style={styles.footerText}>
            Join thousands of newcomers making the UK their home
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a1628',
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: '#0a1628',
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  heroSection: {
    alignItems: 'center',
    paddingTop: 30,
    marginBottom: 24,
  },
  logoContainer: {
    marginBottom: 24,
  },
  logoOuter: {
    width: 100,
    height: 100,
    borderRadius: 25,
    backgroundColor: '#0f1f36',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#3B82F6',
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 15,
    elevation: 10,
  },
  logoInner: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  flagEmoji: {
    fontSize: 48,
  },
  crownBadge: {
    position: 'absolute',
    top: -10,
    right: -10,
    backgroundColor: '#FCD34D',
    borderRadius: 14,
    padding: 4,
    minWidth: 28,
    minHeight: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  crownEmoji: {
    fontSize: 14,
  },
  welcomeText: {
    fontSize: 18,
    color: '#94A3B8',
    marginBottom: 4,
  },
  title: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 16,
    letterSpacing: -0.5,
  },
  tagline: {
    fontSize: 16,
    color: '#94A3B8',
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 10,
  },
  valueSection: {
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    borderRadius: 16,
    padding: 20,
    marginBottom: 32,
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.2)',
  },
  freeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 12,
  },
  freeBadgeText: {
    color: '#FCD34D',
    fontSize: 14,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  valueText: {
    color: '#E2E8F0',
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
  },
  featuresSection: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 20,
    textAlign: 'center',
  },
  featureGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },
  featureCard: {
    width: '48%',
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.06)',
  },
  featureIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  featureTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  featureDesc: {
    fontSize: 12,
    color: '#94A3B8',
    lineHeight: 16,
  },
  socialProof: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: 16,
    padding: 20,
    marginBottom: 32,
  },
  proofItem: {
    alignItems: 'center',
  },
  proofNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#3B82F6',
    marginBottom: 4,
  },
  proofLabel: {
    fontSize: 12,
    color: '#94A3B8',
  },
  proofDivider: {
    width: 1,
    height: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  ctaSection: {
    gap: 12,
  },
  primaryButton: {
    backgroundColor: '#3B82F6',
    paddingVertical: 18,
    borderRadius: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  secondaryButton: {
    paddingVertical: 16,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: 'rgba(59, 130, 246, 0.5)',
    backgroundColor: 'rgba(59, 130, 246, 0.05)',
  },
  secondaryButtonText: {
    color: '#3B82F6',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  footerText: {
    color: '#64748B',
    fontSize: 13,
    textAlign: 'center',
    marginTop: 12,
  },
});
