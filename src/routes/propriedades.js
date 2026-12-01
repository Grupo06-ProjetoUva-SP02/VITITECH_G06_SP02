var express = require("express");
var router = express.Router();

var propriedadeController = require("../controllers/propriedadeController");

router.get("/usuario/:idUsuario", function (req, res) {
  propriedadeController.buscarPropriedadesPorUsuario(req, res);
});

module.exports = router;
