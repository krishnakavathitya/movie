import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { WatchlistProvider } from './context/WatchlistContext..jsx';


const queryClient = new QueryClient({
  defaultOptions:{
     queries:{
      staleTime: 1000 * 60* 5,
      cacheTime: 1000 * 60 * 30,
      retry:2,
      refetchOnReconnect: true,
      refetchOnWindowFocus: false, 
      
    },
  },
});

createRoot(document.getElementById('root')).render(

  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <WatchlistProvider>
         <App />
      </WatchlistProvider>
      
       <ReactQueryDevtools initialIsOpen={false}/>
    </QueryClientProvider>
   
  </StrictMode>,
  
)


