import Bannar from './Component/Bannar'
import RootLayout from './RootLayout';
import {createBrowserRouter,RouterProvider} from "react-router";
import Projects  from './Component/Projects'
import Awards  from './Component/Awards'
import Testimonials from './Component/Testimonials'
import Blog from './Component/Blog'
import Contact from './Component/Contact'




const router = createBrowserRouter([
 
    {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: Bannar },
      { path: "projects", Component: Projects },
      { path: "awards", Component: Awards },
      { path: "testimonials", Component: Testimonials },
      { path: "blog", Component: Blog },
      { path: "contact", Component: Contact },
    ],
  },
]);
function App() {
  
  return (
    <>
     <RouterProvider router={router} />
    </>
  )
}

export default App
  