import { Platform } from "react-native";

export const theme = {
  
  bg: "#0b0b0b",
  card: "#1a1a1a",
  text: "#ffffff",
  muted: "#9ca3af",
  accent: "#3b82f6",


  search: {
    backgroundColor: "#262626",
    color: "#ffffff",
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 12,
    marginBottom: 12,
    fontSize: 16,
  },

  
  cardStyle: {
    backgroundColor: "#1a1a1a",
    padding: 14,
    borderRadius: 14,
    marginBottom: 10,
  },


  title: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
  },

  subtitle: {
    color: "#9ca3af",
    fontSize: 13,
    marginTop: 4,
  },

 
  fab: {
    position: "absolute",
    right: 20,
    bottom: 30,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#3b82f6",
    alignItems: "center",
    justifyContent: "center",
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    ...(Platform.OS === "web" ? { cursor: "pointer" } : {}),
  },
};