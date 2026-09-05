import { useState } from 'react';

function EnrollmentForm({ estudiantes = [], cursos = [], onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    estudianteId: '',
    cursoId: '',
    fechaMatricula: new Date().toISOString().split('T')[0],
    estadoPago: 'pendiente',
    observaciones: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 space-y-6">
      <div className="border-b border-slate-200 pb-4">
        <h2 className="text-xl font-bold text-slate-800">Matricular Estudiante en Curso</h2>
        <p className="text-sm text-slate-600">
          Asigna un estudiante activo a un curso disponible y gestiona el estado de inscripción.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Selección de Estudiante */}
        <div className="space-y-1">
          <label htmlFor="estudianteId" className="block text-sm font-medium text-slate-700">
            Estudiante <span className="text-red-500">*</span>
          </label>
          <select
            id="estudianteId"
            name="estudianteId"
            required
            value={formData.estudianteId}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm bg-white focus:outline-none focus:ring-2 focus:ring-slate-400"
          >
            <option value="">-- Selecciona un estudiante --</option>
            {estudiantes.map((est) => (
              <option key={est.id} value={est.id}>
                {est.nombre} {est.apellido} ({est.numeroDocumento})
              </option>
            ))}
          </select>
        </div>

        {/* Selección de Curso */}
        <div className="space-y-1">
          <label htmlFor="cursoId" className="block text-sm font-medium text-slate-700">
            Curso <span className="text-red-500">*</span>
          </label>
          <select
            id="cursoId"
            name="cursoId"
            required
            value={formData.cursoId}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm bg-white focus:outline-none focus:ring-2 focus:ring-slate-400"
          >
            <option value="">-- Selecciona un curso --</option>
            {cursos.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nombre} ({c.codigo})
              </option>
            ))}
          </select>
        </div>

        {/* Fecha de Matrícula */}
        <div className="space-y-1">
          <label htmlFor="fechaMatricula" className="block text-sm font-medium text-slate-700">
            Fecha de Matrícula
          </label>
          <input
            type="date"
            id="fechaMatricula"
            name="fechaMatricula"
            value={formData.fechaMatricula}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
          />
        </div>

        {/* Estado del Pago */}
        <div className="space-y-1">
          <label htmlFor="estadoPago" className="block text-sm font-medium text-slate-700">
            Estado del Pago
          </label>
          <select
            id="estadoPago"
            name="estadoPago"
            value={formData.estadoPago}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm bg-white focus:outline-none focus:ring-2 focus:ring-slate-400"
          >
            <option value="pendiente">Pendiente</option>
            <option value="pagado">Pagado / Completado</option>
            <option value="becado">Beca / Exención</option>
          </select>
        </div>
      </div>

      {/* Observaciones */}
      <div className="space-y-1">
        <label htmlFor="observaciones" className="block text-sm font-medium text-slate-700">
          Observaciones
        </label>
        <textarea
          id="observaciones"
          name="observaciones"
          rows="3"
          value={formData.observaciones}
          onChange={handleChange}
          placeholder="Notas adicionales sobre la inscripción o método de pago..."
          className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
        />
      </div>

      <div className="flex justify-end gap-3 pt-4 border-t border-slate-200">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 border border-slate-300 text-slate-700 hover:bg-slate-50 font-medium rounded-md text-sm transition-colors"
          >
            Cancelar
          </button>
        )}
        <button
          type="submit"
          className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white font-medium rounded-md text-sm transition-colors shadow-sm"
        >
          Confirmar Matrícula
        </button>
      </div>
    </form>
  );
}

export default EnrollmentForm;