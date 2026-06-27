import React from "react";
import ReactDOM from "react-dom/client";
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import App from "./App";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Library from "./pages/Library";
import Search from "./pages/Search";
import Artist from "./pages/Artist";
import Album from "./pages/Album";

import { PlayerProvider } from "./context/PlayerContext";

import "./index.css";

ReactDOM.createRoot(
  document.getElementById("root")
).render(
  <React.StrictMode>

    <PlayerProvider>

      <BrowserRouter>

        <Routes>

          <Route
            path="/"
            element={<App />}
          />

          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/register"
            element={<Register />}
          />

          <Route
            path="/library"
            element={<Library />}
          />

          <Route
            path="/search"
            element={<Search />}
          />

          <Route
            path="/artist"
            element={<Artist />}
          />

          <Route
            path="/album"
            element={<Album />}
          />

        </Routes>

      </BrowserRouter>

    </PlayerProvider>

  </React.StrictMode>
);