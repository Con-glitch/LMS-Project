import { configureStore } from '@reduxjs/toolkit'; // Use configureStore instead of createStore
import rootReducer from './rootReduer';
import { composeWithDevTools } from 'redux-devtools-extension';

const store = configureStore({
  reducer: rootReducer, // rootReducer remains the same
  devTools: composeWithDevTools(), // Enable devTools
});

export default store;
