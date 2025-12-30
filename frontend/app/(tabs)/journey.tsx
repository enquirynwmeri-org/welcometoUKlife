import React, { useState, useEffect } from 'react';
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
import AsyncStorage from '@react-native-async-storage/async-storage';
import { arrivalJourney, ArrivalJourneyStep } from '../../src/data/ukGuideData';

type Phase = 'before-arrival' | 'at-airport' | 'first-week' | 'settling';

const phaseInfo: Record<Phase, { label: string; color: string; icon: any }> = {
  'before-arrival': { label: 'Before Arrival', color: '#8B5CF6', icon: 'airplane' },
  'at-airport': { label: 'At Airport', color: '#3B82F6', icon: 'navigate' },
  'first-week': { label: 'First Week', color: '#10B981', icon: 'calendar' },
  'settling': { label: 'Settling In', color: '#F59E0B', icon: 'home' },
};

export default function JourneyScreen() {
  const router = useRouter();
  const [selectedPhase, setSelectedPhase] = useState<Phase>('before-arrival');
  const [completedTasks, setCompletedTasks] = useState<Record<string, boolean>>({});
  const [expandedStep, setExpandedStep] = useState<string | null>(null);

  useEffect(() => {
    loadCompletedTasks();
  }, []);

  const loadCompletedTasks = async () => {
    try {
      const stored = await AsyncStorage.getItem('journey_tasks');
      if (stored) setCompletedTasks(JSON.parse(stored));
    } catch (error) {
      console.error('Error loading tasks:', error);
    }
  };

  const toggleTask = async (taskId: string) => {
    const updated = { ...completedTasks, [taskId]: !completedTasks[taskId] };
    setCompletedTasks(updated);
    await AsyncStorage.setItem('journey_tasks', JSON.stringify(updated));
  };

  const phaseSteps = arrivalJourney.filter(step => step.phase === selectedPhase);
  
  const getPhaseProgress = (phase: Phase) => {
    const steps = arrivalJourney.filter(s => s.phase === phase);
    const allTasks = steps.flatMap(s => s.tasks);
    const completed = allTasks.filter(t => completedTasks[t.id]).length;
    return { completed, total: allTasks.length };
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Your Journey</Text>
        <Text style={styles.subtitle}>Step-by-step guide to settling in the UK</Text>
      </View>

      {/* Phase Selector */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.phaseScroll}>
        {(Object.keys(phaseInfo) as Phase[]).map((phase) => {
          const info = phaseInfo[phase];
          const progress = getPhaseProgress(phase);
          const isSelected = selectedPhase === phase;
          
          return (
            <TouchableOpacity
              key={phase}
              style={[
                styles.phaseButton,
                isSelected && { backgroundColor: `${info.color}30`, borderColor: info.color },
              ]}
              onPress={() => setSelectedPhase(phase)}
            >
              <Ionicons name={info.icon} size={20} color={isSelected ? info.color : '#64748B'} />
              <Text style={[styles.phaseLabel, isSelected && { color: info.color }]}>
                {info.label}
              </Text>
              <Text style={styles.phaseProgress}>
                {progress.completed}/{progress.total}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Journey Steps */}
      <ScrollView style={styles.stepsScroll} showsVerticalScrollIndicator={false}>
        {phaseSteps.map((step, stepIndex) => {
          const isExpanded = expandedStep === step.id;
          const stepTasks = step.tasks;
          const completedCount = stepTasks.filter(t => completedTasks[t.id]).length;
          
          return (
            <View key={step.id} style={styles.stepCard}>
              <TouchableOpacity
                style={styles.stepHeader}
                onPress={() => setExpandedStep(isExpanded ? null : step.id)}
              >
                <View style={styles.stepNumber}>
                  <Text style={styles.stepNumberText}>{stepIndex + 1}</Text>
                </View>
                <View style={styles.stepInfo}>
                  <Text style={styles.stepTitle}>{step.title}</Text>
                  <Text style={styles.stepDesc}>{step.description}</Text>
                  <View style={styles.stepProgressBar}>
                    <View 
                      style={[
                        styles.stepProgressFill, 
                        { width: `${(completedCount / stepTasks.length) * 100}%` }
                      ]} 
                    />
                  </View>
                </View>
                <Ionicons 
                  name={isExpanded ? 'chevron-up' : 'chevron-down'} 
                  size={20} 
                  color="#64748B" 
                />
              </TouchableOpacity>

              {isExpanded && (
                <View style={styles.taskList}>
                  {stepTasks.map((task) => (
                    <TouchableOpacity
                      key={task.id}
                      style={styles.taskItem}
                      onPress={() => toggleTask(task.id)}
                    >
                      <View style={[
                        styles.taskCheckbox,
                        completedTasks[task.id] && styles.taskChecked,
                      ]}>
                        {completedTasks[task.id] && (
                          <Ionicons name="checkmark" size={14} color="#FFFFFF" />
                        )}
                      </View>
                      <View style={styles.taskContent}>
                        <View style={styles.taskTitleRow}>
                          <Text style={[
                            styles.taskTitle,
                            completedTasks[task.id] && styles.taskTitleDone,
                          ]}>
                            {task.title}
                          </Text>
                          {task.mandatory && (
                            <View style={styles.mandatoryBadge}>
                              <Text style={styles.mandatoryText}>Required</Text>
                            </View>
                          )}
                        </View>
                        <Text style={styles.taskDesc}>{task.description}</Text>
                        {(task.link || task.linkedSection) && (
                          <TouchableOpacity
                            style={styles.taskLink}
                            onPress={() => {
                              if (task.link) {
                                Linking.openURL(task.link);
                              } else if (task.linkedSection) {
                                router.push(`/guide/detail/${task.linkedSection}` as any);
                              }
                            }}
                          >
                            <Ionicons name="link" size={12} color="#3B82F6" />
                            <Text style={styles.taskLinkText}>
                              {task.link ? 'Open Link' : 'View Guide'}
                            </Text>
                          </TouchableOpacity>
                        )}
                      </View>
                    </TouchableOpacity>
                  ))}

                  {/* Tips Section */}
                  {step.tips && step.tips.length > 0 && (
                    <View style={styles.tipsSection}>
                      <Text style={styles.tipsTitle}>💡 Tips</Text>
                      {step.tips.map((tip, i) => (
                        <Text key={i} style={styles.tipText}>• {tip}</Text>
                      ))}
                    </View>
                  )}
                </View>
              )}
            </View>
          );
        })}
        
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
    paddingTop: 10,
    paddingBottom: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  subtitle: {
    fontSize: 14,
    color: '#94A3B8',
    marginTop: 4,
  },
  phaseScroll: {
    paddingHorizontal: 16,
    marginBottom: 16,
    maxHeight: 85,
  },
  phaseButton: {
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginRight: 10,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'transparent',
    minWidth: 100,
  },
  phaseLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#94A3B8',
    marginTop: 6,
  },
  phaseProgress: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 2,
  },
  stepsScroll: {
    flex: 1,
    paddingHorizontal: 16,
  },
  stepCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    marginBottom: 12,
    overflow: 'hidden',
  },
  stepHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 12,
  },
  stepNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#3B82F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepNumberText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  stepInfo: {
    flex: 1,
  },
  stepTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  stepDesc: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 2,
  },
  stepProgressBar: {
    height: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 2,
    marginTop: 8,
    overflow: 'hidden',
  },
  stepProgressFill: {
    height: '100%',
    backgroundColor: '#10B981',
    borderRadius: 2,
  },
  taskList: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  taskItem: {
    flexDirection: 'row',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
  },
  taskCheckbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#64748B',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    marginTop: 2,
  },
  taskChecked: {
    backgroundColor: '#10B981',
    borderColor: '#10B981',
  },
  taskContent: {
    flex: 1,
  },
  taskTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  taskTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#FFFFFF',
  },
  taskTitleDone: {
    textDecorationLine: 'line-through',
    color: '#64748B',
  },
  mandatoryBadge: {
    backgroundColor: 'rgba(239, 68, 68, 0.2)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  mandatoryText: {
    fontSize: 10,
    color: '#EF4444',
    fontWeight: '500',
  },
  taskDesc: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 4,
    lineHeight: 16,
  },
  taskLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 6,
  },
  taskLinkText: {
    fontSize: 12,
    color: '#3B82F6',
  },
  tipsSection: {
    marginTop: 12,
    padding: 12,
    backgroundColor: 'rgba(252, 211, 77, 0.1)',
    borderRadius: 8,
  },
  tipsTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#FCD34D',
    marginBottom: 8,
  },
  tipText: {
    fontSize: 12,
    color: '#94A3B8',
    marginBottom: 4,
    lineHeight: 16,
  },
  bottomPadding: {
    height: 30,
  },
});
