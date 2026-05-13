import { Ionicons } from "@expo/vector-icons";
import { AppTheme } from "@/constants/theme";
import { Tabs } from "expo-router";
import { Platform, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function RootLayout() {
  const insets = useSafeAreaInsets();
  const bottomPadding = Math.max(insets.bottom, Platform.OS === "android" ? 30 : 14);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarHideOnKeyboard: true,
        tabBarActiveTintColor: AppTheme.accent,
        tabBarInactiveTintColor: AppTheme.mutedDeep,
        tabBarStyle: [
          styles.tabBar,
          {
            height: 68 + bottomPadding,
            paddingBottom: bottomPadding,
          },
        ],
        tabBarItemStyle: styles.tabBarItem,
        tabBarIconStyle: styles.tabBarIcon,
        tabBarLabelStyle: styles.tabBarLabel,
        tabBarBackground: () => (
          <View style={[StyleSheet.absoluteFillObject, { backgroundColor: AppTheme.background }]} />
        ),
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "HUB",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="grid-outline" size={size} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="add-tasks"
        options={{
          title: "SYNC",
          tabBarIcon: () => (
            <View style={styles.centerIcon}>
               <Ionicons name="add" size={30} color={AppTheme.background} />
            </View>
          ),
        }}
      />

      <Tabs.Screen
        name="tasks"
        options={{
          title: "LOGS",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="terminal-outline" size={size} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="task-detail"
        options={{
          href: null,
          tabBarStyle: { display: 'none' },
        }}
      />
      
      <Tabs.Screen
        name="modal"
        options={{
          href: null,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    paddingTop: 8,
    backgroundColor: AppTheme.background,
    borderTopWidth: 2,
    borderTopColor: AppTheme.primaryStrong,
    shadowColor: AppTheme.primaryStrong,
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 20,
  },
  tabBarItem: {
    paddingTop: 4,
  },
  tabBarIcon: {
    marginTop: 2,
  },
  tabBarLabel: {
    fontSize: 10,
    fontWeight: "800",
    textTransform: "uppercase",
    letterSpacing: 1.5,
    lineHeight: 13,
  },
  centerIcon: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: AppTheme.accent,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: AppTheme.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 12,
    transform: [{ translateY: -10 }],
  }
});
