var database = require("../database/config");

function buscarPropriedadesPorUsuario(idUsuario) {
  var instrucaoSql = `
    SELECT
      p.idPropriedade,
      p.filial,
      p.alertas
    FROM vw_propriedades AS p
    JOIN usuario AS u
      ON u.fk_empresa = p.fk_empresa
    WHERE u.idUsuario = ${idUsuario}
    ORDER BY p.alertas DESC, p.filial ASC;
  `;

  console.log("Executando a instrução SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql);
}

function buscarPropriedadePorUsuario(idUsuario, idPropriedade) {
  var instrucaoSql = `
    SELECT p.idPropriedade, p.filial
    FROM propriedade AS p
    JOIN usuario AS u ON u.fk_empresa = p.fk_empresa
    WHERE u.idUsuario = ${idUsuario}
      AND p.idPropriedade = ${idPropriedade};
  `;

  console.log("Executando a instrução SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql);
}

function buscarAlertasPorPropriedade(idUsuario, idPropriedade) {
  var instrucaoSql = `
    SELECT r.umidade, r.data_horario, r.nivel_alerta, r.idSensor, r.idBaia
    FROM vw_relatorio AS r
    JOIN propriedade AS p ON p.idPropriedade = r.idPropriedade
    JOIN usuario AS u ON u.fk_empresa = p.fk_empresa
    WHERE u.idUsuario = ${idUsuario}
      AND r.idPropriedade = ${idPropriedade}
    ORDER BY r.data_horario DESC;
  `;

  console.log("Executando a instrução SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql);
}

module.exports = {
  buscarPropriedadesPorUsuario,
  buscarPropriedadePorUsuario,
  buscarAlertasPorPropriedade
};
