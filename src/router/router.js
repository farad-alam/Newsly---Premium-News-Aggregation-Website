import {createBrowserRouter} from 'react-router'
import Root from '../layout/Root'
import Home from '../pages/Home/Home'
import AddArticle from '../pages/Add Article/AddArticle'
import AllArticles from '../pages/All Articles/AllArticles'
import ArticleDetails from '../pages/Article Details/ArticleDetails'
import MyArticles from '../pages/My Articles/MyArticles'
import PremiumArticles from '../pages/Premium Articles/PremiumArticles'
import MyProfile from '../pages/My Profile/MyProfile'
import Dashboard from '@/pages/Admin Pages/Dashboard/Dashboard'
import Login from '@/pages/auth/Login'
import Subscription from '@/pages/Subscription/Subscription'
import Payment from '@/pages/Payment/Payment'
import AdminLayout from '@/pages/Admin Pages/AdminLayout'
import AdminAllUsers from '@/pages/Admin Pages/All Users/AdminAllUsers'
import AdminAllArticles from '@/pages/Admin Pages/All Articles/AdminAllArticles'
import AddPublisher from '@/pages/Admin Pages/Add Publisher/AddPublisher'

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
        Component: AddArticle,
      },
      {
        path: "/articles",
        Component: AllArticles,
      },
      {
        path: "/article/:id",
        Component: ArticleDetails,
      },
      {
        path: "/my-articles",
        Component: MyArticles,
      },
      {
        path: "/profile",
        Component: MyProfile,
      },
      {
        path: "/premium-article",
        Component: PremiumArticles,
      },
      {
        path: "/subscription",
        Component: Subscription,
      },
      {
        path: "/payment",
        Component: Payment,
      },
      // auth routes
      {
        path: "/login",
        Component: Login,
      },
    ],
  },
  
  // admin routes
  {
    path: "/admin",
    Component: AdminLayout,
    children: [
      {
        index: true,
        Component: Dashboard,
      },
      {
        path: "alluser",
        Component: AdminAllUsers,
      },
      {
        path: "allarticles",
        Component: AdminAllArticles,
      },
      {
        path: "add-publisher",
        Component: AddPublisher,
      },
    ],
  },
]);

export default router