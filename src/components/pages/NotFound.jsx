import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-100">
      <Header />

      <main className="flex-1 flex flex-col items-center justify-center p-6 text-center">
        <div className="bg-white p-8 rounded-lg shadow-sm border border-slate-200 max-w-md w-full space-y-4">
          <span className="text-6xl font-extrabold text-slate-800">404</span>
          <h1 className="text-2xl font-bold text-slate-800">Página no encontrada</h1>
          <p className="text-slate-600 text-sm">
            La ruta a la que intentas acceder no existe o ha sido movida.
          </p>
          <div className="pt-2">
            <Link
              to="/"
              className="inline-block bg-slate-800 hover:bg-slate-700 text-white font-medium px-5 py-2.5 rounded-lg transition-colors text-sm"
            >
              Volver al inicio
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default NotFound;