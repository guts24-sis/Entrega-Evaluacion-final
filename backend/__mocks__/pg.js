module.exports = {
Pool: jest.fn().mockImplementation(() => ({
    query: jest.fn().mockResolvedValue({
    rows: [{ id: 1, nombre: "Dólar", valor: 900, tipo: "Economía", unidad: "CLP" }]
    }),
    connect: jest.fn(),
})),
};
