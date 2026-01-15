import { useNotesStore } from "@/store/notesStore";
import { theme } from "@/styles/theme";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import {
  Alert,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function Editor() {
  const params = useLocalSearchParams<any>();
  const { addNote, updateNote, deleteNote } = useNotesStore();

  const [title, setTitle] = useState(params.title || "");
  const [content, setContent] = useState(params.content || "");

  const isEdit = Boolean(params.id);

  const saveNote = async () => {
    if (!title && !content) return;

    const note = {
      id: params.id ?? Date.now().toString(),
      title,
      content,
      pinned: params.pinned ?? false,
      createdAt: Date.now(),
    };

    isEdit ? await updateNote(note) : await addNote(note);
    router.back();
  };

  const confirmDelete = () => {
    Alert.alert(
      "Delete Note",
      "Are you sure you want to delete this note?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            await deleteNote(params.id);
            router.back();
          },
        },
      ]
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.bg, padding: 16 }}>
      
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
        }}
      >
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={26} color={theme.text} />
        </TouchableOpacity>

        <View style={{ flexDirection: "row", gap: 20 }}>
          {isEdit && (
            <TouchableOpacity onPress={confirmDelete}>
              <Ionicons name="trash" size={24} color="red" />
            </TouchableOpacity>
          )}

          <TouchableOpacity onPress={saveNote}>
            <Ionicons name="checkmark" size={28} color={theme.text} />
          </TouchableOpacity>
        </View>
      </View>

    
      <TextInput
        placeholder="Title"
        placeholderTextColor={theme.muted}
        value={title}
        onChangeText={setTitle}
        style={{
          color: theme.text,
          fontSize: 22,
          fontWeight: "600",
          marginVertical: 16,
        }}
      />

     
      <TextInput
        placeholder="Start typing..."
        placeholderTextColor={theme.muted}
        value={content}
        onChangeText={setContent}
        multiline
        style={{
          color: theme.text,
          flex: 1,
          textAlignVertical: "top",
        }}
      />
    </View>
  );
}