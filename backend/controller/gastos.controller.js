const modelo = require("../model/gastos.model")

class GastosController{

    static async obtenerGastos(request, response){
        const datos = await modelo.obtenerGastos()
        response.json({
            datos
        })
    }

    static async obtenerCategorias(request, response){
        const datos = await modelo.obtenerCategorias()
        response.json({
            datos
        })
    }
}

module.exports = GastosController