import { theme } from "@/styles/theme";
import { Ionicons } from "@expo/vector-icons";
import { TextInput, View } from "react-native";

export default function SearchBar({ value, onChange }: any) {
  return (
    <View
      style={{
        backgroundColor: theme.search,
        borderRadius: 12,
        padding: 12,
        flexDirection: "row",
        alignItems: "center",
        marginVertical: 12,
      }}
    >
      <Ionicons name="search" size={18} color={theme.muted} />
      <TextInput
        placeholder="Search notes or tags"
        placeholderTextColor={theme.muted}
        value={value}
        onChangeText={onChange}
        style={{ color: theme.text, marginLeft: 8, flex: 1 }}
      />
    </View>
  );
}