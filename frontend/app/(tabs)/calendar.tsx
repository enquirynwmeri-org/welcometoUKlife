import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
  Alert,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';

// Configure notifications
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

interface Appointment {
  id: string;
  title: string;
  date: string;
  time: string;
  location?: string;
  notes?: string;
  category: string;
  reminder: boolean;
  notificationId?: string;
}

const categories = [
  { id: 'visa', name: 'Visa/Immigration', icon: 'document-text', color: '#3B82F6' },
  { id: 'medical', name: 'Medical/GP', icon: 'medical', color: '#EF4444' },
  { id: 'work', name: 'Work/Interview', icon: 'briefcase', color: '#8B5CF6' },
  { id: 'housing', name: 'Housing/Viewing', icon: 'home', color: '#10B981' },
  { id: 'education', name: 'Education/Uni', icon: 'school', color: '#F59E0B' },
  { id: 'bank', name: 'Bank/Finance', icon: 'card', color: '#EC4899' },
  { id: 'other', name: 'Other', icon: 'calendar', color: '#64748B' },
];

export default function CalendarScreen() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingAppointment, setEditingAppointment] = useState<Appointment | null>(null);
  const [form, setForm] = useState<Partial<Appointment>>({
    title: '',
    date: '',
    time: '',
    location: '',
    notes: '',
    category: 'other',
    reminder: true,
  });

  useEffect(() => {
    loadAppointments();
    requestNotificationPermissions();
  }, []);

  const requestNotificationPermissions = async () => {
    const { status } = await Notifications.requestPermissionsAsync();
    if (status !== 'granted') {
      console.log('Notification permission not granted');
    }
  };

  const loadAppointments = async () => {
    try {
      const stored = await AsyncStorage.getItem('user_appointments');
      if (stored) {
        setAppointments(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Error loading appointments:', error);
    }
  };

  const saveAppointments = async (appts: Appointment[]) => {
    try {
      await AsyncStorage.setItem('user_appointments', JSON.stringify(appts));
      setAppointments(appts);
    } catch (error) {
      console.error('Error saving appointments:', error);
    }
  };

  const scheduleNotification = async (appointment: Appointment): Promise<string | undefined> => {
    if (!appointment.reminder) return undefined;

    try {
      const [year, month, day] = appointment.date.split('-').map(Number);
      const [hours, minutes] = appointment.time.split(':').map(Number);
      
      const appointmentDate = new Date(year, month - 1, day, hours, minutes);
      const reminderDate = new Date(appointmentDate.getTime() - 24 * 60 * 60 * 1000); // 1 day before
      
      if (reminderDate > new Date()) {
        const notificationId = await Notifications.scheduleNotificationAsync({
          content: {
            title: `Reminder: ${appointment.title}`,
            body: `Tomorrow at ${appointment.time}${appointment.location ? ` - ${appointment.location}` : ''}`,
            data: { appointmentId: appointment.id },
          },
          trigger: { date: reminderDate },
        });
        return notificationId;
      }
    } catch (error) {
      console.error('Error scheduling notification:', error);
    }
    return undefined;
  };

  const cancelNotification = async (notificationId?: string) => {
    if (notificationId) {
      await Notifications.cancelScheduledNotificationAsync(notificationId);
    }
  };

  const openAddModal = () => {
    setEditingAppointment(null);
    setForm({
      title: '',
      date: '',
      time: '',
      location: '',
      notes: '',
      category: 'other',
      reminder: true,
    });
    setShowAddModal(true);
  };

  const openEditModal = (appointment: Appointment) => {
    setEditingAppointment(appointment);
    setForm({ ...appointment });
    setShowAddModal(true);
  };

  const saveAppointment = async () => {
    if (!form.title || !form.date || !form.time) {
      Alert.alert('Error', 'Please fill in Title, Date, and Time');
      return;
    }

    // Validate date format
    if (!/^\d{4}-\d{2}-\d{2}$/.test(form.date || '')) {
      Alert.alert('Error', 'Date format should be YYYY-MM-DD');
      return;
    }

    // Validate time format
    if (!/^\d{2}:\d{2}$/.test(form.time || '')) {
      Alert.alert('Error', 'Time format should be HH:MM');
      return;
    }

    let updatedAppointments: Appointment[];
    
    if (editingAppointment) {
      // Cancel old notification
      await cancelNotification(editingAppointment.notificationId);
      
      const newAppt: Appointment = {
        ...editingAppointment,
        ...form as Appointment,
      };
      newAppt.notificationId = await scheduleNotification(newAppt);
      
      updatedAppointments = appointments.map(a => 
        a.id === editingAppointment.id ? newAppt : a
      );
    } else {
      const newAppt: Appointment = {
        id: Date.now().toString(),
        ...form as Appointment,
      };
      newAppt.notificationId = await scheduleNotification(newAppt);
      updatedAppointments = [...appointments, newAppt];
    }

    await saveAppointments(updatedAppointments);
    setShowAddModal(false);
    Alert.alert('Success', form.reminder ? 'Appointment saved with reminder!' : 'Appointment saved!');
  };

  const deleteAppointment = async (id: string) => {
    Alert.alert(
      'Delete Appointment',
      'Are you sure you want to delete this appointment?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            const appointment = appointments.find(a => a.id === id);
            if (appointment?.notificationId) {
              await cancelNotification(appointment.notificationId);
            }
            const updated = appointments.filter(a => a.id !== id);
            await saveAppointments(updated);
          },
        },
      ]
    );
  };

  const getCategoryInfo = (categoryId: string) => {
    return categories.find(c => c.id === categoryId) || categories[categories.length - 1];
  };

  const sortedAppointments = [...appointments].sort((a, b) => {
    const dateA = new Date(`${a.date}T${a.time}`);
    const dateB = new Date(`${b.date}T${b.time}`);
    return dateA.getTime() - dateB.getTime();
  });

  const upcomingAppointments = sortedAppointments.filter(a => {
    const apptDate = new Date(`${a.date}T${a.time}`);
    return apptDate >= new Date();
  });

  const pastAppointments = sortedAppointments.filter(a => {
    const apptDate = new Date(`${a.date}T${a.time}`);
    return apptDate < new Date();
  });

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>My Calendar</Text>
        <TouchableOpacity style={styles.addBtn} onPress={openAddModal}>
          <Ionicons name="add" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {/* Summary */}
      <View style={styles.summary}>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryNumber}>{upcomingAppointments.length}</Text>
          <Text style={styles.summaryLabel}>Upcoming</Text>
        </View>
        <View style={styles.summaryDivider} />
        <View style={styles.summaryItem}>
          <Text style={styles.summaryNumber}>{pastAppointments.length}</Text>
          <Text style={styles.summaryLabel}>Past</Text>
        </View>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Upcoming Appointments */}
        {upcomingAppointments.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Upcoming</Text>
            {upcomingAppointments.map(appointment => {
              const category = getCategoryInfo(appointment.category);
              return (
                <TouchableOpacity
                  key={appointment.id}
                  style={styles.appointmentCard}
                  onPress={() => openEditModal(appointment)}
                >
                  <View style={[styles.categoryIcon, { backgroundColor: `${category.color}20` }]}>
                    <Ionicons name={category.icon as any} size={20} color={category.color} />
                  </View>
                  <View style={styles.appointmentInfo}>
                    <Text style={styles.appointmentTitle}>{appointment.title}</Text>
                    <Text style={styles.appointmentDate}>
                      {formatDate(appointment.date)} at {appointment.time}
                    </Text>
                    {appointment.location && (
                      <View style={styles.locationRow}>
                        <Ionicons name="location" size={12} color="#64748B" />
                        <Text style={styles.appointmentLocation}>{appointment.location}</Text>
                      </View>
                    )}
                  </View>
                  <View style={styles.appointmentActions}>
                    {appointment.reminder && (
                      <Ionicons name="notifications" size={16} color="#F59E0B" />
                    )}
                    <TouchableOpacity onPress={() => deleteAppointment(appointment.id)}>
                      <Ionicons name="trash-outline" size={18} color="#EF4444" />
                    </TouchableOpacity>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        )}

        {/* Past Appointments */}
        {pastAppointments.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Past</Text>
            {pastAppointments.slice(0, 5).map(appointment => {
              const category = getCategoryInfo(appointment.category);
              return (
                <View key={appointment.id} style={[styles.appointmentCard, styles.pastCard]}>
                  <View style={[styles.categoryIcon, { backgroundColor: `${category.color}10` }]}>
                    <Ionicons name={category.icon as any} size={20} color={`${category.color}80`} />
                  </View>
                  <View style={styles.appointmentInfo}>
                    <Text style={[styles.appointmentTitle, styles.pastText]}>{appointment.title}</Text>
                    <Text style={[styles.appointmentDate, styles.pastText]}>
                      {formatDate(appointment.date)} at {appointment.time}
                    </Text>
                  </View>
                  <TouchableOpacity onPress={() => deleteAppointment(appointment.id)}>
                    <Ionicons name="trash-outline" size={18} color="#64748B" />
                  </TouchableOpacity>
                </View>
              );
            })}
          </View>
        )}

        {appointments.length === 0 && (
          <View style={styles.emptyState}>
            <Ionicons name="calendar-outline" size={64} color="#64748B" />
            <Text style={styles.emptyTitle}>No appointments yet</Text>
            <Text style={styles.emptySubtitle}>Add your first appointment to get reminders</Text>
            <TouchableOpacity style={styles.emptyBtn} onPress={openAddModal}>
              <Ionicons name="add" size={20} color="#FFFFFF" />
              <Text style={styles.emptyBtnText}>Add Appointment</Text>
            </TouchableOpacity>
          </View>
        )}

        <View style={styles.bottomPadding} />
      </ScrollView>

      {/* Add/Edit Modal */}
      <Modal visible={showAddModal} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <ScrollView showsVerticalScrollIndicator={false}>
              <Text style={styles.modalTitle}>
                {editingAppointment ? 'Edit Appointment' : 'New Appointment'}
              </Text>

              <Text style={styles.inputLabel}>Title *</Text>
              <TextInput
                style={styles.input}
                value={form.title}
                onChangeText={(text) => setForm({ ...form, title: text })}
                placeholder="GP Appointment, Visa Interview..."
                placeholderTextColor="#64748B"
              />

              <Text style={styles.inputLabel}>Date * (YYYY-MM-DD)</Text>
              <TextInput
                style={styles.input}
                value={form.date}
                onChangeText={(text) => setForm({ ...form, date: text })}
                placeholder="2025-01-15"
                placeholderTextColor="#64748B"
              />

              <Text style={styles.inputLabel}>Time * (HH:MM)</Text>
              <TextInput
                style={styles.input}
                value={form.time}
                onChangeText={(text) => setForm({ ...form, time: text })}
                placeholder="09:30"
                placeholderTextColor="#64748B"
              />

              <Text style={styles.inputLabel}>Location</Text>
              <TextInput
                style={styles.input}
                value={form.location}
                onChangeText={(text) => setForm({ ...form, location: text })}
                placeholder="Address or meeting link"
                placeholderTextColor="#64748B"
              />

              <Text style={styles.inputLabel}>Category</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
                {categories.map(cat => (
                  <TouchableOpacity
                    key={cat.id}
                    style={[
                      styles.categoryChip,
                      form.category === cat.id && { backgroundColor: `${cat.color}30`, borderColor: cat.color },
                    ]}
                    onPress={() => setForm({ ...form, category: cat.id })}
                  >
                    <Ionicons name={cat.icon as any} size={16} color={form.category === cat.id ? cat.color : '#64748B'} />
                    <Text style={[styles.categoryChipText, form.category === cat.id && { color: cat.color }]}>
                      {cat.name}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>

              <Text style={styles.inputLabel}>Notes</Text>
              <TextInput
                style={[styles.input, styles.notesInput]}
                value={form.notes}
                onChangeText={(text) => setForm({ ...form, notes: text })}
                placeholder="Additional notes..."
                placeholderTextColor="#64748B"
                multiline
              />

              <TouchableOpacity
                style={styles.reminderToggle}
                onPress={() => setForm({ ...form, reminder: !form.reminder })}
              >
                <View style={[styles.reminderCheckbox, form.reminder && styles.reminderChecked]}>
                  {form.reminder && <Ionicons name="checkmark" size={16} color="#FFFFFF" />}
                </View>
                <View style={styles.reminderInfo}>
                  <Text style={styles.reminderTitle}>Enable Reminder</Text>
                  <Text style={styles.reminderSubtitle}>Get notified 1 day before</Text>
                </View>
                <Ionicons name="notifications" size={20} color={form.reminder ? '#F59E0B' : '#64748B'} />
              </TouchableOpacity>
            </ScrollView>

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.cancelBtn}
                onPress={() => setShowAddModal(false)}
              >
                <Text style={styles.cancelBtnText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveBtn} onPress={saveAppointment}>
                <Text style={styles.saveBtnText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
    paddingTop: 10,
    paddingBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  addBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#3B82F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  summary: {
    flexDirection: 'row',
    marginHorizontal: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  summaryItem: {
    flex: 1,
    alignItems: 'center',
  },
  summaryDivider: {
    width: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  summaryNumber: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  summaryLabel: {
    fontSize: 13,
    color: '#94A3B8',
    marginTop: 4,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#94A3B8',
    marginBottom: 12,
  },
  appointmentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    gap: 12,
  },
  pastCard: {
    opacity: 0.6,
  },
  categoryIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  appointmentInfo: {
    flex: 1,
  },
  appointmentTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  appointmentDate: {
    fontSize: 13,
    color: '#94A3B8',
    marginTop: 2,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  appointmentLocation: {
    fontSize: 12,
    color: '#64748B',
  },
  appointmentActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  pastText: {
    color: '#64748B',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
    marginTop: 16,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 4,
  },
  emptyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#3B82F6',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    marginTop: 20,
    gap: 8,
  },
  emptyBtnText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  bottomPadding: {
    height: 30,
  },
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
    maxHeight: '85%',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: '500',
    color: '#94A3B8',
    marginTop: 12,
    marginBottom: 6,
  },
  input: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 10,
    padding: 14,
    fontSize: 15,
    color: '#FFFFFF',
  },
  notesInput: {
    height: 80,
    textAlignVertical: 'top',
  },
  categoryScroll: {
    marginVertical: 8,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    marginRight: 8,
    borderWidth: 1,
    borderColor: 'transparent',
    gap: 6,
  },
  categoryChipText: {
    fontSize: 12,
    color: '#94A3B8',
  },
  reminderToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 14,
    marginTop: 16,
    gap: 12,
  },
  reminderCheckbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#64748B',
    justifyContent: 'center',
    alignItems: 'center',
  },
  reminderChecked: {
    backgroundColor: '#10B981',
    borderColor: '#10B981',
  },
  reminderInfo: {
    flex: 1,
  },
  reminderTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#FFFFFF',
  },
  reminderSubtitle: {
    fontSize: 12,
    color: '#64748B',
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 20,
  },
  cancelBtn: {
    flex: 1,
    padding: 14,
    borderRadius: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
  },
  cancelBtnText: {
    fontSize: 15,
    color: '#94A3B8',
    fontWeight: '500',
  },
  saveBtn: {
    flex: 1,
    padding: 14,
    borderRadius: 10,
    backgroundColor: '#3B82F6',
    alignItems: 'center',
  },
  saveBtnText: {
    fontSize: 15,
    color: '#FFFFFF',
    fontWeight: '600',
  },
});
