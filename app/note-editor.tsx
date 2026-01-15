import { useNotesStore } from "@/store/notesStore";
import { theme } from "@/styles/theme";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import {
  Alert,
  SafeAreaView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function NoteEditor() {
  const { createNote, updateNote, deleteNote } = useNotesStore();

  const params = useLocalSearchParams<{
    id?: string;
    title?: string;
    content?: string;
    pinned?: string;
    createdAt?: string;
  }>();

  const isEditing = Boolean(params.id);

  const [title, setTitle] = useState(params.title ?? "");
  const [content, setContent] = useState(params.content ?? "");

  // ---------------- SAVE ---------------- //
  const handleSave = async () => {
    if (!title.trim() && !content.trim()) {
      Alert.alert("Cannot save empty note");
      return;
    }

    if (isEditing && params.id) {
      await updateNote({
        id: params.id,
        title,
        content,
        pinned: params.pinned === "true",
        createdAt: Number(params.createdAt ?? Date.now()),
      });
    } else {
      await createNote({
        title,
        content,
      });
    }

    router.back();
  };

  
  const handleDelete = () => {
    if (!params.id) return;

    Alert.alert(
      "Delete Note",
      "Are you sure you want to delete this note?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            await deleteNote(params.id!);
            router.back();
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bg, padding: 16 }}>
      <TextInput
        value={title}
        onChangeText={setTitle}
        placeholder="Title"
        placeholderTextColor={theme.muted}
        style={{
          fontSize: 20,
          fontWeight: "600",
          color: theme.text,
          marginBottom: 12,
        }}
      />

      <TextInput
        value={content}
        onChangeText={setContent}
        placeholder="Write your note..."
        placeholderTextColor={theme.muted}
        multiline
        style={{
          flex: 1,
          fontSize: 16,
          color: theme.text,
          textAlignVertical: "top",
        }}
      />

      <View style={{ gap: 12 }}>
        <TouchableOpacity
          onPress={handleSave}
          style={{
            backgroundColor: theme.accent,
            paddingVertical: 14,
            borderRadius: 12,
            alignItems: "center",
          }}
        >
          <Text style={{ color: "#fff", fontSize: 16, fontWeight: "600" }}>
            {isEditing ? "Update Note" : "Add Note"}
          </Text>
        </TouchableOpacity>

        {isEditing && (
          <TouchableOpacity
            onPress={handleDelete}
            style={{
              backgroundColor: "#dc2626",
              paddingVertical: 14,
              borderRadius: 12,
              alignItems: "center",
            }}
          >
            <Text style={{ color: "#fff", fontSize: 16, fontWeight: "600" }}>
              Delete Note
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
}