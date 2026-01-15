import { theme } from "@/styles/theme";
import { Ionicons } from "@expo/vector-icons";
import { Text, View } from "react-native";

interface HeaderProps {
  title?: string;
}

export default function Header({ title = "Notes" }: HeaderProps) {
  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 16,
      }}
    >
      
      <Ionicons name="menu" size={26} color={theme.text} />

     
      <Text style={{ color: theme.text, fontSize: 18, fontWeight: "600" }}>
        {title}
      </Text>

      
      <View style={{ width: 28 }} /> 
    </View>
  );
}