var dashboardModel = require("../models/dashboardModel");


function incidenciaMaiorMenor(req, res) {
    dashboardModel.incidenciaMaiorMenor()
        .then((result) => {
            res.json(result)
        })
}

function KpiAlerta(req, res) {
    var idEmpresaVincular = req.params.idEmpresaVincular;

    console.log(idEmpresaVincular);

    if (idEmpresaVincular == undefined) {

        return res.status(400).send("idEmpresaVincular está undefined!");
    } else {

        dashboardModel.KpiAlerta(idEmpresaVincular)
            .then(
                function (resultado) {
                    res.json(resultado);
                }
            ).catch(
                function (erro) {
                    console.log(erro);
                    console.log(
                        "\nHouve um erro ao tentar enviar os dados para a KPI_ALERTA! Erro: ",
                        erro.sqlMessage
                    );
                    res.status(500).json(erro.sqlMessage);
                }
            );

    }

}

<<<<<<< HEAD
function KpiUmidade(req, res) {
    var idEmpresaVincular = req.params.idEmpresaVincular;

    console.log(idEmpresaVincular);

    if (idEmpresaVincular == undefined) {

        return res.status(400).send("idEmpresaVincular está undefined!");
    } else {

        dashboardModel.KpiUmidade(idEmpresaVincular)
=======
function kpiUmidade(req, res) {
    var fkSensor = req.params.fkSensor;

    console.log(fkSensor);

    if (fkSensor == undefined) {

        return res.status(400).send("fkSensor está undefined!");
    } else {

        dashboardModel.kpiUmidade(fkSensor)
>>>>>>> f1b0b0a39998ef423d1e58d8dc75f8709d5bee19
            .then(
                function (resultado) {
                    res.json(resultado);
                }
            ).catch(
                function (erro) {
                    console.log(erro);
                    console.log(
                        "\nHouve um erro ao tentar enviar os dados para a KPI_UMIDADE! Erro: ",
                        erro.sqlMessage
                    );
                    res.status(500).json(erro.sqlMessage);
                }
            );

    }

}

module.exports = {
    incidenciaMaiorMenor,
    KpiAlerta,
<<<<<<< HEAD
    KpiUmidade
=======
    kpiUmidade
>>>>>>> f1b0b0a39998ef423d1e58d8dc75f8709d5bee19
};
