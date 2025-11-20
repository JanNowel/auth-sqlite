import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Image, ScrollView } from "react-native";

export default function AboutScreen({ user, onBack }) {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>About Me</Text>

      {/* PROFILE CARD */}
      <View style={styles.profileCard}>
        <Image
          source={
            user.profileImage
              ? { uri: user.profileImage }
              : require("./assets/icons.jpg")
          }
          style={styles.profileImage}
        />

        <Text style={styles.fullName}>Jhon Noel Baculpo</Text>
        <Text style={styles.bio}>
          A passionate mobile & web developer focused on creating clean,
          user-friendly, and functional applications. Skilled in building modern
          React Native apps, backend systems, and intuitive UI designs.
        </Text>
      </View>

      {/* PERSONAL DETAILS */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Personal Details</Text>

        <Text style={styles.label}>Full Name:</Text>
        <Text style={styles.value}>Jhon Noel Baculpo</Text>

        <Text style={styles.label}>Address:</Text>
        <Text style={styles.value}>Brgy. Mandawa, Bien Unido, Bohol, Philippines</Text>

        <Text style={styles.label}>Username:</Text>
        <Text style={styles.value}>{user.username}</Text>

        <Text style={styles.label}>Email:</Text>
        <Text style={styles.value}>{user.email}</Text>

        <Text style={styles.label}>User ID:</Text>
        <Text style={styles.value}>{user.id}</Text>
      </View>

      {/* EDUCATION */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Education</Text>

        <View style={styles.eduBox}>
          <Text style={styles.eduLabel}>Elementary:</Text>
          <Text style={styles.eduValue}>Mandawa Elementary School</Text>

          <Text style={styles.eduLabel}>High School:</Text>
          <Text style={styles.eduValue}>Bien Unido Academy</Text>

          <Text style={styles.eduLabel}>College:</Text>
          <Text style={styles.eduValue}>Trinidad Municipal College – BSIT</Text>
        </View>
      </View>

      {/* SKILLS */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Skills</Text>

        <View style={styles.skillBox}>
          <Text style={styles.skill}>• React Native</Text>
          <Text style={styles.skill}>• JavaScript</Text>
          <Text style={styles.skill}>• PHP / Laravel</Text>
          <Text style={styles.skill}>• MySQL / SQLite</Text>
          <Text style={styles.skill}>• Java</Text>
          <Text style={styles.skill}>• C#</Text>
          <Text style={styles.skill}>• Git & GitHub</Text>
        </View>
      </View>

      {/* SUBMISSION DETAILS */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Submission Details</Text>

        <Text style={styles.label}>Submitted By:</Text>
        <Text style={styles.value}>Jhon Noel Baculpo</Text> {/* DEFAULT TEXT */}

        <Text style={styles.label}>Submitted To:</Text>
        <Text style={styles.value}>Jay Ian Camelotes Florenosos</Text>
      </View>

      <TouchableOpacity style={styles.backBtn} onPress={onBack}>
        <Text style={styles.backText}>Back</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#F6F7F9",
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 15,
    color: "#006994",
  },

  profileCard: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 15,
    alignItems: "center",
    elevation: 3,
    marginBottom: 20,
  },

  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 70,
    marginBottom: 15,
  },

  fullName: {
    fontSize: 23,
    fontWeight: "800",
    color: "#111",
    marginBottom: 8,
  },

  bio: {
    textAlign: "center",
    fontSize: 15,
    color: "#555",
    lineHeight: 20,
  },

  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 15,
    elevation: 2,
    marginBottom: 20,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 10,
    color: "#333",
  },

  label: {
    fontSize: 15,
    color: "#555",
    marginTop: 10,
  },

  value: {
    fontSize: 17,
    fontWeight: "600",
    color: "#111",
  },

  eduBox: {
    marginTop: 10,
  },

  eduLabel: {
    fontSize: 15,
    color: "#555",
    marginTop: 8,
  },

  eduValue: {
    fontSize: 17,
    fontWeight: "600",
    color: "#111",
  },

  skillBox: {
    marginTop: 10,
  },

  skill: {
    fontSize: 16,
    color: "#222",
    paddingVertical: 3,
  },

  backBtn: {
    padding: 15,
    backgroundColor: "#007AFF",
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
    marginBottom: 40,
  },

  backText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "600",
  },
});