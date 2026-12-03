import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import './index.css'
import MainLayout from './components/MainLayout/MainLayout.jsx';
import PokemonListView from "./pages/PokemonList/PokemonListView.jsx"
import PokemonDetailView from "./pages/PokemonDetail/PokemonDetailView.jsx"
import NotFound from "./pages/NotFound/NotFound.jsx"
import FailLoading from './components/FailLoading/FailLoading.jsx';

const router = createBrowserRouter([
{
    path: "/",                            // Parent
    element: <MainLayout />,
    children: [ {
        path: "/",                        // Default Page
        element: <PokemonListView />,
      },
      {
        path: "/pokemon/:nameOrId",       // Detail after clicked card in List Page
        element: <PokemonDetailView />,
      },
      {
        path: "/NotFound",                // Not Found Page
        element: <NotFound />,
      },
      {
        path: "/*",                // Test Page -- รอลบ
        element: <FailLoading />,
      },
    ] }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />,
  </StrictMode>,
)
