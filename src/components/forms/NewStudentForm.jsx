import { useState } from 'react';

function NewStudentForm({ onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    tipoDocumento: 'CC',
    numeroDocumento: '',
    email: '',
    telefono: '',
    direccion: '',
    contactoEmergencia: '',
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
        <h2 className="text-xl font-bold text-slate-800">Registro de Nuevo Estudiante</h2>
        <p className="text-sm text-slate-600">
          Formulario rápido de alta e ingreso inicial al sistema institucional.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Nombres */}
        <div className="space-y-1">
          <label htmlFor="nombre" className="block text-sm font-medium text-slate-700">
            Nombres <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="nombre"
            name="nombre"
            required
            placeholder="Ej: María"
            value={formData.nombre}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
          />
        </div>

        {/* Apellidos */}
        <div className="space-y-1">
          <label htmlFor="apellido" className="block text-sm font-medium text-slate-700">
            Apellidos <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="apellido"
            name="apellido"
            required
            placeholder="Ej: Gómez"
            value={formData.apellido}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
          />
        </div>

        {/* Tipo de Documento */}
        <div className="space-y-1">
          <label htmlFor="tipoDocumento" className="block text-sm font-medium text-slate-700">
            Tipo Documento
          </label>
          <select
            id="tipoDocumento"
            name="tipoDocumento"
            value={formData.tipoDocumento}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm bg-white focus:outline-none focus:ring-2 focus:ring-slate-400"
          >
            <option value="CC">Cédula de Ciudadanía</option>
            <option value="TI">Tarjeta de Identidad</option>
            <option value="CE">Cédula de Extranjería</option>
          </select>
        </div>

        {/* Número de Documento */}
        <div className="space-y-1">
          <label htmlFor="numeroDocumento" className="block text-sm font-medium text-slate-700">
            Número de Documento <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="numeroDocumento"
            name="numeroDocumento"
            required
            placeholder="Ej: 1012345678"
            value={formData.numeroDocumento}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
          />
        </div>

        {/* Correo Electrónico */}
        <div className="space-y-1">
          <label htmlFor="email" className="block text-sm font-medium text-slate-700">
            Correo Institucional / Personal <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            placeholder="usuario@ejemplo.com"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
          />
        </div>

        {/* Teléfono */}
        <div className="space-y-1">
          <label htmlFor="telefono" className="block text-sm font-medium text-slate-700">
            Teléfono de Contacto
          </label>
          <input
            type="tel"
            id="telefono"
            name="telefono"
            placeholder="300 123 4567"
            value={formData.telefono}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
          />
        </div>

        {/* Dirección */}
        <div className="space-y-1">
          <label htmlFor="direccion" className="block text-sm font-medium text-slate-700">
            Dirección de Residencia
          </label>
          <input
            type="text"
            id="direccion"
            name="direccion"
            placeholder="Calle 10 # 20 - 30"
            value={formData.direccion}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
          />
        </div>

        {/* Contacto de Emergencia */}
        <div className="space-y-1">
          <label htmlFor="contactoEmergencia" className="block text-sm font-medium text-slate-700">
            Contacto de Emergencia
          </label>
          <input
            type="text"
            id="contactoEmergencia"
            name="contactoEmergencia"
            placeholder="Nombre y Teléfono del acudiente"
            value={formData.contactoEmergencia}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
          />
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
          Registrar Estudiante
        </button>
      </div>
    </form>
  );
}

export default NewStudentForm;