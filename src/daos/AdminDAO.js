import DBConnection from '../db/connection.js';
import Admin from '../entities/Admin.js';

class AdminDAO {

    // 🔹 Registrar un nuevo Admine (desde authController)
    static async register({ name, email, password, storeID }) {
        const db = await DBConnection.connect();

        const [result] = await db.execute(
            `INSERT INTO admin (name, email, password, store_id)
             VALUES (?, ?, ?, ?)`,
            [name, email, password, storeID]
        );

        return result.insertId;
    }

    // 🔹 Buscar Admine por email (para login o validación de registro)
    static async findByEmail(email) {
        const db = await DBConnection.connect();

        const [rows] = await db.execute(
            `SELECT * FROM admin WHERE email = ?`,
            [email]
        );

        if (rows.length === 0) return null;
        console.log(rows[0]);
        const { admin_id, name, phone, email: AdminEmail, address, password,store_id } = rows[0];
        return new Admin(admin_id, name, phone, AdminEmail, address, password, store_id);
    }

    // 🔹 Obtener Admine por ID
    static async getById(id) {
        const db = await DBConnection.connect();

        const [rows] = await db.execute(
            `SELECT admin_id, name, phone, email, address
             FROM admin WHERE admin_id = ?`,
            [id]
        );

        if (rows.length === 0) return null;

        const { admin_id, name, phone, email, address } = rows[0];
        return new Admin(admin_id, name, phone, email, address);
    }

    // 🔹 Obtener todos los Admines
    static async getAll() {
        const db = await DBConnection.connect();

        const [rows] = await db.execute(
            `SELECT admin_id, name, phone, email, address FROM admin`
        );

        return rows.map(row =>
            new Admin(row.admin_id, row.name, row.phone, row.email, row.address)
        );
    }

    // 🔹 Actualizar Admine
    static async update(id, newData) {
        const db = await DBConnection.connect();

        const fields = [];
        const values = [];

        for (const [key, value] of Object.entries(newData)) {
            if (value !== undefined && key !== 'admin_id') {
                fields.push(`${key} = ?`);
                values.push(value);
            }
        }

        if (fields.length === 0) throw new Error('No fields provided for update');

        values.push(id);

        const [result] = await db.execute(
            `UPDATE admin SET ${fields.join(', ')} WHERE admin_id = ?`,
            values
        );

        if (result.affectedRows === 0) throw new Error('admin not found');

        return await this.getById(id);
    }

    // 🔹 Eliminar Admine
    static async delete(id) {
        const db = await DBConnection.connect();

        const [result] = await db.execute(
            `DELETE FROM Admin WHERE admin_id = ?`,
            [id]
        );

        if (result.affectedRows === 0) throw new Error('Admin not found');
    }
}

export default AdminDAO;
