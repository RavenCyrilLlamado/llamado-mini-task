import { useLocalSearchParams, router } from 'expo-router';
import { StyleSheet, Text, View, Pressable, ScrollView, useWindowDimensions } from 'react-native';
import React from 'react';
import { Ionicons } from "@expo/vector-icons";
import { AppTheme } from '@/constants/theme';

export default function TaskDetail() {
  const { width } = useWindowDimensions();
  const compact = width < 380;
  const { id, title, description, status } = useLocalSearchParams<{
    id: string;
    title: string;
    description: string;
    status: string;
  }>();

  const getStatusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case "finished": return AppTheme.success;
      case "ongoing": return AppTheme.primary;
      default: return AppTheme.danger;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
      <Pressable 
        style={styles.backButton} 
        onPress={() => {
          if (router.canGoBack()) router.back();
          else router.replace("/tasks");
        }}>
        <Ionicons name="chevron-back" size={28} color={AppTheme.accent} />
        <Text style={styles.backText}>RETURN_TO_BASE</Text>
      </Pressable>

      <Text style={[styles.title, compact && styles.titleCompact]}>DATA_DECRYPT</Text>

      <ScrollView contentContainerStyle={styles.terminal}>
        <View style={styles.dataRow}>
          <Text style={styles.label}>OBJECT_ID</Text>
          <Text style={styles.value}>#HEX_{id || "0000"}</Text>
        </View>

        <View style={styles.dataRow}>
          <Text style={styles.label}>CORE_IDENTITY</Text>
          <Text style={styles.value}>{title || "UNKNOWN_IDENTITY"}</Text>
        </View>

        <View style={styles.dataRow}>
          <Text style={styles.label}>LOG_DETAILS</Text>
          <Text style={[styles.value, styles.description]}>
            {description || "NO_DATA_ENTRY_FOUND"}
          </Text>
        </View>

        <View style={styles.statusRow}>
          <Text style={styles.label}>PROCESS_STATUS</Text>
          <View style={[styles.statusBadge, { borderColor: getStatusColor(status) }]}>
            <Text style={[styles.statusText, { color: getStatusColor(status) }]}>
              {status ? status.toUpperCase() : "PENDING"}
            </Text>
          </View>
        </View>
      </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppTheme.background,
    paddingHorizontal: 16,
  },
  content: {
    width: "100%",
    maxWidth: 780,
    alignSelf: "center",
    flex: 1,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 20,
  },
  backText: {
    color: AppTheme.accent,
    fontSize: 12,
    fontWeight: "700",
    marginLeft: 5,
    letterSpacing: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: "900",
    color: AppTheme.accent,
    marginBottom: 30,
    letterSpacing: 2,
    textShadowColor: AppTheme.shadow,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
  titleCompact: {
    fontSize: 24,
    letterSpacing: 1,
  },
  terminal: {
    backgroundColor: AppTheme.surface,
    borderWidth: 1,
    borderColor: AppTheme.border,
    borderRadius: 8,
    padding: 20,
    borderLeftWidth: 4,
    borderLeftColor: AppTheme.primaryStrong,
  },
  dataRow: {
    marginBottom: 24,
  },
  label: {
    fontSize: 11,
    fontWeight: "800",
    color: AppTheme.primary,
    marginBottom: 6,
    letterSpacing: 1.5,
  },
  value: {
    fontSize: 18,
    color: AppTheme.text,
    fontWeight: "600",
  },
  description: {
    fontSize: 15,
    color: AppTheme.muted,
    lineHeight: 22,
  },
  statusRow: {
    marginTop: 10,
    borderTopWidth: 1,
    borderTopColor: AppTheme.border,
    paddingTop: 20,
  },
  statusBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderWidth: 1,
    borderRadius: 4,
    backgroundColor: 'rgba(196, 181, 253, 0.08)',
  },
  statusText: {
    fontSize: 12,
    fontWeight: "900",
    letterSpacing: 2,
  },
});
