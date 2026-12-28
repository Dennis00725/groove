import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import PlayerBar from "./PlayerBar";
import { recentlyPlayed } from "../data/mock";
import "./Layout.css";

// The frame of the house: sidebar on the left, the current page on the right, player along the floor.
export default function Layout() {
  return (
    <div className="app">
      <Sidebar />
      <main className="main">
        <Outlet />
      </main>
      <PlayerBar track={recentlyPlayed[0]} />
    </div>
  );
}
