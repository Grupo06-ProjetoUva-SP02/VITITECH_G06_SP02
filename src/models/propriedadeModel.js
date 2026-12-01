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
    ORDER BY p.idPropriedade;
  `;

  console.log("Executando a instrução SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql);
}

module.exports = {
  buscarPropriedadesPorUsuario
};
