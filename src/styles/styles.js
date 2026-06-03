import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#e4f9ef",
    padding: 16,
  },

  resumeCard: {
    backgroundColor: "#145d58",
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
  },

  resumeTitle: {
    color: "#fff",
    fontSize: 16,
  },

  resumeValue: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 5,
  },

  newButton: {
    backgroundColor: "#145d58",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    alignItems: "center",
  },

  saveButton: {
    backgroundColor: "#145d58",
    padding: 15,
    borderRadius: 12,
    marginTop: 20,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },

  input: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
  },

  label: {
    marginBottom: 5,
    fontWeight: "600",
  },

  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    marginBottom: 12,
    borderRadius: 12,
    overflow: "hidden",
  },

  cardStripe: {
    width: 8,
    backgroundColor: "#145d58",
  },

  cardContent: {
    padding: 15,
    flex: 1,
  },

  description: {
    fontSize: 18,
    fontWeight: "bold",
  },

  category: {
    marginTop: 5,
    color: "#666",
  },

  value: {
    marginTop: 8,
    fontSize: 18,
    color: "#145d58",
    fontWeight: "bold",
  },

  date: {
    marginTop: 5,
    color: "#999",
  },
});