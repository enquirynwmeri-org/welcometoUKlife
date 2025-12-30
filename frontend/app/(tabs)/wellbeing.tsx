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
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { guideItems } from '../../src/data/ukGuideData';

export default function WellbeingScreen() {
  const router = useRouter();
  const wellbeingItems = guideItems.filter((item) => item.category === 'wellbeing');

  const crisisHelplines = [
    { name: 'Samaritans (24/7)', number: '116 123', color: '#10B981', description: 'Free emotional support' },
    { name: 'NHS Mental Health', number: '111', color: '#3B82F6', description: 'Press 2 for mental health' },
    { name: 'Crisis Text Line', number: 'SHOUT to 85258', color: '#8B5CF6', description: 'Free text support' },
    { name: 'Mind Infoline', number: '0300 123 3393', color: '#EC4899', description: 'Mental health charity' },
  ];

  const getItemIcon = (iconName: string): any => {
    const iconMap: Record<string, string> = {
      'head-cog': 'bulb',
      'account-group': 'people',
      'brain': 'medical',
      'weather-cloudy': 'cloudy',
      'phone-alert': 'call',
      'hand-back-right': 'hand-left',
      'home-heart': 'home',
      'heart-pulse': 'heart',
    };
    return iconMap[iconName] || 'heart';
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerIcon}>
            <Ionicons name="heart" size={32} color="#EC4899" />
          </View>
          <Text style={styles.title}>Wellbeing & Support</Text>
          <Text style={styles.subtitle}>
            Moving to a new country is challenging. You're not alone - support is available.
          </Text>
        </View>

        {/* Crisis Helplines */}
        <View style={styles.crisisSection}>
          <Text style={styles.sectionTitle}>Need Help Now?</Text>
          <Text style={styles.sectionSubtitle}>Free, confidential support available 24/7</Text>
          
          {crisisHelplines.map((helpline, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.helplineCard, { borderLeftColor: helpline.color }]}
              onPress={() => {
                if (helpline.number.includes('SHOUT')) {
                  // For text services, open SMS
                  Linking.openURL('sms:85258');
                } else {
                  Linking.openURL(`tel:${helpline.number.replace(/\s/g, '')}`);
                }
              }}
            >
              <View style={styles.helplineContent}>
                <Text style={styles.helplineName}>{helpline.name}</Text>
                <Text style={styles.helplineDescription}>{helpline.description}</Text>
              </View>
              <View style={[styles.helplineNumber, { backgroundColor: `${helpline.color}20` }]}>
                <Ionicons name="call" size={16} color={helpline.color} />
                <Text style={[styles.helplineNumberText, { color: helpline.color }]}>
                  {helpline.number}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Wellbeing Topics */}
        <View style={styles.topicsSection}>
          <Text style={styles.sectionTitle}>Support Topics</Text>
          
          {wellbeingItems.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.topicCard}
              onPress={() => router.push(`/guide/detail/${item.id}` as any)}
            >
              <View style={styles.topicIcon}>
                <Ionicons name={getItemIcon(item.icon)} size={24} color="#EC4899" />
              </View>
              <View style={styles.topicContent}>
                <Text style={styles.topicTitle}>{item.title}</Text>
                <Text style={styles.topicSummary} numberOfLines={2}>
                  {item.summary}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#64748B" />
            </TouchableOpacity>
          ))}
        </View>

        {/* Helpful Message */}
        <View style={styles.messageCard}>
          <Ionicons name="sunny" size={32} color="#FCD34D" />
          <Text style={styles.messageTitle}>It Gets Better</Text>
          <Text style={styles.messageText}>
            Adjusting to a new country takes time. Be patient with yourself, 
            celebrate small wins, and remember - you've already taken a brave step.
          </Text>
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
  scrollView: {
    flex: 1,
  },
  header: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 24,
  },
  headerIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(236, 72, 153, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    color: '#94A3B8',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 22,
    paddingHorizontal: 20,
  },
  crisisSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 13,
    color: '#94A3B8',
    marginBottom: 14,
  },
  helplineCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderLeftWidth: 4,
  },
  helplineContent: {
    flex: 1,
  },
  helplineName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  helplineDescription: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 2,
  },
  helplineNumber: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    gap: 6,
  },
  helplineNumberText: {
    fontSize: 13,
    fontWeight: '600',
  },
  topicsSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  topicCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    gap: 12,
  },
  topicIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: 'rgba(236, 72, 153, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  topicContent: {
    flex: 1,
  },
  topicTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  topicSummary: {
    fontSize: 13,
    color: '#94A3B8',
    marginTop: 2,
    lineHeight: 18,
  },
  messageCard: {
    marginHorizontal: 20,
    backgroundColor: 'rgba(252, 211, 77, 0.1)',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
  },
  messageTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FCD34D',
    marginTop: 12,
    marginBottom: 8,
  },
  messageText: {
    fontSize: 14,
    color: '#94A3B8',
    textAlign: 'center',
    lineHeight: 22,
  },
  bottomPadding: {
    height: 30,
  },
});
