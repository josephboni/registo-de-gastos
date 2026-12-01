const database = require('../config/conexion-db');

class GastosModel {

    static async obtenerGastos() {
        const [filas] = await database.query(`
            SELECT m.id, m.monto, m.fecha, c.nombre AS categoria, c.tipo
            FROM movimientos m
            JOIN categorias c ON m.id_categoria = c.id
        `);
        return filas;
    }

    static async obtenerCategorias() {
        const [filas] = await database.query("SELECT * FROM categorias");
        return filas;
    }
}

module.exports = GastosModel;