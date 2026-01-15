import TaskItem from "@/components/TaskItem";
import { useTasksStore } from "@/store/tasksStore";
import { theme } from "@/styles/theme";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  FlatList,
  Platform,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function Tasks() {
  const { tasks, loadTasks, toggleTask } = useTasksStore();
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadTasks();
  }, []);

  const filtered = tasks.filter((t) =>
    t.text.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View
      style={{
        flex: 1,
        padding: 16,
        backgroundColor: theme.bg,
      }}
    >
     
      <TextInput
        placeholder="Search"
        placeholderTextColor={theme.muted}
        value={search}
        onChangeText={setSearch}
        style={{
          ...theme.search, 
        }}
      />

     
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TaskItem
            task={item}
            onToggle={() => toggleTask(item.id)}
            onEdit={() =>
              router.push({
                pathname: "/task-editor",
                params: { id: item.id },
              })
            }
          />
        )}
      />

     
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => router.push("/task-editor")}
        style={{
          ...theme.fab,
          ...(Platform.OS === "web" ? { cursor: "pointer" } : {}),
        }}
      >
        <Ionicons name="add" size={28} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}