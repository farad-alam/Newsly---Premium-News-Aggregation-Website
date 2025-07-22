import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { RouterProvider } from "react-router";
import router from "./router/router";
import { ThemeProvider } from "./components/theme-provider.jsx";
import Root from "./layout/Root.jsx";
import { ArticleProvider } from "./context/ArticleContext";
import { AuthProvider } from "./context/AuthContext";
 import { ToastContainer} from "react-toastify";
 import { QueryClient, QueryClientProvider } from "@tanstack/react-query";


 const queryClient = new QueryClient();
 
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <ArticleProvider>
          <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
            <ToastContainer />
            <RouterProvider router={router}>
              {/* <Root></Root> */}
            </RouterProvider>
          </ThemeProvider>
        </ArticleProvider>
      </AuthProvider>
    </QueryClientProvider>
  </StrictMode>
);
