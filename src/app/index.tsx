
import React from "react";

import {
  View,
  Text,
  Image,
  ScrollView,
  Pressable,
  StyleSheet,
  Alert,
} from "react-native";

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>

      {/* Profile Image */}
      <Image
        source={require("../../assets/images/sol.png")}
        style={styles.profileImage}
      />

      {/* Student Name */}
      <Text style={styles.name}>
        Solomon Tilahun
      </Text>

      {/* Job Title */}
      <Text style={styles.job}>
        Full-Stack Developer
      </Text>

      {/* About Section */}
      <View style={styles.card}>
        <Text style={styles.heading}>
          About Me
        </Text>

        <Text style={styles.description}>
          I am learning React Native to build
          professional Android and iOS applications.
          I enjoy creating modern websites and mobile apps.
        </Text>
      </View>

      {/* Skills Section */}
      <View style={styles.card}>
        <Text style={styles.heading}>
          My Skills
        </Text>

        <Text style={styles.skill}>JavaScript</Text>
        <Text style={styles.skill}>TypeScript</Text>
        <Text style={styles.skill}>React</Text>
        <Text style={styles.skill}>Next.js</Text>
        <Text style={styles.skill}>Python</Text>
        <Text style={styles.skill}>Django</Text>
        <Text style={styles.skill}>React Native</Text>
      </View>

      {/* Contact Button */}
      <Pressable
        style={styles.button}
        onPress={() =>
          Alert.alert(
            "Welcome!",
            "Thank you for visiting my profile."
          )
        }
      >
        <Text style={styles.buttonText}>
          Contact Me
        </Text>
      </Pressable>

    </ScrollView>
  );
}

// Styles
const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    padding: 20,
  },

  profileImage: {
    width: 150,
    height: 150,
    borderRadius: 75,
    alignSelf: "center",
    marginTop: 40,
    borderWidth: 3,
    borderColor: "#38bdf8",
  },

  name: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#ffffff",
    textAlign: "center",
    marginTop: 15,
  },

  job: {
    fontSize: 16,
    color: "#38bdf8",
    textAlign: "center",
    marginTop: 8,
  },

  card: {
    backgroundColor: "#1e293b",
    padding: 20,
    borderRadius: 15,
    marginTop: 25,
  },

  heading: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#ffffff",
    marginBottom: 12,
  },

  description: {
    fontSize: 15,
    color: "#cbd5e1",
    lineHeight: 24,
  },

  skill: {
    color: "#38bdf8",
    fontSize: 16,
    marginVertical: 5,
  },

  button: {
    backgroundColor: "#2563eb",
    padding: 16,
    borderRadius: 12,
    marginTop: 25,
    marginBottom: 30,
  },

  buttonText: {
    color: "#ffffff",
    fontWeight: "bold",
    fontSize: 17,
    textAlign: "center",
  },

});
