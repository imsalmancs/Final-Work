import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator, Alert, StyleSheet, } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import CustomModal from "../components/CustomModel";
import theme from "../utils/theme";
import Loader from "../components/Loader";
import Button from "../components/Button";
import Status from "../components/Status";
export default function UserPostsScreen() {
  const { userId, userName } = useLocalSearchParams();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [mode, setMode] = useState("add");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [editId, setEditId] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await fetch(
          `https://jsonplaceholder.typicode.com/posts?userId=${userId}`
        );
        const data = await res.json();
        setPosts(data);
      } catch (err) {
        console.error("Error fetching posts:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  const openAddModal = () => {
    setMode("add");
    setTitle("");
    setBody("");
    setModalVisible(true);
  };

  const openEditModal = (post) => {
    setMode("edit");
    setTitle(post.title);
    setBody(post.body);
    setEditId(post.id);
    setModalVisible(true);
  };

  const handleSave = () => {
    if (!title.trim() || !body.trim()) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    if (mode === "add") {
      const newPost = {
        userId,
        id: Date.now(),
        title,
        body,
      };
      setPosts((prev) => [newPost, ...prev]);
    } else if (mode === "edit") {
      setPosts((prev) =>
        prev.map((p) => (p.id === editId ? { ...p, title, body } : p))
      );
    }

    setModalVisible(false);
    setTitle("");
    setBody("");
    setEditId(null);
  };

  const handleDelete = (id) => {
    Alert.alert("Delete Post", "Are you sure you want to delete this post?", [
      { text: "Cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () =>
          setPosts((prev) => prev.filter((post) => post.id !== id)),
      },
    ]);
  };

  if (loading) {
    return (
      <View>
        <Loader text="Loading posts..." />
      </View>
    );
  }

  return (
    <View style={styles.mainView}>
      <Status/>
      <Text style={styles.userName}>{userName}'s Posts</Text>

      <Button onPress={openAddModal} title={'Add New Post'} textStyle={styles.btnTxt} buttonStyle={styles.btnStyle} />

      <FlatList
        data={posts}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.flatList}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() =>
              router.push({
                pathname: "/posts/PostDetailScreen",
                params: {
                  postId: item.id,
                  title: item.title,
                  body: item.body,
                },
              })
            }
            style={styles.postItem}
          >
            <Text style={styles.postTitle}>{item.title}</Text>
            <Text numberOfLines={2}>{item.body}</Text>

            <View style={styles.btnView}>
              <Button onPress={() => openEditModal(item)} title={'Edit'} buttonStyle={styles.editBtn} textStyle={styles.btnTxt} />
              <Button onPress={() => handleDelete(item.id)} title={'Delete'} buttonStyle={[styles.editBtn, {backgroundColor: theme.colors.delete}]} textStyle={styles.btnTxt} />
            </View>
          </TouchableOpacity>
        )}
      />

      <CustomModal
        visible={modalVisible}
        title={mode === "add" ? "Add New Post" : "Edit Post"}
        fields={[
          { label: "Title", value: title, onChange: setTitle },
          { label: "Body", value: body, onChange: setBody, multiline: true },
        ]}
        onSave={handleSave}
        onCancel={() => setModalVisible(false)}
        saveText={mode === "add" ? "Add" : "Save"}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  mainView: {
    flex: theme.flex.one,
    padding: theme.padding.medium,
    backgroundColor: theme.colors.text
  },
  userName: {
    fontSize: theme.font.large,
    fontWeight: theme.font.bold,
    textAlign: theme.align.center,
    marginBottom: theme.margin.medium,
  },
  btnTxt: {
    color: theme.colors.text,
    textAlign: theme.align.center
  },
  btnStyle: {
    backgroundColor: theme.colors.textPrimary,
    padding: theme.padding.medium,
    borderRadius: theme.radius.small,
    marginBottom: theme.margin.medium,
  },
  postItem: {
    backgroundColor: theme.colors.background,
    padding: theme.padding.medium,
    borderRadius: theme.radius.medium,
    marginBottom: theme.margin.medium,
    elevation: theme.elevation.low,
  },
  postTitle: { fontWeight: theme.font.bold, fontSize: theme.font.regular },
  editBtn: {
    backgroundColor: theme.colors.textSecondary,
    padding: theme.padding.small,
    borderRadius: theme.radius.small,
  },
  btnView: { 
    flexDirection: theme.flex.row, 
    marginTop: theme.margin.small, 
    gap: 10 
  },
  flatList: {
    paddingBottom: theme.padding.xxLarge
  }
}) 