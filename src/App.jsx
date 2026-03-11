import { useState } from 'react';
import { FiMail, FiSend, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';

export default function App() {
  const [formData, setFormData] = useState({
    destinatario: '',
    asunto: '',
    mensaje: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [exito, setExito] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    // Limpiar mensajes al cambiar
    setError('');
    setExito(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.destinatario || !formData.asunto || !formData.mensaje) {
      setError('Todos los campos son obligatorios');
      return;
    }

    setLoading(true);
    setError('');
    setExito(false);

    try {
      const response = await fetch('http://127.0.0.1:5000/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to_email: formData.destinatario,
          subject: formData.asunto,
          message: formData.mensaje
        })
      });

      if (!response.ok) throw new Error('Error al enviar el correo');

      setExito(true);
      setFormData({ destinatario: '', asunto: '', mensaje: '' }); // Limpiar formulario
    } catch (err) {
      setError('No se pudo enviar el correo: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4">
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <FiMail className="text-white" />
            Compositor de Correos Profesionales
          </h1>
          <p className="text-blue-100 text-sm mt-1">
            Envía correos con diseño HTML personalizado a tu equipo
          </p>
        </div>

        {/* Formulario */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Campo destinatario */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Destinatario
            </label>
            <div className="relative">
              <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="email"
                name="destinatario"
                value={formData.destinatario}
                onChange={handleChange}
                placeholder="correo@ejemplo.com"
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                disabled={loading}
              />
            </div>
          </div>

          {/* Campo asunto */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Asunto
            </label>
            <input
              type="text"
              name="asunto"
              value={formData.asunto}
              onChange={handleChange}
              placeholder="Asunto del correo"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              disabled={loading}
            />
          </div>

          {/* Campo mensaje */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Mensaje (puedes incluir las tareas aquí)
            </label>
            <textarea
              name="mensaje"
              value={formData.mensaje}
              onChange={handleChange}
              rows="8"
              placeholder="Escribe el contenido del correo. Por ejemplo: tareas pendientes, asignaciones, etc."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              disabled={loading}
            />
          </div>

          {/* Mensajes de error/éxito */}
          {error && (
            <div className="flex items-center gap-2 bg-red-50 border-l-4 border-red-500 text-red-700 p-3 rounded">
              <FiAlertCircle className="flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}
          {exito && (
            <div className="flex items-center gap-2 bg-green-50 border-l-4 border-green-500 text-green-700 p-3 rounded">
              <FiCheckCircle className="flex-shrink-0" />
              <span>¡Correo enviado correctamente!</span>
            </div>
          )}

          {/* Botón enviar */}
          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg flex items-center gap-2 transition shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Enviando...</span>
                </>
              ) : (
                <>
                  <FiSend />
                  <span>Enviar correo</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}