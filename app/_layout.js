import { Stack } from "expo-router";
import Status from "./components/Status";

export default function Layout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Status/>
      <Stack.Screen name="users/UsersScreen" options={{ title: "Users" }} />
      <Stack.Screen name="users/UserPostsScreen" options={{ title: "Posts" }} />
      <Stack.Screen name="posts/PostDetailScreen" options={{ title: "Post Details" }} />
      <Stack.Screen name="comments/CommentListScreen" options={{ title: "Comment Details" }} />
    </Stack>
  );
}
