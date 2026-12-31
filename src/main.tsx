
import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { store } from './redux/store';
import {QueryClient, QueryClientProvider} from '@tanstack/react-query';
import App from './App';
import './index.css';

// Create Query Client
const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    {/* Redux Provider */}
    <Provider store={store}>
      {/* TanStack Query Provider */}
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>

    </Provider>
  </React.StrictMode>
);
 