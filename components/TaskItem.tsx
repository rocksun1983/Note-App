import { Task } from "@/store/tasksStore";
import { theme } from "@/styles/theme";
import { Ionicons } from "@expo/vector-icons";
import { Text, TouchableOpacity } from "react-native";

export default function TaskItem({
  task,
  onToggle,
  onEdit,
}: {
  task: Task;
  onToggle: () => void;
  onEdit: () => void;
}) {
  return (
    <TouchableOpacity
      onPress={onEdit}
      style={{
        flexDirection: "row",
        alignItems: "center",
        padding: 14,
        backgroundColor: theme.card,
        borderRadius: 12,
        marginBottom: 10,
      }}
    >
      <TouchableOpacity onPress={onToggle}>
        <Ionicons
          name={task.completed ? "checkbox" : "square-outline"}
          size={22}
          color={theme.primary}
        />
      </TouchableOpacity>

      <Text
        style={{
          marginLeft: 12,
          color: theme.text,
          textDecorationLine: task.completed ? "line-through" : "none",
        }}
      >
        {task.text}
      </Text>
    </TouchableOpacity>
  );
}