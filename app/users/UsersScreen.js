import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import theme from './../utils/theme';
import Loader from "../components/Loader";
import Status from "../components/Status";

export default function UsersScreen() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const router = useRouter();

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        console.log("Fetching users...");
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        console.log("Response status:", response.status);
        const data = await response.json();
        console.log("Fetched users:", data);
        setUsers(data);
      } catch (err) {
        console.log("Error fetching users:", err);
        setError("Failed to fetch users");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) {
    return (
      <View>
        <Loader text="Loading Users..." />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.error}>
        <Text style={{ color: theme.colors.delete }}>{error}</Text>
      </View>
    );
  }

  if (users.length === 0) {
    return (
      <View style={styles.error}>
        <Text>No users found</Text>
      </View>
    );
  }

  return (
    <View style={styles.mainView}>
      <Status/>
      <Text style={styles.users}>Users</Text>
      <FlatList
        data={users}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View>
            <TouchableOpacity style={styles.itemViewChild}
              onPress={() =>
                router.push({
                  pathname: "/users/UserPostsScreen",
                  params: { userId: item.id, userName: item.name },
                })}>
              <View style={styles.itemDetail} >
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemEmail} >{item.email}</Text>
                <Text style={styles.itemEmail} >{item.company?.name}</Text>
              </View>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  error: {
    flex: theme.flex.one,
    justifyContent: theme.align.center,
    alignItems: theme.align.center
  },
  mainView: {
    flex: theme.flex.one,
    padding: theme.padding.medium,
    backgroundColor: theme.colors.text,
    width: theme.width.full,
    marginBottom: theme.margin.extraLarge
  },
  users: {
    fontSize: theme.font.extraLarge,
    fontWeight: theme.font.bold,
    marginBottom: theme.margin.medium
  },
  itemViewChild: {
    backgroundColor: theme.colors.background,
    borderRadius: theme.radius.medium,
    marginBottom: theme.margin.medium,
    elevation: theme.elevation.low,
    width: theme.width.full
  },
  itemDetail: {
    padding: theme.padding.medium,
    width: '90%'
  },
  itemName: {
    fontWeight: theme.font.bold,
    fontSize: theme.font.regular,
    color: theme.colors.textPrimary
  },
  itemEmail: {
    color: theme.colors.textSecondary
  },
})