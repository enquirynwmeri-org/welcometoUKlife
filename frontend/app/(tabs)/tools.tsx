import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import axios from 'axios';
import { commonPhrases } from '../../src/data/ukGuideData';

const API_URL = process.env.EXPO_PUBLIC_BACKEND_URL || '';

type ToolTab = 'currency' | 'weather' | 'phrases';

export default function ToolsScreen() {
  const [activeTab, setActiveTab] = useState<ToolTab>('currency');
  const [currencyAmount, setCurrencyAmount] = useState('100');
  const [rates, setRates] = useState<any>(null);
  const [selectedCurrency, setSelectedCurrency] = useState('USD');
  const [weatherCity, setWeatherCity] = useState('London');
  const [weather, setWeather] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const currencies = [
    { code: 'USD', name: 'US Dollar', symbol: '$' },
    { code: 'EUR', name: 'Euro', symbol: '€' },
    { code: 'INR', name: 'Indian Rupee', symbol: '₹' },
    { code: 'PKR', name: 'Pakistani Rupee', symbol: 'Rs' },
    { code: 'NGN', name: 'Nigerian Naira', symbol: '₦' },
    { code: 'PHP', name: 'Philippine Peso', symbol: '₱' },
    { code: 'BDT', name: 'Bangladeshi Taka', symbol: '৳' },
    { code: 'CNY', name: 'Chinese Yuan', symbol: '¥' },
    { code: 'PLN', name: 'Polish Zloty', symbol: 'zł' },
  ];

  const ukCities = ['London', 'Manchester', 'Birmingham', 'Leeds', 'Glasgow', 'Edinburgh', 'Bristol', 'Liverpool'];

  useEffect(() => {
    fetchRates();
  }, []);

  const fetchRates = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/currency?base=GBP`);
      setRates(response.data.rates);
    } catch (error) {
      console.error('Error fetching rates:', error);
    }
  };

  const fetchWeather = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_URL}/api/weather?city=${weatherCity}`);
      setWeather(response.data);
    } catch (error) {
      console.error('Error fetching weather:', error);
    } finally {
      setLoading(false);
    }
  };

  const convertCurrency = (amount: number, rate: number) => {
    return (amount * rate).toFixed(2);
  };

  const renderCurrencyTool = () => (
    <View style={styles.toolContent}>
      <Text style={styles.toolTitle}>Currency Converter</Text>
      <Text style={styles.toolSubtitle}>GBP to other currencies</Text>

      <View style={styles.inputRow}>
        <View style={styles.currencyInput}>
          <Text style={styles.currencySymbol}>£</Text>
          <TextInput
            style={styles.amountInput}
            value={currencyAmount}
            onChangeText={setCurrencyAmount}
            keyboardType="numeric"
            placeholder="Amount"
            placeholderTextColor="#64748B"
          />
        </View>
        <Text style={styles.gbpLabel}>GBP</Text>
      </View>

      <View style={styles.ratesContainer}>
        {currencies.map((currency) => (
          <TouchableOpacity
            key={currency.code}
            style={[
              styles.rateCard,
              selectedCurrency === currency.code && styles.rateCardSelected,
            ]}
            onPress={() => setSelectedCurrency(currency.code)}
          >
            <View style={styles.rateLeft}>
              <Text style={styles.currencyCode}>{currency.code}</Text>
              <Text style={styles.currencyName}>{currency.name}</Text>
            </View>
            <View style={styles.rateRight}>
              <Text style={styles.convertedAmount}>
                {currency.symbol}
                {rates ? convertCurrency(parseFloat(currencyAmount) || 0, rates[currency.code]) : '...'}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity
        style={styles.refreshButton}
        onPress={fetchRates}
      >
        <Ionicons name="refresh" size={20} color="#3B82F6" />
        <Text style={styles.refreshText}>Refresh Rates</Text>
      </TouchableOpacity>
    </View>
  );

  const renderWeatherTool = () => (
    <View style={styles.toolContent}>
      <Text style={styles.toolTitle}>UK Weather</Text>
      <Text style={styles.toolSubtitle}>Check weather in UK cities</Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.citySelector}>
        {ukCities.map((city) => (
          <TouchableOpacity
            key={city}
            style={[
              styles.cityChip,
              weatherCity === city && styles.cityChipSelected,
            ]}
            onPress={() => setWeatherCity(city)}
          >
            <Text
              style={[
                styles.cityChipText,
                weatherCity === city && styles.cityChipTextSelected,
              ]}
            >
              {city}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <TouchableOpacity
        style={styles.checkWeatherButton}
        onPress={fetchWeather}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <>
            <Ionicons name="cloud" size={20} color="#FFFFFF" />
            <Text style={styles.checkWeatherText}>Check Weather</Text>
          </>
        )}
      </TouchableOpacity>

      {weather && (
        <View style={styles.weatherResult}>
          <View style={styles.weatherMain}>
            <Ionicons
              name={weather.condition?.includes('Cloud') ? 'cloudy' : 'sunny'}
              size={64}
              color="#FCD34D"
            />
            <View style={styles.weatherMainInfo}>
              <Text style={styles.weatherCity}>{weather.city}</Text>
              <Text style={styles.weatherTemp}>{weather.temp_c}°C</Text>
              <Text style={styles.weatherCondition}>{weather.condition}</Text>
            </View>
          </View>
          <View style={styles.weatherDetails}>
            <View style={styles.weatherDetailItem}>
              <Ionicons name="water" size={20} color="#60A5FA" />
              <Text style={styles.weatherDetailText}>Humidity: {weather.humidity}%</Text>
            </View>
            <View style={styles.weatherDetailItem}>
              <Ionicons name="thermometer" size={20} color="#F87171" />
              <Text style={styles.weatherDetailText}>Feels like: {weather.feels_like_c}°C</Text>
            </View>
          </View>
        </View>
      )}
    </View>
  );

  const renderPhrasesTool = () => (
    <View style={styles.toolContent}>
      <Text style={styles.toolTitle}>Common Phrases</Text>
      <Text style={styles.toolSubtitle}>Useful English phrases for daily life</Text>

      <View style={styles.phrasesContainer}>
        {commonPhrases.map((phrase, index) => (
          <View key={index} style={styles.phraseCard}>
            <View style={styles.phraseContent}>
              <Text style={styles.phraseText}>{phrase.english}</Text>
              <View style={styles.phraseCategory}>
                <Text style={styles.phraseCategoryText}>{phrase.category}</Text>
              </View>
            </View>
          </View>
        ))}
      </View>

      <TouchableOpacity
        style={styles.translateButton}
        onPress={() => Linking.openURL('https://translate.google.com')}
      >
        <Ionicons name="language" size={20} color="#FFFFFF" />
        <Text style={styles.translateButtonText}>Open Google Translate</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Tools</Text>
        <Text style={styles.subtitle}>Helpful utilities for daily life</Text>
      </View>

      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'currency' && styles.tabActive]}
          onPress={() => setActiveTab('currency')}
        >
          <Ionicons
            name="cash"
            size={20}
            color={activeTab === 'currency' ? '#3B82F6' : '#64748B'}
          />
          <Text style={[styles.tabText, activeTab === 'currency' && styles.tabTextActive]}>
            Currency
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'weather' && styles.tabActive]}
          onPress={() => setActiveTab('weather')}
        >
          <Ionicons
            name="cloudy"
            size={20}
            color={activeTab === 'weather' ? '#3B82F6' : '#64748B'}
          />
          <Text style={[styles.tabText, activeTab === 'weather' && styles.tabTextActive]}>
            Weather
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'phrases' && styles.tabActive]}
          onPress={() => setActiveTab('phrases')}
        >
          <Ionicons
            name="chatbubbles"
            size={20}
            color={activeTab === 'phrases' ? '#3B82F6' : '#64748B'}
          />
          <Text style={[styles.tabText, activeTab === 'phrases' && styles.tabTextActive]}>
            Phrases
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {activeTab === 'currency' && renderCurrencyTool()}
        {activeTab === 'weather' && renderWeatherTool()}
        {activeTab === 'phrases' && renderPhrasesTool()}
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
  tabContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    marginHorizontal: 4,
    gap: 6,
  },
  tabActive: {
    backgroundColor: 'rgba(59, 130, 246, 0.2)',
  },
  tabText: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '500',
  },
  tabTextActive: {
    color: '#3B82F6',
  },
  scrollView: {
    flex: 1,
  },
  toolContent: {
    paddingHorizontal: 20,
  },
  toolTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  toolSubtitle: {
    fontSize: 14,
    color: '#94A3B8',
    marginBottom: 20,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  currencyInput: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    paddingHorizontal: 16,
  },
  currencySymbol: {
    fontSize: 24,
    color: '#10B981',
    fontWeight: 'bold',
    marginRight: 8,
  },
  amountInput: {
    flex: 1,
    fontSize: 24,
    color: '#FFFFFF',
    paddingVertical: 16,
  },
  gbpLabel: {
    fontSize: 18,
    color: '#94A3B8',
    marginLeft: 12,
    fontWeight: '600',
  },
  ratesContainer: {
    gap: 8,
  },
  rateCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 16,
  },
  rateCardSelected: {
    backgroundColor: 'rgba(59, 130, 246, 0.15)',
    borderWidth: 1,
    borderColor: '#3B82F6',
  },
  rateLeft: {},
  currencyCode: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  currencyName: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 2,
  },
  rateRight: {},
  convertedAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#10B981',
  },
  refreshButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    marginTop: 16,
    gap: 8,
  },
  refreshText: {
    color: '#3B82F6',
    fontSize: 14,
    fontWeight: '500',
  },
  citySelector: {
    marginBottom: 16,
  },
  cityChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 20,
    marginRight: 8,
  },
  cityChipSelected: {
    backgroundColor: '#3B82F6',
  },
  cityChipText: {
    color: '#94A3B8',
    fontSize: 14,
  },
  cityChipTextSelected: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  checkWeatherButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#3B82F6',
    paddingVertical: 14,
    borderRadius: 12,
    gap: 8,
  },
  checkWeatherText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  weatherResult: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    padding: 20,
    marginTop: 20,
  },
  weatherMain: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  weatherMainInfo: {
    marginLeft: 16,
  },
  weatherCity: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  weatherTemp: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  weatherCondition: {
    fontSize: 14,
    color: '#94A3B8',
  },
  weatherDetails: {
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
    paddingTop: 16,
    gap: 8,
  },
  weatherDetailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  weatherDetailText: {
    color: '#E2E8F0',
    fontSize: 14,
  },
  phrasesContainer: {
    gap: 8,
  },
  phraseCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 16,
  },
  phraseContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  phraseText: {
    fontSize: 16,
    color: '#FFFFFF',
    flex: 1,
  },
  phraseCategory: {
    backgroundColor: 'rgba(59, 130, 246, 0.2)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  phraseCategoryText: {
    color: '#60A5FA',
    fontSize: 11,
    fontWeight: '500',
  },
  translateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#10B981',
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 20,
    gap: 8,
  },
  translateButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  bottomPadding: {
    height: 20,
  },
});
