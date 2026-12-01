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

function buscarAlertasPorPropriedade(req, res) {
  var idUsuario = Number(req.params.idUsuario);
  var idPropriedade = Number(req.params.idPropriedade);

  if (!Number.isSafeInteger(idUsuario) || idUsuario <= 0) {
    return res.status(400).json("O ID do usuário deve ser um inteiro positivo.");
  }

  if (!Number.isSafeInteger(idPropriedade) || idPropriedade <= 0) {
    return res.status(400).json("O ID da propriedade deve ser um inteiro positivo.");
  }

  propriedadeModel.buscarPropriedadePorUsuario(idUsuario, idPropriedade).then((propriedades) => {
    if (propriedades.length == 0) {
      return res.status(404).json("Propriedade não encontrada para sua empresa.");
    }

    // Buscamos a propriedade primeiro para retornar seu nome mesmo sem alertas.
    return propriedadeModel.buscarAlertasPorPropriedade(idUsuario, idPropriedade).then((alertas) => {
      res.status(200).json({
        propriedade: propriedades[0],
        alertas: alertas
      });
    });
  }).catch(function (erro) {
    console.log("Houve um erro ao buscar os alertas: ", erro.sqlMessage || erro);
    res.status(500).json("Houve um erro ao buscar os alertas da propriedade.");
  });
}

module.exports = {
  buscarPropriedadesPorUsuario,
  buscarAlertasPorPropriedade
};
