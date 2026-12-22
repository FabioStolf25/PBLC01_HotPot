import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./auth/AuthContext";
import { ThemeProvider } from "./theme/ThemeContext";
import PrivateRoute from "./routes/PrivateRoute";
import { LoginPage } from "./pages/LoginPage/LoginPage";
import { RegisterPage } from "./pages/RegisterPage/RegisterPage";
import { HomePage } from "./pages/HomePage/HomePage";
import { EventsListPage } from "./pages/EventsListPage/EventsListPage";
import { EventDetailsPage } from "./pages/EventDetailsPage/EventDetailsPage";
import { EventPage } from "./pages/EventPage/EventPage";
import { CommentsListPage } from "./pages/CommentsListPage/CommentsListPage";
import { InterestsListPage } from "./pages/InterestsListPage/InterestsListPage";
import { ProfilePage } from "./pages/ProfilePage/ProfilePage";

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          {" "}
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/cadastro" element={<RegisterPage />} />
            <Route
              path="/"
              element={
                <PrivateRoute>
                  <HomePage />
                </PrivateRoute>
              }
            />
            <Route
              path="/eventos"
              element={
                <PrivateRoute>
                  <EventsListPage />
                </PrivateRoute>
              }
            />
            <Route
              path="/eventos/novo"
              element={
                <PrivateRoute>
                  <EventPage />
                </PrivateRoute>
              }
            />
            <Route
              path="/eventos/:id"
              element={
                <PrivateRoute>
                  <EventDetailsPage />
                </PrivateRoute>
              }
            />
            <Route
              path="/comentarios"
              element={
                <PrivateRoute>
                  <CommentsListPage />
                </PrivateRoute>
              }
            />
            <Route
              path="/interesses"
              element={
                <PrivateRoute>
                  <InterestsListPage />
                </PrivateRoute>
              }
            />
            <Route
              path="/perfil"
              element={
                <PrivateRoute>
                  <ProfilePage />
                </PrivateRoute>
              }
            />
          </Routes>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}
export default App;
