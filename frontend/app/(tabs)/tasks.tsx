import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Linking,
  Modal,
  ActivityIndicator,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { enrollmentTasks, EnrollmentTask } from '../../src/data/ukGuideData';
import { useAuth } from '../../src/context/AuthContext';

const API_URL = process.env.EXPO_PUBLIC_BACKEND_URL || '';

interface StoredDocument {
  id: string;
  taskId?: string;
  stepId?: string;
  filename: string;
  fileType: string;
  localUri: string;
  description?: string;
  cloudBackupUrl?: string;
  createdAt: string;
}

interface TaskProgress {
  [taskId: string]: {
    [stepId: string]: boolean;
  };
}

export default function TasksScreen() {
  const router = useRouter();
  const { user, token } = useAuth();
  const [selectedTask, setSelectedTask] = useState<EnrollmentTask | null>(null);
  const [taskProgress, setTaskProgress] = useState<TaskProgress>({});
  const [documents, setDocuments] = useState<StoredDocument[]>([]);
  const [loading, setLoading] = useState(false);
  const [showDocModal, setShowDocModal] = useState(false);
  const [currentStep, setCurrentStep] = useState<{ taskId: string; stepId: string } | null>(null);

  useEffect(() => {
    loadLocalData();
    if (user && token) {
      loadServerData();
    }
  }, [user, token]);

  const loadLocalData = async () => {
    try {
      const storedProgress = await AsyncStorage.getItem('task_progress');
      const storedDocs = await AsyncStorage.getItem('stored_documents');
      if (storedProgress) setTaskProgress(JSON.parse(storedProgress));
      if (storedDocs) setDocuments(JSON.parse(storedDocs));
    } catch (error) {
      console.error('Error loading local data:', error);
    }
  };

  const loadServerData = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/user/tasks`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.data.task_progress) {
        setTaskProgress(response.data.task_progress);
        await AsyncStorage.setItem('task_progress', JSON.stringify(response.data.task_progress));
      }
    } catch (error) {
      console.error('Error loading server data:', error);
    }
  };

  const saveProgress = async (taskId: string, stepId: string, completed: boolean) => {
    const newProgress = {
      ...taskProgress,
      [taskId]: {
        ...taskProgress[taskId],
        [stepId]: completed,
      },
    };
    setTaskProgress(newProgress);
    await AsyncStorage.setItem('task_progress', JSON.stringify(newProgress));

    if (user && token) {
      try {
        await axios.post(
          `${API_URL}/api/user/tasks`,
          { task_id: taskId, step_id: stepId, completed },
          { headers: { Authorization: `Bearer ${token}` } }
        );
      } catch (error) {
        console.error('Error syncing progress:', error);
      }
    }
  };

  const toggleStep = async (taskId: string, stepId: string) => {
    const currentStatus = taskProgress[taskId]?.[stepId] || false;
    await saveProgress(taskId, stepId, !currentStatus);
  };

  const isStepCompleted = (taskId: string, stepId: string) => {
    return taskProgress[taskId]?.[stepId] || false;
  };

  const getTaskProgress = (task: EnrollmentTask) => {
    const completed = task.steps.filter(step => isStepCompleted(task.id, step.id)).length;
    return { completed, total: task.steps.length };
  };

  const pickDocument = async (taskId: string, stepId: string) => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: '*/*',
        copyToCacheDirectory: true,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const file = result.assets[0];
        const docsDir = `${FileSystem.documentDirectory}uk_guide_docs/`;
        
        // Create directory if it doesn't exist
        const dirInfo = await FileSystem.getInfoAsync(docsDir);
        if (!dirInfo.exists) {
          await FileSystem.makeDirectoryAsync(docsDir, { intermediates: true });
        }

        // Copy file to documents directory
        const newUri = `${docsDir}${Date.now()}_${file.name}`;
        await FileSystem.copyAsync({ from: file.uri, to: newUri });

        const newDoc: StoredDocument = {
          id: Date.now().toString(),
          taskId,
          stepId,
          filename: file.name,
          fileType: file.mimeType || 'unknown',
          localUri: newUri,
          createdAt: new Date().toISOString(),
        };

        const updatedDocs = [...documents, newDoc];
        setDocuments(updatedDocs);
        await AsyncStorage.setItem('stored_documents', JSON.stringify(updatedDocs));

        // Save to server if logged in
        if (user && token) {
          try {
            await axios.post(
              `${API_URL}/api/user/documents`,
              {
                task_id: taskId,
                step_id: stepId,
                filename: file.name,
                file_type: file.mimeType || 'unknown',
              },
              { headers: { Authorization: `Bearer ${token}` } }
            );
          } catch (error) {
            console.error('Error saving document metadata:', error);
          }
        }

        Alert.alert('Success', 'Document saved successfully!');
        setShowDocModal(false);
      }
    } catch (error) {
      console.error('Error picking document:', error);
      Alert.alert('Error', 'Failed to save document');
    }
  };

  const shareDocument = async (doc: StoredDocument) => {
    try {
      const isAvailable = await Sharing.isAvailableAsync();
      if (isAvailable) {
        await Sharing.shareAsync(doc.localUri);
      } else {
        Alert.alert('Error', 'Sharing is not available on this device');
      }
    } catch (error) {
      console.error('Error sharing document:', error);
      Alert.alert('Error', 'Failed to share document');
    }
  };

  const deleteDocument = async (docId: string) => {
    Alert.alert(
      'Delete Document',
      'Are you sure you want to delete this document?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            const doc = documents.find(d => d.id === docId);
            if (doc) {
              try {
                await FileSystem.deleteAsync(doc.localUri, { idempotent: true });
              } catch (error) {
                console.error('Error deleting file:', error);
              }
            }
            const updatedDocs = documents.filter(d => d.id !== docId);
            setDocuments(updatedDocs);
            await AsyncStorage.setItem('stored_documents', JSON.stringify(updatedDocs));
          },
        },
      ]
    );
  };

  const getDocumentsForStep = (taskId: string, stepId: string) => {
    return documents.filter(d => d.taskId === taskId && d.stepId === stepId);
  };

  const openLink = (url: string) => {
    Linking.openURL(url).catch(() => {
      Alert.alert('Error', 'Could not open link');
    });
  };

  const getCategoryIcon = (category: string): any => {
    const icons: Record<string, string> = {
      transport: 'car',
      work: 'briefcase',
      healthcare: 'medical',
      banking: 'card',
    };
    return icons[category] || 'document';
  };

  const renderTaskList = () => (
    <>
      <View style={styles.header}>
        <Text style={styles.title}>Enrollment Tasks</Text>
        <Text style={styles.subtitle}>Step-by-step guides with tracking</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {enrollmentTasks.map(task => {
          const progress = getTaskProgress(task);
          const percentage = Math.round((progress.completed / progress.total) * 100);

          return (
            <TouchableOpacity
              key={task.id}
              style={styles.taskCard}
              onPress={() => setSelectedTask(task)}
            >
              <View style={styles.taskHeader}>
                <View style={styles.taskIconContainer}>
                  <Ionicons name={getCategoryIcon(task.category)} size={28} color="#3B82F6" />
                </View>
                <View style={styles.taskInfo}>
                  <Text style={styles.taskTitle}>{task.title}</Text>
                  <Text style={styles.taskMeta}>
                    {task.estimatedTime} • {task.cost}
                  </Text>
                </View>
                <View style={styles.taskProgress}>
                  <Text style={styles.progressText}>{percentage}%</Text>
                </View>
              </View>
              <Text style={styles.taskDescription} numberOfLines={2}>
                {task.description}
              </Text>
              <View style={styles.progressBarContainer}>
                <View style={[styles.progressBar, { width: `${percentage}%` }]} />
              </View>
              <Text style={styles.stepCount}>
                {progress.completed}/{progress.total} steps completed
              </Text>
            </TouchableOpacity>
          );
        })}

        {/* Documents Section */}
        <View style={styles.documentsSection}>
          <Text style={styles.sectionTitle}>Saved Documents</Text>
          <Text style={styles.sectionSubtitle}>All your documents stored locally on device</Text>
          
          {documents.length === 0 ? (
            <View style={styles.emptyDocuments}>
              <Ionicons name="folder-open-outline" size={48} color="#64748B" />
              <Text style={styles.emptyText}>No documents saved yet</Text>
              <Text style={styles.emptySubtext}>Documents will appear here as you complete tasks</Text>
            </View>
          ) : (
            documents.map(doc => (
              <View key={doc.id} style={styles.documentCard}>
                <View style={styles.documentIcon}>
                  <Ionicons name="document" size={24} color="#3B82F6" />
                </View>
                <View style={styles.documentInfo}>
                  <Text style={styles.documentName} numberOfLines={1}>{doc.filename}</Text>
                  <Text style={styles.documentMeta}>
                    {new Date(doc.createdAt).toLocaleDateString()}
                  </Text>
                </View>
                <TouchableOpacity
                  style={styles.documentAction}
                  onPress={() => shareDocument(doc)}
                >
                  <Ionicons name="share-outline" size={22} color="#3B82F6" />
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.documentAction}
                  onPress={() => deleteDocument(doc.id)}
                >
                  <Ionicons name="trash-outline" size={22} color="#EF4444" />
                </TouchableOpacity>
              </View>
            ))
          )}
        </View>

        <View style={styles.bottomPadding} />
      </ScrollView>
    </>
  );

  const renderTaskDetail = () => {
    if (!selectedTask) return null;
    const progress = getTaskProgress(selectedTask);

    return (
      <>
        <View style={styles.detailHeader}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => setSelectedTask(null)}
          >
            <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.detailTitle}>{selectedTask.title}</Text>
        </View>

        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {/* Task Overview */}
          <View style={styles.taskOverview}>
            <View style={styles.overviewRow}>
              <Ionicons name="time-outline" size={20} color="#94A3B8" />
              <Text style={styles.overviewText}>{selectedTask.estimatedTime}</Text>
            </View>
            <View style={styles.overviewRow}>
              <Ionicons name="cash-outline" size={20} color="#94A3B8" />
              <Text style={styles.overviewText}>{selectedTask.cost}</Text>
            </View>
            <View style={styles.overviewRow}>
              <Ionicons name="checkmark-circle-outline" size={20} color="#10B981" />
              <Text style={styles.overviewText}>
                {progress.completed}/{progress.total} steps done
              </Text>
            </View>
          </View>

          {/* Steps */}
          <Text style={styles.stepsTitle}>Steps</Text>
          {selectedTask.steps.map((step, index) => {
            const isCompleted = isStepCompleted(selectedTask.id, step.id);
            const stepDocs = getDocumentsForStep(selectedTask.id, step.id);

            return (
              <View key={step.id} style={styles.stepCard}>
                <View style={styles.stepHeader}>
                  <TouchableOpacity
                    style={[
                      styles.stepCheckbox,
                      isCompleted && styles.stepCheckboxCompleted,
                    ]}
                    onPress={() => toggleStep(selectedTask.id, step.id)}
                  >
                    {isCompleted && (
                      <Ionicons name="checkmark" size={16} color="#FFFFFF" />
                    )}
                  </TouchableOpacity>
                  <View style={styles.stepContent}>
                    <Text style={styles.stepNumber}>Step {index + 1}</Text>
                    <Text style={[
                      styles.stepTitle,
                      isCompleted && styles.stepTitleCompleted,
                    ]}>
                      {step.title}
                    </Text>
                  </View>
                </View>
                <Text style={styles.stepDescription}>{step.description}</Text>

                {/* Step Actions */}
                <View style={styles.stepActions}>
                  {step.link && (
                    <TouchableOpacity
                      style={styles.stepActionButton}
                      onPress={() => openLink(step.link!)}
                    >
                      <Ionicons name="open-outline" size={18} color="#3B82F6" />
                      <Text style={styles.stepActionText}>Open Link</Text>
                    </TouchableOpacity>
                  )}
                  {step.documentRequired && (
                    <TouchableOpacity
                      style={styles.stepActionButton}
                      onPress={() => {
                        setCurrentStep({ taskId: selectedTask.id, stepId: step.id });
                        setShowDocModal(true);
                      }}
                    >
                      <Ionicons name="attach" size={18} color="#10B981" />
                      <Text style={[styles.stepActionText, { color: '#10B981' }]}>
                        {step.documentRequired}
                      </Text>
                    </TouchableOpacity>
                  )}
                </View>

                {/* Step Documents */}
                {stepDocs.length > 0 && (
                  <View style={styles.stepDocuments}>
                    {stepDocs.map(doc => (
                      <View key={doc.id} style={styles.stepDocItem}>
                        <Ionicons name="document-attach" size={16} color="#10B981" />
                        <Text style={styles.stepDocName} numberOfLines={1}>
                          {doc.filename}
                        </Text>
                        <TouchableOpacity onPress={() => shareDocument(doc)}>
                          <Ionicons name="share" size={16} color="#3B82F6" />
                        </TouchableOpacity>
                      </View>
                    ))}
                  </View>
                )}
              </View>
            );
          })}

          <View style={styles.bottomPadding} />
        </ScrollView>

        {/* Document Picker Modal */}
        <Modal
          visible={showDocModal}
          transparent
          animationType="slide"
          onRequestClose={() => setShowDocModal(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Save Document</Text>
              <Text style={styles.modalSubtitle}>
                Document will be stored locally on your device
              </Text>

              <TouchableOpacity
                style={styles.modalButton}
                onPress={() => currentStep && pickDocument(currentStep.taskId, currentStep.stepId)}
              >
                <Ionicons name="folder-open" size={24} color="#3B82F6" />
                <Text style={styles.modalButtonText}>Choose from Files</Text>
              </TouchableOpacity>

              <View style={styles.modalInfo}>
                <Ionicons name="information-circle" size={20} color="#64748B" />
                <Text style={styles.modalInfoText}>
                  Files are stored locally. You can connect cloud backup in Settings.
                </Text>
              </View>

              <TouchableOpacity
                style={styles.modalCancel}
                onPress={() => setShowDocModal(false)}
              >
                <Text style={styles.modalCancelText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {selectedTask ? renderTaskDetail() : renderTaskList()}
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
  scrollView: {
    flex: 1,
    paddingHorizontal: 20,
  },
  taskCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  taskHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  taskIconContainer: {
    width: 52,
    height: 52,
    borderRadius: 14,
    backgroundColor: 'rgba(59, 130, 246, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  taskInfo: {
    flex: 1,
    marginLeft: 12,
  },
  taskTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  taskMeta: {
    fontSize: 13,
    color: '#94A3B8',
    marginTop: 2,
  },
  taskProgress: {
    backgroundColor: 'rgba(16, 185, 129, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  progressText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#10B981',
  },
  taskDescription: {
    fontSize: 14,
    color: '#94A3B8',
    lineHeight: 20,
    marginBottom: 12,
  },
  progressBarContainer: {
    height: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#10B981',
    borderRadius: 3,
  },
  stepCount: {
    fontSize: 12,
    color: '#64748B',
  },
  documentsSection: {
    marginTop: 24,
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
    marginBottom: 16,
  },
  emptyDocuments: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#FFFFFF',
    marginTop: 12,
  },
  emptySubtext: {
    fontSize: 13,
    color: '#94A3B8',
    marginTop: 4,
    textAlign: 'center',
  },
  documentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
  },
  documentIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: 'rgba(59, 130, 246, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  documentInfo: {
    flex: 1,
    marginLeft: 12,
  },
  documentName: {
    fontSize: 15,
    fontWeight: '500',
    color: '#FFFFFF',
  },
  documentMeta: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  documentAction: {
    padding: 8,
  },
  bottomPadding: {
    height: 20,
  },
  // Detail View Styles
  detailHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 16,
  },
  backButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
  },
  detailTitle: {
    flex: 1,
    fontSize: 20,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  taskOverview: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
  },
  overviewRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  overviewText: {
    fontSize: 15,
    color: '#E2E8F0',
    marginLeft: 10,
  },
  stepsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 16,
  },
  stepCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
  },
  stepHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  stepCheckbox: {
    width: 28,
    height: 28,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#64748B',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  stepCheckboxCompleted: {
    backgroundColor: '#10B981',
    borderColor: '#10B981',
  },
  stepContent: {
    flex: 1,
  },
  stepNumber: {
    fontSize: 12,
    color: '#64748B',
    marginBottom: 2,
  },
  stepTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  stepTitleCompleted: {
    color: '#94A3B8',
    textDecorationLine: 'line-through',
  },
  stepDescription: {
    fontSize: 14,
    color: '#94A3B8',
    lineHeight: 20,
    marginLeft: 40,
    marginBottom: 12,
  },
  stepActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginLeft: 40,
    gap: 8,
  },
  stepActionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    gap: 6,
  },
  stepActionText: {
    fontSize: 13,
    color: '#3B82F6',
    fontWeight: '500',
  },
  stepDocuments: {
    marginTop: 12,
    marginLeft: 40,
  },
  stepDocItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    marginBottom: 4,
    gap: 6,
  },
  stepDocName: {
    flex: 1,
    fontSize: 12,
    color: '#10B981',
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#1a2744',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  modalSubtitle: {
    fontSize: 14,
    color: '#94A3B8',
    marginBottom: 24,
  },
  modalButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(59, 130, 246, 0.15)',
    paddingVertical: 16,
    borderRadius: 12,
    gap: 10,
    marginBottom: 16,
  },
  modalButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#3B82F6',
  },
  modalInfo: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 12,
    borderRadius: 10,
    gap: 10,
    marginBottom: 16,
  },
  modalInfoText: {
    flex: 1,
    fontSize: 13,
    color: '#94A3B8',
    lineHeight: 18,
  },
  modalCancel: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  modalCancelText: {
    fontSize: 16,
    color: '#64748B',
  },
});
