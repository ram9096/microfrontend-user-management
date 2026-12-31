
import { configureStore } from "@reduxjs/toolkit";

import authReducer, { login, logout } from "./authSlice.js";
import settingsReducer, {
  setTheme,
  setNotification
} from "./settingsSlice.js";

const store = configureStore({
  reducer: {
    auth: authReducer,
    settings: settingsReducer
  }
});

export {
  login,
  logout,
  setTheme,
  setNotification
};

export default store;
