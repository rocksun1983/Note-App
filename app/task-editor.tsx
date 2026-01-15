import { useTasksStore } from "@/store/tasksStore";
import { theme } from "@/styles/theme";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { TextInput, TouchableOpacity, View } from "react-native";

export default function TaskEditor() {
  const params = useLocalSearchParams<any>();
  const { addTask, updateTask } = useTasksStore();

  const [text, setText] = useState(params.text || "");

  const save = async () => {
    if (!text) return;

    const task = {
      id: params.id ?? Date.now().toString(),
      text,
      completed: params.completed ?? false,
      createdAt: Date.now(),
    };

    params.id ? await updateTask(task) : await addTask(task);
    router.back();
  };

  return (
    <View style={{ flex: 1, padding: 16, backgroundColor: theme.bg }}>
      <TextInput
        placeholder="Enter task..."
        value={text}
        onChangeText={setText}
        style={{ color: theme.text, fontSize: 18 }}
      />

      <TouchableOpacity onPress={save} style={theme.saveBtn}>
        <Ionicons name="checkmark" size={28} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}