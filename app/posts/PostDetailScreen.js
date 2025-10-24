import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  StyleSheet,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import CustomModal from "../components/CustomModel";
import theme from "../utils/theme";
import Loader from "../components/Loader";
import Button from "../components/Button";

export default function PostDetailScreen() {
  const { postId, title, body } = useLocalSearchParams();
  const [postTitle, setPostTitle] = useState(title);
  const [postBody, setPostBody] = useState(body);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [mode, setMode] = useState("add");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [commentBody, setCommentBody] = useState("");
  const [editId, setEditId] = useState(null);
  const [editPostModal, setEditPostModal] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const fetchComments = async () => {
      try {
        const res = await fetch(
          `https://jsonplaceholder.typicode.com/comments?postId=${postId}`
        );
        const data = await res.json();
        setComments(data);
      } catch (err) {
        console.error("Error fetching comments:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchComments();
  }, []);

  const handleDeletePost = () => {
    Alert.alert("Delete Post", "Are you sure you want to delete this post?", [
      { text: "Cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          Alert.alert("Deleted!", "Post deleted successfully.");
          router.back();
        },
      },
    ]);
  };

  const handleEditPost = () => {
    if (!postTitle.trim() || !postBody.trim()) {
      Alert.alert("Error", "Please fill both fields");
      return;
    }
    setEditPostModal(false);
    Alert.alert("Updated!", "Post updated successfully.");
  };

  const handleDeleteComment = (id) => {
    Alert.alert("Delete Comment", "Are you sure?", [
      { text: "Cancel" },
      {
        text: "Delete",
        onPress: () =>
          setComments((prev) => prev.filter((comment) => comment.id !== id)),
      },
    ]);
  };

  const openAddModal = () => {
    setMode("add");
    setName("");
    setEmail("");
    setCommentBody("");
    setModalVisible(true);
  };

  const openEditModal = (comment) => {
    setMode("edit");
    setName(comment.name);
    setEmail(comment.email);
    setCommentBody(comment.body);
    setEditId(comment.id);
    setModalVisible(true);
  };

  const handleSave = () => {
    if (!name.trim() || !email.trim() || !commentBody.trim()) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    if (mode === "add") {
      const newComment = {
        postId,
        id: Date.now(),
        name,
        email,
        body: commentBody,
      };
      setComments((prev) => [newComment, ...prev]);
    } else if (mode === "edit") {
      setComments((prev) =>
        prev.map((c) =>
          c.id === editId ? { ...c, name, email, body: commentBody } : c
        )
      );
    }

    setModalVisible(false);
    setName("");
    setEmail("");
    setCommentBody("");
    setEditId(null);
  };

  if (loading) {
    return (
      <View>
        <Loader text="Loading post details..." />
      </View>
    );
  }

  return (
    <View style={styles.mainView}>
      <View style={styles.mainChildView} >
        <Text style={styles.postTitle}>{postTitle}</Text>
        <Text style={styles.postBody}>{postBody}</Text>

        <View style={styles.editingView}>
          <Button onPress={() => setEditPostModal(true)} title={'Edit Post'} buttonStyle={styles.editButton} textStyle={styles.text} />
          <Button onPress={handleDeletePost} title={'Delete Post'} buttonStyle={styles.deleteButton} textStyle={styles.text} />
        </View>
      </View>

      <Button onPress={openAddModal} title={'Add Comment'} buttonStyle={styles.addComment} textStyle={styles.comment} />

      <FlatList
        data={comments}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.flatList}
        renderItem={({ item }) => (
          <View style={styles.flatListView} >
            <Text style={styles.itemName}>{item.name}</Text>
            <Text style={styles.itemEmail}>{item.email}</Text>
            <Text style={styles.itemBody}>{item.body}</Text>
            <View style={styles.itemButtons}>
              <Button onPress={() => openEditModal(item)} title={'Edit'} buttonStyle={[styles.addComment, { backgroundColor: theme.colors.textSecondary, }]} textStyle={styles.comment} />
              <Button onPress={()=> handleDeleteComment(item.id)} title={'Delete'} buttonStyle={[styles.addComment, { backgroundColor: theme.colors.delete, }]} textStyle={styles.comment} />
            </View>
          </View>
        )}
      />

      <CustomModal
        visible={modalVisible}
        title={mode === "add" ? "Add New Comment" : "Edit Comment"}
        fields={[
          { label: "Name", value: name, onChange: setName },
          { label: "Email", value: email, onChange: setEmail },
          {
            label: "Comment",
            value: commentBody,
            onChange: setCommentBody,
            multiline: true,
          },
        ]}
        onSave={handleSave}
        onCancel={() => setModalVisible(false)}
        saveText={mode === "add" ? "Add" : "Save"}
      />

      <CustomModal
        visible={editPostModal}
        title="Edit Post"
        fields={[
          { label: "Title", value: postTitle, onChange: setPostTitle },
          {
            label: "Body",
            value: postBody,
            onChange: setPostBody,
            multiline: true,
          },
        ]}
        onSave={handleEditPost}
        onCancel={() => setEditPostModal(false)}
        saveText="Save" />
    </View>
  );
}

const styles = StyleSheet.create({
  mainView: {
    flex: theme.flex.one,
    padding: theme.padding.medium,
    // backgroundColor: theme.colors.text
  },
  mainChildView: {
    backgroundColor: theme.colors.text,
    padding: theme.padding.large,
    borderRadius: theme.radius.medium,
    marginBottom: theme.margin.large,
    elevation: theme.elevation.low,
  },
  postTitle: {
    fontSize: theme.font.extraLarge,
    fontWeight: theme.font.bold,
  },
  postBody: {
    marginTop: theme.margin.small,
  },
  editingView: {
    flexDirection: theme.flex.row,
    marginTop: theme.margin.medium,
    gap: theme.gap.medium,
  },
  editButton: {
    backgroundColor: theme.colors.textPrimary,
    padding: theme.padding.small,
    borderRadius: theme.radius.small,
  },
  deleteButton: {
    backgroundColor: theme.colors.delete,
    padding: theme.padding.small,
    borderRadius: theme.radius.small,
  },
  text: {
    color: theme.colors.text,
  },
  addComment: {
    backgroundColor: theme.colors.textPrimary,
    padding: theme.padding.medium,
    borderRadius: theme.radius.small,
    marginBottom: theme.margin.medium,
  },
  comment: {
    color: theme.colors.text,
    textAlign: theme.align.center,
  },
  flatListView: {
    backgroundColor: theme.colors.text,
    padding: theme.padding.medium,
    borderRadius: theme.radius.medium,
    marginBottom: theme.margin.medium,
    elevation: theme.elevation.low,
    width: theme.width.full
  },
  itemName: {
    fontWeight: theme.font.bold,
  },
  itemEmail: {
    color: theme.colors.textSecondary,
  },
  itemBody: {
    marginTop: theme.margin.small,
  },
  itemButtons: {
    flexDirection: theme.flex.row,
    marginTop: theme.margin.small,
    gap: theme.gap.medium,
  },
  flatList: {
    paddingBottom: theme.padding.xxLarge
  }
})