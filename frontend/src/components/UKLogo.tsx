import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface UKLogoProps {
  size?: number;
  showText?: boolean;
}

// Classic UK themed logo using emoji and text styling
export const UKLogo: React.FC<UKLogoProps> = ({ size = 80, showText = true }) => {
  return (
    <View style={styles.container}>
      <View style={[styles.logoWrapper, { width: size, height: size, borderRadius: size / 4 }]}>
        <Text style={[styles.flagEmoji, { fontSize: size * 0.45 }]}>🇬🇧</Text>
        <View style={styles.crownBadge}>
          <Text style={[styles.crownEmoji, { fontSize: size * 0.15 }]}>👑</Text>
        </View>
      </View>
      
      {showText && (
        <View style={styles.textContainer}>
          <Text style={styles.title}>Welcome to Life in UK</Text>
          <Text style={styles.subtitle}>Your Settlement Companion</Text>
        </View>
      )}
    </View>
  );
};

// Compact logo for header use
export const UKLogoCompact: React.FC<{ size?: number }> = ({ size = 44 }) => {
  return (
    <View style={[styles.compactLogo, { width: size, height: size, borderRadius: size / 4 }]}>
      <Text style={[styles.compactFlag, { fontSize: size * 0.5 }]}>🇬🇧</Text>
    </View>
  );
};

// Simple text-based logo
export const UKLogoSimple: React.FC<{ size?: number }> = ({ size = 60 }) => {
  return (
    <View style={[styles.simpleLogo, { width: size, height: size, borderRadius: size / 4 }]}>
      <Text style={[styles.simpleLogoText, { fontSize: size * 0.35 }]}>🇬🇧</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  logoWrapper: {
    backgroundColor: '#0f1f36',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#3B82F6',
    position: 'relative',
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
  },
  flagEmoji: {
    textAlign: 'center',
  },
  crownBadge: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: '#FCD34D',
    borderRadius: 12,
    padding: 2,
    minWidth: 24,
    minHeight: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  crownEmoji: {
    textAlign: 'center',
  },
  textContainer: {
    alignItems: 'center',
    marginTop: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: 13,
    color: '#94A3B8',
    marginTop: 4,
  },
  compactLogo: {
    backgroundColor: '#1a2744',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#3B82F6',
  },
  compactFlag: {
    textAlign: 'center',
  },
  simpleLogo: {
    backgroundColor: '#1a2744',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#3B82F6',
  },
  simpleLogoText: {
    textAlign: 'center',
  },
});

export default UKLogo;
