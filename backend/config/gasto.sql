use gasto;

CREATE TABLE Categorias (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(50) NOT NULL,
  tipo ENUM('ingreso', 'gasto') NOT NULL
);

INSERT INTO categorias (nombre, tipo) VALUES
('Salario', 'ingreso'),
('Ahorro', 'ingreso'),
('Ventas', 'ingreso'),
('Comida', 'gasto'),
('Transporte', 'gasto'),
('Servicios', 'gasto'),
('Vivienda', 'gasto'),
('Salud', 'gasto'),
('Entretenimiento', 'gasto'),
('Educación', 'gasto');


CREATE TABLE movimientos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  monto DECIMAL(12,2) NOT NULL,
  fecha DATE NOT NULL,
  id_categoria INT NOT NULL,
  FOREIGN KEY (id_categoria) REFERENCES categorias(id)
);

INSERT INTO movimientos (monto, fecha, id_categoria) VALUES
(250000, '2026-11-01', 1),
(45000, '2026-11-02', 3),
(12000, '2026-11-03', 4),
(80000, '2026-11-04', 5),
(600000, '2026-11-05', 6),
(35000, '2026-11-06', 7),
(120000, '2026-11-08', 2),
(25000, '2026-11-09', 8),
(50000, '2026-11-10', 9),
(30000, '2026-11-12', 10);


SELECT COUNT(*) FROM movimientos;


SELECT m.id, m.monto, m.fecha, c.nombre AS categoria, c.tipo
FROM movimientos m
JOIN categorias c ON m.id_categoria = c.id;