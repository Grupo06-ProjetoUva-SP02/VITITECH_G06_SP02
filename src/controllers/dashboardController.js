var dashboardModel = require("../models/dashboardModel");


function incidenciaMaiorMenor(req, res) {
    dashboardModel.incidenciaMaiorMenor()
        .then((result) => {
            res.json(result)
        })
}

function KpiAlerta(req, res) {
    var idEmpresaVincular = req.params.idEmpresaVincular;
    var idBaia = req.params.idBaia;

    console.log(idEmpresaVincular);

    if (idEmpresaVincular == undefined) {

        return res.status(400).send("idEmpresaVincular está undefined!");
    } else {

        dashboardModel.KpiAlerta(idEmpresaVincular, idBaia)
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


function buscarUltimasMedidas(req, res) {
    
    // const limite_linhas = 7;
    
    var idBaia = req.params.idBaia;

    console.log(`Recuperando as ultimas  medidas`);

    dashboardModel.buscarUltimasMedidas(idBaia).then(function (resultado) {
        if (resultado.length > 0) {
            res.status(200).json(resultado);
        } else {
            res.status(204).send("Nenhum resultado encontrado!")
        }
    }).catch(function (erro) {
        console.log(erro);
        console.log("Houve um erro ao buscar as ultimas medidas.", erro.sqlMessage);
        res.status(500).json(erro.sqlMessage);
    });
}

function buscarMedidasEmTempoReal(req, res) {

    var idBaia = req.params.idBaia;

    console.log(`Recuperando medidas em tempo real`);

    dashboardModel.buscarMedidasEmTempoReal(idBaia).then(function (resultado) {
        if (resultado.length > 0) {
            res.status(200).json(resultado);
        } else {
            res.status(204).send("Nenhum resultado encontrado!")
        }
    }).catch(function (erro) {
        console.log(erro);
        console.log("Houve um erro ao buscar as ultimas medidas.", erro.sqlMessage);
        res.status(500).json(erro.sqlMessage);
    });
}

function KpiUmidade(req, res) {
    var idEmpresaVincular = req.params.idEmpresaVincular;
    var idBaia = req.params.idBaia

    console.log(idEmpresaVincular);

    if (idEmpresaVincular == undefined) {

        return res.status(400).send("idEmpresaVincular está undefined!");
    } else {

        dashboardModel.KpiUmidade(idEmpresaVincular, idBaia)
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
    buscarUltimasMedidas,
    buscarMedidasEmTempoReal,
    KpiUmidade
};
