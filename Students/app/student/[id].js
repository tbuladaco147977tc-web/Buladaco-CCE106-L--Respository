import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import { useLocalSearchParams } from "expo-router";

import students from "../../data/students";

export default function StudentDetails() {
  const { id } = useLocalSearchParams();

  const student = students.find(
    (item) => item.id === id
  );

  if (!student) {
    return (
      <View style={styles.container}>
        <Text>Student not found.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Image
        source={
          typeof student.image === "string"
            ? { uri: student.image }
            : student.image
        }
        style={styles.image}
      />

      <Text style={styles.name}>{student.name}</Text>

      <Text style={styles.course}>
        {student.course}
      </Text>

      <Text style={styles.id}>
        Student ID: {student.id}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    padding: 20,
    backgroundColor: "#F5F5F5",
  },

  image: {
    width: 200,
    height: 200,
    borderRadius: 100,
    marginTop: 30,
    marginBottom: 20,
  },

  name: {
    fontSize: 26,
    fontWeight: "bold",
  },

  course: {
    fontSize: 17,
    color: "#666",
    marginTop: 10,
  },

  id: {
    fontSize: 15,
    color: "#888",
    marginTop: 10,
  },
});