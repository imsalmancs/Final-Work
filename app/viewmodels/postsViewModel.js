import { getData, saveData } from '../utils/storage';

export const getPosts = async (userId) => {
  const all = await getData('posts');
  return all.filter((p) => p.userId == userId);
};

export const addPost = async (userId, title, body) => {
  const all = await getData('posts');
  const newPost = { id: Date.now(), userId, title, body };
  await saveData('posts', [newPost, ...all]);
};

export const updatePost = async (id, title, body) => {
  const all = await getData('posts');
  const updated = all.map((p) => (p.id == id ? { ...p, title, body } : p));
  await saveData('posts', updated);
};

export const deletePost = async (id) => {
  const all = await getData('posts');
  const filtered = all.filter((p) => p.id !== id);
  await saveData('posts', filtered);
};
