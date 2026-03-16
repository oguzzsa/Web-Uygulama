import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Context
import { DarkModeProvider } from "./shared/context/DarkModeContext";

// Layout
import MainLayout from "./shared/layout/MainLayout";

// Protected Route
import ProtectedRoute from "./shared/components/ProtectedRoute";

// Pages
import Home from "./features/user/pages/Home";
import About from "./features/user/pages/About";
import Contact from "./features/user/pages/Contact";
import NotFound from "./features/user/pages/NotFound";
import Privacy from "./features/user/pages/Privacy";
import Terms from "./features/user/pages/Terms";
import Login from "./features/user/pages/Login.jsx";
import Register from "./features/user/pages/Register.jsx";
import Profile from "./features/user/pages/Profile.jsx";

import Blogs from "./features/blog/pages/Blogs.jsx";
import BlogDetail from "./features/blog/pages/BlogDetail.jsx";
import Posts from "./features/blog/pages/Posts.jsx";
import PostDetail from "./features/blog/pages/PostDetail.jsx";
import PostForm from "./features/blog/components/PostForm.jsx";
import AnonPostForm from "./features/blog/components/AnonPostForm.jsx";
import Anonimyazı from "./features/blog/pages/anonimyazı.jsx";

import Community from "./features/community/pages/Community.jsx";
import Chat from "./features/chat/pages/Chat.jsx";

// Helper to check auth
const useAuth = () => {
  const token = localStorage.getItem("authToken") || localStorage.getItem("drvx_token");
  const user = localStorage.getItem("user") || localStorage.getItem("drvx_user");
  return !!(token || user);
};

// Protected wrapper component
const ProtectedPage = ({ children }) => {
  const isAuth = useAuth();
  if (!isAuth) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

function App() {
  return (
    <DarkModeProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes - Herkes Erişebilir */}
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/blogs" element={<Blogs />} />
            <Route path="/blogs/:id" element={<BlogDetail />} />
            
            {/* Yazılar - Herkes Görüntüleyebilir */}
            <Route path="/posts" element={<Posts />} />
            <Route path="/posts/:id" element={<PostDetail />} />
            <Route path="/anonimyazı" element={<Anonimyazı />} />
            
            {/* Auth Pages */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Route>

          {/* Protected Routes - Giriş Gerekli */}
          <Route element={<MainLayout />}>
            <Route path="/posts/new" element={<PostForm />} />
            <Route path="/anonimyazı/new" element={<AnonPostForm />} />
            <Route path="/anonimyazı/:id/edit" element={<AnonPostForm />} />
            <Route path="/blogs/:id/edit" element={<AnonPostForm />} />

            <Route path="/community" element={<ProtectedPage><Community /></ProtectedPage>} />
            <Route path="/profile/:username" element={<ProtectedPage><Profile /></ProtectedPage>} />
            <Route path="/chat" element={<ProtectedPage><Chat /></ProtectedPage>} />
          </Route>

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </DarkModeProvider>
  );
}

export default App;

