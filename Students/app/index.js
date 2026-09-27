import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  StyleSheet,
} from "react-native";
import { useRouter } from "expo-router";

import students from "../data/students";
import StudentCard from "../Components/StudentCard";

export default function HomeScreen() {
  const [search, setSearch] = useState("");
const router = useRouter();
  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Student Directory</Text>

      <TextInput
        style={styles.search}
        placeholder="Search student..."
        value={search}
        onChangeText={setSearch}
      />

      <FlatList
        data={filteredStudents}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
         <StudentCard
            student={item}
            onPress={() => router.push(`/student/${item.id}`)}
        />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>
            No students found.
          </Text>
        }
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 15,
  },

  search: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DDDDDD",
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    marginBottom: 15,
  },

  empty: {
    textAlign: "center",
    marginTop: 30,
    fontSize: 16,
    color: "#777777",
  },
});