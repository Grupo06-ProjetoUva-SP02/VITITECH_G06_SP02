CREATE DATABASE vititech;
USE vititech;

CREATE TABLE empresa (
idEmpresa INT PRIMARY KEY AUTO_INCREMENT,
razao_social VARCHAR(100),
cnpj CHAR(14) UNIQUE,
cod_ativacao CHAR(6) UNIQUE,
telefone CHAR(11),
email VARCHAR(50) UNIQUE
);

-- TABELA USUARIO

CREATE TABLE usuario (
idUsuario INT PRIMARY KEY AUTO_INCREMENT,
nome VARCHAR(90),
email VARCHAR(60) UNIQUE,
cpf CHAR(11) UNIQUE,
senha VARCHAR(50),
fk_empresa INT,
CONSTRAINT fkEmpresa FOREIGN KEY (fk_empresa)
								REFERENCES empresa(idEmpresa)
);

-- TABELA PROPRIEDADE

CREATE TABLE propriedade (
idPropriedade INT PRIMARY KEY AUTO_INCREMENT,
filial VARCHAR(45),
uf CHAR(2),
fk_empresa INT,
CONSTRAINT fk_Empresa FOREIGN KEY (fk_empresa) 
								REFERENCES empresa(idEmpresa)
);


-- TABELA TIPOS DE UVA
CREATE TABLE uva(
id INT PRIMARY KEY AUTO_INCREMENT,
nome VARCHAR(45),
minUmidade DECIMAL(5,2),
maxUmidade DECIMAL(5,2)
);


-- TABELA BAIA

CREATE TABLE baia (
idBaia INT PRIMARY KEY AUTO_INCREMENT,
area DECIMAL(10,2),
fk_propriedade INT,
fk_uva INT,
CONSTRAINT fkPropriedade FOREIGN KEY (fk_propriedade)
									REFERENCES propriedade(idPropriedade),
CONSTRAINT fkUva FOREIGN KEY (fk_uva)
							REFERENCES uva(id)

);

-- TABELA SENSOR

CREATE TABLE sensor (
idSensor INT PRIMARY KEY AUTO_INCREMENT,
area_instalada DECIMAL (10,2),
ativo TINYINT,
fk_baia INT,
CONSTRAINT fkBaia FOREIGN KEY (fk_baia)
								REFERENCES baia(idBaia)
);


-- TABELA MEDIDA

CREATE TABLE medida (
idMedida INT PRIMARY KEY AUTO_INCREMENT,
umidade INT,
data_horario DATETIME DEFAULT CURRENT_TIMESTAMP,
nivel_alerta INT,
fk_sensor INT,
CONSTRAINT nivelAlerta CHECK (nivel_alerta IN ('1', '2', '3')),
CONSTRAINT fkSensor FOREIGN KEY (fk_sensor) 
								REFERENCES sensor(idSensor)
);


/*
				CRIAÇÃO DO USUÁRIO
CREATE USER 'user_insert'@'localhost' IDENTIFIED BY 'urubu100';

GRANT INSERT ON vititech.* TO 'user_insert'@'localhost';
*/


-- INSERTS
-- 1. INSERINDO EMPRESAS (Vinícolas)
INSERT INTO empresa (razao_social, cnpj, cod_ativacao, telefone, email) VALUES
('Vinícola Vale das Uvas Ltda', '12345678000199', 'VALE01', '54999991111', 'contato@valedasavas.com.br'),
('Adega Serra Sul S.A.', '98765432000188', 'SUL002', '54988882222', 'admin@adegaserrasul.com.br'),
('Vinhos São Roque & Cia', '45678912000177', 'ROQ003', '11977773333', 'suporte@vinhossr.com.br');

-- 2. INSERINDO USUÁRIOS
-- CPFs com 11 caracteres. Perfil: 1 (Admin/Gerente), 2 (Operador/Técnico)
INSERT INTO usuario (nome, email, cpf, senha, fk_empresa) VALUES
('Carlos Alberto Bento', 'carlos@valedasavas.com.br', '11122233344', 'senha123', 1),
('Fernanda Lima', 'fernanda@adegaserrasul.com.br', '55566677788', 'senha456', 2),
('Ricardo Mendes', 'ricardo@adegaserrasul.com.br', '99900011122', 'senha789', 2),
('Juliana Costa', 'juliana@vinhossr.com.br', '33344455566', 'senha321', 3);

