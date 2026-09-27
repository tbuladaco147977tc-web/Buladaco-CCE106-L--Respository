import React from "react";
import {
  View,
  Text,
  Image,
  Pressable,
  StyleSheet,
} from "react-native";

export default function StudentCard({ student, onPress }) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Image
        source={
          typeof student.image === "string"
            ? { uri: student.image }
            : student.image
        }
        style={styles.image}
      />

      <View style={styles.info}>
        <Text style={styles.name}>
          {student.name}
        </Text>

        <Text style={styles.course}>
          {student.course}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    marginBottom: 15,
    overflow: "hidden",
    elevation: 3,
  },

 image: {
  width: "100%",
  height: 220,
  resizeMode: "contain",
  backgroundColor: "#EEEEEE",
},

  info: {
    padding: 15,
  },

  name: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333333",
  },

  course: {
    fontSize: 15,
    color: "#666666",
    marginTop: 5,
  },
});