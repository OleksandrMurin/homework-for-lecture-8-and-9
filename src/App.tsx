import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import { ProtectedRoute } from "./components/ProtectedRoute";
import HomePage from "./layouts/HomePage";
import Layout from "./layouts/Layout";
import LoginPage from "./layouts/LoginPage";
import NewPost from "./layouts/NewPost";
import RegisterPage from "./layouts/RegisterPage";
import StipePage from "./layouts/StipePage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<StipePage />} />
          <Route
            path="home"
            element={
              <ProtectedRoute mode="guest">
                <HomePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="new-post"
            element={
              <ProtectedRoute mode="guest">
                <NewPost />
              </ProtectedRoute>
            }
          />
        </Route>
        <Route
          path="/login"
          element={
            <ProtectedRoute mode="user">
              <LoginPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/register"
          element={
            <ProtectedRoute mode="user">
              <RegisterPage />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
