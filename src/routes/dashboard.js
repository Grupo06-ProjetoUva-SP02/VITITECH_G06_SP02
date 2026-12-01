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

<<<<<<< HEAD
router.get("/kpiUmidade/:idEmpresaVincular", function (req, res) {
    dashboardController.KpiUmidade(req, res);
=======
router.get("/kpiUmidade/:fkSensor", function (req, res) {
    dashboardController.kpiUmidade(req, res);
>>>>>>> f1b0b0a39998ef423d1e58d8dc75f8709d5bee19
})

module.exports = router;