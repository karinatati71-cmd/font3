import Footer from "../components/Footer";
import Aside from "../components/Aside";

function MainLayout({ children }) {
  return (
    <div className="main-layout flex min-h-screen">

      <aside className="bg-blue-950 p-4">
      </aside>

      <div className="flex flex-col flex-1 min-h-screen bg-slate-100 border-18 border-blue-950">
      </div>

    </div>
  );
}