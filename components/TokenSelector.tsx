import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  FlatList,
  Modal,
} from 'react-native';
import { ChevronDown } from 'lucide-react-native';
import { useTheme } from './theme';

interface TokenOption {
  id: string;
  symbol: string;
  name: string;
  color: string;
  balance: string;
}

interface TokenSelectorProps {
  selected: TokenOption | null;
  options: TokenOption[];
  onSelect: (token: TokenOption) => void;
  label?: string;
}

export default function TokenSelector({
  selected,
  options,
  onSelect,
  label,
}: TokenSelectorProps) {
  const { colors } = useTheme();
  const [open, setOpen] = useState(false);

  const handleSelect = (token: TokenOption) => {
    onSelect(token);
    setOpen(false);
  };

  const styles = StyleSheet.create({
    container: {
      zIndex: 10,
    },
    label: {
      fontSize: 13,
      fontWeight: '600',
      color: colors.textSecondary,
      marginBottom: 6,
      textTransform: 'uppercase',
      letterSpacing: 0.5,
    },
    trigger: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.card,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 12,
      paddingHorizontal: 14,
      paddingVertical: 12,
    },
    triggerPressed: {
      borderColor: colors.muted,
    },
    triggerContent: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    dot: {
      width: 10,
      height: 10,
      borderRadius: 5,
    },
    triggerSymbol: {
      fontSize: 16,
      fontWeight: '700',
      color: colors.text,
    },
    triggerName: {
      fontSize: 14,
      color: colors.textSecondary,
      flex: 1,
    },
    placeholder: {
      flex: 1,
      fontSize: 15,
      color: colors.muted,
    },
    chevron: {
      marginLeft: 8,
      transform: [{ rotate: '0deg' }],
    },
    chevronOpen: {
      transform: [{ rotate: '180deg' }],
    },
    dropdown: {
      marginTop: 4,
      backgroundColor: colors.card,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 12,
      overflow: 'hidden',
      maxHeight: 240,
    },
    option: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 14,
      paddingVertical: 12,
      gap: 10,
    },
    optionPressed: {
      backgroundColor: colors.border,
    },
    optionSelected: {
      backgroundColor: colors.border,
    },
    optionInfo: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    optionSymbol: {
      fontSize: 15,
      fontWeight: '600',
      color: colors.text,
    },
    optionName: {
      fontSize: 13,
      color: colors.textSecondary,
      flex: 1,
    },
    optionBalance: {
      fontSize: 14,
      fontWeight: '500',
      color: colors.text,
    },
  });

  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}

      <Pressable
        style={({ pressed }) => [styles.trigger, pressed && styles.triggerPressed]}
        onPress={() => setOpen(!open)}
      >
        {selected ? (
          <View style={styles.triggerContent}>
            <View style={[styles.dot, { backgroundColor: selected.color }]} />
            <Text style={styles.triggerSymbol}>{selected.symbol}</Text>
            <Text style={styles.triggerName} numberOfLines={1}>
              {selected.name}
            </Text>
          </View>
        ) : (
          <Text style={styles.placeholder}>Select token</Text>
        )}
        <ChevronDown
          size={18}
          color={colors.iconMuted}
          style={[styles.chevron, open && styles.chevronOpen]}
        />
      </Pressable>

      {open && (
        <View style={styles.dropdown}>
          <FlatList
            data={options}
            keyExtractor={(item) => item.id}
            keyboardShouldPersistTaps="handled"
            renderItem={({ item }) => (
              <Pressable
                style={({ pressed }) => [
                  styles.option,
                  pressed && styles.optionPressed,
                  item.id === selected?.id && styles.optionSelected,
                ]}
                onPress={() => handleSelect(item)}
              >
                <View style={[styles.dot, { backgroundColor: item.color }]} />
                <View style={styles.optionInfo}>
                  <Text style={styles.optionSymbol}>{item.symbol}</Text>
                  <Text style={styles.optionName} numberOfLines={1}>
                    {item.name}
                  </Text>
                </View>
                {item.balance && (
                  <Text style={styles.optionBalance}>{item.balance}</Text>
                )}
              </Pressable>
            )}
          />
        </View>
      )}
    </View>
  );
}
