import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Image,
  Alert,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { updateProfileImage } from "./database";

const HomeScreen = ({ user, onLogout, onOpenChat, onOpenAbout }) => {
  const [profileImage, setProfileImage] = useState(user.profile_image);

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Permission Denied", "Please allow photo access.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      const uri = result.assets[0].uri;

      await updateProfileImage(user.id, uri);
      setProfileImage(uri);
      user.profile_image = uri;
      Alert.alert("Success", "Profile photo updated!");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F9FAFB" />

      <View style={styles.header}>
        <TouchableOpacity onPress={pickImage}>
          <Image
            source={
              profileImage
                ? { uri: profileImage }
                : require("./assets/icons.jpg")
            }
            style={styles.avatar}
          />
        </TouchableOpacity>

        <View>
          <Text style={styles.welcomeText}>Welcome Back </Text>

          {/* FIXED: user.username instead of user (object) */}
          <Text style={styles.userName}>{user.username}</Text>
        </View>
      </View>

      <View style={styles.buttons}>
        <TouchableOpacity style={styles.aboutBtn} onPress={onOpenAbout}>
          <Text style={styles.aboutText}>ℹ️ About Me</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.chatBtn} onPress={onOpenChat}>
          <Text style={styles.chatText}>💬 Open Chat</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.logoutBtn} onPress={onLogout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F0F8FF",
    padding: 20,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
    marginTop: 20,
    marginBottom: 30,
  },

  avatar: {
    width: 80,
    height: 80,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: "#1B98E0",
  },

  welcomeText: {
    fontSize: 20,
    fontWeight: "600",
    color: "#333",
  },

  userName: {
    fontSize: 24,
    fontWeight: "800",
    color: "#006994",
  },

  buttons: {
    gap: 15,
    marginTop: 10,
  },

  aboutBtn: {
    backgroundColor: "#6C63FF",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },
  aboutText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },

  chatBtn: {
    backgroundColor: "#1B98E0",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },
  chatText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },

  logoutBtn: {
    backgroundColor: "#F05454",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },
  logoutText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
});

export default HomeScreen;