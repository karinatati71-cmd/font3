import { useState } from 'react';

function StudentForm({ initialData, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    nombre: initialData?.nombre || '',
    apellido: initialData?.apellido || '',
    tipoDocumento: initialData?.tipoDocumento || 'CC',
    numeroDocumento: initialData?.numeroDocumento || '',
    email: initialData?.email || '',
    telefono: initialData?.telefono || '',
    estado: initialData?.estado || 'activo',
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
        <h2 className="text-xl font-bold text-slate-800">
          {initialData ? 'Editar Estudiante' : 'Formulario de Estudiante'}
        </h2>
        <p className="text-sm text-slate-600">
          Actualiza o gestiona los datos personales del estudiante registrado.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Nombre */}
        <div className="space-y-1">
          <label htmlFor="nombre" className="block text-sm font-medium text-slate-700">
            Nombre(s) <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="nombre"
            name="nombre"
            required
            value={formData.nombre}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
          />
        </div>

        {/* Apellido */}
        <div className="space-y-1">
          <label htmlFor="apellido" className="block text-sm font-medium text-slate-700">
            Apellido(s) <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="apellido"
            name="apellido"
            required
            value={formData.apellido}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
          />
        </div>

        {/* Tipo Documento */}
        <div className="space-y-1">
          <label htmlFor="tipoDocumento" className="block text-sm font-medium text-slate-700">
            Tipo de Documento
          </label>
          <select
            id="tipoDocumento"
            name="tipoDocumento"
            value={formData.tipoDocumento}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm bg-white focus:outline-none focus:ring-2 focus:ring-slate-400"
          >
            <option value="CC">Cédula de Ciudadanía (CC)</option>
            <option value="TI">Tarjeta de Identidad (TI)</option>
            <option value="CE">Cédula de Extranjería (CE)</option>
            <option value="PASAPORTE">Pasaporte</option>
          </select>
        </div>

        {/* Número Documento */}
        <div className="space-y-1">
          <label htmlFor="numeroDocumento" className="block text-sm font-medium text-slate-700">
            Número de Documento <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="numeroDocumento"
            name="numeroDocumento"
            required
            value={formData.numeroDocumento}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
          />
        </div>

        {/* Correo Electrónico */}
        <div className="space-y-1">
          <label htmlFor="email" className="block text-sm font-medium text-slate-700">
            Correo Electrónico <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
          />
        </div>

        {/* Teléfono */}
        <div className="space-y-1">
          <label htmlFor="telefono" className="block text-sm font-medium text-slate-700">
            Teléfono / Celular
          </label>
          <input
            type="tel"
            id="telefono"
            name="telefono"
            value={formData.telefono}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
          />
        </div>

        {/* Estado */}
        <div className="space-y-1 md:col-span-2">
          <label htmlFor="estado" className="block text-sm font-medium text-slate-700">
            Estado del Estudiante
          </label>
          <select
            id="estado"
            name="estado"
            value={formData.estado}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm bg-white focus:outline-none focus:ring-2 focus:ring-slate-400"
          >
            <option value="activo">Activo</option>
            <option value="inactivo">Inactivo</option>
            <option value="graduado">Graduado</option>
          </select>
        </div>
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
          Guardar Cambios
        </button>
      </div>
    </form>
  );
}

export default StudentForm;