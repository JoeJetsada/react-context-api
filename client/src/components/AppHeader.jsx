import { useContext } from "react";
import { DataContext } from "../context/userD";

function AppHeader() {
  const {userData} =useContext(DataContext);
  return (
    <div className="app-header-container">
      <h1 className="app-title">Products</h1>
      <h2>สวัสดีคุณ {userData.username}</h2>
    </div>
  );
}

export default AppHeader;
