import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function DealsScreen() {
  const router = useRouter();
  const scrollX = useRef(new Animated.Value(0)).current;
  
  // Wisdom tips for deals page
  const wisdomTips = [
    "🔍 ALWAYS compare prices before buying",
    "💰 Save first, spend later",
    "📊 Check comparison sites for best rates",
    "♻️ Every penny saved is a penny earned",
    "🏷️ Look for student & newcomer discounts",
  ];

  useEffect(() => {
    const contentWidth = wisdomTips.join('   •   ').length * 8;
    
    const startAnimation = () => {
      scrollX.setValue(0);
      Animated.loop(
        Animated.timing(scrollX, {
          toValue: -contentWidth,
          duration: 20000,
          useNativeDriver: true,
        })
      ).start();
    };
    
    startAnimation();
  }, []);

  const openLink = (url: string) => {
    Linking.openURL(url);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Smart Savings Hub</Text>
          <Text style={styles.headerSubtitle}>Compare & save on everything in the UK</Text>
          <View style={styles.tipBanner}>
            <Ionicons name="bulb" size={18} color="#FCD34D" />
            <View style={styles.marqueeContainer}>
              <Animated.View 
                style={[
                  styles.marqueeContent,
                  { transform: [{ translateX: scrollX }] }
                ]}
              >
                <Text style={styles.marqueeText}>
                  {wisdomTips.join('   •   ')}   •   {wisdomTips.join('   •   ')}
                </Text>
              </Animated.View>
            </View>
          </View>
        </View>

        {/* BANKING SECTION */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="wallet" size={22} color="#3B82F6" />
            <Text style={styles.sectionTitle}>Open a Bank Account</Text>
          </View>
          <Text style={styles.sectionDesc}>Free accounts - no monthly fees</Text>
          
          <Text style={styles.categoryLabel}>🏦 Traditional Banks</Text>
          <View style={styles.cardRow}>
            <TouchableOpacity style={styles.card} onPress={() => openLink('https://www.hsbc.co.uk/current-accounts/')}>
              <Text style={styles.cardTitle}>HSBC</Text>
              <Text style={styles.cardDesc}>Global bank</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.card} onPress={() => openLink('https://www.lloydsbank.com/current-accounts.html')}>
              <Text style={styles.cardTitle}>Lloyds</Text>
              <Text style={styles.cardDesc}>UK's largest</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.card} onPress={() => openLink('https://www.natwest.com/current-accounts.html')}>
              <Text style={styles.cardTitle}>NatWest</Text>
              <Text style={styles.cardDesc}>High street</Text>
            </TouchableOpacity>
          </View>
          
          <Text style={styles.categoryLabel}>📱 Digital Banks (Easy Setup)</Text>
          <View style={styles.cardRow}>
            <TouchableOpacity style={[styles.card, styles.cardFeatured]} onPress={() => openLink('https://wise.com')}>
              <Text style={styles.cardTitle}>Wise</Text>
              <Text style={styles.cardDesc}>Best for international</Text>
              <View style={styles.badge}><Text style={styles.badgeText}>Recommended</Text></View>
            </TouchableOpacity>
            <TouchableOpacity style={styles.card} onPress={() => openLink('https://www.revolut.com/en-GB')}>
              <Text style={styles.cardTitle}>Revolut</Text>
              <Text style={styles.cardDesc}>Multi-currency</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* SEND MONEY HOME */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="swap-horizontal" size={22} color="#10B981" />
            <Text style={styles.sectionTitle}>Send Money Home</Text>
          </View>
          <Text style={styles.sectionDesc}>Compare rates before every transfer</Text>
          
          <View style={styles.cardRow}>
            <TouchableOpacity style={[styles.card, styles.cardFeatured]} onPress={() => openLink('https://wise.com')}>
              <Text style={styles.cardTitle}>Wise</Text>
              <Text style={styles.cardDesc}>Best rates</Text>
              <View style={[styles.badge, {backgroundColor: '#10B981'}]}><Text style={styles.badgeText}>Best Rate</Text></View>
            </TouchableOpacity>
            <TouchableOpacity style={styles.card} onPress={() => openLink('https://www.acemoneytransfer.com')}>
              <Text style={styles.cardTitle}>Ace Transfer</Text>
              <Text style={styles.cardDesc}>South Asia</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.card} onPress={() => openLink('https://www.taptapsend.com')}>
              <Text style={styles.cardTitle}>TapTap Send</Text>
              <Text style={styles.cardDesc}>Africa</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.cardRow}>
            <TouchableOpacity style={styles.card} onPress={() => openLink('https://www.remitly.com')}>
              <Text style={styles.cardTitle}>Remitly</Text>
              <Text style={styles.cardDesc}>Fast delivery</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.card} onPress={() => openLink('https://www.worldremit.com')}>
              <Text style={styles.cardTitle}>WorldRemit</Text>
              <Text style={styles.cardDesc}>Cash pickup</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.card, {backgroundColor: 'rgba(16, 185, 129, 0.1)'}]} onPress={() => openLink('https://www.monito.com')}>
              <Text style={styles.cardTitle}>Compare All</Text>
              <Text style={styles.cardDesc}>Monito</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* TRANSPORT & TICKETS */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="car" size={22} color="#8B5CF6" />
            <Text style={styles.sectionTitle}>Transport & Tickets</Text>
          </View>
          <Text style={styles.sectionDesc}>Book taxis, trains, buses & more</Text>
          
          <Text style={styles.categoryLabel}>🚕 Taxi & Rides</Text>
          <View style={styles.cardRow}>
            <TouchableOpacity style={styles.card} onPress={() => openLink('https://www.uber.com/gb/en/')}>
              <Text style={styles.cardTitle}>Uber</Text>
              <Text style={styles.cardDesc}>Rides & delivery</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.card} onPress={() => openLink('https://bolt.eu/en-gb/')}>
              <Text style={styles.cardTitle}>Bolt</Text>
              <Text style={styles.cardDesc}>Often cheaper</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.card} onPress={() => openLink('https://www.freenow.com/uk/')}>
              <Text style={styles.cardTitle}>FREE NOW</Text>
              <Text style={styles.cardDesc}>Black cabs too</Text>
            </TouchableOpacity>
          </View>
          
          <Text style={styles.categoryLabel}>🚆 Trains & Coaches</Text>
          <View style={styles.cardRow}>
            <TouchableOpacity style={[styles.card, styles.cardFeatured]} onPress={() => openLink('https://www.trainline.com')}>
              <Text style={styles.cardTitle}>Trainline</Text>
              <Text style={styles.cardDesc}>Split ticketing</Text>
              <View style={[styles.badge, {backgroundColor: '#6366F1'}]}><Text style={styles.badgeText}>Save 50%</Text></View>
            </TouchableOpacity>
            <TouchableOpacity style={styles.card} onPress={() => openLink('https://www.nationalexpress.com')}>
              <Text style={styles.cardTitle}>National Express</Text>
              <Text style={styles.cardDesc}>Coach travel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.card} onPress={() => openLink('https://uk.megabus.com')}>
              <Text style={styles.cardTitle}>Megabus</Text>
              <Text style={styles.cardDesc}>From £1</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.categoryLabel}>🚌 Bus Tickets</Text>
          <View style={styles.cardRow}>
            <TouchableOpacity style={styles.card} onPress={() => openLink('https://www.firstbus.co.uk')}>
              <Text style={styles.cardTitle}>First Bus</Text>
              <Text style={styles.cardDesc}>Mobile tickets</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.card} onPress={() => openLink('https://www.stagecoachbus.com')}>
              <Text style={styles.cardTitle}>Stagecoach</Text>
              <Text style={styles.cardDesc}>Day passes</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.card} onPress={() => openLink('https://www.arrivabus.co.uk')}>
              <Text style={styles.cardTitle}>Arriva</Text>
              <Text style={styles.cardDesc}>Regional buses</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* TRAVEL & TRANSPORT - Trip.com */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="airplane" size={22} color="#06B6D4" />
            <Text style={styles.sectionTitle}>Travel & Transport</Text>
          </View>
          <Text style={styles.sectionDesc}>Book everything in one place with Trip.com</Text>
          
          {/* Flights */}
          <TouchableOpacity style={styles.travelCard} onPress={() => openLink('https://www.trip.com/t/cUKDGIkDwS2')}>
            <View style={styles.travelCardHeader}>
              <Ionicons name="airplane" size={28} color="#06B6D4" />
              <View style={styles.travelCardTitleContainer}>
                <Text style={styles.travelCardTitle}>✈️ Flights</Text>
                <Text style={styles.travelCardPartner}>via Trip.com</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#64748B" />
            </View>
            <Text style={styles.travelCardDesc}>Compare & book cheap flights worldwide. Best price guarantee on international & domestic flights.</Text>
          </TouchableOpacity>

          {/* Trains */}
          <TouchableOpacity style={styles.travelCard} onPress={() => openLink('https://www.trip.com/t/0RbUqUeDwS2')}>
            <View style={styles.travelCardHeader}>
              <Ionicons name="train" size={28} color="#10B981" />
              <View style={styles.travelCardTitleContainer}>
                <Text style={styles.travelCardTitle}>🚆 Train Tickets</Text>
                <Text style={styles.travelCardPartner}>via Trip.com</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#64748B" />
            </View>
            <Text style={styles.travelCardDesc}>Book UK & European train tickets. Easy booking, e-tickets, and great deals on rail travel.</Text>
          </TouchableOpacity>

          {/* Car Hire */}
          <TouchableOpacity style={styles.travelCard} onPress={() => openLink('https://www.trip.com/t/9J4d7DsDwS2')}>
            <View style={styles.travelCardHeader}>
              <Ionicons name="car-sport" size={28} color="#F59E0B" />
              <View style={styles.travelCardTitleContainer}>
                <Text style={styles.travelCardTitle}>🚗 Self-Drive Car Hire</Text>
                <Text style={styles.travelCardPartner}>via Trip.com</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#64748B" />
            </View>
            <Text style={styles.travelCardDesc}>Rent a car and explore at your own pace!</Text>
            <View style={styles.benefitsBox}>
              <Text style={styles.benefitsTitle}>Benefits:</Text>
              <Text style={styles.benefitItem}>• Freedom to explore remote areas & countryside</Text>
              <Text style={styles.benefitItem}>• Cost-effective for groups & families</Text>
              <Text style={styles.benefitItem}>• No waiting for public transport</Text>
              <Text style={styles.benefitItem}>• Door-to-door convenience</Text>
              <Text style={styles.howToTitle}>How to book:</Text>
              <Text style={styles.benefitItem}>1. Enter pickup location & dates</Text>
              <Text style={styles.benefitItem}>2. Compare cars & prices</Text>
              <Text style={styles.benefitItem}>3. Book online, collect at location</Text>
              <Text style={styles.benefitItem}>4. Show ID + driving licence at pickup</Text>
            </View>
          </TouchableOpacity>

          {/* Airport Transfer */}
          <TouchableOpacity style={styles.travelCard} onPress={() => openLink('https://www.trip.com/t/k1ZIf0yDwS2')}>
            <View style={styles.travelCardHeader}>
              <Ionicons name="car" size={28} color="#8B5CF6" />
              <View style={styles.travelCardTitleContainer}>
                <Text style={styles.travelCardTitle}>🚐 Airport Transfers</Text>
                <Text style={styles.travelCardPartner}>via Trip.com</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#64748B" />
            </View>
            <Text style={styles.travelCardDesc}>Pre-book your airport pickup for stress-free travel!</Text>
            <View style={styles.benefitsBox}>
              <Text style={styles.benefitsTitle}>Benefits:</Text>
              <Text style={styles.benefitItem}>• Driver waiting for you at arrivals</Text>
              <Text style={styles.benefitItem}>• Fixed price - no meter surprises</Text>
              <Text style={styles.benefitItem}>• Flight tracking - driver adjusts to delays</Text>
              <Text style={styles.benefitItem}>• Comfortable, clean vehicles</Text>
              <Text style={styles.howToTitle}>How to book:</Text>
              <Text style={styles.benefitItem}>1. Enter airport & destination address</Text>
              <Text style={styles.benefitItem}>2. Select vehicle type (sedan/MPV/van)</Text>
              <Text style={styles.benefitItem}>3. Add flight number for tracking</Text>
              <Text style={styles.benefitItem}>4. Pay online, meet driver at arrivals</Text>
            </View>
          </TouchableOpacity>

          {/* Tourist Attractions */}
          <TouchableOpacity style={styles.travelCard} onPress={() => openLink('https://www.trip.com/t/8IK9FR1EwS2')}>
            <View style={styles.travelCardHeader}>
              <Ionicons name="ticket" size={28} color="#EC4899" />
              <View style={styles.travelCardTitleContainer}>
                <Text style={styles.travelCardTitle}>🎡 Tourist Attractions</Text>
                <Text style={styles.travelCardPartner}>via Trip.com</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#64748B" />
            </View>
            <Text style={styles.travelCardDesc}>Skip the queue with pre-booked attraction tickets!</Text>
            <View style={styles.benefitsBox}>
              <Text style={styles.benefitsTitle}>Benefits:</Text>
              <Text style={styles.benefitItem}>• Skip-the-line entry at popular spots</Text>
              <Text style={styles.benefitItem}>• Often cheaper than on-the-day prices</Text>
              <Text style={styles.benefitItem}>• Mobile tickets - no printing needed</Text>
              <Text style={styles.benefitItem}>• Bundle deals for multiple attractions</Text>
              <Text style={styles.howToTitle}>How to book:</Text>
              <Text style={styles.benefitItem}>1. Search for attraction by city</Text>
              <Text style={styles.benefitItem}>2. Choose date & ticket type</Text>
              <Text style={styles.benefitItem}>3. Book online, receive e-ticket</Text>
              <Text style={styles.benefitItem}>4. Show QR code at entrance</Text>
            </View>
          </TouchableOpacity>

          {/* Hotels */}
          <TouchableOpacity style={styles.travelCard} onPress={() => openLink('https://www.trip.com/t/A6FN5azauS2')}>
            <View style={styles.travelCardHeader}>
              <Ionicons name="bed" size={28} color="#3B82F6" />
              <View style={styles.travelCardTitleContainer}>
                <Text style={styles.travelCardTitle}>🏨 Hotels</Text>
                <Text style={styles.travelCardPartner}>via Trip.com</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#64748B" />
            </View>
            <Text style={styles.travelCardDesc}>Compare hotels worldwide. Best price guarantee, free cancellation on most bookings.</Text>
          </TouchableOpacity>
        </View>

        {/* MOBILE & SIM */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="phone-portrait" size={22} color="#3B82F6" />
            <Text style={styles.sectionTitle}>Mobile & SIM Deals</Text>
          </View>
          <Text style={styles.sectionDesc}>Compare before you commit</Text>
          
          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.actionButton} onPress={() => openLink('https://www.uswitch.com/mobiles/compare/sim_only_deals/')}>
              <Ionicons name="card-outline" size={20} color="#3B82F6" />
              <Text style={styles.actionButtonText}>Compare SIM Only</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton} onPress={() => openLink('https://www.uswitch.com/mobiles/')}>
              <Ionicons name="phone-portrait-outline" size={20} color="#8B5CF6" />
              <Text style={styles.actionButtonText}>Compare Phones</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* HOME & UTILITIES */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="home" size={22} color="#F59E0B" />
            <Text style={styles.sectionTitle}>Home & Utilities</Text>
          </View>
          <Text style={styles.sectionDesc}>Switch & save on bills</Text>
          
          <View style={styles.gridContainer}>
            <TouchableOpacity style={styles.gridCard} onPress={() => openLink('https://www.comparethemarket.com/energy/')}>
              <Ionicons name="flash" size={24} color="#F59E0B" />
              <Text style={styles.gridTitle}>Energy</Text>
              <Text style={styles.gridDesc}>Gas & Electric</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.gridCard} onPress={() => openLink('https://www.comparethemarket.com/broadband/')}>
              <Ionicons name="wifi" size={24} color="#8B5CF6" />
              <Text style={styles.gridTitle}>Broadband</Text>
              <Text style={styles.gridDesc}>Internet</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.gridCard} onPress={() => openLink('https://www.comparethemarket.com/home-insurance/')}>
              <Ionicons name="shield-checkmark" size={24} color="#10B981" />
              <Text style={styles.gridTitle}>Home Insurance</Text>
              <Text style={styles.gridDesc}>Contents</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.gridCard} onPress={() => openLink('https://www.confused.com/tv-packages')}>
              <Ionicons name="tv" size={24} color="#EF4444" />
              <Text style={styles.gridTitle}>TV Packages</Text>
              <Text style={styles.gridDesc}>Sky, Virgin</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* INSURANCE */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="shield" size={22} color="#EF4444" />
            <Text style={styles.sectionTitle}>Insurance</Text>
          </View>
          <Text style={styles.sectionDesc}>Protect what matters</Text>
          
          <View style={styles.gridContainer}>
            <TouchableOpacity style={styles.gridCard} onPress={() => openLink('https://www.comparethemarket.com/car-insurance/')}>
              <Ionicons name="car" size={24} color="#EF4444" />
              <Text style={styles.gridTitle}>Car</Text>
              <Text style={styles.gridDesc}>Save £100s</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.gridCard} onPress={() => openLink('https://www.comparethemarket.com/travel-insurance/')}>
              <Ionicons name="globe" size={24} color="#06B6D4" />
              <Text style={styles.gridTitle}>Travel</Text>
              <Text style={styles.gridDesc}>Trip cover</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.gridCard} onPress={() => openLink('https://www.comparethemarket.com/life-insurance/')}>
              <Ionicons name="heart" size={24} color="#EC4899" />
              <Text style={styles.gridTitle}>Life</Text>
              <Text style={styles.gridDesc}>Family protection</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.gridCard} onPress={() => openLink('https://www.comparethemarket.com/pet-insurance/')}>
              <Ionicons name="paw" size={24} color="#F59E0B" />
              <Text style={styles.gridTitle}>Pet</Text>
              <Text style={styles.gridDesc}>Vet bills</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* CASHBACK */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="cash" size={22} color="#10B981" />
            <Text style={styles.sectionTitle}>Cashback & Rewards</Text>
          </View>
          <Text style={styles.sectionDesc}>Get money back on purchases</Text>
          
          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.actionButton} onPress={() => openLink('https://www.topcashback.co.uk')}>
              <Ionicons name="cash-outline" size={20} color="#10B981" />
              <Text style={styles.actionButtonText}>TopCashback</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton} onPress={() => openLink('https://www.quidco.com')}>
              <Ionicons name="gift-outline" size={20} color="#F59E0B" />
              <Text style={styles.actionButtonText}>Quidco</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Financial Wisdom Section */}
        <View style={styles.wisdomSection}>
          <Text style={styles.wisdomSectionTitle}>💰 Financial Wisdom for UK Life</Text>
          <View style={styles.wisdomCard}>
            <Text style={styles.wisdomEmoji}>🔍</Text>
            <View style={styles.wisdomTextContainer}>
              <Text style={styles.wisdomCardTitle}>ALWAYS Compare</Text>
              <Text style={styles.wisdomCardText}>Never accept the first price. 5 minutes comparing can save you £100s</Text>
            </View>
          </View>
          <View style={styles.wisdomCard}>
            <Text style={styles.wisdomEmoji}>🛒</Text>
            <View style={styles.wisdomTextContainer}>
              <Text style={styles.wisdomCardTitle}>Buy Only What You Need</Text>
              <Text style={styles.wisdomCardText}>Wants can wait. Needs come first. Don't let sales trick you</Text>
            </View>
          </View>
          <View style={styles.wisdomCard}>
            <Text style={styles.wisdomEmoji}>🐷</Text>
            <View style={styles.wisdomTextContainer}>
              <Text style={styles.wisdomCardTitle}>Save for Your Future</Text>
              <Text style={styles.wisdomCardText}>Emergency fund, pension, rainy days - your future self will thank you</Text>
            </View>
          </View>
          <View style={styles.wisdomCard}>
            <Text style={styles.wisdomEmoji}>♻️</Text>
            <View style={styles.wisdomTextContainer}>
              <Text style={styles.wisdomCardTitle}>Don't Waste</Text>
              <Text style={styles.wisdomCardText}>Every penny saved is a penny earned. Small savings add up to big amounts</Text>
            </View>
          </View>
          <View style={styles.wisdomCard}>
            <Text style={styles.wisdomEmoji}>📅</Text>
            <View style={styles.wisdomTextContainer}>
              <Text style={styles.wisdomCardTitle}>Review & Switch</Text>
              <Text style={styles.wisdomCardText}>Set reminders before contracts end. Never auto-renew without checking</Text>
            </View>
          </View>
        </View>

        {/* Pro Tips */}
        <View style={styles.tipSection}>
          <Text style={styles.tipSectionTitle}>✨ Quick Tips</Text>
          <Text style={styles.tipItem}>• Compare prices on 2-3 sites before every purchase</Text>
          <Text style={styles.tipItem}>• Use cashback sites for ALL online shopping</Text>
          <Text style={styles.tipItem}>• Cook at home - eating out is expensive in UK</Text>
          <Text style={styles.tipItem}>• Walk or cycle for short trips - save on transport</Text>
          <Text style={styles.tipItem}>• Build an emergency fund of 3-6 months expenses</Text>
        </View>

        <View style={{ height: 100 }} />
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
    padding: 20,
    paddingTop: 10,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#94A3B8',
    marginBottom: 16,
  },
  tipBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: 'rgba(252, 211, 77, 0.1)',
    padding: 12,
    borderRadius: 10,
    borderLeftWidth: 3,
    borderLeftColor: '#FCD34D',
  },
  marqueeContainer: {
    flex: 1,
    height: 20,
    overflow: 'hidden',
  },
  marqueeContent: {
    flexDirection: 'row',
  },
  marqueeText: {
    fontSize: 13,
    color: '#E2E8F0',
  },
  tipText: {
    flex: 1,
    fontSize: 13,
    color: '#E2E8F0',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 28,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  sectionDesc: {
    fontSize: 13,
    color: '#94A3B8',
    marginBottom: 14,
  },
  categoryLabel: {
    fontSize: 13,
    fontWeight: '500',
    color: '#CBD5E1',
    marginBottom: 10,
    marginTop: 8,
  },
  cardRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 10,
  },
  card: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  cardFeatured: {
    borderColor: 'rgba(59, 130, 246, 0.3)',
    backgroundColor: 'rgba(59, 130, 246, 0.08)',
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 2,
  },
  cardDesc: {
    fontSize: 11,
    color: '#94A3B8',
  },
  badge: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    alignSelf: 'flex-start',
    marginTop: 8,
  },
  badgeText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 10,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    paddingVertical: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  actionButtonText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#FFFFFF',
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  gridCard: {
    width: '48%',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  gridTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
    marginTop: 8,
    marginBottom: 2,
  },
  gridDesc: {
    fontSize: 11,
    color: '#94A3B8',
  },
  tipSection: {
    marginHorizontal: 20,
    backgroundColor: 'rgba(252, 211, 77, 0.08)',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(252, 211, 77, 0.15)',
  },
  tipSectionTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FCD34D',
    marginBottom: 10,
  },
  tipItem: {
    fontSize: 13,
    color: '#CBD5E1',
    lineHeight: 22,
  },
  // Financial Wisdom Section
  wisdomSection: {
    marginHorizontal: 20,
    marginBottom: 20,
    backgroundColor: 'rgba(252, 211, 77, 0.05)',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(252, 211, 77, 0.15)',
  },
  wisdomSectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FCD34D',
    marginBottom: 16,
    textAlign: 'center',
  },
  wisdomCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 14,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
  },
  wisdomEmoji: {
    fontSize: 24,
  },
  wisdomTextContainer: {
    flex: 1,
  },
  wisdomCardTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 2,
  },
  wisdomCardText: {
    fontSize: 12,
    color: '#94A3B8',
    lineHeight: 18,
  },
  // Travel Card Styles
  travelCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  travelCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  travelCardTitleContainer: {
    flex: 1,
    marginLeft: 12,
  },
  travelCardTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  travelCardPartner: {
    fontSize: 12,
    color: '#06B6D4',
    marginTop: 2,
  },
  travelCardDesc: {
    fontSize: 13,
    color: '#CBD5E1',
    lineHeight: 20,
  },
  benefitsBox: {
    marginTop: 12,
    backgroundColor: 'rgba(16, 185, 129, 0.08)',
    borderRadius: 10,
    padding: 12,
    borderLeftWidth: 3,
    borderLeftColor: '#10B981',
  },
  benefitsTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#10B981',
    marginBottom: 6,
  },
  howToTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#3B82F6',
    marginTop: 10,
    marginBottom: 6,
  },
  benefitItem: {
    fontSize: 12,
    color: '#CBD5E1',
    lineHeight: 20,
    marginLeft: 4,
  },
});
