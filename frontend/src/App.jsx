import { useState, useEffect } from 'react';
import './App.css';

const API_URL = 'http://localhost:3000/api';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [email, setEmail] = useState('admin@mototrack.com');
  const [password, setPassword] = useState('123456');
  const [error, setError] = useState('');

  const [motos, setMotos] = useState([]);
  const [motoActiva, setMotoActiva] = useState(null);
  const [servicios, setServicios] = useState([]);

  const [form, setForm] = useState({
    tipo_servicio: '',
    descripcion: '',
    kilometraje_realizado: '',
    proximo_kilometraje: '',
    costo: '',
    fecha_servicio: new Date().toISOString().split('T')[0]
  });

  // 1. Iniciar sesión y guardar token JWT
  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (!res.ok) return setError(data.mensaje || 'Error al iniciar sesión');

      localStorage.setItem('token', data.token);
      setToken(data.token);
    } catch {
      setError('No se pudo conectar con el servidor (puerto 3000)');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken('');
    setMotos([]);
    setServicios([]);
  };

  // 2. Cargar motos (GET público)
  const cargarMotos = async () => {
    const res = await fetch(`${API_URL}/motos`);
    const data = await res.json();
    setMotos(data);
    if (data.length > 0 && !motoActiva) {
      setMotoActiva(data[0]);
    }
  };

  // 3. Cargar servicios de la moto seleccionada (GET protegido con JWT)
  const cargarServicios = async (idMoto) => {
    const res = await fetch(`${API_URL}/servicios/${idMoto}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    if (res.status === 401 || res.status === 403) return handleLogout();
    const data = await res.json();
    setServicios(data);
  };

  useEffect(() => {
    if (token) cargarMotos();
  }, [token]);

  useEffect(() => {
    if (token && motoActiva) cargarServicios(motoActiva.id);
  }, [motoActiva, token]);

  // 4. Registrar nuevo servicio (POST protegido con JWT)
  const handleCrearServicio = async (e) => {
    e.preventDefault();
    await fetch(`${API_URL}/servicios`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        ...form,
        id_moto: motoActiva.id,
        kilometraje_realizado: Number(form.kilometraje_realizado),
        proximo_kilometraje: Number(form.proximo_kilometraje),
        costo: Number(form.costo)
      })
    });
    setForm({ ...form, tipo_servicio: '', descripcion: '', kilometraje_realizado: '', proximo_kilometraje: '', costo: '' });
    cargarMotos();
    cargarServicios(motoActiva.id);
  };

  // 5. Eliminar servicio (DELETE protegido con JWT)
  const handleEliminarServicio = async (idServicio) => {
    await fetch(`${API_URL}/servicios/${idServicio}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` }
    });
    cargarServicios(motoActiva.id);
  };

  // VISTA 1: LOGIN
  if (!token) {
    return (
      <div className="container login-box">
        <h1>MotoTrack</h1>
        <p>Gestión de Mantenimiento y Documentos</p>
        <form onSubmit={handleLogin}>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Correo" required />
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Contraseña" required />
          <button type="submit">Ingresar</button>
        </form>
        {error && <p className="error">{error}</p>}
      </div>
    );
  }

  // VISTA 2: DASHBOARD DEL GARAJE
  return (
    <div className="container">
      <header className="topbar">
        <h1>MotoTrack - Garaje</h1>
        <button className="btn-salir" onClick={handleLogout}>Cerrar sesión</button>
      </header>

      <section className="grid-motos">
        {motos.map((moto) => (
          <div
            key={moto.id}
            className={`card ${motoActiva?.id === moto.id ? 'activa' : ''}`}
            onClick={() => setMotoActiva(moto)}
          >
            <h3>{moto.marca} {moto.modelo}</h3>
            <p><strong>Placa:</strong> {moto.placa} | <strong>Km:</strong> {moto.kilometraje_actual}</p>
            <p className={moto.dias_restantes_soat < 0 ? 'vencido' : 'vigente'}>
              SOAT: {moto.dias_restantes_soat < 0 ? `Vencido (${Math.abs(moto.dias_restantes_soat)} días)` : `${moto.dias_restantes_soat} días`}
            </p>
            <p className={moto.dias_restantes_tecno < 0 ? 'vencido' : 'vigente'}>
              Tecno: {moto.dias_restantes_tecno < 0 ? `Vencida` : `${moto.dias_restantes_tecno} días`}
            </p>
          </div>
        ))}
      </section>

      {motoActiva && (
        <section className="panel-servicios">
          <h2>Servicios de {motoActiva.marca} {motoActiva.modelo} ({motoActiva.placa})</h2>

          <form className="form-inline" onSubmit={handleCrearServicio}>
            <input placeholder="Tipo de servicio (ej. Cambio aceite)" value={form.tipo_servicio} onChange={(e) => setForm({ ...form, tipo_servicio: e.target.value })} required />
            <input placeholder="Descripción" value={form.descripcion} onChange={(e) => setForm({ ...form, descripcion: e.target.value })} required />
            <input type="number" placeholder="Km actual" value={form.kilometraje_realizado} onChange={(e) => setForm({ ...form, kilometraje_realizado: e.target.value })} required />
            <input type="number" placeholder="Próximo Km" value={form.proximo_kilometraje} onChange={(e) => setForm({ ...form, proximo_kilometraje: e.target.value })} required />
            <input type="number" placeholder="Costo ($)" value={form.costo} onChange={(e) => setForm({ ...form, costo: e.target.value })} required />
            <input type="date" value={form.fecha_servicio} onChange={(e) => setForm({ ...form, fecha_servicio: e.target.value })} required />
            <button type="submit">Registrar</button>
          </form>

          <table>
            <thead>
              <tr>
                <th>Fecha</th>
                <th>Servicio</th>
                <th>Descripción</th>
                <th>Km</th>
                <th>Próx. Km</th>
                <th>Costo</th>
                <th>Acción</th>
              </tr>
            </thead>
            <tbody>
              {servicios.map((s) => (
                <tr key={s.id}>
                  <td>{s.fecha_servicio?.split('T')[0]}</td>
                  <td>{s.tipo_servicio}</td>
                  <td>{s.descripcion}</td>
                  <td>{s.kilometraje_realizado}</td>
                  <td>{s.proximo_kilometraje}</td>
                  <td>${Number(s.costo).toLocaleString()}</td>
                  <td>
                    <button className="btn-del" onClick={() => handleEliminarServicio(s.id)}>Eliminar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
    </div>
  );
}

export default App;