import { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

function Prueba() {
  const [contador, setContador] = useState(0);
  const [texto, setTexto] = useState('');

  return (
    <div className="min-h-screen flex flex-col bg-slate-100">
      <Header />

      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 space-y-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-800">
          Entorno de Prueba
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Control de contador */}
          <section className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 space-y-4">
            <h2 className="text-lg font-semibold text-slate-800">Prueba de Estado</h2>
            <p className="text-slate-600 text-sm">
              Valor actual del contador: <span className="font-bold text-slate-800">{contador}</span>
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => setContador(contador + 1)}
                className="bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Incrementar
              </button>
              <button
                onClick={() => setContador(0)}
                className="bg-slate-200 hover:bg-slate-300 text-slate-700 px-4 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Reiniciar
              </button>
            </div>
          </section>

          {/* Captura de entrada */}
          <section className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 space-y-4">
            <h2 className="text-lg font-semibold text-slate-800">Prueba de Entrada</h2>
            <input
              type="text"
              placeholder="Escribe un texto..."
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-400 text-sm"
            />
            <p className="text-slate-600 text-sm">
              {texto ? `Vista previa: ${texto}` : 'El campo está vacío.'}
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Prueba;