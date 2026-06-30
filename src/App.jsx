import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import MentorIA from "./pages/MentorIA";

function App() {
  return (
    <div className="app">
      <Header />

      <div className="main-layout">
        <Sidebar />

        <main className="content">
          <MentorIA />
        </main>
      </div>
    </div>
  );
};

export default App;