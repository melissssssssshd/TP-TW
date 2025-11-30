import storage from 'redux-persist/lib/storage';

const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['auth'], // Seul le slice auth sera persisté
  blacklist: ['products'], // Empêche la persistance du slice products
};

export default persistConfig;
