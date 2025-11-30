CREATE TABLE indicadores (
    id SERIAL PRIMARY KEY,
    tipo VARCHAR(50) NOT NULL CHECK (tipo IN ('Economía', 'Clima')),
    nombre VARCHAR(100) NOT NULL UNIQUE,
    valor NUMERIC(12,4) NOT NULL,
    unidad VARCHAR(20) NOT NULL,
    fecha_actualizacion TIMESTAMP DEFAULT NOW()
);

INSERT INTO indicadores (tipo, nombre, valor, unidad) VALUES
('Economía', 'Dólar Observado', 945.32, 'CLP'),
('Economía', 'Euro', 1024.50, 'CLP'),
('Economía', 'UF', 37482.15, 'CLP'),
('Economía', 'UTM', 65782.00, 'CLP'),
('Economía', 'IPC', 0.7, '% mensual'),
('Economía', 'IMACEC', 3.5, '% anual'),
('Economía', 'Tasa Desempleo', 8.4, '%'),
('Economía', 'Bitcoin', 98450.00, 'USD'),
('Economía', 'Libra de Cobre', 4.32, 'USD'),
('Economía', 'Yen Japonés', 6.28, 'CLP'),
('Economía', 'TPM (Tasa Política Monetaria)', 5.75, '%'),
('Economía', 'Precio Bencina 93', 1248, 'CLP/litro'),
('Economía', 'Precio Bencina 97', 1315, 'CLP/litro'),
('Economía', 'Precio Diesel', 1089, 'CLP/litro'),
('Economía', 'Sueldo Mínimo', 500000, 'CLP'),
('Economía', 'Pensión Garantizada Universal', 214080, 'CLP'),
('Economía', 'Ethereum', 3480.00, 'USD'),
('Economía', 'Binance Coin', 612.00, 'USD'),
('Economía', 'Solana', 192.00, 'USD');

INSERT INTO indicadores (tipo, nombre, valor, unidad) VALUES
('Clima', 'Arica', 25.3, '°C'),
('Clima', 'Iquique', 23.7, '°C'),
('Clima', 'Antofagasta', 21.9, '°C'),
('Clima', 'Copiapó', 24.5, '°C'),
('Clima', 'La Serena', 20.8, '°C'),
('Clima', 'Valparaíso', 24.0, '°C'),
('Clima', 'Viña del Mar', 23.8, '°C'),
('Clima', 'Santiago', 28.5, '°C'),
('Clima', 'Rancagua', 27.1, '°C'),
('Clima', 'Talca', 26.4, '°C'),
('Clima', 'Chillán', 25.0, '°C'),
('Clima', 'Concepción', 18.2, '°C'),
('Clima', 'Los Ángeles', 23.9, '°C'),
('Clima', 'Temuco', 16.5, '°C'),
('Clima', 'Valdivia', 15.8, '°C'),
('Clima', 'Osorno', 15.3, '°C'),
('Clima', 'Puerto Montt', 14.0, '°C'),
('Clima', 'Chaitén', 12.8, '°C'),
('Clima', 'Coyhaique', 9.8, '°C'),
('Clima', 'Puerto Aysén', 10.2, '°C'),
('Clima', 'Punta Arenas', 8.1, '°C'),
('Clima', 'Puerto Williams', 7.2, '°C'),
('Clima', 'Isla de Pascua', 24.5, '°C'),
('Clima', 'Base Antártica', -2.5, '°C');

SELECT * FROM indicadores
DROP TABLE IF EXISTS indicadores CASCADE;