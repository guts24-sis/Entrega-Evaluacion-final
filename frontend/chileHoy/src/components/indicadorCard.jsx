export default function IndicadorCard({ item }) {
return (
    <div className={`card h-100 shadow-sm border-0 ${item.tipo === 'Economía' ? 'border-start border-success border-5' : 'border-start border-info border-5'}`}>
    <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start mb-2">
        <span className={`badge ${item.tipo === 'Economía' ? 'bg-success' : 'bg-info'} fs-6`}>
            {item.tipo}
        </span>
        </div>
        <h5 className="card-title fw-bold text-dark">{item.nombre}</h5>
        <div className="mt-auto">
        <p className="display-6 fw-bold text-primary mb-1">
            {item.valor.toLocaleString('es-CL')}
        </p>
        <p className="text-muted small mb-0">{item.unidad}</p>
        </div>
    </div>
    </div>
);
}