import Header from '../components/Header';
import Footer from '../components/Footer';

function Dashboard() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-100">
      <header>
        <Header />
      </header>

      <main className="flex-1 p-4 space-y-6">
        <h1 className="text-2xl font-bold text-slate-800">Panel Principal</h1>

        {/* Tarjetas de resumen de métricas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
            <h2 className="text-sm font-medium text-slate-500">Total Estudiantes</h2>
            <p className="text-3xl font-bold text-slate-800 mt-2">0</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
            <h2 className="text-sm font-medium text-slate-500">Cursos Activos</h2>
            <p className="text-3xl font-bold text-slate-800 mt-2">0</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
            <h2 className="text-sm font-medium text-slate-500">Matrículas Registradas</h2>
            <p className="text-3xl font-bold text-slate-800 mt-2">0</p>
          </div>
        </div>

        {/* Sección para gráficos o métricas adicionales */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
          <h2 className="text-lg font-semibold text-slate-800 mb-2">Resumen General</h2>
          <p className="text-slate-600">Bienvenido al sistema de gestión. Selecciona una opción del menú para comenzar.</p>
        </div>
      </main>

      <footer className="mt-4">
        <Footer />
      </footer>
    </div>
  );
}

export default Dashboard;