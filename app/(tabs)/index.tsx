import { Ionicons } from "@expo/vector-icons";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { FlatList, SafeAreaView, TouchableOpacity } from "react-native";

import Header from "@/components/Header";
import NoteItem from "@/components/NoteItem";
import SearchBar from "@/components/SearchBar";
import { useNotesStore } from "@/store/notesStore";
import { theme } from "@/styles/theme";

export default function Notes() {
  const { notes, loadNotes } = useNotesStore();
  const [query, setQuery] = useState("");


  useFocusEffect(
    useCallback(() => {
      loadNotes();
    }, [])
  );

  const filtered = notes
    .slice() 
    .sort((a, b) => Number(b.pinned) - Number(a.pinned))
    .filter(
      (n) =>
        (n.title ?? "").toLowerCase().includes(query.toLowerCase()) ||
        (n.content ?? "").toLowerCase().includes(query.toLowerCase())
    );

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: theme.bg,
        padding: 16,
      }}
    >
      <Header title="Paged Note Record" />

      <SearchBar value={query} onChange={setQuery} />

      <FlatList
        data={filtered}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => <NoteItem note={item} />}
        contentContainerStyle={{ paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      />

      <TouchableOpacity
        onPress={() => router.push("/note-editor")}
        style={{
          position: "absolute",
          bottom: 24,
          right: 24,
          backgroundColor: theme.accent,
          width: 56,
          height: 56,
          borderRadius: 28,
          alignItems: "center",
          justifyContent: "center",
          elevation: 6,
        }}
      >
        <Ionicons name="add" size={30} color="#fff" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}