var database = require("../database/config");

function incidenciaMaiorMenor() {
    console.log("ACESSEI O AVISO  MODEL \n \n\t\t >> Se aqui der erro de 'Error: connect ECONNREFUSED',\n \t\t >> verifique suas credenciais de acesso ao banco\n \t\t >> e se o servidor de seu BD está rodando corretamente. \n\n function listar()");
    var instrucaoSql = `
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
AND s.fk_baia = ${idBaia}
GROUP BY WEEKDAY(data_horario), dia_semana
ORDER BY WEEKDAY(data_horario);
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

function KpiAlerta(idEmpresaVincular, idBaia) {
    console.log("ACESSEI O AVISO  MODEL \n \n\t\t >> Se aqui der erro de 'Error: connect ECONNREFUSED',\n \t\t >> verifique suas credenciais de acesso ao banco\n \t\t >> e se o servidor de seu BD está rodando corretamente. \n\n function listar()");

    var instrucaoSql = `
    SELECT 
    *
    FROM vw_kpi_alerta
    WHERE idEmpresa = ${idEmpresaVincular}
    AND idBaia = ${idBaia}
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

// Gráfico de Barras: Máxima e Mínima por dia da semana (últimos 7 dias)
function buscarUltimasMedidas(idBaia) {
    var instrucaoSql = `
        SELECT 
            CASE WEEKDAY(m.data_horario)
            WHEN 0 THEN 'Segunda-feira'
                WHEN 1 THEN 'Terça-feira'
                WHEN 2 THEN 'Quarta-feira'
                WHEN 3 THEN 'Quinta-feira'
                WHEN 4 THEN 'Sexta-feira'
                WHEN 5 THEN 'Sábado'
                WHEN 6 THEN 'Domingo'
                END AS dia_semana,
            MIN(m.umidade) AS umidade_minima,
            MAX(m.umidade) AS umidade_maxima,
            DATE_FORMAT(MAX(m.data_horario), '%H:%i') AS horario_leitura_max,
            DATE_FORMAT(MIN(data_horario), '%H:%i') AS horario_leitura_min
        FROM medida m
        JOIN sensor s ON m.fk_sensor = s.idSensor
        WHERE s.fk_baia = ${idBaia}
          AND m.data_horario >= CURDATE() - INTERVAL 7 DAY
        GROUP BY WEEKDAY(m.data_horario), dia_semana
        ORDER BY WEEKDAY(m.data_horario);
        `;

        console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

// Gráfico de Linha: Umidade em Tempo Real
function buscarMedidasEmTempoReal(idBaia) {
    var instrucaoSql = `
    SELECT 
            m.umidade AS umidade,
            DATE_FORMAT(m.data_horario, '%H:%i:%s') AS momento_grafico
        FROM medida m
        JOIN sensor s ON m.fk_sensor = s.idSensor
        WHERE s.fk_baia = ${idBaia}
        ORDER BY m.data_horario DESC
        LIMIT 10;
    `;

    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

function KpiUmidade(idEmpresaVincular, idBaia) {
    console.log("ACESSEI O AVISO  MODEL \n \n\t\t >> Se aqui der erro de 'Error: connect ECONNREFUSED',\n \t\t >> verifique suas credenciais de acesso ao banco\n \t\t >> e se o servidor de seu BD está rodando corretamente. \n\n function listar()");

    var instrucaoSql = `
    SELECT 
    m.umidade AS umidade_atual
    FROM medida AS m
    JOIN sensor AS s 
    ON m.fk_sensor = s.idSensor
    JOIN baia AS b 
        ON s.fk_baia = b.idBaia
    JOIN propriedade AS p 
        ON b.fk_propriedade = p.idPropriedade
    WHERE fk_empresa = ${idEmpresaVincular}
    AND idBaia = ${idBaia}
    ORDER BY m.data_horario DESC, m.idMedida DESC
    LIMIT 1;
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}
module.exports = {
    incidenciaMaiorMenor,
    KpiAlerta,
    buscarUltimasMedidas,
    buscarMedidasEmTempoReal,
    KpiUmidade
}