-- 3. INSERINDO PROPRIEDADES
-- Fazendas e filiais vinculadas às empresas, localizadas em estados produtores (RS, SP)
INSERT INTO propriedade (filial, uf, fk_empresa) VALUES
('Fazenda Vale Central - Matriz', 'RS', 1),
('Sítio Colina Verde', 'RS', 2),
('Fazenda Rio das Antas', 'RS', 2),
('Vinhedo São Roque - Leste', 'SP', 3);

-- 4. INSERINDO TIPOS DE UVA
INSERT INTO uva(nome, minUmidade, maxUmidade) VALUES
('Carbenet Suavignon', 50, 75), 
('Carbenet Malbec', 60, 75);

-- 5. INSERINDO BAIAS
-- Baias vinculadas às propriedades da empresa
INSERT INTO baia (area, fk_propriedade, fk_uva) VALUES
('5.00', 1, 1),
('7.00', 2, 1),
('1.5', 3, 2);

-- 6. INSERINDO SENSORES
-- Vinculando aos respectivos idEmpresa e idPropriedade. 
-- Ativo: 1 (Ligado/Funcionando), 0 (Desligado/Manutenção)
INSERT INTO sensor (area_instalada, ativo, fk_baia) VALUES
(150.50, 1, 1), -- Sensor 1 da Empresa 1, Propriedade 1
(200.00, 1, 1), -- Sensor 2 da Empresa 1, Propriedade 1
(350.75, 1, 2), -- Sensor 3 da Empresa 2, Propriedade 2
(120.00, 0, 2), -- Sensor 4 da Empresa 2, Propriedade 2 (Em manutenção)
(500.25, 1, 3), -- Sensor 5 da Empresa 2, Propriedade 3
(80.00, 1, 3);  -- Sensor 6 da Empresa 3, Propriedade 3

-- SELECT PARA VER O TIPO DE UVA POR BAIA
SELECT
b.idBaia AS 'Baia',
u.nome AS 'Tipo de uva'
FROM baia AS b
JOIN uva AS u ON fk_uva = u.id;

-- VER TODOS OS SENSORES
SELECT * FROM sensor;

-- SELECT MEDIDA
SELECT * FROM medida;

-- LIMPAR MEDIDA
-- TRUNCATE medida;

-- SELECT DA MEDIDA COM O MINIMO, MAXIMO E TIPO DE UVA
-- MAXIMO E MINIMO POR DIA
SELECT 
    CASE WEEKDAY(data_horario)
        WHEN 0 THEN 'Segunda-feira'
        WHEN 1 THEN 'Terça-feira'
        WHEN 2 THEN 'Quarta-feira'
        WHEN 3 THEN 'Quinta-feira'
        WHEN 4 THEN 'Sexta-feira'
        WHEN 5 THEN 'Sábado'
        WHEN 6 THEN 'Domingo'
    END AS dia_semana,
    MIN(umidade) AS umidade_minima,
    MAX(umidade) AS umidade_maxima,
	DATE_FORMAT(MAX(data_horario), '%H:%i') AS horario_leitura_max,
    DATE_FORMAT(MIN(data_horario), '%H:%i') AS horario_leitura_min
FROM medida
JOIN sensor AS s ON fk_sensor = s.idSensor
WHERE data_horario >= CURDATE() - INTERVAL 7 DAY
AND s.fk_baia = 1
GROUP BY WEEKDAY(data_horario), dia_semana
ORDER BY WEEKDAY(data_horario);

SELECT * from medida;
-- SELECT QUE MOSTRA TODAS AS MEDIDAS QUE ESTÃO EM ALERTA
SELECT s.idSensor AS 'Sensor',
data_horario AS 'Data e hora',
umidade AS 'Umidade',
CASE
	WHEN nivel_alerta = 2 THEN 'Moderado'
    WHEN nivel_alerta = 3 THEN 'Critico'
END AS 'Nível de alerta'
FROM medida
JOIN sensor AS s ON fk_sensor = idSensor
WHERE nivel_alerta > 1;

-- SELECT DA ULTIMA MEDIDA REGISTRADA
SELECT umidade AS 'Umidade Atual'
 FROM medida
ORDER BY umidade DESC
LIMIT 1;

select * from medida;
DESC medida;


-- SELECT RELATORIO ALERTAS DE TODAS AS BAIAS
CREATE OR REPLACE VIEW vw_relatorio AS
SELECT umidade,
data_horario,
nivel_alerta,
idSensor,
idBaia,
idPropriedade
FROM medida AS m
JOIN sensor AS s ON fk_sensor = idSensor
JOIN baia AS b ON fk_baia = idBaia
JOIN propriedade p ON b.fk_propriedade = p.idPropriedade
WHERE nivel_alerta > 1;

SELECT * FROM vw_relatorio
WHERE idPropriedade = 1;

