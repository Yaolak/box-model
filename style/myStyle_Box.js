import { StyleSheet } from "react-native";

export const myStyle = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4bb02ff",  // สีเหลือง
    padding: 20,
  },
  content: {
    borderWidth: 1,
    borderColor: "gray",
    borderRadius: 8,
    padding: 30,
    marginVertical: 5,
    backgroundColor: "#FFF8E1",
  },
  header: {
    fontWeight: "bold",
    fontSize: 25,
  },
  subtext: {
    fontSize: 14,
    color: "gray",
  }
});