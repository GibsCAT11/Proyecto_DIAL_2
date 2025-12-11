import ClientDAO from '../daos/ClientDAO.js';
import AdminDAO from '../daos/AdminDAO.js';

import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const SECRET_KEY = process.env.SECRET_KEY;

export const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ error: 'Todos los campos son obligatorios.' });
        }

        const existing = await ClientDAO.findByEmail(email);
        if (existing) {
            return res.status(409).json({ error: 'El correo ya está registrado.' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const clientId = await ClientDAO.register({ name, email, password: hashedPassword });

        res.status(201).json({ message: 'Usuario registrado exitosamente.', clientId });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ error: 'Correo y contraseña son requeridos.' });
        }

        const client = await ClientDAO.findByEmail(email);
        if (!client) {
            return res.status(404).json({ error: 'Usuario no encontrado.' });
        }

        const isMatch = await bcrypt.compare(password, client.password);
        if (!isMatch) {
            return res.status(401).json({ error: 'Contraseña incorrecta.' });
        }

        const token = jwt.sign(
            { clientId: client.client_id, email: client.email },
            SECRET_KEY,
            { expiresIn: '2h' }
        );

        res.status(200).json({
            message: 'Inicio de sesión exitoso',
            client: {
                id: client.client_id,
                name: client.name,
                type: "CLIENT",
                email: client.email,
                token: token
            }
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

export const loginAdmin = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ error: 'Correo y contraseña son requeridos.' });
        }

        const admin = await AdminDAO.findByEmail(email);
        if (!admin) {
            return res.status(404).json({ error: 'Usuario no encontrado.' });
        }

        const isMatch = await bcrypt.compare(password, admin.password);
        if (!isMatch) {
            return res.status(401).json({ error: 'Contraseña incorrecta.' });
        }

        const token = jwt.sign(
            { adminId: admin.admin_id, email: admin.email },
            SECRET_KEY,
            { expiresIn: '2h' }
        );
        console.log(admin)
        res.status(200).json({
            message: 'Inicio de sesión exitoso',
            admin: {
                id: admin.admin_id,
                name: admin.name,
                type: "ADMIN",
                email: admin.email,
                token: token,
                idStore: admin.id_store
            }
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
export const registerAdmin = async (req, res) => {
    try {
        const { name, email, password, storeID} = req.body;

        if (!name || !email || !password || !storeID) {
            return res.status(400).json({ error: 'Todos los campos son obligatorios.' });
        }

        const existing = await AdminDAO.findByEmail(email);
        if (existing) {
            return res.status(409).json({ error: 'El correo ya está registrado.' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const adminId = await AdminDAO.register({ name, email, password: hashedPassword, storeID });

        res.status(201).json({ message: 'Usuario registrado exitosamente.', adminId });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

export const logout = (req, res) => {
    try {
        res.clearCookie("token", {
            httpOnly: true,
            secure: false,
            sameSite: "strict"
        });
        res.status(200).json({ message: "Logout exitoso" });

    } catch (error) {
        res.status(500).json({ "error": error.message })
    }

};

