var express = require("express");
var router = express.Router();

var dashboardController = require("../controllers/dashboardController");


//Recebendo os dados do html e direcionando para a função cadastrar de usuarioController.js
router.get("/incidenciaMaiorMenor", function (req, res) {
    dashboardController.incidenciaMaiorMenor(req, res);
})

router.get("/kpiAlerta/:idEmpresaVincular", function (req, res) {
    dashboardController.KpiAlerta(req, res);
})

router.get("/kpiUmidade/:idEmpresaVincular", function (req, res) {
    dashboardController.KpiUmidade(req, res);
})

module.exports = router;