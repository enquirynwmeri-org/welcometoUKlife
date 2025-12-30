import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../src/context/AuthContext';
import { checklistItems } from '../../src/data/ukGuideData';
import { useRouter } from 'expo-router';

export default function ChecklistScreen() {
  const { user, updateChecklist } = useAuth();
  const router = useRouter();

  const categories = [
    { id: 'arrival', title: 'Arrival Essentials', icon: 'airplane', color: '#3B82F6' },
    { id: 'work', title: 'Work & Employment', icon: 'briefcase', color: '#F59E0B' },
    { id: 'housing', title: 'Housing Setup', icon: 'home', color: '#10B981' },
    { id: 'transport', title: 'Transport', icon: 'bus', color: '#8B5CF6' },
    { id: 'essential', title: 'Essential Knowledge', icon: 'shield-checkmark', color: '#EF4444' },
    { id: 'lifestyle', title: 'Settling In', icon: 'heart', color: '#EC4899' },
  ];

  const handleToggle = async (itemId: string) => {
    if (!user) {
      Alert.alert(
        'Sign In Required',
        'Please sign in to track your progress',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Sign In', onPress: () => router.push('/(auth)/login') },
        ]
      );
      return;
    }

    const currentStatus = user.checklist_progress?.[itemId] || false;
    await updateChecklist(itemId, !currentStatus);
  };

  const isChecked = (itemId: string) => {
    return user?.checklist_progress?.[itemId] || false;
  };

  const getCategoryProgress = (categoryId: string) => {
    const categoryItems = checklistItems.filter(item => item.category === categoryId);
    const completed = categoryItems.filter(item => isChecked(item.id)).length;
    return { completed, total: categoryItems.length };
  };

  const getTotalProgress = () => {
    if (!user?.checklist_progress) return { completed: 0, total: checklistItems.length };
    const completed = Object.values(user.checklist_progress).filter(Boolean).length;
    return { completed, total: checklistItems.length };
  };

  const progress = getTotalProgress();
  const progressPercentage = Math.round((progress.completed / progress.total) * 100);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Settlement Checklist</Text>
        <Text style={styles.subtitle}>Track your progress in the UK</Text>
      </View>

      {/* Progress Overview */}
      <View style={styles.progressCard}>
        <View style={styles.progressInfo}>
          <Text style={styles.progressTitle}>Overall Progress</Text>
          <Text style={styles.progressStats}>
            {progress.completed} of {progress.total} completed
          </Text>
        </View>
        <View style={styles.progressCircle}>
          <Text style={styles.progressPercentage}>{progressPercentage}%</Text>
        </View>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {categories.map((category) => {
          const catProgress = getCategoryProgress(category.id);
          const categoryItems = checklistItems.filter(item => item.category === category.id);

          return (
            <View key={category.id} style={styles.categorySection}>
              <View style={styles.categoryHeader}>
                <View style={[styles.categoryIcon, { backgroundColor: `${category.color}20` }]}>
                  <Ionicons name={category.icon as any} size={20} color={category.color} />
                </View>
                <View style={styles.categoryInfo}>
                  <Text style={styles.categoryTitle}>{category.title}</Text>
                  <Text style={styles.categoryProgress}>
                    {catProgress.completed}/{catProgress.total} completed
                  </Text>
                </View>
              </View>

              <View style={styles.checklistItems}>
                {categoryItems.map((item) => (
                  <TouchableOpacity
                    key={item.id}
                    style={styles.checklistItem}
                    onPress={() => handleToggle(item.id)}
                  >
                    <View
                      style={[
                        styles.checkbox,
                        isChecked(item.id) && styles.checkboxChecked,
                      ]}
                    >
                      {isChecked(item.id) && (
                        <Ionicons name="checkmark" size={16} color="#FFFFFF" />
                      )}
                    </View>
                    <Text
                      style={[
                        styles.checklistText,
                        isChecked(item.id) && styles.checklistTextChecked,
                      ]}
                    >
                      {item.title}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          );
        })}

        {!user && (
          <View style={styles.loginPrompt}>
            <Ionicons name="lock-closed" size={32} color="#64748B" />
            <Text style={styles.loginPromptTitle}>Sign in to save progress</Text>
            <Text style={styles.loginPromptText}>
              Your checklist progress will be saved when you sign in
            </Text>
            <TouchableOpacity
              style={styles.loginButton}
              onPress={() => router.push('/(auth)/login')}
            >
              <Text style={styles.loginButtonText}>Sign In</Text>
            </TouchableOpacity>
          </View>
        )}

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
    paddingBottom: 16,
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
  progressCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  progressInfo: {},
  progressTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  progressStats: {
    fontSize: 14,
    color: '#94A3B8',
    marginTop: 4,
  },
  progressCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#10B981',
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressPercentage: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  scrollView: {
    flex: 1,
  },
  categorySection: {
    marginBottom: 24,
    paddingHorizontal: 20,
  },
  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  categoryIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryInfo: {
    marginLeft: 12,
  },
  categoryTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  categoryProgress: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 2,
  },
  checklistItems: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    overflow: 'hidden',
  },
  checklistItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#64748B',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  checkboxChecked: {
    backgroundColor: '#10B981',
    borderColor: '#10B981',
  },
  checklistText: {
    fontSize: 15,
    color: '#E2E8F0',
    flex: 1,
  },
  checklistTextChecked: {
    color: '#94A3B8',
    textDecorationLine: 'line-through',
  },
  loginPrompt: {
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 24,
  },
  loginPromptTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
    marginTop: 12,
  },
  loginPromptText: {
    fontSize: 14,
    color: '#94A3B8',
    textAlign: 'center',
    marginTop: 8,
  },
  loginButton: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 16,
  },
  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  bottomPadding: {
    height: 20,
  },
});
