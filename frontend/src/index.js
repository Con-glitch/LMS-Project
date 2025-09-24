import React from 'react';
import ReactDOM from 'react-dom/client';  // Use 'react-dom/client' in React 18
import './index.css';
import App from './App';
import { Provider } from 'react-redux';
import store from './Redux/store';

// Create root using createRoot API
const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <Provider store={store}>
    <App />
  </Provider>
);
