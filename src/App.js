import ProductsPage from "./components/ProductsPage";
import Users from "./components/Users";
import "./index.css";

export default function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>React Performance Dashboard</h1>
        <p>Virtualized lists & reusable data-fetching hooks</p>
      </header>

      <div className="card">
        <ProductsPage />
      </div>

      <div className="card">
        <h2 className="section-title">Users (useFetch Hook)</h2>
        <Users />
      </div>
    </div>
  );
}
