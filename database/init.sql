CREATE TABLE personal (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100),
    apellido VARCHAR(100),
    dni VARCHAR(20) UNIQUE,
    correo VARCHAR(100),
    puesto VARCHAR(100)
);
CREATE TABLE alumnos (
    id SERIAL PRIMARY KEY,
    legajo VARCHAR(20) UNIQUE,
    nombre VARCHAR(100),
    apellido VARCHAR(100),
    dni VARCHAR(20) UNIQUE,
    correo VARCHAR(100),
    carrera VARCHAR(100),
    anio INTEGER
);

INSERT INTO personal (nombre, apellido, dni, correo, puesto)
VALUES
('Ana', 'Gómez', '30111222', 'ana.gomez@gmail.com', 'Docente'),
('Carlos', 'López', '28444555', 'carlos.lopez@gmail.com', 'Preceptor');

INSERT INTO alumnos (legajo, nombre, apellido, dni, correo, carrera, anio)
VALUES
('1001', 'Lucía', 'Pérez', '40111222', 'lucia.perez@gmail.com', 'Analista Programador Universitario', 1),
('1002', 'Martín', 'Díaz', '40222333', 'martin.diaz@gmail.com', 'Analista Programador Universitario', 2);