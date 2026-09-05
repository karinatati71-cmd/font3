import Header from '../components/Header';
import Search from '../components/Search';
import Footer from '../components/Footer';

function Courses() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-100">
      <header>
        <Header />
      </header>

      <main className="flex-1 p-4 space-y-4">
        <h1 className="text-2xl font-bold text-slate-800">Gestión de Cursos</h1>
        
        <Search />

        <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
          <p className="text-slate-600">Catálogo y administración de los cursos ofertados.</p>
        </div>
      </main>

      <footer className="mt-4">
        <Footer />
      </footer>
    </div>
  );
}

export default Courses;