const modelo = require("../model/gastos.model")

class GastosController{

    static async obtenerGastos(request, response){
        try {
            const datos = await modelo.obtenerGastos()
            response.json({ datos })
        } catch (error) {
            console.error(error)
            response.status(500).json({ error: error.code || error.message || String(error) })
        }
    }

    static async obtenerCategorias(request, response){
        try {
            const datos = await modelo.obtenerCategorias()
            response.json({ datos })
        } catch (error) {
            console.error(error)
            response.status(500).json({ error: error.code || error.message || String(error) })
        }
    }
}

module.exports = GastosController