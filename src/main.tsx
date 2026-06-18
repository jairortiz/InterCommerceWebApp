import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter } from 'react-router-dom';
import { queryClient } from './lib/queryClient.ts';
import { ReactQueryDevtools} from "@tanstack/react-query-devtools";
import './index.css';
import App from './App.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <ReactQueryDevtools initialIsOpen={false}/>
        <App />
      </BrowserRouter>
    </QueryClientProvider>    
  </StrictMode>,
)
