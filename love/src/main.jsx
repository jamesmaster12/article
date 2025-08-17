import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ContentShow from './component/contentShow'
import {RouterProvider, createBrowserRouter} from 'react-router-dom'

const router = createBrowserRouter([{
  path : "/",
  element : <App/>,
},{
  path : "/content-info",
  element : <ContentShow/>
}
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
    {/* <App /> */}
  </StrictMode>,
)
