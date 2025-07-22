import { createBrowserRouter } from "react-router";
import Root from "../layout/Root";
import Home from "../pages/Home/Home";
import AddArticle from "../pages/Add Article/AddArticle";
import AllArticles from "../pages/All Articles/AllArticles";
import ArticleDetails from "../pages/Article Details/ArticleDetails";
import MyArticles from "../pages/My Articles/MyArticles";
import PremiumArticles from "../pages/Premium Articles/PremiumArticles";
import MyProfile from "../pages/My Profile/MyProfile";
import Dashboard from "@/pages/Admin Pages/Dashboard/Dashboard";
import Login from "@/pages/auth/Login";
import Subscription from "@/pages/Subscription/Subscription";
import Payment from "@/pages/Payment/Payment";
import AdminLayout from "@/pages/Admin Pages/AdminLayout";
import AdminAllUsers from "@/pages/Admin Pages/All Users/AdminAllUsers";
import AdminAllArticles from "@/pages/Admin Pages/All Articles/AdminAllArticles";
import AddPublisher from "@/pages/Admin Pages/Add Publisher/AddPublisher";
import AdminRoute from "./AdminRoute";
import PrivateRoute from "./PrivateRoute";
import Signup from "@/pages/auth/Signup";
import EditArticles from "@/pages/Edit Aricle/EditArticles";
import NotFound from "@/pages/Not Found/NotFound";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "/add-article",
        element: (
          <PrivateRoute>
            <AddArticle />
          </PrivateRoute>
        ),
      },
      {
        path: "/articles",
        element: (
          <PrivateRoute>
            <AllArticles />
          </PrivateRoute>
        ),
      },
      {
        path: "/article/:id",
        element: (
          <PrivateRoute>
            <ArticleDetails />
          </PrivateRoute>
        ),
      },
      {
        path: "/article/edit/:articleID",
        element: (
          <PrivateRoute>
            <EditArticles />
          </PrivateRoute>
        ),
      },
      {
        path: "/my-articles",
        element: (
          <PrivateRoute>
            <MyArticles />
          </PrivateRoute>
        ),
      },
      {
        path: "/profile",
        element: (
          <PrivateRoute>
            <MyProfile />
          </PrivateRoute>
        ),
      },
      {
        path: "/premium-article",
        element: (
          <PrivateRoute>
            <PremiumArticles />
          </PrivateRoute>
        ),
      },
      {
        path: "/subscription",
        element: (
          <PrivateRoute>
            <Subscription />
          </PrivateRoute>
        ),
      },
      {
        path: "/payment",
        element: (
          <PrivateRoute>
            <Payment />
          </PrivateRoute>
        ),
      },
      // auth routes
      {
        path: "/login",
        Component: Login,
      },
      {
        path: "/signup",
        Component: Signup,
      },
    ],
  },

  // admin routes
  {
    path: "/admin",
    element: (
      <AdminRoute>
        <AdminLayout />
      </AdminRoute>
    ),
    children: [
      {
        index: true,
        element: (
          <AdminRoute>
            <Dashboard />
          </AdminRoute>
        ),
      },
      {
        path: "alluser",
        element: (
          <AdminRoute>
            <AdminAllUsers />
          </AdminRoute>
        ),
      },
      {
        path: "allarticles",
        element: (
          <AdminRoute>
            <AdminAllArticles />
          </AdminRoute>
        ),
      },
      {
        path: "add-publisher",
        element: (
          <AdminRoute>
            <AddPublisher />
          </AdminRoute>
        ),
      },
    ],
  },

  // notfound
  {
    path :"*",
    element : <NotFound/>

  }
]);

export default router;
