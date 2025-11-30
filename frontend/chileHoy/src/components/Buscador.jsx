const Buscador = ({ setSearch, setSort }) => {
return (
    <div className="card bg-light border-0 shadow mb-5">
    <div className="card-body">
        <div className="row g-3">
        <div className="col-lg-8">
            <input
            type="text"
            className="form-control form-control-lg"
            placeholder="Buscar UF, dólar, región..."
            onChange={(e) => setSearch(e.target.value)}
            />
        </div>
        <div className="col-lg-4">
            <select className="form-select form-select-lg" onChange={(e) => setSort(e.target.value)}>
            <option value="">Ordenar por...</option>
            <option value="nombre">Nombre A-Z</option>
            <option value="valor">Mayor valor</option>
            </select>
        </div>
        </div>
    </div>
    </div>
);
};

export default Buscador;