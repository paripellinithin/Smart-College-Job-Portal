// --- FILE: src/index.js (UPDATED) ---
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { Provider } from 'react-redux';
import store from './store/store';
// We import the new setup function from our axios file.
import { setupInterceptors } from './api/axios';

// --- THIS IS THE FIX ---
// We call the setup function here, passing in the fully created store.
// This "injects" the store into the axios interceptor without creating a loop.
setupInterceptors(store);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);
