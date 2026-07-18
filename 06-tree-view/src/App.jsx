import MenuList from "./menu-list";
import menus from "./data";
import "./App.css";

export default function App() {
  return (
    <div className="tree-view-container">
      <MenuList list={menus} />
    </div>
  );
}