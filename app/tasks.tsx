import { deleteTask, getTask } from '../lib/database';
import { AppTheme } from '@/constants/theme';
import { router, useFocusEffect } from "expo-router";
import React, { useCallback, useState } from 'react';
import { Alert, FlatList, Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

export interface Task {
  id: number;
  title: string;
  description?: string;
  status: string;
}

export default function TaskScreen() {
  const { width } = useWindowDimensions();
  const [tasks, setTasks] = useState<Task[]>([]);
  const numColumns = width >= 760 ? 2 : 1;
  const compact = width < 380;

  const loadTask = useCallback(() => {
    try {
      const data = getTask();
      setTasks(data);
    } catch {
      Alert.alert("SYSTEM_ERROR", "Failed to sync local data.");
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadTask();
    }, [loadTask])
  );

  const handleDelete = (id: number) => {
    Alert.alert("DESTRUCTION_PROTOCOL", "Permanently delete this entry?", [
      { text: "ABORT", style: "cancel" },
      {
        text: "CONFIRM",
        style: "destructive",
        onPress: () => {
          try {
            deleteTask(id);
            loadTask();
          } catch {
            Alert.alert("ERASE_FAILURE", "Data integrity maintained.");
          }
        },
      },
    ]);
  };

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
        <View style={[styles.header, compact && styles.headerCompact]}>
          <Text style={styles.title}>ACTIVE_LOGS</Text>

          <Pressable style={styles.addButton} onPress={() => router.push("/add-tasks")}>
            <Text style={styles.addButtonText}>[+] NEW_ENTRY</Text>
          </Pressable>
        </View>

        {tasks.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>NO_ACTIVE_TASKS</Text>
            <Text style={styles.emptySubtext}>Initialize system for operation.</Text>
          </View>
        ) : (
          <FlatList
            key={numColumns}
            data={tasks}
            numColumns={numColumns}
            keyExtractor={(item) => item.id.toString()}
            showsVerticalScrollIndicator={false}
            columnWrapperStyle={numColumns > 1 ? styles.columnWrapper : undefined}
            contentContainerStyle={styles.listContent}
            renderItem={({ item }) => (
              <View style={[styles.card, { borderLeftColor: getStatusColor(item.status) }, numColumns > 1 && styles.cardGrid]}>
                <View style={styles.cardHeader}>
                  <Text style={styles.taskTitle}>{item.title}</Text>
                  <View style={[styles.statusBadge, { borderColor: getStatusColor(item.status) }]}>
                    <Text style={[styles.statusText, { color: getStatusColor(item.status || "pending") }]}>
                      {(item.status || "PENDING").toUpperCase()}
                    </Text>
                  </View>
                </View>

                <Text style={styles.taskDescription} numberOfLines={2}>
                  {item.description || "NO_DESCRIPTION_DATA"}
                </Text>

                <View style={styles.actions}>
                  <Pressable
                    style={styles.detailButton}
                    onPress={() =>
                      router.push({
                        pathname: "/task-detail",
                        params: { id: item.id, title: item.title, description: item.description || "", status: item.status }
                      })}>
                    <Text style={styles.detailButtonText}>DECRYPT</Text>
                  </Pressable>

                  <Pressable style={styles.deleteButton} onPress={() => handleDelete(item.id)}>
                    <Text style={styles.deleteButtonText}>ERASE</Text>
                  </Pressable>
                </View>
              </View>
            )}
          />
        )}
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
    flex: 1,
    width: "100%",
    maxWidth: 1040,
    alignSelf: "center",
    paddingTop: 40,
  },
  header: {
    alignItems: "flex-start",
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 14,
    justifyContent: "space-between",
    marginBottom: 24,
  },
  headerCompact: {
    flexDirection: "column",
  },
  title: {
    fontSize: 28,
    fontWeight: "900",
    color: AppTheme.accent,
    letterSpacing: 2,
    textShadowColor: AppTheme.shadow,
    textShadowRadius: 10,
  },
  addButton: {
    backgroundColor: "rgba(196, 181, 253, 0.08)",
    borderWidth: 1,
    borderColor: AppTheme.primary,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignSelf: "flex-start",
    shadowColor: AppTheme.primaryStrong,
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  addButtonText: {
    color: AppTheme.accent,
    fontWeight: "800",
    fontSize: 14,
    letterSpacing: 1,
  },
  listContent: {
    paddingBottom: 110,
  },
  columnWrapper: {
    gap: 16,
  },
  card: {
    backgroundColor: AppTheme.surface,
    padding: 18,
    borderRadius: 8,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: AppTheme.border,
    borderLeftWidth: 4,
  },
  cardGrid: {
    flex: 1,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  taskTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: AppTheme.text,
    flex: 1,
    marginRight: 10,
    letterSpacing: 0.5,
  },
  statusBadge: {
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1,
  },
  taskDescription: {
    fontSize: 14,
    color: AppTheme.muted,
    lineHeight: 20,
    marginBottom: 20,
  },
  actions: {
    flexDirection: "row",
    gap: 10,
  },
  detailButton: {
    flex: 2,
    backgroundColor: "rgba(196, 181, 253, 0.12)",
    borderWidth: 1,
    borderColor: AppTheme.primary,
    paddingVertical: 12,
    borderRadius: 4,
    alignItems: "center",
  },
  detailButtonText: {
    color: AppTheme.accent,
    fontWeight: "900",
    fontSize: 12,
    letterSpacing: 1,
  },
  deleteButton: {
    flex: 1,
    backgroundColor: "rgba(240, 171, 252, 0.12)",
    borderWidth: 1,
    borderColor: AppTheme.danger,
    paddingVertical: 12,
    borderRadius: 4,
    alignItems: "center",
  },
  deleteButtonText: {
    color: AppTheme.danger,
    fontWeight: "900",
    fontSize: 12,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    fontSize: 18,
    fontWeight: "900",
    color: AppTheme.border,
    letterSpacing: 2,
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 12,
    color: AppTheme.mutedDeep,
    letterSpacing: 1,
  },
});
