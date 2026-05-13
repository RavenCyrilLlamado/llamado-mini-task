import { router } from "expo-router";
import { addTask } from '../lib/database';
import { AppTheme } from '@/constants/theme';
import React, { useState } from 'react';
import { StyleSheet, Text, View, Alert, TextInput, Pressable, ScrollView, KeyboardAvoidingView, Platform, useWindowDimensions } from 'react-native';

const statusOptions = ["pending", "ongoing", "finished"];

export default function AddTaskScreen() {
    const { width } = useWindowDimensions();
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [status, setStatus] = useState("pending");
    const compact = width < 420;

    const resetForm = () => {
        setTitle("");
        setDescription("");
        setStatus("pending");
    };

    const handleSave = () => {
        try {
            if (!title.trim()) {
                throw new Error("ENTRY FAILED: Title required");
            }

            addTask(title.trim(), description.trim(), status);
            Alert.alert("SYSTEM UPDATE", `Task "${title}" initialized.`);
            resetForm();
            if (router.canGoBack()) router.back();
            else router.push("/tasks");
        } catch (error) {
            if (error instanceof Error) {
                Alert.alert("ERROR", error.message);
            } else {
                Alert.alert("ERROR", "Connection lost");
            }
        }
    };

    return (
        <KeyboardAvoidingView 
            style={styles.container} 
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            keyboardVerticalOffset={Platform.OS === "ios" ? 100 : 0}
        >
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
            <View style={styles.form}>
            <Text style={styles.title}>INITIALIZE_TASK</Text>

            <View style={styles.inputWrapper}>
                <Text style={styles.label}>CORE_TITLE</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Input task identity..."
                    value={title}
                    onChangeText={setTitle}
                    placeholderTextColor={AppTheme.mutedDeep}
                />
            </View>

            <View style={styles.inputWrapper}>
                <Text style={styles.label}>DESCRIPTION_LOG</Text>
                <TextInput
                    style={[styles.input, styles.textArea]}
                    placeholder="Enter secondary data..."
                    value={description}
                    onChangeText={setDescription}
                    multiline
                    placeholderTextColor={AppTheme.mutedDeep}
                />
            </View>

            <Text style={styles.label}>PRIORITY_STATUS</Text>
            <View style={[styles.statusContainer, compact && styles.statusContainerCompact]}>
                {statusOptions.map((option) => (
                    <Pressable
                        key={option}
                        style={[
                            styles.statusButton,
                            status === option && styles.statusButtonActive,
                        ]}
                        onPress={() => setStatus(option)}
                    >
                        <Text
                            style={[
                                styles.statusButtonText,
                                status === option && styles.statusButtonTextActive,
                            ]}
                        >
                            {option.toUpperCase()}
                        </Text>
                    </Pressable>
                ))}
            </View>

            <Pressable style={styles.saveButton} onPress={handleSave}>
                <Text style={styles.saveButtonText}>UPLOAD_TO_DATABASE</Text>
            </Pressable>
            </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: AppTheme.background,
        paddingHorizontal: 16,
    },
    scrollContent: {
        flexGrow: 1,
        paddingBottom: 110,
        paddingTop: 40,
    },
    form: {
        width: "100%",
        maxWidth: 680,
        alignSelf: "center",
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
    inputWrapper: {
        marginBottom: 25,
    },
    label: {
        fontSize: 12,
        fontWeight: "800",
        color: AppTheme.primary,
        marginBottom: 8,
        letterSpacing: 1,
    },
    input: {
        backgroundColor: AppTheme.surface,
        borderWidth: 1,
        borderColor: AppTheme.border,
        borderRadius: 8,
        padding: 16,
        fontSize: 16,
        color: AppTheme.text,
    },
    textArea: {
        minHeight: 100,
        textAlignVertical: "top",
    },
    statusContainer: {
        flexDirection: "row",
        gap: 10,
        marginBottom: 40,
    },
    statusContainerCompact: {
        flexDirection: "column",
    },
    statusButton: {
        flex: 1,
        paddingVertical: 12,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: AppTheme.border,
        backgroundColor: AppTheme.surface,
        alignItems: "center",
    },
    statusButtonActive: {
        backgroundColor: "rgba(196, 181, 253, 0.14)",
        borderColor: AppTheme.primary,
    },
    statusButtonText: {
        fontSize: 11,
        fontWeight: "700",
        color: AppTheme.mutedDeep,
    },
    statusButtonTextActive: {
        color: AppTheme.accent,
    },
    saveButton: {
        backgroundColor: AppTheme.accent,
        paddingVertical: 18,
        borderRadius: 8,
        alignItems: "center",
        shadowColor: AppTheme.primaryStrong,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.5,
        shadowRadius: 15,
        elevation: 10,
    },
    saveButtonText: {
        color: AppTheme.background,
        fontSize: 14,
        fontWeight: "900",
        letterSpacing: 2,
    },
});
