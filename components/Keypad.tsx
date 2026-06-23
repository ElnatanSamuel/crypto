import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Animated,
} from 'react-native';
import { Delete } from 'lucide-react-native';
import { useTheme } from './theme';

interface KeypadProps {
  length?: number;
  onComplete?: (pin: string) => void;
  onChange?: (pin: string) => void;
}

const KEYS = [
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
  ['', '0', 'del'],
];

export default function Keypad({
  length = 6,
  onComplete,
  onChange,
}: KeypadProps) {
  const { colors } = useTheme();
  const [pin, setPin] = useState('');
  const dotAnims = useRef(
    Array.from({ length }, () => new Animated.Value(0))
  ).current;

  const styles = StyleSheet.create({
    container: {
      alignItems: 'center',
      paddingVertical: 8,
    },
    dotsContainer: {
      flexDirection: 'row',
      gap: 12,
      marginBottom: 28,
    },
    dot: {
      width: 14,
      height: 14,
      borderRadius: 7,
      backgroundColor: colors.border,
      borderWidth: 1.5,
      borderColor: colors.muted,
    },
    dotFilled: {
      backgroundColor: colors.accent,
      borderColor: colors.accent,
    },
    grid: {
      gap: 12,
      width: '100%',
      maxWidth: 280,
    },
    row: {
      flexDirection: 'row',
      justifyContent: 'center',
      gap: 20,
    },
    key: {
      width: 72,
      height: 56,
      borderRadius: 14,
      backgroundColor: colors.card,
      borderWidth: 1,
      borderColor: colors.border,
      alignItems: 'center',
      justifyContent: 'center',
    },
    keyText: {
      fontSize: 24,
      fontWeight: '600',
      color: colors.text,
    },
  });

  const animateDot = (index: number, active: boolean) => {
    Animated.spring(dotAnims[index], {
      toValue: active ? 1 : 0,
      useNativeDriver: true,
      damping: 10,
      stiffness: 200,
    }).start();
  };

  const handlePress = (key: string) => {
    if (key === '') return;

    if (key === 'del') {
      if (pin.length === 0) return;
      const newPin = pin.slice(0, -1);
      setPin(newPin);
      animateDot(newPin.length, false);
      onChange?.(newPin);
      return;
    }

    if (pin.length >= length) return;

    const newPin = pin + key;
    setPin(newPin);
    animateDot(newPin.length - 1, true);
    onChange?.(newPin);

    if (newPin.length === length) {
      setTimeout(() => onComplete?.(newPin), 150);
    }
  };

  const renderDots = () => (
    <View style={styles.dotsContainer}>
      {Array.from({ length }).map((_, i) => {
        const scale = dotAnims[i].interpolate({
          inputRange: [0, 1],
          outputRange: [1, 1.3],
        });
        const opacity = dotAnims[i].interpolate({
          inputRange: [0, 1],
          outputRange: [0.3, 1],
        });
        return (
          <Animated.View
            key={i}
            style={[
              styles.dot,
              {
                opacity,
                transform: [{ scale }],
              },
              i < pin.length && styles.dotFilled,
            ]}
          />
        );
      })}
    </View>
  );

  const renderKey = (key: string) => {
    if (key === '') return <View style={styles.key} key="empty" />;

    return (
      <KeyButton
        key={key}
        label={key}
        onPress={() => handlePress(key)}
      />
    );
  };

  return (
    <View style={styles.container}>
      {renderDots()}
      <View style={styles.grid}>
        {KEYS.map((row, ri) => (
          <View style={styles.row} key={ri}>
            {row.map((key) => renderKey(key))}
          </View>
        ))}
      </View>
    </View>
  );
}

function KeyButton({ label, onPress }: { label: string; onPress: () => void }) {
  const { colors } = useTheme();
  const opacity = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.timing(opacity, {
      toValue: 0.5,
      duration: 80,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.timing(opacity, {
      toValue: 1,
      duration: 80,
      useNativeDriver: true,
    }).start();
  };

  const styles = StyleSheet.create({
    key: {
      width: 72,
      height: 56,
      borderRadius: 14,
      backgroundColor: colors.card,
      borderWidth: 1,
      borderColor: colors.border,
      alignItems: 'center',
      justifyContent: 'center',
    },
    keyText: {
      fontSize: 24,
      fontWeight: '600',
      color: colors.text,
    },
  });

  return (
    <Pressable onPressIn={handlePressIn} onPressOut={handlePressOut} onPress={onPress}>
      <Animated.View style={[styles.key, { opacity }]}>
        {label === 'del' ? (
          <Delete size={22} color={colors.iconPrimary} strokeWidth={1.5} />
        ) : (
          <Text style={styles.keyText}>{label}</Text>
        )}
      </Animated.View>
    </Pressable>
  );
}
