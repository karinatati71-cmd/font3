import { useState, useEffect } from 'react';

function CourseForm({ initialData = null, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    nombre: '',
    codigo: '',
    categoria: 'programacion',
    instructor: '',
    duracionHoras: '',
    estado: 'activo',
    descripcion: '',
  });

  // Carga o actualiza los datos si se recibe un curso para editar
  useEffect(() => {
    if (initialData) {
      setFormData({
        nombre: initialData.nombre || '',
        codigo: initialData.codigo || '',
        categoria: initialData.categoria || 'programacion',
        instructor: initialData.instructor || '',
        duracionHoras: initialData.duracionHoras || '',
        estado: initialData.estado || 'activo',
        descripcion: initialData.descripcion || '',
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 space-y-6">
      <div className="border-b border-slate-200 pb-4">
        <h2 className="text-xl font-bold text-slate-800">
          {initialData ? 'Editar Curso' : 'Crear Nuevo Curso'}
        </h2>
        <p className="text-sm text-slate-600">
          Ingresa la información general del curso para el catálogo académico.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Nombre del curso */}
        <div className="space-y-1">
          <label htmlFor="nombre" className="block text-sm font-medium text-slate-700">
            Nombre del Curso <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="nombre"
            name="nombre"
            required
            value={formData.nombre}
            onChange={handleChange}
            placeholder="Ej: Desarrollo Web con React"
            className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
          />
        </div>

        {/* Código del curso */}
        <div className="space-y-1">
          <label htmlFor="codigo" className="block text-sm font-medium text-slate-700">
            Código / Sigla <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="codigo"
            name="codigo"
            required
            value={formData.codigo}
            onChange={handleChange}
            placeholder="Ej: CS-101"
            className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
          />
        </div>

        {/* Categoría */}
        <div className="space-y-1">
          <label htmlFor="categoria" className="block text-sm font-medium text-slate-700">
            Categoría
          </label>
          <select
            id="categoria"
            name="categoria"
            value={formData.categoria}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm text-sm bg-white focus:outline-none focus:ring-2 focus:ring-slate-400"
          >
            <option value="programacion">Programación</option>
            <option value="diseno">Diseño Web / UX</option>
            <option value="bases-datos">Bases de Datos</option>
            <option value="arquitectura">Arquitectura de Software</option>
          </select>
        </div>

        {/* Instructor */}
        <div className="space-y-1">
          <label htmlFor="instructor" className="block text-sm font-medium text-slate-700">
            Instructor / Docente
          </label>
          <input
            type="text"
            id="instructor"
            name="instructor"
            value={formData.instructor}
            onChange={handleChange}
            placeholder="Nombre del docente asignado"
            className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
          />
        </div>

        {/* Duración en horas */}
        <div className="space-y-1">
          <label htmlFor="duracionHoras" className="block text-sm font-medium text-slate-700">
            Duración (Horas)
          </label>
          <input
            type="number"
            id="duracionHoras"
            name="duracionHoras"
            min="1"
            value={formData.duracionHoras}
            onChange={handleChange}
            placeholder="40"
            className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
          />
        </div>

        {/* Estado */}
        <div className="space-y-1">
          <label htmlFor="estado" className="block text-sm font-medium text-slate-700">
            Estado
          </label>
          <select
            id="estado"
            name="estado"
            value={formData.estado}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm text-sm bg-white focus:outline-none focus:ring-2 focus:ring-slate-400"
          >
            <option value="activo">Activo</option>
            <option value="borrador">Borrador</option>
            <option value="inactivo">Inactivo</option>
          </select>
        </div>
      </div>

      {/* Descripción */}
      <div className="space-y-1">
        <label htmlFor="descripcion" className="block text-sm font-medium text-slate-700">
          Descripción del Curso
        </label>
        <textarea
          id="descripcion"
          name="descripcion"
          rows="4"
          value={formData.descripcion}
          onChange={handleChange}
          placeholder="Resumen de los temas, prerrequisitos u objetivos..."
          className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
        />
      </div>

      {/* Botones de acción */}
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
          {initialData ? 'Actualizar Curso' : 'Guardar Curso'}
        </button>
      </div>
    </form>
  );
}

export default CourseForm;