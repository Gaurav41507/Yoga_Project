 import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {QueryClient, QueryClientProvider} from '@tanstack/react-query';
import { LanguageProvider } from "./context/LanguageContext";
import React from 'react'



const queryClient = new QueryClient();

createRoot(document.getElementById('root')).render(

  <StrictMode>
    <QueryClientProvider client={queryClient}>
    <LanguageProvider>
    <App />
    </LanguageProvider>
    </QueryClientProvider>
  </StrictMode>
);
