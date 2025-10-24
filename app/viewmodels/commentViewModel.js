import { getData, saveData } from '../utils/storage';

export const getComments = async (postId) => {
  return await getData(`comments_${postId}`);
};

export const addComment = async (postId, body) => {
  const comments = await getData(`comments_${postId}`);
  const newComment = { id: Date.now(), name: 'You', body };
  await saveData(`comments_${postId}`, [newComment, ...comments]);
};

export const updateComment = async (postId, id, body) => {
  const comments = await getData(`comments_${postId}`);
  const updated = comments.map((c) => (c.id === id ? { ...c, body } : c));
  await saveData(`comments_${postId}`, updated);
};

export const deleteComment = async (postId, id) => {
  const comments = await getData(`comments_${postId}`);
  const filtered = comments.filter((c) => c.id !== id);
  await saveData(`comments_${postId}`, filtered);
};
