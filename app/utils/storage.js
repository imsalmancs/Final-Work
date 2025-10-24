import AsyncStorage from '@react-native-async-storage/async-storage';

export const saveData = async (key, data) => {
  await AsyncStorage.setItem(key, JSON.stringify(data));
};

export const getData = async (key) => {
  const saved = await AsyncStorage.getItem(key);
  return saved ? JSON.parse(saved) : [];
};
