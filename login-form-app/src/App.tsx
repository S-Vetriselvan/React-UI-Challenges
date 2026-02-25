import AppRoutes from "./routes/AppRoutes";
import topBar from "./assets/Rectangle 3463267.png";
import "./App.css";

const App = () => {
  return (
    <div className="container-fluid">
      <div className="topbar-container">
        <img src={topBar} alt="Top Bar" className="topbar-image" />
        <h2 className="topbar-title">React UI Development Challenge</h2>
      </div>

      <div className="app-content">
        <AppRoutes />
      </div>
    </div>
  );
};

export default App;