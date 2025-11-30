import { useState, useEffect } from 'react';
import IndicadorCard from './indicadorCard';

const MiApi = ({ search = '', sortType = '' }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const guardados = localStorage.getItem('indicadores');

    if (guardados) {
      setData(JSON.parse(guardados));
      setLoading(false);
    }

    fetch('http://localhost:5000/api/indicadores')
      .then(res => {
        if (!res.ok) throw new Error('Backend no disponible');
        return res.json();
      })
      .then(datos => {
        setData(datos);
        localStorage.setItem('indicadores', JSON.stringify(datos));
        setError(null);
      })
      .catch(() => {
        setError('Mostrando datos almacenados localmente (Postgre apagado)');
      })
      .finally(() => setLoading(false));
  }, []);

  const filtrados = data.filter(item =>
    item.nombre.toLowerCase().includes(search.toLowerCase())
  );

  const ordenados = [...filtrados].sort((a, b) => {
    if (sortType === 'nombre') return a.nombre.localeCompare(b.nombre);
    if (sortType === 'valor') return b.valor - a.valor;
    return 0;
  });

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" style={{ width: "4rem", height: "4rem" }}></div>
      </div>
    );
  }

  if (error) {
    return <div className="alert alert-warning text-center">{error}</div>;
  }

  return (
    <div className="row row-cols-1 row-cols-md-3 g-4">
      {ordenados.map(item => (
        <div className="col" key={item.id}>
          <IndicadorCard item={item} />
        </div>
      ))}
    </div>
  );
};

export default MiApi;
