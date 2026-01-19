import { configureStore } from "@reduxjs/toolkit";
import rootReducer from "./root-reducer";
import thunk from "redux-thunk";
import logger from "redux-logger";

const middleware = [thunk];
if (process.env.NODE_ENV === "development") {
  middleware.push(logger);
}

const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(middleware),
  devTools: process.env.NODE_ENV !== "production",
});

export default store;