import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {createBrowser} from 'react-router-dom'
import  Layoutfromimportimport Productimportimportimportimportimport Memoization from './components/Memoization'
 Reducer from './components/Reducer'
 NotFound from './components/NotFound'
 Contact from './components/Contact'
 Product from './components/Product'
 from './components/Product'
 { Children } from 'react'
 './components/comman/Layout'
 input Home from "./components/Register"; 

createBrowserRouter([
  {
    path:'',
    element:<layout/>,
    children: [
      {
        index: true,
        element: <Home/>,
      },
      {
        path: "register",
        element:<Register/>,
      },
      // {
      //   path:"products/:id",
      //   element:<Product/>,
      // },
      {
        path:"contact",
        element: <Contact/>,
      },
      {
        path:"reducer",
        element:<Reducer/>,
      },
      {
        path: "memoization",
        element: <Memoization/>,
      },
      {
        path:"*",
        element:<NotFound/>,
      },
    ]
  },
  

])

function App() {
  

  return (
    <>
     <RouterProvider router= {router/>}
    </>
  )
}

export default App
