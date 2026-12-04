import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router'
import App from './App.tsx'
import { ArticlePage } from './pages/ArticlePage/ArticlePage.tsx'
import { ErrorPage } from './pages/ErrorPage/ErrorPage.tsx'
import { HomePage } from './pages/HomePage/HomePage.tsx'
import { SearchPage } from './pages/SearchPage/SearchPage.tsx'

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorPage />,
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
