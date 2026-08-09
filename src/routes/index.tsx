import { createBrowserRouter, createRoutesFromElements, Route } from "react-router-dom";
import Home from "../Pages";
import RootLayout from "../Pages/Layout";
import ProtectedRoute from "../Components/Auth/ProtectedRoute";
import Login from "../Pages/Login";
import Signup from "../Pages/Signup";
import Todos from "../Pages/Todos";
import Profile from "../Pages/Profile";

const storageKey = "user";
const userDataString = localStorage.getItem(storageKey);
const userData = userDataString ? JSON.parse(userDataString) : null;

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<RootLayout />}>
  
      <Route index element={<Home />} />


      <Route
        path="login"
        element={
          <ProtectedRoute
            isAllowed={!userData?.jwt}
            redirectPath="/todos"
            data={userData}
          >
            <Login />
          </ProtectedRoute>
        }
      />

     
      <Route
        path="signup"
        element={
          <ProtectedRoute
            isAllowed={!userData?.jwt}
            redirectPath="/signup"
            data={userData}
          >
            <Signup />
          </ProtectedRoute>
        }
      />
      <Route
        path="profile"
        element={
          <ProtectedRoute
            isAllowed={Boolean(userData?.jwt)}
            redirectPath="/login"
            data={userData}
          >
            <Profile />
          </ProtectedRoute>
        }
      />

      
      <Route
        path="todos"
        element={
          <ProtectedRoute
            isAllowed={Boolean(userData?.jwt)}
            redirectPath="/login"
            data={userData}
          >
            <Todos />
          </ProtectedRoute>
        }
      />
    </Route>
  )
);

export default router;