import { initDatabase } from "../lib/database";
import { AppTheme } from "@/constants/theme";
import { router } from "expo-router";
import { useEffect } from "react";
import { Alert, Pressable, StyleSheet, Text, useWindowDimensions, View } from "react-native";

export default function Index() {
  const { width } = useWindowDimensions();
  const compact = width < 380;

  useEffect(() => {
    try {
      initDatabase();
    } catch {
      Alert.alert("SYSTEM_CRITICAL", "Database initialization failure.");
    }
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.glitchContainer}>
          <Text style={[styles.title, compact && styles.titleCompact]}>TASK_OS</Text>
          <View style={styles.titleUnderline} />
        </View>
        
        <Text style={styles.subtitle}>{"// SYSTEM STATUS: OPERATIONAL"}</Text>

        <Pressable 
          style={styles.button} 
          onPress={() => router.push("/tasks")}
        >
          <Text style={styles.buttonText}>ACCESS_LOGS</Text>
        </Pressable>
      </View>
      <Text style={styles.versionTag}>V.3.0.1-STABLE</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppTheme.background,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingVertical: 40,
  },
  content: {
    alignItems: "center",
    width: '100%',
    maxWidth: 560,
  },
  glitchContainer: {
    marginBottom: 12,
    alignItems: 'center',
  },
  title: {
    fontSize: 52,
    fontWeight: "900",
    color: AppTheme.text,
    letterSpacing: 8,
    textAlign: "center",
    textShadowColor: AppTheme.shadow,
    textShadowOffset: { width: 3, height: 0 },
    textShadowRadius: 8,
  },
  titleCompact: {
    fontSize: 40,
    letterSpacing: 5,
  },
  titleUnderline: {
    height: 4,
    width: 60,
    backgroundColor: AppTheme.accent,
    marginTop: 5,
  },
  subtitle: {
    fontSize: 14,
    color: AppTheme.primary,
    marginBottom: 60,
    textAlign: "center",
    letterSpacing: 2,
    fontWeight: "600",
    opacity: 0.8,
  },
  button: {
    backgroundColor: "rgba(196, 181, 253, 0.08)",
    paddingHorizontal: 32,
    paddingVertical: 18,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: AppTheme.primary,
    minWidth: 220,
    alignItems: "center",
    shadowColor: AppTheme.primaryStrong,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 15,
    elevation: 10,
  },
  buttonText: {
    color: AppTheme.accent,
    fontSize: 16,
    fontWeight: "900",
    letterSpacing: 3,
  },
  versionTag: {
    position: 'absolute',
    bottom: 24,
    fontSize: 10,
    color: AppTheme.mutedDeep,
    fontWeight: "700",
    letterSpacing: 1,
  }
});
