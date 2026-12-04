import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router'
import App from './App.tsx'
import { ArticlePage } from './pages/Article/index.tsx'
import { Error } from './pages/Error/index.tsx'
import { HomePage } from './pages/Home/index.tsx'
import { SearchPage } from './pages/Search/index.tsx'

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <Error />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "home",
        element: <HomePage />,
      },
      {
        path: "article/:id/:slug",
        element: <ArticlePage />,
      },
      {
        path: "search",
        element: <SearchPage />
      }
    ]
  }
]);


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
