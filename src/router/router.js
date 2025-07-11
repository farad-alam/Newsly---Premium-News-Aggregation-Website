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

const router = createBrowserRouter([
    {
        path: "/",
        Component : Root,
        children : [
            {
                index : true,
                Component : Home
            },
            {
                path : "/add-article",
                Component : AddArticle
            },
            {
                path : "/articles",
                Component : AllArticles
            },
            {
                path : "/article/:articleID",
                Component : ArticleDetails
            },
            {
                path : "/my-articles",
                Component : MyArticles
            },
            {
                path : "/profile",
                Component : MyProfile

            },
            {
                path : "/premium-article",
                Component : PremiumArticles
            },

            // admin routes
            {
                path : "/admin/dashboard",
                Component : Dashboard
            }
        ]
    }
])

export default router