-- VIEW CARDS FILIAIS
CREATE OR REPLACE VIEW vw_propriedades AS
SELECT
    p.idPropriedade,
    p.filial,
    p.fk_empresa,
    COUNT(m.idMedida) AS alertas
FROM propriedade AS p
LEFT JOIN baia AS b
    ON b.fk_propriedade = p.idPropriedade
LEFT JOIN sensor AS s
    ON s.fk_baia = b.idBaia
LEFT JOIN medida AS m
    ON m.fk_sensor = s.idSensor
    AND m.nivel_alerta > 1
GROUP BY
    p.idPropriedade,
    p.filial,
    p.fk_empresa;

-- TESTE DE SELECT DO MODEL
SELECT
      p.idPropriedade,
      p.filial,
      p.alertas
    FROM vw_propriedades AS p
    JOIN usuario AS u
      ON u.fk_empresa = p.fk_empresa
    WHERE u.idUsuario = 1
    ORDER BY p.idPropriedade;
    
-- SELECT PROPRIEDADES POR USUARIO
SELECT p.idPropriedade, p.filial
    FROM propriedade AS p
    JOIN usuario AS u ON u.fk_empresa = p.fk_empresa
    WHERE u.idUsuario = 1
      AND p.idPropriedade = 1;
      
-- SELECT DE ALERTAS POR PROPRIEDADE
SELECT r.umidade, r.data_horario, r.nivel_alerta, r.idSensor, r.idBaia
    FROM vw_relatorio AS r
    JOIN propriedade AS p ON p.idPropriedade = r.idPropriedade
    JOIN usuario AS u ON u.fk_empresa = p.fk_empresa
    WHERE u.idUsuario = 1
      AND r.idPropriedade = 1
    ORDER BY r.data_horario DESC;


CREATE OR REPLACE VIEW vw_kpi_alerta AS
SELECT
    e.idEmpresa,
    e.razao_social,

    COUNT(
        CASE
            WHEN DATE(m.data_horario) = CURDATE()
            AND m.nivel_alerta >= 2
            THEN m.idMedida
        END
    ) AS alertas_hoje,

    COUNT(
        CASE
            WHEN DATE(m.data_horario) = CURDATE() - INTERVAL 1 DAY
            AND m.nivel_alerta >= 2
            THEN m.idMedida
        END
    ) AS alertas_ontem,

    COUNT(
        CASE
            WHEN DATE(m.data_horario) = CURDATE()
            AND m.nivel_alerta >= 2
            THEN m.idMedida
        END
    ) -
    COUNT(
        CASE
            WHEN DATE(m.data_horario) = CURDATE() - INTERVAL 1 DAY
            AND m.nivel_alerta >= 2
            THEN m.idMedida
        END
    ) AS diferenca_alertas,
    idBaia

FROM empresa AS e

LEFT JOIN propriedade AS p
    ON p.fk_empresa = e.idEmpresa

LEFT JOIN baia AS b
    ON b.fk_propriedade = p.idPropriedade

LEFT JOIN sensor AS s
    ON s.fk_baia = b.idBaia

LEFT JOIN medida AS m

    ON m.fk_sensor = s.idSensor
    
GROUP BY e.idEmpresa, e.razao_social, idBaia;

SELECT 
    m.umidade AS umidade_atual
    FROM medida AS m
    JOIN sensor AS s 
    ON m.fk_sensor = s.idSensor
    JOIN baia AS b 
        ON s.fk_baia = b.idBaia
    JOIN propriedade AS p 
        ON b.fk_propriedade = p.idPropriedade
    WHERE fk_empresa = 1
    AND idBaia = 2
    ORDER BY m.data_horario DESC, m.idMedida DESC
    LIMIT 1;
    
    SELECT * FROM medida
    WHERE fk_sensor = 1
    ORDER BY data_horario DESC
    LIMIT 1;
    
    -- INSERT MEDIDA
INSERT INTO medida (umidade, nivel_alerta, fk_sensor) VALUES 
(41, 1, 2);

SELECT 
    m.umidade AS umidade_atual
    FROM medida AS m
    JOIN sensor AS s 
    ON m.fk_sensor = s.idSensor
    JOIN baia AS b 
        ON s.fk_baia = b.idBaia
    JOIN propriedade AS p 
        ON b.fk_propriedade = p.idPropriedade
    WHERE fk_empresa = 1
    AND idBaia = 2
    ORDER BY m.data_horario DESC, m.idMedida DESC
    LIMIT 1;
    
    USE vititech;
    
    SELECT 
    *
    FROM vw_kpi_alerta
    WHERE idBaia = 2;