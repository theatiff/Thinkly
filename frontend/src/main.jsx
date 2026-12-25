import React from 'react'
import ReactDOM from 'react-dom/client'
import CssBaseline from '@mui/material/CssBaseline';

import './index.css'
import { ThemeProvider, createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: { primary: { main: '#3b6fe0' } },
  typography: { button: { textTransform: 'none' } },
});
import { RouterProvider } from 'react-router-dom';
import router from './routes/router.jsx';
import Provider from '../provider/Provider.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
    <CssBaseline>
      <Provider>
        <RouterProvider router={router} />
      </Provider>
    </CssBaseline>
    </ThemeProvider>
  </React.StrictMode>,
)
