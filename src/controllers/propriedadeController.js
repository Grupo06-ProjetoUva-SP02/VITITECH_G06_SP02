var propriedadeModel = require("../models/propriedadeModel");

function buscarPropriedadesPorUsuario(req, res) {
  var idUsuario = Number(req.params.idUsuario);

  if (!Number.isSafeInteger(idUsuario) || idUsuario <= 0) {
    return res.status(400).json("O ID do usuário deve ser um inteiro positivo.");
  }

  propriedadeModel.buscarPropriedadesPorUsuario(idUsuario).then((resultado) => {
    res.status(200).json(resultado);
  }).catch(function (erro) {
    console.log("Houve um erro ao buscar as propriedades: ", erro.sqlMessage || erro);
    res.status(500).json("Houve um erro ao buscar as propriedades.");
  });
}

module.exports = {
  buscarPropriedadesPorUsuario
};
