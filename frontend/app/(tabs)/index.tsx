import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
  Linking,
  Alert,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAuth } from '../../src/context/AuthContext';
import { guideCategories, guideItems, checklistItems } from '../../src/data/ukGuideData';
import { UKLogoCompact } from '../../src/components/UKLogo';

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

export default function HomeScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [showRegionPicker, setShowRegionPicker] = useState(false);
  const [userProfile, setUserProfile] = useState<UserProfile>({ region: 'england', addresses: [] });
  const [showEmergency, setShowEmergency] = useState(false);
  const [hasCheckedRegion, setHasCheckedRegion] = useState(false);

  useEffect(() => {
    loadUserProfile();
  }, []);

  const loadUserProfile = async () => {
    try {
      const stored = await AsyncStorage.getItem('user_profile');
      if (stored) {
        setUserProfile(JSON.parse(stored));
      }
      // Don't auto-show region picker - users can tap the region badge in header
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

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.length < 2) {
      setSearchResults([]);
      return;
    }
    const lowerQuery = query.toLowerCase();
    const results = guideItems.filter(
      item =>
        item.title.toLowerCase().includes(lowerQuery) ||
        item.summary.toLowerCase().includes(lowerQuery) ||
        item.content.some(c => c.toLowerCase().includes(lowerQuery))
    );
    setSearchResults(results.slice(0, 10));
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

  const makeEmergencyCall = (number: string) => {
    Linking.openURL(`tel:${number}`);
  };

  const regionInfo: Record<Region, { name: string; flag: string }> = {
    england: { name: 'England', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' },
    scotland: { name: 'Scotland', flag: '🏴󠁧󠁢󠁳󠁣󠁴󠁿' },
    wales: { name: 'Wales', flag: '🏴󠁧󠁢󠁷󠁬󠁳󠁿' },
    ni: { name: 'N. Ireland', flag: '🇬🇧' },
  };

  const visaCountdown = getVisaCountdown();
  const daysInUK = getDaysInUK();

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header with Search */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View style={styles.headerLeft}>
            <UKLogoCompact size={40} />
            <View style={styles.headerTextContainer}>
              <Text style={styles.greeting}>
                {user ? `Hello, ${user.name.split(' ')[0]}!` : 'Welcome!'}
              </Text>
              <TouchableOpacity
                style={styles.regionBadge}
                onPress={() => setShowRegionPicker(true)}
              >
                <Text style={styles.regionFlag}>{regionInfo[userProfile.region].flag}</Text>
                <Text style={styles.regionText}>{regionInfo[userProfile.region].name}</Text>
                <Ionicons name="chevron-down" size={14} color="#94A3B8" />
              </TouchableOpacity>
            </View>
          </View>
          <View style={styles.headerActions}>
            <TouchableOpacity
              style={styles.emergencyButton}
              onPress={() => setShowEmergency(true)}
            >
              <Ionicons name="warning" size={22} color="#EF4444" />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.searchButton}
              onPress={() => setShowSearch(true)}
            >
              <Ionicons name="search" size={22} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Personal Tracking Cards */}
        <View style={styles.trackingCards}>
          {visaCountdown !== null && (
            <View style={[
              styles.trackingCard,
              visaCountdown < 90 ? styles.trackingCardWarning : styles.trackingCardNormal
            ]}>
              <Ionicons
                name="document-text"
                size={24}
                color={visaCountdown < 90 ? '#EF4444' : '#3B82F6'}
              />
              <View style={styles.trackingInfo}>
                <Text style={styles.trackingValue}>{visaCountdown}</Text>
                <Text style={styles.trackingLabel}>days until visa expires</Text>
              </View>
              {visaCountdown < 90 && (
                <View style={styles.warningBadge}>
                  <Text style={styles.warningText}>Renew Soon!</Text>
                </View>
              )}
            </View>
          )}
          {daysInUK !== null && (
            <View style={[styles.trackingCard, styles.trackingCardNormal]}>
              <Ionicons name="calendar" size={24} color="#10B981" />
              <View style={styles.trackingInfo}>
                <Text style={styles.trackingValue}>{daysInUK}</Text>
                <Text style={styles.trackingLabel}>days in UK</Text>
              </View>
            </View>
          )}
        </View>

        {/* Setup Profile Prompt */}
        {!userProfile.visaExpiryDate && (
          <TouchableOpacity
            style={styles.setupPrompt}
            onPress={() => router.push('/(tabs)/profile')}
          >
            <Ionicons name="person-add" size={24} color="#3B82F6" />
            <View style={styles.setupPromptText}>
              <Text style={styles.setupPromptTitle}>Set up your profile</Text>
              <Text style={styles.setupPromptSubtitle}>Track visa expiry, arrival date & more</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#64748B" />
          </TouchableOpacity>
        )}

        {/* Smart Savings Hub */}
        <View style={styles.smartSavingsSection}>
          <View style={styles.smartSavingsHeader}>
            <View style={styles.smartSavingsTitleRow}>
              <Ionicons name="bulb" size={22} color="#FCD34D" />
              <Text style={styles.smartSavingsTitle}>Smart Savings Hub</Text>
            </View>
            <Text style={styles.smartSavingsSubtitle}>
              Compare everything. Save hundreds every year!
            </Text>
          </View>
          
          <View style={styles.smartSavingsAdvice}>
            <Text style={styles.adviceText}>
              💡 <Text style={styles.adviceBold}>UK Rule #1:</Text> Never accept the first price! Always compare - it takes 5 minutes but saves you £100s.
            </Text>
          </View>

          {/* FREE BANK ACCOUNTS - Featured */}
          <View style={styles.featuredSection}>
            <View style={styles.featuredBadge}>
              <Ionicons name="star" size={12} color="#FCD34D" />
              <Text style={styles.featuredBadgeText}>OPEN FREE</Text>
            </View>
            <Text style={styles.sectionLabel}>🏦 Open a Free UK Bank Account</Text>
            <Text style={styles.sectionDesc}>No fees, instant setup, works for newcomers</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.bankScroll}>
              <TouchableOpacity 
                style={[styles.bankCard, styles.bankCardFeatured]}
                onPress={() => Linking.openURL('https://wise.com/invite')}
              >
                <Text style={styles.bankName}>Wise</Text>
                <Text style={styles.bankDesc}>Best for international</Text>
                <View style={styles.bankBadge}>
                  <Text style={styles.bankBadgeText}>Popular</Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.bankCard}
                onPress={() => Linking.openURL('https://www.revolut.com/en-GB')}
              >
                <Text style={styles.bankName}>Revolut</Text>
                <Text style={styles.bankDesc}>Multi-currency</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.bankCard}
                onPress={() => Linking.openURL('https://monzo.com')}
              >
                <Text style={styles.bankName}>Monzo</Text>
                <Text style={styles.bankDesc}>Easy budgeting</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.bankCard}
                onPress={() => Linking.openURL('https://www.starlingbank.com')}
              >
                <Text style={styles.bankName}>Starling</Text>
                <Text style={styles.bankDesc}>Award winning</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.bankCard}
                onPress={() => Linking.openURL('https://www.hsbc.co.uk/current-accounts/')}
              >
                <Text style={styles.bankName}>HSBC</Text>
                <Text style={styles.bankDesc}>Traditional bank</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>

          {/* SEND MONEY HOME - Featured */}
          <View style={styles.featuredSection}>
            <View style={[styles.featuredBadge, { backgroundColor: 'rgba(16, 185, 129, 0.2)' }]}>
              <Ionicons name="trending-up" size={12} color="#10B981" />
              <Text style={[styles.featuredBadgeText, { color: '#10B981' }]}>BEST RATES</Text>
            </View>
            <Text style={styles.sectionLabel}>💸 Send Money Home</Text>
            <Text style={styles.sectionDesc}>Compare rates before every transfer!</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.bankScroll}>
              <TouchableOpacity 
                style={[styles.bankCard, styles.bankCardFeatured]}
                onPress={() => Linking.openURL('https://wise.com')}
              >
                <Text style={styles.bankName}>Wise</Text>
                <Text style={styles.bankDesc}>Mid-market rate</Text>
                <View style={[styles.bankBadge, { backgroundColor: '#10B981' }]}>
                  <Text style={styles.bankBadgeText}>Best Rate</Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.bankCard}
                onPress={() => Linking.openURL('https://www.acemoneytransfer.com')}
              >
                <Text style={styles.bankName}>Ace Transfer</Text>
                <Text style={styles.bankDesc}>South Asia</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.bankCard}
                onPress={() => Linking.openURL('https://www.taptapsend.com')}
              >
                <Text style={styles.bankName}>TapTap Send</Text>
                <Text style={styles.bankDesc}>Africa & Asia</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.bankCard}
                onPress={() => Linking.openURL('https://www.remitly.com')}
              >
                <Text style={styles.bankName}>Remitly</Text>
                <Text style={styles.bankDesc}>Fast delivery</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.bankCard}
                onPress={() => Linking.openURL('https://www.monito.com')}
              >
                <Text style={styles.bankName}>Compare All</Text>
                <Text style={styles.bankDesc}>Monito rates</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>

          {/* MOBILE & SIM DEALS */}
          <View style={styles.compareSection}>
            <Text style={styles.sectionLabel}>📱 Mobile & SIM Deals</Text>
            <View style={styles.compareRow}>
              <TouchableOpacity 
                style={styles.compareButton}
                onPress={() => Linking.openURL('https://www.gocompare.com/mobile-phone/sim-only-deals/')}
              >
                <Ionicons name="card-outline" size={18} color="#3B82F6" />
                <Text style={styles.compareButtonText}>Compare SIM Only</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.compareButton}
                onPress={() => Linking.openURL('https://www.uswitch.com/mobiles/')}
              >
                <Ionicons name="phone-portrait-outline" size={18} color="#8B5CF6" />
                <Text style={styles.compareButtonText}>Compare Phones</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* TRAVEL & HOTELS - Featured */}
          <View style={styles.featuredSection}>
            <View style={[styles.featuredBadge, { backgroundColor: 'rgba(6, 182, 212, 0.2)' }]}>
              <Ionicons name="airplane" size={12} color="#06B6D4" />
              <Text style={[styles.featuredBadgeText, { color: '#06B6D4' }]}>TRAVEL DEALS</Text>
            </View>
            <Text style={styles.sectionLabel}>✈️ Flights & Hotels</Text>
            <Text style={styles.sectionDesc}>Always compare before booking!</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.bankScroll}>
              <TouchableOpacity 
                style={[styles.bankCard, styles.bankCardFeatured]}
                onPress={() => Linking.openURL('https://www.skyscanner.net')}
              >
                <Text style={styles.bankName}>Skyscanner</Text>
                <Text style={styles.bankDesc}>Compare all flights</Text>
                <View style={[styles.bankBadge, { backgroundColor: '#06B6D4' }]}>
                  <Text style={styles.bankBadgeText}>Flights</Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.bankCard, styles.bankCardFeatured]}
                onPress={() => Linking.openURL('https://www.trip.com/t/A6FN5azauS2')}
              >
                <Text style={styles.bankName}>Trip.com</Text>
                <Text style={styles.bankDesc}>Hotels & flights</Text>
                <View style={[styles.bankBadge, { backgroundColor: '#EC4899' }]}>
                  <Text style={styles.bankBadgeText}>Hotels</Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.bankCard}
                onPress={() => Linking.openURL('https://www.travelodge.co.uk')}
              >
                <Text style={styles.bankName}>Travelodge</Text>
                <Text style={styles.bankDesc}>Budget hotels</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.bankCard}
                onPress={() => Linking.openURL('https://www.premierinn.com')}
              >
                <Text style={styles.bankName}>Premier Inn</Text>
                <Text style={styles.bankDesc}>Quality budget</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.bankCard}
                onPress={() => Linking.openURL('https://www.booking.com')}
              >
                <Text style={styles.bankName}>Booking.com</Text>
                <Text style={styles.bankDesc}>All hotels</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>

          {/* HOME ESSENTIALS */}
          <View style={styles.compareSection}>
            <Text style={styles.sectionLabel}>🏠 Home & Utilities</Text>
            <View style={styles.compareGrid}>
              <TouchableOpacity 
                style={styles.gridCard}
                onPress={() => Linking.openURL('https://www.comparethemarket.com/energy/')}
              >
                <Ionicons name="flash" size={22} color="#F59E0B" />
                <Text style={styles.gridCardTitle}>Energy</Text>
                <Text style={styles.gridCardDesc}>Gas & Electric</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.gridCard}
                onPress={() => Linking.openURL('https://www.comparethemarket.com/broadband/')}
              >
                <Ionicons name="wifi" size={22} color="#8B5CF6" />
                <Text style={styles.gridCardTitle}>Broadband</Text>
                <Text style={styles.gridCardDesc}>Internet deals</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.gridCard}
                onPress={() => Linking.openURL('https://www.comparethemarket.com/home-insurance/')}
              >
                <Ionicons name="shield-checkmark" size={22} color="#10B981" />
                <Text style={styles.gridCardTitle}>Home Insurance</Text>
                <Text style={styles.gridCardDesc}>Contents cover</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.gridCard}
                onPress={() => Linking.openURL('https://www.confused.com/tv-packages')}
              >
                <Ionicons name="tv" size={22} color="#EF4444" />
                <Text style={styles.gridCardTitle}>TV Packages</Text>
                <Text style={styles.gridCardDesc}>Sky, Virgin, etc</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* TRANSPORT & INSURANCE */}
          <View style={styles.compareSection}>
            <Text style={styles.sectionLabel}>🚗 Transport & Insurance</Text>
            <View style={styles.compareGrid}>
              <TouchableOpacity 
                style={styles.gridCard}
                onPress={() => Linking.openURL('https://www.comparethemarket.com/car-insurance/')}
              >
                <Ionicons name="car" size={22} color="#EF4444" />
                <Text style={styles.gridCardTitle}>Car Insurance</Text>
                <Text style={styles.gridCardDesc}>Save £100s</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.gridCard}
                onPress={() => Linking.openURL('https://www.trainline.com')}
              >
                <Ionicons name="train" size={22} color="#6366F1" />
                <Text style={styles.gridCardTitle}>Train Tickets</Text>
                <Text style={styles.gridCardDesc}>Split tickets</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.gridCard}
                onPress={() => Linking.openURL('https://www.comparethemarket.com/travel-insurance/')}
              >
                <Ionicons name="globe" size={22} color="#06B6D4" />
                <Text style={styles.gridCardTitle}>Travel Insurance</Text>
                <Text style={styles.gridCardDesc}>Trip cover</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.gridCard}
                onPress={() => Linking.openURL('https://www.comparethemarket.com/life-insurance/')}
              >
                <Ionicons name="heart" size={22} color="#EC4899" />
                <Text style={styles.gridCardTitle}>Life Insurance</Text>
                <Text style={styles.gridCardDesc}>Family protection</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* SHOPPING & CASHBACK */}
          <View style={styles.compareSection}>
            <Text style={styles.sectionLabel}>🛒 Save on Shopping</Text>
            <View style={styles.compareRow}>
              <TouchableOpacity 
                style={styles.compareButton}
                onPress={() => Linking.openURL('https://www.topcashback.co.uk')}
              >
                <Ionicons name="cash-outline" size={18} color="#10B981" />
                <Text style={styles.compareButtonText}>TopCashback</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.compareButton}
                onPress={() => Linking.openURL('https://www.quidco.com')}
              >
                <Ionicons name="gift-outline" size={18} color="#F59E0B" />
                <Text style={styles.compareButtonText}>Quidco</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* PRO TIP */}
          <View style={styles.savingsTip}>
            <Ionicons name="bulb" size={18} color="#FCD34D" />
            <View style={styles.savingsTipContent}>
              <Text style={styles.savingsTipTitle}>Pro Tips for Maximum Savings:</Text>
              <Text style={styles.savingsTipText}>• Set reminders before contracts renew</Text>
              <Text style={styles.savingsTipText}>• Use cashback sites for all purchases</Text>
              <Text style={styles.savingsTipText}>• Never auto-renew - always compare!</Text>
            </View>
          </View>
        </View>

        {/* My Area Section */}
        <View style={styles.myAreaSection}>
          <View style={styles.myAreaHeader}>
            <View style={styles.myAreaTitleRow}>
              <Ionicons name="location" size={20} color="#EF4444" />
              <Text style={styles.myAreaTitle}>My Area</Text>
            </View>
            {userProfile.addresses && userProfile.addresses.length > 0 ? (
              <Text style={styles.myAreaPostcode}>
                {userProfile.addresses.find(a => a.label === 'Home')?.postcode || userProfile.addresses[0].postcode}
              </Text>
            ) : (
              <TouchableOpacity onPress={() => router.push('/(tabs)/profile')}>
                <Text style={styles.myAreaSetup}>Add address →</Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Saved Addresses */}
          {userProfile.addresses && userProfile.addresses.length > 0 && (
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.savedAddressesScroll}>
              {userProfile.addresses.map((address) => (
                <TouchableOpacity
                  key={address.id}
                  style={styles.savedAddressCard}
                  onPress={() => {
                    const fullAddress = [address.addressLine1, address.town, address.postcode, 'UK'].join(', ');
                    Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`);
                  }}
                >
                  <Ionicons 
                    name={
                      address.label === 'Home' ? 'home' :
                      address.label === 'Work' ? 'briefcase' :
                      address.label === 'University' ? 'school' :
                      address.label === 'GP Surgery' ? 'medical' :
                      'location'
                    } 
                    size={18} 
                    color={
                      address.label === 'Home' ? '#3B82F6' :
                      address.label === 'Work' ? '#8B5CF6' :
                      address.label === 'University' ? '#F59E0B' :
                      address.label === 'GP Surgery' ? '#EF4444' :
                      '#64748B'
                    } 
                  />
                  <View style={styles.savedAddressInfo}>
                    <Text style={styles.savedAddressLabel}>{address.label}</Text>
                    <Text style={styles.savedAddressPostcode}>{address.postcode}</Text>
                  </View>
                  <Ionicons name="map-outline" size={14} color="#64748B" />
                </TouchableOpacity>
              ))}
              <TouchableOpacity
                style={styles.addMoreAddressCard}
                onPress={() => router.push('/(tabs)/profile')}
              >
                <Ionicons name="add" size={20} color="#3B82F6" />
                <Text style={styles.addMoreAddressText}>Add</Text>
              </TouchableOpacity>
            </ScrollView>
          )}
          
          {/* Local Services */}
          <Text style={styles.localServicesTitle}>Local Services</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.localServicesScroll}>
            <TouchableOpacity 
              style={styles.localServiceCard}
              onPress={() => Linking.openURL('https://www.ofcom.org.uk/phones-telecoms-and-internet/coverage')}
            >
              <Ionicons name="cellular" size={22} color="#3B82F6" />
              <Text style={styles.localServiceText}>Mobile Coverage</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.localServiceCard}
              onPress={() => Linking.openURL('https://www.ofcom.org.uk/phones-telecoms-and-internet/coverage/broadband-coverage-checker')}
            >
              <Ionicons name="wifi" size={22} color="#10B981" />
              <Text style={styles.localServiceText}>Broadband</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.localServiceCard}
              onPress={() => Linking.openURL('https://www.nhs.uk/service-search/find-a-gp')}
            >
              <Ionicons name="medical" size={22} color="#DC2626" />
              <Text style={styles.localServiceText}>Find GP</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.localServiceCard}
              onPress={() => Linking.openURL('https://www.nhs.uk/service-search/hospital')}
            >
              <Ionicons name="fitness" size={22} color="#EC4899" />
              <Text style={styles.localServiceText}>Hospitals</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.localServiceCard}
              onPress={() => Linking.openURL('https://www.gov.uk/school-performance-tables')}
            >
              <Ionicons name="school" size={22} color="#F59E0B" />
              <Text style={styles.localServiceText}>Schools</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.localServiceCard}
              onPress={() => Linking.openURL('https://www.traveline.info')}
            >
              <Ionicons name="bus" size={22} color="#8B5CF6" />
              <Text style={styles.localServiceText}>Bus Routes</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.localServiceCard}
              onPress={() => Linking.openURL('https://www.police.uk')}
            >
              <Ionicons name="shield" size={22} color="#64748B" />
              <Text style={styles.localServiceText}>Crime Stats</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.localServiceCard}
              onPress={() => Linking.openURL('https://www.gov.uk/find-local-council')}
            >
              <Ionicons name="business" size={22} color="#0EA5E9" />
              <Text style={styles.localServiceText}>Council</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>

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
          {[
            { id: 'visa', title: 'Visa', icon: 'card', color: '#4F46E5' },
            { id: 'housing', title: 'Housing', icon: 'home', color: '#059669' },
            { id: 'healthcare', title: 'NHS', icon: 'medical', color: '#DC2626' },
            { id: 'banking', title: 'Banking', icon: 'card', color: '#7C3AED' },
          ].map((link) => (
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

        {/* Mental Health Quick Access */}
        <TouchableOpacity
          style={styles.mentalHealthCard}
          onPress={() => router.push('/guide/wellbeing' as any)}
        >
          <View style={styles.mentalHealthIcon}>
            <Ionicons name="heart" size={28} color="#EC4899" />
          </View>
          <View style={styles.mentalHealthContent}>
            <Text style={styles.mentalHealthTitle}>Feeling overwhelmed?</Text>
            <Text style={styles.mentalHealthSubtitle}>
              Get support for culture shock, loneliness, or mental health
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#64748B" />
        </TouchableOpacity>

        {/* Regional Notice */}
        {userProfile.region !== 'england' && (
          <View style={styles.regionalNotice}>
            <Ionicons name="information-circle" size={20} color="#F59E0B" />
            <Text style={styles.regionalNoticeText}>
              Some info may differ in {regionInfo[userProfile.region].name}. Look for regional notes.
            </Text>
          </View>
        )}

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

        <View style={styles.bottomPadding} />
      </ScrollView>

      {/* Search Modal */}
      <Modal visible={showSearch} animationType="slide" transparent>
        <View style={styles.searchModal}>
          <SafeAreaView style={styles.searchModalContent}>
            <View style={styles.searchHeader}>
              <View style={styles.searchInputContainer}>
                <Ionicons name="search" size={20} color="#64748B" />
                <TextInput
                  style={styles.searchInput}
                  placeholder="Search guides, topics..."
                  placeholderTextColor="#64748B"
                  value={searchQuery}
                  onChangeText={handleSearch}
                  autoFocus
                />
                {searchQuery.length > 0 && (
                  <TouchableOpacity onPress={() => handleSearch('')}>
                    <Ionicons name="close-circle" size={20} color="#64748B" />
                  </TouchableOpacity>
                )}
              </View>
              <TouchableOpacity
                style={styles.searchCancel}
                onPress={() => {
                  setShowSearch(false);
                  setSearchQuery('');
                  setSearchResults([]);
                }}
              >
                <Text style={styles.searchCancelText}>Cancel</Text>
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.searchResults}>
              {searchResults.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={styles.searchResultItem}
                  onPress={() => {
                    setShowSearch(false);
                    router.push(`/guide/detail/${item.id}` as any);
                  }}
                >
                  <Ionicons name="document-text" size={20} color="#3B82F6" />
                  <View style={styles.searchResultContent}>
                    <Text style={styles.searchResultTitle}>{item.title}</Text>
                    <Text style={styles.searchResultSummary} numberOfLines={1}>
                      {item.summary}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}
              {searchQuery.length >= 2 && searchResults.length === 0 && (
                <Text style={styles.noResults}>No results found</Text>
              )}
            </ScrollView>
          </SafeAreaView>
        </View>
      </Modal>

      {/* Region Picker Modal */}
      <Modal visible={showRegionPicker} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.regionModal}>
            <Text style={styles.regionModalTitle}>Select Your Region</Text>
            <Text style={styles.regionModalSubtitle}>
              Rules differ across UK nations
            </Text>
            {(['england', 'scotland', 'wales', 'ni'] as Region[]).map((region) => (
              <TouchableOpacity
                key={region}
                style={[
                  styles.regionOption,
                  userProfile.region === region && styles.regionOptionSelected,
                ]}
                onPress={() => {
                  saveUserProfile({ ...userProfile, region });
                  setShowRegionPicker(false);
                }}
              >
                <Text style={styles.regionOptionFlag}>{regionInfo[region].flag}</Text>
                <Text style={styles.regionOptionName}>{regionInfo[region].name}</Text>
                {userProfile.region === region && (
                  <Ionicons name="checkmark" size={20} color="#3B82F6" />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </Modal>

      {/* Emergency Modal */}
      <Modal visible={showEmergency} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.emergencyModal}>
            <View style={styles.emergencyModalHeader}>
              <Ionicons name="warning" size={32} color="#EF4444" />
              <Text style={styles.emergencyModalTitle}>Emergency Contacts</Text>
            </View>
            
            <TouchableOpacity
              style={[styles.emergencyCallButton, { backgroundColor: '#EF4444' }]}
              onPress={() => makeEmergencyCall('999')}
            >
              <Ionicons name="call" size={24} color="#FFFFFF" />
              <View style={styles.emergencyCallInfo}>
                <Text style={styles.emergencyCallNumber}>999</Text>
                <Text style={styles.emergencyCallLabel}>Police, Fire, Ambulance</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.emergencyCallButton, { backgroundColor: '#3B82F6' }]}
              onPress={() => makeEmergencyCall('111')}
            >
              <Ionicons name="medical" size={24} color="#FFFFFF" />
              <View style={styles.emergencyCallInfo}>
                <Text style={styles.emergencyCallNumber}>111</Text>
                <Text style={styles.emergencyCallLabel}>NHS Non-Emergency</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.emergencyCallButton, { backgroundColor: '#6366F1' }]}
              onPress={() => makeEmergencyCall('101')}
            >
              <Ionicons name="shield" size={24} color="#FFFFFF" />
              <View style={styles.emergencyCallInfo}>
                <Text style={styles.emergencyCallNumber}>101</Text>
                <Text style={styles.emergencyCallLabel}>Police Non-Emergency</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.emergencyCallButton, { backgroundColor: '#10B981' }]}
              onPress={() => makeEmergencyCall('116123')}
            >
              <Ionicons name="heart" size={24} color="#FFFFFF" />
              <View style={styles.emergencyCallInfo}>
                <Text style={styles.emergencyCallNumber}>116 123</Text>
                <Text style={styles.emergencyCallLabel}>Samaritans (24/7 Support)</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.emergencyClose}
              onPress={() => setShowEmergency(false)}
            >
              <Text style={styles.emergencyCloseText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
    wellbeing: 'heart',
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
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 12,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headerTextContainer: {
    justifyContent: 'center',
  },
  greeting: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  regionBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginTop: 6,
    gap: 4,
  },
  regionFlag: {
    fontSize: 14,
  },
  regionText: {
    fontSize: 12,
    color: '#94A3B8',
  },
  headerActions: {
    flexDirection: 'row',
    gap: 8,
  },
  searchButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  emergencyButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  trackingCards: {
    paddingHorizontal: 20,
    gap: 10,
    marginBottom: 16,
  },
  trackingCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    padding: 14,
    gap: 12,
  },
  trackingCardNormal: {
    backgroundColor: 'rgba(59, 130, 246, 0.15)',
  },
  trackingCardWarning: {
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.3)',
  },
  trackingInfo: {
    flex: 1,
  },
  trackingValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  trackingLabel: {
    fontSize: 12,
    color: '#94A3B8',
  },
  warningBadge: {
    backgroundColor: '#EF4444',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  warningText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '600',
  },
  setupPrompt: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    marginHorizontal: 20,
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
    gap: 12,
  },
  setupPromptText: {
    flex: 1,
  },
  setupPromptTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  setupPromptSubtitle: {
    fontSize: 12,
    color: '#94A3B8',
  },
  // Smart Savings Hub
  smartSavingsSection: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  smartSavingsHeader: {
    marginBottom: 12,
  },
  smartSavingsTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  smartSavingsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  smartSavingsSubtitle: {
    fontSize: 13,
    color: '#94A3B8',
  },
  smartSavingsAdvice: {
    backgroundColor: 'rgba(252, 211, 77, 0.1)',
    padding: 12,
    borderRadius: 10,
    marginBottom: 16,
    borderLeftWidth: 3,
    borderLeftColor: '#FCD34D',
  },
  adviceText: {
    fontSize: 14,
    color: '#E2E8F0',
    lineHeight: 20,
  },
  adviceBold: {
    fontWeight: 'bold',
    color: '#FCD34D',
  },
  // Featured Sections
  featuredSection: {
    marginBottom: 20,
    position: 'relative',
  },
  featuredBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(252, 211, 77, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    gap: 4,
    marginBottom: 8,
  },
  featuredBadgeText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#FCD34D',
    letterSpacing: 0.5,
  },
  sectionLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  sectionDesc: {
    fontSize: 12,
    color: '#94A3B8',
    marginBottom: 12,
  },
  // Bank/Service Cards
  bankScroll: {
    marginHorizontal: -4,
  },
  bankCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 14,
    marginHorizontal: 4,
    width: 110,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  bankCardFeatured: {
    borderColor: 'rgba(59, 130, 246, 0.3)',
    backgroundColor: 'rgba(59, 130, 246, 0.08)',
  },
  bankName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  bankDesc: {
    fontSize: 11,
    color: '#94A3B8',
  },
  bankBadge: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    alignSelf: 'flex-start',
    marginTop: 8,
  },
  bankBadgeText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  // Compare Sections
  compareSection: {
    marginBottom: 20,
  },
  compareRow: {
    flexDirection: 'row',
    gap: 10,
  },
  compareButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 10,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  compareButtonText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#FFFFFF',
  },
  // Grid Cards
  compareGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  gridCard: {
    width: '48%',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  gridCardTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#FFFFFF',
    marginTop: 8,
    marginBottom: 2,
  },
  gridCardDesc: {
    fontSize: 11,
    color: '#94A3B8',
  },
  // Pro Tips
  savingsTip: {
    flexDirection: 'row',
    gap: 10,
    backgroundColor: 'rgba(252, 211, 77, 0.08)',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(252, 211, 77, 0.15)',
  },
  savingsTipContent: {
    flex: 1,
  },
  savingsTipTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#FCD34D',
    marginBottom: 6,
  },
  savingsTipText: {
    fontSize: 12,
    color: '#CBD5E1',
    lineHeight: 18,
  },
  weatherCard: {
    marginHorizontal: 20,
    backgroundColor: 'rgba(59, 130, 246, 0.15)',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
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
  weatherCityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  weatherCity: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  locationBadge: {
    backgroundColor: 'rgba(148, 163, 184, 0.2)',
    borderRadius: 8,
    padding: 4,
  },
  weatherDetails: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 4,
  },
  weatherLinkContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 6,
  },
  weatherLink: {
    fontSize: 12,
    color: '#3B82F6',
    fontWeight: '500',
  },
  // My Area Section styles
  myAreaSection: {
    marginHorizontal: 20,
    marginBottom: 16,
  },
  myAreaHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  myAreaTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  myAreaTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  myAreaPostcode: {
    fontSize: 14,
    color: '#3B82F6',
    fontWeight: '500',
  },
  myAreaSetup: {
    fontSize: 13,
    color: '#3B82F6',
  },
  savedAddressesScroll: {
    marginBottom: 12,
  },
  savedAddressCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginRight: 10,
    gap: 8,
  },
  savedAddressInfo: {
    marginRight: 4,
  },
  savedAddressLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  savedAddressPostcode: {
    fontSize: 11,
    color: '#94A3B8',
  },
  addMoreAddressCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 14,
    gap: 6,
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.3)',
    borderStyle: 'dashed',
  },
  addMoreAddressText: {
    fontSize: 12,
    color: '#3B82F6',
    fontWeight: '500',
  },
  localServicesTitle: {
    fontSize: 13,
    color: '#94A3B8',
    marginBottom: 8,
  },
  localServicesScroll: {
    marginLeft: -4,
  },
  localServiceCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginRight: 10,
    alignItems: 'center',
    minWidth: 85,
  },
  localServiceText: {
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 6,
    textAlign: 'center',
  },
  progressCard: {
    marginHorizontal: 20,
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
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
    marginBottom: 14,
  },
  quickLinksGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 12,
    marginBottom: 16,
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
  mentalHealthCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(236, 72, 153, 0.1)',
    marginHorizontal: 20,
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
    gap: 12,
  },
  mentalHealthIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: 'rgba(236, 72, 153, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  mentalHealthContent: {
    flex: 1,
  },
  mentalHealthTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  mentalHealthSubtitle: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 2,
  },
  regionalNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(245, 158, 11, 0.1)',
    marginHorizontal: 20,
    borderRadius: 10,
    padding: 12,
    marginBottom: 16,
    gap: 10,
  },
  regionalNoticeText: {
    flex: 1,
    fontSize: 13,
    color: '#F59E0B',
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
    padding: 14,
    marginBottom: 10,
  },
  categoryIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryInfo: {
    flex: 1,
    marginLeft: 12,
  },
  categoryTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  categoryDescription: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 2,
  },
  bottomPadding: {
    height: 20,
  },
  // Search Modal
  searchModal: {
    flex: 1,
    backgroundColor: '#0a1628',
  },
  searchModalContent: {
    flex: 1,
  },
  searchHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  searchInputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    paddingHorizontal: 12,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    height: 44,
    color: '#FFFFFF',
    fontSize: 16,
  },
  searchCancel: {
    padding: 8,
  },
  searchCancelText: {
    color: '#3B82F6',
    fontSize: 16,
  },
  searchResults: {
    flex: 1,
    paddingHorizontal: 16,
  },
  searchResultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 10,
    padding: 14,
    marginBottom: 8,
    gap: 12,
  },
  searchResultContent: {
    flex: 1,
  },
  searchResultTitle: {
    fontSize: 15,
    fontWeight: '500',
    color: '#FFFFFF',
  },
  searchResultSummary: {
    fontSize: 13,
    color: '#94A3B8',
    marginTop: 2,
  },
  noResults: {
    textAlign: 'center',
    color: '#64748B',
    fontSize: 15,
    marginTop: 40,
  },
  // Region Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'flex-end',
  },
  regionModal: {
    backgroundColor: '#1a2744',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
  },
  regionModalTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  regionModalSubtitle: {
    fontSize: 14,
    color: '#94A3B8',
    marginBottom: 20,
  },
  regionOption: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    gap: 12,
  },
  regionOptionSelected: {
    backgroundColor: 'rgba(59, 130, 246, 0.2)',
    borderWidth: 1,
    borderColor: '#3B82F6',
  },
  regionOptionFlag: {
    fontSize: 24,
  },
  regionOptionName: {
    flex: 1,
    fontSize: 16,
    color: '#FFFFFF',
  },
  // Emergency Modal
  emergencyModal: {
    backgroundColor: '#1a2744',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
  },
  emergencyModalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    gap: 12,
  },
  emergencyModalTitle: {
    fontSize: 22,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  emergencyCallButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
    gap: 14,
  },
  emergencyCallInfo: {
    flex: 1,
  },
  emergencyCallNumber: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  emergencyCallLabel: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  emergencyClose: {
    alignItems: 'center',
    paddingVertical: 16,
    marginTop: 8,
  },
  emergencyCloseText: {
    fontSize: 16,
    color: '#64748B',
  },
});
