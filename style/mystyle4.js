import { StyleSheet } from "react-native";

export const myStyle_Box = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: "#f0f0f0",
  },
  itemContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 10,
    marginBottom: 10,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 10,
    marginRight: 10,
  },
  itemText: {
    flex: 1,
    fontSize: 16,
    color: "#000",
  },
  deleteButton: {
    backgroundColor: "#e63946",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  addContainer: {
    flexDirection: "row",
    marginBottom: 15,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
    backgroundColor: "#fff",
  },
  addButton: {
    marginLeft: 8,
    backgroundColor: "#1d3557",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  footer: {
    alignItems: "center",
    padding: 12,
    backgroundColor: "#f0f0f0",
  },
  footerText: {
    fontSize: 18,
    color: "#333",
  },
});
