import React from "react";
import { Tabs } from "expo-router";
import { View, Text, StyleSheet, Platform } from "react-native";
import {
  Home,
  PieChart,
  ArrowUpRight,
  Clock,
  Settings,
} from "lucide-react-native";
import { useTheme } from "../../components/theme";

function TabIcon({
  icon: Icon,
  label,
  focused,
}: {
  icon: any;
  label: string;
  focused: boolean;
}) {
  const { colors } = useTheme();
  return (
    <View style={[styles.tabItem, focused && styles.tabItemActive]}>
      <Icon
        size={22}
        color={focused ? colors.accent : colors.muted}
        strokeWidth={focused ? 2.2 : 1.8}
      />
      <Text
        style={[styles.tabLabel, { color: focused ? colors.accent : colors.muted }, focused && styles.tabLabelActive]}
        numberOfLines={1}
      >
        {label}
      </Text>
    </View>
  );
}

export default function TabLayout() {
  const { colors } = useTheme();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: [styles.tabBar, { backgroundColor: colors.card, borderTopColor: colors.border }],
        tabBarShowLabel: false,
        tabBarHideOnKeyboard: true,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon icon={Home} label="Home" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="portfolio"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon icon={PieChart} label="Portfolio" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="send"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon icon={ArrowUpRight} label="Send" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="history"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon icon={Clock} label="History" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon icon={Settings} label="Settings" focused={focused} />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    borderTopWidth: 1,
    paddingTop: 10,
    paddingBottom: Platform.OS === "ios" ? 24 : 10,
    height: Platform.OS === "ios" ? 88 : 68,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
  },
  tabItem: {
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 8,
    paddingBottom: 4,
    paddingHorizontal: 6,
    borderRadius: 12,
    minWidth: 56,
  },
  tabItemActive: {},
  tabLabel: {
    fontSize: 10,
    fontWeight: "500",
    marginTop: 4,
  },
  tabLabelActive: {
    fontWeight: "700",
  },
});
