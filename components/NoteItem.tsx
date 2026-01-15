import { Note, useNotesStore } from "@/store/notesStore";
import { theme } from "@/styles/theme";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Alert, Text, TouchableOpacity, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";

export default function NoteItem({ note }: { note: Note }) {
  const { deleteNote } = useNotesStore();

  const handleDelete = () => {
    Alert.alert(
      "Delete Note",
      "Are you sure you want to delete this note?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            await deleteNote(note.id);
          },
        },
      ]
    );
  };

  return (
    <Animated.View entering={FadeInDown.duration(200)}>
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={() =>
          router.push({
            pathname: "/note-editor",
            params: {
              id: note.id,
              title: note.title,
              content: note.content,
              pinned: String(note.pinned),
              createdAt: String(note.createdAt),
            },
          })
        }
        style={{
          backgroundColor: theme.card,
          padding: 14,
          borderRadius: 14,
          marginBottom: 10,
        }}
      >
       
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          
          <View style={{ flexDirection: "row", alignItems: "center", flex: 1 }}>
            {note.pinned && (
              <Ionicons
                name="pin"
                size={14}
                color={theme.text}
                style={{ marginRight: 6 }}
              />
            )}
            <Text
              numberOfLines={1}
              style={{
                color: theme.text,
                fontWeight: "600",
                flexShrink: 1,
              }}
            >
              {note.title || "Untitled"}
            </Text>
          </View>

          
          <TouchableOpacity
            onPress={(e) => {
              e.stopPropagation(); 
              handleDelete();
            }}
            hitSlop={10}
          >
            <Ionicons name="trash" size={18} color="#dc2626" />
          </TouchableOpacity>
        </View>

        
        <Text
          numberOfLines={2}
          style={{ color: theme.muted, marginTop: 6 }}
        >
          {note.content || ""}
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
}