import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Path, Rect, G, Defs, ClipPath, Circle } from 'react-native-svg';

interface UKLogoProps {
  size?: number;
  showText?: boolean;
}

export const UKLogo: React.FC<UKLogoProps> = ({ size = 80, showText = true }) => {
  return (
    <View style={styles.container}>
      <View style={[styles.logoWrapper, { width: size, height: size }]}>
        <Svg width={size} height={size} viewBox="0 0 100 100">
          {/* Background Circle */}
          <Circle cx="50" cy="50" r="48" fill="#1a2744" stroke="#3B82F6" strokeWidth="2" />
          
          {/* Union Jack Simplified */}
          <Defs>
            <ClipPath id="circleClip">
              <Circle cx="50" cy="50" r="40" />
            </ClipPath>
          </Defs>
          
          <G clipPath="url(#circleClip)">
            {/* Blue Background */}
            <Rect x="10" y="10" width="80" height="80" fill="#012169" />
            
            {/* White Diagonal Stripes */}
            <Path d="M10 10 L90 90" stroke="white" strokeWidth="12" />
            <Path d="M90 10 L10 90" stroke="white" strokeWidth="12" />
            
            {/* Red Diagonal Stripes */}
            <Path d="M10 10 L90 90" stroke="#C8102E" strokeWidth="4" />
            <Path d="M90 10 L10 90" stroke="#C8102E" strokeWidth="4" />
            
            {/* White Cross */}
            <Rect x="42" y="10" width="16" height="80" fill="white" />
            <Rect x="10" y="42" width="80" height="16" fill="white" />
            
            {/* Red Cross */}
            <Rect x="45" y="10" width="10" height="80" fill="#C8102E" />
            <Rect x="10" y="45" width="80" height="10" fill="#C8102E" />
          </G>
          
          {/* Crown Accent */}
          <Path
            d="M50 20 L54 28 L62 28 L56 33 L58 41 L50 36 L42 41 L44 33 L38 28 L46 28 Z"
            fill="#FCD34D"
            opacity="0.9"
          />
        </Svg>
      </View>
      
      {showText && (
        <View style={styles.textContainer}>
          <Text style={styles.title}>UK Guide</Text>
          <Text style={styles.subtitle}>Your Newcomer Companion</Text>
        </View>
      )}
    </View>
  );
};

// Simple text-based logo for when SVG is not available
export const UKLogoSimple: React.FC<{ size?: number }> = ({ size = 60 }) => {
  return (
    <View style={[styles.simpleLogo, { width: size, height: size, borderRadius: size / 4 }]}>
      <Text style={[styles.simpleLogoText, { fontSize: size * 0.3 }]}>🇬🇧</Text>
      <Text style={[styles.simpleLogoSubtext, { fontSize: size * 0.12 }]}>UK</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  logoWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  textContainer: {
    alignItems: 'center',
    marginTop: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 2,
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
  simpleLogoSubtext: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    marginTop: 2,
  },
});

export default UKLogo;
