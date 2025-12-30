import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  TextInput,
  Modal,
  Platform,
  Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAuth } from '../../src/context/AuthContext';
import { checklistItems, addressLabels } from '../../src/data/ukGuideData';

type Region = 'england' | 'scotland' | 'wales' | 'ni';

interface SavedAddress {
  id: string;
  label: string;
  addressLine1: string;
  addressLine2?: string;
  town: string;
  postcode: string;
}

interface UserProfile {
  region: Region;
  visaExpiryDate?: string;
  visaType?: string;
  arrivalDate?: string;
  hasChildren?: boolean;
  addresses?: SavedAddress[];
}

export default function ProfileScreen() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const [userProfile, setUserProfile] = useState<UserProfile>({ region: 'england', addresses: [] });
  const [showEditModal, setShowEditModal] = useState(false);
  const [editField, setEditField] = useState<string>('');
  const [editValue, setEditValue] = useState<string>('');
  
  // Address modal states
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [editingAddress, setEditingAddress] = useState<SavedAddress | null>(null);
  const [addressForm, setAddressForm] = useState<SavedAddress>({
    id: '',
    label: 'Home',
    addressLine1: '',
    addressLine2: '',
    town: '',
    postcode: '',
  });
  useEffect(() => {
    loadUserProfile();
  }, []);

  const loadUserProfile = async () => {
    try {
      const stored = await AsyncStorage.getItem('user_profile');
      if (stored) {
        setUserProfile(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Error loading profile:', error);
    }
  };

  const saveUserProfile = async (profile: UserProfile) => {
    try {
      await AsyncStorage.setItem('user_profile', JSON.stringify(profile));
      setUserProfile(profile);
    } catch (error) {
      console.error('Error saving profile:', error);
    }
  };

  // Address management functions
  const openAddAddress = () => {
    setEditingAddress(null);
    setAddressForm({
      id: Date.now().toString(),
      label: 'Home',
      addressLine1: '',
      addressLine2: '',
      town: '',
      postcode: '',
    });
    setShowAddressModal(true);
  };

  const openEditAddress = (address: SavedAddress) => {
    setEditingAddress(address);
    setAddressForm({ ...address });
    setShowAddressModal(true);
  };

  const saveAddress = async () => {
    if (!addressForm.addressLine1 || !addressForm.town || !addressForm.postcode) {
      Alert.alert('Error', 'Please fill in Address, Town and Postcode');
      return;
    }

    const addresses = userProfile.addresses || [];
    let updatedAddresses: SavedAddress[];

    if (editingAddress) {
      updatedAddresses = addresses.map(addr => 
        addr.id === editingAddress.id ? addressForm : addr
      );
    } else {
      updatedAddresses = [...addresses, addressForm];
    }

    const updatedProfile = { ...userProfile, addresses: updatedAddresses };
    await saveUserProfile(updatedProfile);
    setShowAddressModal(false);
  };

  const deleteAddress = (addressId: string) => {
    Alert.alert(
      'Delete Address',
      'Are you sure you want to delete this address?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            const updatedAddresses = (userProfile.addresses || []).filter(
              addr => addr.id !== addressId
            );
            const updatedProfile = { ...userProfile, addresses: updatedAddresses };
            await saveUserProfile(updatedProfile);
          },
        },
      ]
    );
  };

  const getGoogleMapsUrl = (address: SavedAddress) => {
    const fullAddress = [
      address.addressLine1,
      address.addressLine2,
      address.town,
      address.postcode,
      'UK'
    ].filter(Boolean).join(', ');
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`;
  };

  const getAddressIcon = (label: string): string => {
    const icons: Record<string, string> = {
      'Home': 'home',
      'Work': 'briefcase',
      'University': 'school',
      'GP Surgery': 'medical',
      'Hospital': 'fitness',
      'School': 'book',
      'Gym': 'barbell',
      'Supermarket': 'cart',
      'Other': 'location',
    };
    return icons[label] || 'location';
  };

  const getAddressColor = (label: string): string => {
    const colors: Record<string, string> = {
      'Home': '#3B82F6',
      'Work': '#8B5CF6',
      'University': '#F59E0B',
      'GP Surgery': '#EF4444',
      'Hospital': '#DC2626',
      'School': '#10B981',
      'Gym': '#EC4899',
      'Supermarket': '#06B6D4',
      'Other': '#64748B',
    };
    return colors[label] || '#64748B';
  };

  const handleLogout = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: async () => {
            await logout();
            router.replace('/');
          },
        },
      ]
    );
  };

  const getProgress = () => {
    if (!user?.checklist_progress) return 0;
    const completed = Object.values(user.checklist_progress).filter(Boolean).length;
    return Math.round((completed / checklistItems.length) * 100);
  };

  const getVisaCountdown = () => {
    if (!userProfile.visaExpiryDate) return null;
    const expiry = new Date(userProfile.visaExpiryDate);
    const today = new Date();
    const diffTime = expiry.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getDaysInUK = () => {
    if (!userProfile.arrivalDate) return null;
    const arrival = new Date(userProfile.arrivalDate);
    const today = new Date();
    const diffTime = today.getTime() - arrival.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return 'Not set';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  const openEditModal = (field: string, currentValue: string) => {
    setEditField(field);
    setEditValue(currentValue || '');
    setShowEditModal(true);
  };

  const saveEdit = () => {
    const updatedProfile = { ...userProfile };
    
    if (editField === 'visaExpiryDate' || editField === 'arrivalDate') {
      // Validate date format (YYYY-MM-DD)
      const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
      if (editValue && !dateRegex.test(editValue)) {
        Alert.alert('Invalid Date', 'Please enter date in YYYY-MM-DD format');
        return;
      }
      (updatedProfile as any)[editField] = editValue || undefined;
    } else if (editField === 'visaType') {
      updatedProfile.visaType = editValue || undefined;
    }
    
    saveUserProfile(updatedProfile);
    setShowEditModal(false);
  };

  const regionInfo: Record<Region, { name: string; flag: string }> = {
    england: { name: 'England', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' },
    scotland: { name: 'Scotland', flag: '🏴󠁧󠁢󠁳󠁣󠁴󠁿' },
    wales: { name: 'Wales', flag: '🏴󠁧󠁢󠁷󠁬󠁳󠁿' },
    ni: { name: 'Northern Ireland', flag: '🇬🇧' },
  };

  const visaCountdown = getVisaCountdown();
  const daysInUK = getDaysInUK();

  if (!user) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <View style={styles.header}>
          <Text style={styles.title}>Profile</Text>
        </View>

        <ScrollView style={styles.scrollView}>
          <View style={styles.guestContainer}>
            <View style={styles.guestIconContainer}>
              <Ionicons name="person-outline" size={64} color="#64748B" />
            </View>
            <Text style={styles.guestTitle}>Welcome, Guest!</Text>
            <Text style={styles.guestSubtitle}>
              Sign in to save your progress, track your visa, and personalize your experience
            </Text>

            <TouchableOpacity
              style={styles.signInButton}
              onPress={() => router.push('/(auth)/login')}
            >
              <Text style={styles.signInButtonText}>Sign In</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.createAccountButton}
              onPress={() => router.push('/(auth)/register')}
            >
              <Text style={styles.createAccountButtonText}>Create Account</Text>
            </TouchableOpacity>
          </View>

          {/* Still allow profile settings for guests */}
          <View style={styles.settingsSection}>
            <Text style={styles.sectionTitle}>Your Settings</Text>
            <TouchableOpacity
              style={styles.settingItem}
              onPress={() => openEditModal('visaExpiryDate', userProfile.visaExpiryDate || '')}
            >
              <View style={styles.settingIcon}>
                <Ionicons name="document-text" size={20} color="#3B82F6" />
              </View>
              <View style={styles.settingContent}>
                <Text style={styles.settingLabel}>Visa Expiry Date</Text>
                <Text style={styles.settingValue}>{formatDate(userProfile.visaExpiryDate)}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#64748B" />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.settingItem}
              onPress={() => openEditModal('arrivalDate', userProfile.arrivalDate || '')}
            >
              <View style={styles.settingIcon}>
                <Ionicons name="airplane" size={20} color="#10B981" />
              </View>
              <View style={styles.settingContent}>
                <Text style={styles.settingLabel}>Arrival Date in UK</Text>
                <Text style={styles.settingValue}>{formatDate(userProfile.arrivalDate)}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#64748B" />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.settingItem}
              onPress={() => openEditModal('visaType', userProfile.visaType || '')}
            >
              <View style={styles.settingIcon}>
                <Ionicons name="card" size={20} color="#8B5CF6" />
              </View>
              <View style={styles.settingContent}>
                <Text style={styles.settingLabel}>Visa Type</Text>
                <Text style={styles.settingValue}>{userProfile.visaType || 'Not set'}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#64748B" />
            </TouchableOpacity>
          </View>

          {/* My Addresses Section */}
          <View style={styles.settingsSection}>
            <View style={styles.addressHeader}>
              <View>
                <Text style={styles.sectionTitle}>My Addresses</Text>
                <Text style={styles.sectionSubtitle}>Save important locations with Google Maps</Text>
              </View>
              <TouchableOpacity style={styles.addAddressBtn} onPress={openAddAddress}>
                <Ionicons name="add" size={20} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
            
            {(!userProfile.addresses || userProfile.addresses.length === 0) ? (
              <TouchableOpacity style={styles.emptyAddressCard} onPress={openAddAddress}>
                <Ionicons name="location-outline" size={32} color="#64748B" />
                <Text style={styles.emptyAddressText}>Add your first address</Text>
                <Text style={styles.emptyAddressSubtext}>Home, Work, University, GP, etc.</Text>
              </TouchableOpacity>
            ) : (
              userProfile.addresses.map((address) => (
                <View key={address.id} style={styles.addressCard}>
                  <View style={styles.addressCardHeader}>
                    <View style={[styles.addressIcon, { backgroundColor: `${getAddressColor(address.label)}20` }]}>
                      <Ionicons name={getAddressIcon(address.label) as any} size={20} color={getAddressColor(address.label)} />
                    </View>
                    <View style={styles.addressInfo}>
                      <Text style={styles.addressLabel}>{address.label}</Text>
                      <Text style={styles.addressText} numberOfLines={1}>{address.addressLine1}</Text>
                      {address.addressLine2 && (
                        <Text style={styles.addressText} numberOfLines={1}>{address.addressLine2}</Text>
                      )}
                      <Text style={styles.addressText}>{address.town}, {address.postcode}</Text>
                    </View>
                  </View>
                  <View style={styles.addressActions}>
                    <TouchableOpacity 
                      style={styles.addressActionBtn}
                      onPress={() => Linking.openURL(getGoogleMapsUrl(address))}
                    >
                      <Ionicons name="map" size={18} color="#3B82F6" />
                      <Text style={styles.addressActionText}>Maps</Text>
                    </TouchableOpacity>
                    <TouchableOpacity 
                      style={styles.addressActionBtn}
                      onPress={() => openEditAddress(address)}
                    >
                      <Ionicons name="pencil" size={18} color="#F59E0B" />
                      <Text style={[styles.addressActionText, { color: '#F59E0B' }]}>Edit</Text>
                    </TouchableOpacity>
                    <TouchableOpacity 
                      style={styles.addressActionBtn}
                      onPress={() => deleteAddress(address.id)}
                    >
                      <Ionicons name="trash" size={18} color="#EF4444" />
                      <Text style={[styles.addressActionText, { color: '#EF4444' }]}>Delete</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ))
            )}

            {/* Postcode format help */}
            <View style={styles.postcodeHelp}>
              <Ionicons name="information-circle" size={16} color="#64748B" />
              <Text style={styles.postcodeHelpText}>
                UK postcode format: AA1 1AA or A1 1AA (e.g., SW1A 1AA, M1 1AA)
              </Text>
            </View>
          </View>
        </ScrollView>

        {/* Address Modal */}
        <Modal visible={showAddressModal} animationType="slide" transparent>
          <View style={styles.modalOverlay}>
            <View style={[styles.modalContent, { maxHeight: '80%' }]}>
              <ScrollView showsVerticalScrollIndicator={false}>
                <Text style={styles.modalTitle}>
                  {editingAddress ? 'Edit Address' : 'Add New Address'}
                </Text>
                
                {/* Label Selector */}
                <Text style={styles.inputLabel}>Location Type</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.labelScroll}>
                  {addressLabels.map((label) => (
                    <TouchableOpacity
                      key={label}
                      style={[
                        styles.labelChip,
                        addressForm.label === label && styles.labelChipActive,
                      ]}
                      onPress={() => setAddressForm({ ...addressForm, label })}
                    >
                      <Ionicons 
                        name={getAddressIcon(label) as any} 
                        size={16} 
                        color={addressForm.label === label ? '#FFFFFF' : '#94A3B8'} 
                      />
                      <Text style={[
                        styles.labelChipText,
                        addressForm.label === label && styles.labelChipTextActive,
                      ]}>
                        {label}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
                
                {/* Address Fields */}
                <Text style={styles.inputLabel}>Address Line 1 *</Text>
                <TextInput
                  style={styles.modalInput}
                  value={addressForm.addressLine1}
                  onChangeText={(text) => setAddressForm({ ...addressForm, addressLine1: text })}
                  placeholder="123 High Street"
                  placeholderTextColor="#64748B"
                />
                
                <Text style={styles.inputLabel}>Address Line 2</Text>
                <TextInput
                  style={styles.modalInput}
                  value={addressForm.addressLine2}
                  onChangeText={(text) => setAddressForm({ ...addressForm, addressLine2: text })}
                  placeholder="Flat 4, Building Name (optional)"
                  placeholderTextColor="#64748B"
                />
                
                <Text style={styles.inputLabel}>Town/City *</Text>
                <TextInput
                  style={styles.modalInput}
                  value={addressForm.town}
                  onChangeText={(text) => setAddressForm({ ...addressForm, town: text })}
                  placeholder="London"
                  placeholderTextColor="#64748B"
                />
                
                <Text style={styles.inputLabel}>Postcode *</Text>
                <TextInput
                  style={styles.modalInput}
                  value={addressForm.postcode}
                  onChangeText={(text) => setAddressForm({ ...addressForm, postcode: text.toUpperCase() })}
                  placeholder="SW1A 1AA"
                  placeholderTextColor="#64748B"
                  autoCapitalize="characters"
                />
              </ScrollView>
              
              <View style={styles.modalButtons}>
                <TouchableOpacity
                  style={styles.modalCancelButton}
                  onPress={() => setShowAddressModal(false)}
                >
                  <Text style={styles.modalCancelText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.modalSaveButton}
                  onPress={saveAddress}
                >
                  <Text style={styles.modalSaveText}>Save Address</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>

        {/* Edit Modal */}
        <Modal visible={showEditModal} animationType="slide" transparent>
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>
                {editField === 'visaExpiryDate' && 'Visa Expiry Date'}
                {editField === 'arrivalDate' && 'Arrival Date'}
                {editField === 'visaType' && 'Visa Type'}
                {editField === 'postcode' && 'Postcode'}
                {editField === 'town' && 'Town/City'}
                {editField === 'addressLine1' && 'Address'}
              </Text>
              <Text style={styles.modalSubtitle}>
                {editField.includes('Date') ? 'Enter date in YYYY-MM-DD format' : 
                 editField === 'postcode' ? 'Enter your UK postcode (e.g., SW1A 1AA)' :
                 editField === 'town' ? 'Enter your town or city name' :
                 editField === 'addressLine1' ? 'Enter your address (optional)' :
                 'Enter your visa type'}
              </Text>
              <TextInput
                style={styles.modalInput}
                value={editValue}
                onChangeText={setEditValue}
                placeholder={
                  editField.includes('Date') ? '2025-12-31' : 
                  editField === 'postcode' ? 'SW1A 1AA' :
                  editField === 'town' ? 'London' :
                  editField === 'addressLine1' ? '123 High Street' :
                  'e.g., Skilled Worker'
                }
                placeholderTextColor="#64748B"
                autoFocus
                autoCapitalize={editField === 'postcode' ? 'characters' : 'words'}
              />
              <View style={styles.modalButtons}>
                <TouchableOpacity
                  style={styles.modalCancelButton}
                  onPress={() => setShowEditModal(false)}
                >
                  <Text style={styles.modalCancelText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.modalSaveButton}
                  onPress={saveEdit}
                >
                  <Text style={styles.modalSaveText}>Save</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Profile</Text>
        </View>

        {/* User Info Card */}
        <View style={styles.userCard}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {user.name.charAt(0).toUpperCase()}
              </Text>
            </View>
          </View>
          <Text style={styles.userName}>{user.name}</Text>
          <Text style={styles.userEmail}>{user.email}</Text>
          <View style={styles.authBadge}>
            <Ionicons
              name={user.auth_provider === 'google' ? 'logo-google' : 'mail'}
              size={14}
              color="#94A3B8"
            />
            <Text style={styles.authBadgeText}>
              {user.auth_provider === 'google' ? 'Google Account' : 'Email Account'}
            </Text>
          </View>
        </View>

        {/* Tracking Stats */}
        <View style={styles.trackingSection}>
          <Text style={styles.sectionTitle}>Your Journey</Text>
          
          {visaCountdown !== null ? (
            <View style={[
              styles.trackingCard,
              visaCountdown < 90 ? styles.trackingCardWarning : styles.trackingCardNormal
            ]}>
              <View style={styles.trackingIcon}>
                <Ionicons
                  name="document-text"
                  size={24}
                  color={visaCountdown < 90 ? '#EF4444' : '#3B82F6'}
                />
              </View>
              <View style={styles.trackingContent}>
                <Text style={styles.trackingValue}>{visaCountdown} days</Text>
                <Text style={styles.trackingLabel}>until visa expires</Text>
              </View>
              {visaCountdown < 90 && (
                <View style={styles.warningBadge}>
                  <Text style={styles.warningText}>Renew Soon!</Text>
                </View>
              )}
            </View>
          ) : (
            <TouchableOpacity
              style={styles.addTrackingCard}
              onPress={() => openEditModal('visaExpiryDate', '')}
            >
              <Ionicons name="add-circle" size={24} color="#3B82F6" />
              <Text style={styles.addTrackingText}>Add visa expiry date</Text>
            </TouchableOpacity>
          )}

          {daysInUK !== null ? (
            <View style={[styles.trackingCard, styles.trackingCardNormal]}>
              <View style={styles.trackingIcon}>
                <Ionicons name="calendar" size={24} color="#10B981" />
              </View>
              <View style={styles.trackingContent}>
                <Text style={styles.trackingValue}>{daysInUK} days</Text>
                <Text style={styles.trackingLabel}>in the UK</Text>
              </View>
            </View>
          ) : (
            <TouchableOpacity
              style={styles.addTrackingCard}
              onPress={() => openEditModal('arrivalDate', '')}
            >
              <Ionicons name="add-circle" size={24} color="#10B981" />
              <Text style={styles.addTrackingText}>Add arrival date</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Progress Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{getProgress()}%</Text>
            <Text style={styles.statLabel}>Progress</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{user.favorites?.length || 0}</Text>
            <Text style={styles.statLabel}>Favorites</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>
              {Object.values(user.checklist_progress || {}).filter(Boolean).length}
            </Text>
            <Text style={styles.statLabel}>Tasks Done</Text>
          </View>
        </View>

        {/* Settings */}
        <View style={styles.settingsSection}>
          <Text style={styles.sectionTitle}>Settings</Text>

          <TouchableOpacity
            style={styles.settingItem}
            onPress={() => openEditModal('visaExpiryDate', userProfile.visaExpiryDate || '')}
          >
            <View style={styles.settingIcon}>
              <Ionicons name="document-text" size={20} color="#3B82F6" />
            </View>
            <View style={styles.settingContent}>
              <Text style={styles.settingLabel}>Visa Expiry Date</Text>
              <Text style={styles.settingValue}>{formatDate(userProfile.visaExpiryDate)}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#64748B" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.settingItem}
            onPress={() => openEditModal('arrivalDate', userProfile.arrivalDate || '')}
          >
            <View style={styles.settingIcon}>
              <Ionicons name="airplane" size={20} color="#10B981" />
            </View>
            <View style={styles.settingContent}>
              <Text style={styles.settingLabel}>Arrival Date in UK</Text>
              <Text style={styles.settingValue}>{formatDate(userProfile.arrivalDate)}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#64748B" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.settingItem}
            onPress={() => openEditModal('visaType', userProfile.visaType || '')}
          >
            <View style={styles.settingIcon}>
              <Ionicons name="card" size={20} color="#8B5CF6" />
            </View>
            <View style={styles.settingContent}>
              <Text style={styles.settingLabel}>Visa Type</Text>
              <Text style={styles.settingValue}>{userProfile.visaType || 'Not set'}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#64748B" />
          </TouchableOpacity>

          <View style={styles.settingItem}>
            <View style={styles.settingIcon}>
              <Ionicons name="flag" size={20} color="#F59E0B" />
            </View>
            <View style={styles.settingContent}>
              <Text style={styles.settingLabel}>Region</Text>
              <Text style={styles.settingValue}>
                {regionInfo[userProfile.region].flag} {regionInfo[userProfile.region].name}
              </Text>
            </View>
          </View>
        </View>

        {/* My Addresses Section */}
        <View style={styles.settingsSection}>
          <View style={styles.addressHeader}>
            <View>
              <Text style={styles.sectionTitle}>My Addresses</Text>
              <Text style={styles.sectionSubtitle}>Save important locations with Google Maps</Text>
            </View>
            <TouchableOpacity style={styles.addAddressBtn} onPress={openAddAddress}>
              <Ionicons name="add" size={20} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
          
          {(!userProfile.addresses || userProfile.addresses.length === 0) ? (
            <TouchableOpacity style={styles.emptyAddressCard} onPress={openAddAddress}>
              <Ionicons name="location-outline" size={32} color="#64748B" />
              <Text style={styles.emptyAddressText}>Add your first address</Text>
              <Text style={styles.emptyAddressSubtext}>Home, Work, University, GP, etc.</Text>
            </TouchableOpacity>
          ) : (
            userProfile.addresses.map((address) => (
              <View key={address.id} style={styles.addressCard}>
                <View style={styles.addressCardHeader}>
                  <View style={[styles.addressIcon, { backgroundColor: `${getAddressColor(address.label)}20` }]}>
                    <Ionicons name={getAddressIcon(address.label) as any} size={20} color={getAddressColor(address.label)} />
                  </View>
                  <View style={styles.addressInfo}>
                    <Text style={styles.addressLabel}>{address.label}</Text>
                    <Text style={styles.addressText} numberOfLines={1}>{address.addressLine1}</Text>
                    {address.addressLine2 && (
                      <Text style={styles.addressText} numberOfLines={1}>{address.addressLine2}</Text>
                    )}
                    <Text style={styles.addressText}>{address.town}, {address.postcode}</Text>
                  </View>
                </View>
                <View style={styles.addressActions}>
                  <TouchableOpacity 
                    style={styles.addressActionBtn}
                    onPress={() => Linking.openURL(getGoogleMapsUrl(address))}
                  >
                    <Ionicons name="map" size={18} color="#3B82F6" />
                    <Text style={styles.addressActionText}>Maps</Text>
                  </TouchableOpacity>
                  <TouchableOpacity 
                    style={styles.addressActionBtn}
                    onPress={() => openEditAddress(address)}
                  >
                    <Ionicons name="pencil" size={18} color="#F59E0B" />
                    <Text style={[styles.addressActionText, { color: '#F59E0B' }]}>Edit</Text>
                  </TouchableOpacity>
                  <TouchableOpacity 
                    style={styles.addressActionBtn}
                    onPress={() => deleteAddress(address.id)}
                  >
                    <Ionicons name="trash" size={18} color="#EF4444" />
                    <Text style={[styles.addressActionText, { color: '#EF4444' }]}>Delete</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))
          )}

          {/* Postcode format help */}
          <View style={styles.postcodeHelp}>
            <Ionicons name="information-circle" size={16} color="#64748B" />
            <Text style={styles.postcodeHelpText}>
              UK postcode format: AA1 1AA or A1 1AA (e.g., SW1A 1AA, M1 1AA)
            </Text>
          </View>
        </View>

        {/* Document Backup Section */}
        <View style={styles.backupSection}>
          <Text style={styles.sectionTitle}>Document Backup</Text>
          <View style={styles.backupCard}>
            <View style={styles.backupHeader}>
              <Ionicons name="cloud-upload" size={28} color="#10B981" />
              <Text style={styles.backupTitle}>Keep Your Documents Safe</Text>
            </View>
            <Text style={styles.backupText}>
              Store important documents (visa, passport, certificates) safely by backing them up to your personal cloud storage.
            </Text>
            
            <TouchableOpacity
              style={styles.backupLink}
              onPress={() => Linking.openURL('https://drive.google.com')}
            >
              <Ionicons name="logo-google" size={20} color="#4285F4" />
              <Text style={styles.backupLinkText}>Google Drive</Text>
              <Ionicons name="open-outline" size={16} color="#64748B" />
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.backupLink}
              onPress={() => Linking.openURL('https://www.icloud.com')}
            >
              <Ionicons name="logo-apple" size={20} color="#FFFFFF" />
              <Text style={styles.backupLinkText}>iCloud Drive</Text>
              <Ionicons name="open-outline" size={16} color="#64748B" />
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.backupLink}
              onPress={() => Linking.openURL('https://onedrive.live.com')}
            >
              <Ionicons name="cloud" size={20} color="#0078D4" />
              <Text style={styles.backupLinkText}>OneDrive</Text>
              <Ionicons name="open-outline" size={16} color="#64748B" />
            </TouchableOpacity>
            
            <Text style={styles.backupTip}>
              💡 Tip: Create a folder called "UK Documents" and keep copies of BRP, passport, tenancy agreement, etc.
            </Text>
          </View>
        </View>

        {/* About Section */}
        <View style={styles.aboutSection}>
          <Text style={styles.sectionTitle}>About</Text>
          <View style={styles.aboutCard}>
            <View style={styles.aboutHeader}>
              <Ionicons name="earth" size={32} color="#3B82F6" />
              <Text style={styles.aboutTitle}>UK Newcomer Guide</Text>
            </View>
            <Text style={styles.aboutText}>
              Your comprehensive companion for starting a new life in the United Kingdom.
            </Text>
            <Text style={styles.versionText}>Version 1.0.0 • Last updated: Jan 2025</Text>
          </View>
        </View>

        {/* Sign Out */}
        <TouchableOpacity style={styles.signOutButton} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={20} color="#EF4444" />
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>

        <View style={styles.bottomPadding} />
      </ScrollView>

      {/* Edit Modal */}
      <Modal visible={showEditModal} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              {editField === 'visaExpiryDate' && 'Visa Expiry Date'}
              {editField === 'arrivalDate' && 'Arrival Date'}
              {editField === 'visaType' && 'Visa Type'}
            </Text>
            <Text style={styles.modalSubtitle}>
              {editField.includes('Date') ? 'Enter date in YYYY-MM-DD format' : 'Enter your visa type'}
            </Text>
            <TextInput
              style={styles.modalInput}
              value={editValue}
              onChangeText={setEditValue}
              placeholder={editField.includes('Date') ? '2025-12-31' : 'e.g., Skilled Worker'}
              placeholderTextColor="#64748B"
              autoFocus
            />
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.modalCancelButton}
                onPress={() => setShowEditModal(false)}
              >
                <Text style={styles.modalCancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.modalSaveButton}
                onPress={saveEdit}
              >
                <Text style={styles.modalSaveText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Address Modal */}
      <Modal visible={showAddressModal} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { maxHeight: '80%' }]}>
            <ScrollView showsVerticalScrollIndicator={false}>
              <Text style={styles.modalTitle}>
                {editingAddress ? 'Edit Address' : 'Add New Address'}
              </Text>
              
              {/* Label Selector */}
              <Text style={styles.inputLabel}>Location Type</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.labelScroll}>
                {addressLabels.map((label) => (
                  <TouchableOpacity
                    key={label}
                    style={[
                      styles.labelChip,
                      addressForm.label === label && styles.labelChipActive,
                    ]}
                    onPress={() => setAddressForm({ ...addressForm, label })}
                  >
                    <Ionicons 
                      name={getAddressIcon(label) as any} 
                      size={16} 
                      color={addressForm.label === label ? '#FFFFFF' : '#94A3B8'} 
                    />
                    <Text style={[
                      styles.labelChipText,
                      addressForm.label === label && styles.labelChipTextActive,
                    ]}>
                      {label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
              
              {/* Address Fields */}
              <Text style={styles.inputLabel}>Address Line 1 *</Text>
              <TextInput
                style={styles.modalInput}
                value={addressForm.addressLine1}
                onChangeText={(text) => setAddressForm({ ...addressForm, addressLine1: text })}
                placeholder="123 High Street"
                placeholderTextColor="#64748B"
              />
              
              <Text style={styles.inputLabel}>Address Line 2</Text>
              <TextInput
                style={styles.modalInput}
                value={addressForm.addressLine2}
                onChangeText={(text) => setAddressForm({ ...addressForm, addressLine2: text })}
                placeholder="Flat 4, Building Name (optional)"
                placeholderTextColor="#64748B"
              />
              
              <Text style={styles.inputLabel}>Town/City *</Text>
              <TextInput
                style={styles.modalInput}
                value={addressForm.town}
                onChangeText={(text) => setAddressForm({ ...addressForm, town: text })}
                placeholder="London"
                placeholderTextColor="#64748B"
              />
              
              <Text style={styles.inputLabel}>Postcode *</Text>
              <TextInput
                style={styles.modalInput}
                value={addressForm.postcode}
                onChangeText={(text) => setAddressForm({ ...addressForm, postcode: text.toUpperCase() })}
                placeholder="SW1A 1AA"
                placeholderTextColor="#64748B"
                autoCapitalize="characters"
              />
            </ScrollView>
            
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.modalCancelButton}
                onPress={() => setShowAddressModal(false)}
              >
                <Text style={styles.modalCancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.modalSaveButton}
                onPress={saveAddress}
              >
                <Text style={styles.modalSaveText}>Save Address</Text>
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
  scrollView: {
    flex: 1,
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
  guestContainer: {
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingVertical: 40,
  },
  guestIconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  guestTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 12,
  },
  guestSubtitle: {
    fontSize: 16,
    color: '#94A3B8',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 32,
  },
  signInButton: {
    backgroundColor: '#3B82F6',
    paddingVertical: 16,
    paddingHorizontal: 48,
    borderRadius: 12,
    marginBottom: 12,
    width: '100%',
  },
  signInButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
  },
  createAccountButton: {
    borderWidth: 1,
    borderColor: '#3B82F6',
    paddingVertical: 16,
    paddingHorizontal: 48,
    borderRadius: 12,
    width: '100%',
  },
  createAccountButtonText: {
    color: '#3B82F6',
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'center',
  },
  userCard: {
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 24,
    marginBottom: 20,
  },
  avatarContainer: {
    marginBottom: 16,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#3B82F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  userName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    color: '#94A3B8',
    marginBottom: 12,
  },
  authBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 6,
  },
  authBadgeText: {
    fontSize: 12,
    color: '#94A3B8',
  },
  trackingSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#94A3B8',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  trackingCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
    gap: 14,
  },
  trackingCardNormal: {
    backgroundColor: 'rgba(59, 130, 246, 0.15)',
  },
  trackingCardWarning: {
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.3)',
  },
  trackingIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  trackingContent: {
    flex: 1,
  },
  trackingValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  trackingLabel: {
    fontSize: 13,
    color: '#94A3B8',
  },
  warningBadge: {
    backgroundColor: '#EF4444',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  warningText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '600',
  },
  addTrackingCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
    gap: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    borderStyle: 'dashed',
  },
  addTrackingText: {
    fontSize: 15,
    color: '#94A3B8',
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#3B82F6',
  },
  statLabel: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 4,
  },
  settingsSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  settingContent: {
    flex: 1,
    marginLeft: 12,
  },
  settingLabel: {
    fontSize: 14,
    color: '#94A3B8',
  },
  settingValue: {
    fontSize: 16,
    fontWeight: '500',
    color: '#FFFFFF',
    marginTop: 2,
  },
  aboutSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  aboutCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 20,
  },
  aboutHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  aboutTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
    marginLeft: 12,
  },
  aboutText: {
    fontSize: 14,
    color: '#94A3B8',
    lineHeight: 22,
  },
  versionText: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 12,
  },
  signOutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    marginHorizontal: 20,
    borderRadius: 12,
    padding: 16,
    gap: 8,
  },
  signOutText: {
    color: '#EF4444',
    fontSize: 16,
    fontWeight: '600',
  },
  bottomPadding: {
    height: 20,
  },
  // Modal styles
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
    marginBottom: 20,
  },
  modalInput: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: '#FFFFFF',
    marginBottom: 20,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  modalCancelButton: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  modalCancelText: {
    color: '#94A3B8',
    fontSize: 16,
    fontWeight: '500',
  },
  modalSaveButton: {
    flex: 1,
    backgroundColor: '#3B82F6',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  modalSaveText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  // Backup section styles
  backupSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  backupCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    padding: 20,
  },
  backupHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  backupTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  backupText: {
    fontSize: 14,
    color: '#94A3B8',
    lineHeight: 20,
    marginBottom: 16,
  },
  backupLink: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    gap: 12,
  },
  backupLinkText: {
    flex: 1,
    fontSize: 15,
    color: '#FFFFFF',
  },
  backupTip: {
    fontSize: 13,
    color: '#FCD34D',
    marginTop: 10,
    lineHeight: 18,
  },
  sectionSubtitle: {
    fontSize: 13,
    color: '#64748B',
    marginBottom: 12,
    marginTop: -8,
  },
  postcodeHelp: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(100, 116, 139, 0.1)',
    borderRadius: 8,
    padding: 10,
    gap: 8,
    marginTop: 4,
  },
  postcodeHelpText: {
    flex: 1,
    fontSize: 12,
    color: '#64748B',
    lineHeight: 16,
  },
  // Address styles
  addressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  addAddressBtn: {
    backgroundColor: '#3B82F6',
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyAddressCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    borderStyle: 'dashed',
  },
  emptyAddressText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
    marginTop: 12,
  },
  emptyAddressSubtext: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 4,
  },
  addressCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
  },
  addressCardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  addressIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addressInfo: {
    flex: 1,
  },
  addressLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  addressText: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 2,
  },
  addressActions: {
    flexDirection: 'row',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
    gap: 12,
  },
  addressActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingVertical: 6,
    paddingHorizontal: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 8,
  },
  addressActionText: {
    fontSize: 12,
    color: '#3B82F6',
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: '500',
    color: '#94A3B8',
    marginTop: 16,
    marginBottom: 8,
  },
  labelScroll: {
    marginTop: 8,
    marginBottom: 8,
  },
  labelChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
    marginRight: 8,
  },
  labelChipActive: {
    backgroundColor: '#3B82F6',
  },
  labelChipText: {
    fontSize: 13,
    color: '#94A3B8',
  },
  labelChipTextActive: {
    color: '#FFFFFF',
  },
});
