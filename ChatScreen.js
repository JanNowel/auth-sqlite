import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  Image,
  Alert,
} from "react-native";

import * as ImagePicker from "expo-image-picker";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { getMessages, sendMessage, markMessagesAsRead } from "./database";

const ChatScreen = ({ currentUser, selectedUser, onBack }) => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");

  const [myAvatar, setMyAvatar] = useState(null);
  const [theirAvatar, setTheirAvatar] = useState(null);

  const flatListRef = useRef(null);

  useEffect(() => {
    loadMessages();
    markAsRead();
    loadAvatars(); // <-- load saved avatars

    const interval = setInterval(loadMessages, 2000);
    return () => clearInterval(interval);
  }, []);

  const loadMessages = async () => {
    const msgs = await getMessages(currentUser.id, selectedUser.id);
    setMessages(msgs);
  };

  const markAsRead = async () => {
    await markMessagesAsRead(selectedUser.id, currentUser.id);
  };

  const loadAvatars = async () => {
    const myKey = `avatar_my_${currentUser.id}`;
    const theirKey = `avatar_their_${selectedUser.id}`;

    const savedMy = await AsyncStorage.getItem(myKey);
    const savedTheir = await AsyncStorage.getItem(theirKey);

    if (savedMy) setMyAvatar(savedMy);
    if (savedTheir) setTheirAvatar(savedTheir);
  };

  // Avatar picker with auto-save to AsyncStorage
  const pickImage = async (setAvatar, storageKey) => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Permission required", "Please allow gallery access!");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      const uri = result.assets[0].uri;
      setAvatar(uri);
      await AsyncStorage.setItem(storageKey, uri); // auto-save avatar
    }
  };

  const handleSend = async () => {
    if (newMessage.trim()) {
      const result = await sendMessage(
        currentUser.id,
        selectedUser.id,
        newMessage.trim()
      );

      if (result.success) {
        setNewMessage("");
        await loadMessages();

        setTimeout(() => {
          flatListRef.current?.scrollToEnd({ animated: true });
        }, 100);
      }
    }
  };

  // Render each message
  const renderMessage = ({ item, index }) => {
    const isMyMessage = item.sender_id === currentUser.id;

    const showAvatar =
      index === messages.length - 1 ||
      messages[index + 1].sender_id !== item.sender_id;

    return (
      <View
        style={[
          styles.messageRow,
          isMyMessage ? styles.myRow : styles.theirRow,
        ]}
      >
        {/* THEIR AVATAR (LEFT) */}
        {!isMyMessage && showAvatar ? (
          <TouchableOpacity
            onPress={() =>
              pickImage(
                setTheirAvatar,
                `avatar_their_${selectedUser.id}`
              )
            }
          >
            {theirAvatar ? (
              <Image source={{ uri: theirAvatar }} style={styles.avatarBubble} />
            ) : (
              <View style={[styles.avatarBubble, styles.avatarPlaceholder]}>
                <Text style={styles.avatarLetter}>
                  {selectedUser.username.charAt(0).toUpperCase()}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        ) : (
          !isMyMessage && <View style={styles.avatarSpace} />
        )}

        {/* MESSAGE BUBBLE */}
        <View
          style={[
            styles.messageBubble,
            isMyMessage ? styles.myBubble : styles.theirBubble,
          ]}
        >
          <Text
            style={[
              styles.messageText,
              isMyMessage ? styles.myText : styles.theirText,
            ]}
          >
            {item.message}
          </Text>
          <Text
            style={[
              styles.timeText,
              isMyMessage ? styles.myTimeText : styles.theirTimeText,
            ]}
          >
            {new Date(item.created_at).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </Text>
        </View>

        {/* MY AVATAR (RIGHT) */}
        {isMyMessage && showAvatar ? (
          <TouchableOpacity
            onPress={() =>
              pickImage(setMyAvatar, `avatar_my_${currentUser.id}`)
            }
          >
            {myAvatar ? (
              <Image source={{ uri: myAvatar }} style={styles.avatarBubble} />
            ) : (
              <View style={[styles.avatarBubble, styles.avatarPlaceholder]}>
                <Text style={styles.avatarLetter}>
                  {currentUser.username.charAt(0).toUpperCase()}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        ) : (
          isMyMessage && <View style={styles.avatarSpace} />
        )}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack} style={styles.backButton}>
            <Text style={styles.backText}>‹</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() =>
              pickImage(
                setTheirAvatar,
                `avatar_their_${selectedUser.id}`
              )
            }
          >
            {theirAvatar ? (
              <Image
                source={{ uri: theirAvatar }}
                style={styles.headerAvatar}
              />
            ) : (
              <View style={[styles.headerAvatar, styles.avatarPlaceholder]}>
                <Text style={styles.avatarLetter}>
                  {selectedUser.username.charAt(0).toUpperCase()}
                </Text>
              </View>
            )}
          </TouchableOpacity>

          <Text style={styles.headerTitle}>{selectedUser.username}</Text>
        </View>

        {/* MESSAGES */}
        <FlatList
          ref={flatListRef}
          data={messages}
          renderItem={renderMessage}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.messagesContainer}
          onContentSizeChange={() =>
            flatListRef.current?.scrollToEnd({ animated: true })
          }
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>
                No messages yet. Start the conversation!
              </Text>
            </View>
          }
        />

        {/* INPUT */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Type a message..."
            value={newMessage}
            onChangeText={setNewMessage}
            multiline
            maxLength={500}
          />
          <TouchableOpacity
            style={[
              styles.sendButton,
              !newMessage.trim() && styles.sendButtonDisabled,
            ]}
            onPress={handleSend}
            disabled={!newMessage.trim()}
          >
            <Text style={styles.sendButtonText}>Send</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5" },

  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  backButton: { marginRight: 10 },
  backText: { fontSize: 32, color: "#007AFF", fontWeight: "600" },
  headerAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  avatarPlaceholder: {
    backgroundColor: "#007AFF",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarLetter: { color: "#fff", fontSize: 18, fontWeight: "bold" },
  headerTitle: { fontSize: 18, fontWeight: "600", flex: 1 },

  messagesContainer: { padding: 10, flexGrow: 1 },
  messageRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    marginVertical: 5,
  },
  myRow: { alignSelf: "flex-end" },
  theirRow: { alignSelf: "flex-start" },

  avatarBubble: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  avatarSpace: { width: 36, height: 36 },

  messageBubble: {
    padding: 10,
    borderRadius: 16,
    maxWidth: "75%",
  },
  myBubble: {
    backgroundColor: "#007AFF",
    marginLeft: 8,
    borderBottomRightRadius: 5,
  },
  theirBubble: {
    backgroundColor: "#fff",
    marginRight: 8,
    borderBottomLeftRadius: 5,
  },
  messageText: { fontSize: 16 },
  myText: { color: "#fff" },
  theirText: { color: "#333" },

  timeText: { fontSize: 10, marginTop: 4 },
  myTimeText: { color: "rgba(255,255,255,0.7)", textAlign: "right" },
  theirTimeText: { color: "#999" },

  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 100,
  },
  emptyText: { fontSize: 16, color: "#999" },

  inputContainer: {
    flexDirection: "row",
    padding: 10,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#e0e0e0",
    alignItems: "center",
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginRight: 10,
    maxHeight: 100,
    fontSize: 16,
    backgroundColor: "#f9f9f9",
  },
  sendButton: {
    backgroundColor: "#007AFF",
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  sendButtonDisabled: { backgroundColor: "#ccc" },
  sendButtonText: { color: "#fff", fontWeight: "600", fontSize: 16 },
});

export default ChatScreen;