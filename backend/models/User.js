const pool = require('../config/database');
const bcryptjs = require('bcryptjs');
const { generateUUID } = require('../utils/helpers');

class User {
  static async create(userData) {
    const userId = generateUUID();
    const hashedPassword = await bcryptjs.hash(userData.password, 10);

    const query = `
      INSERT INTO users (id, name, email, password_hash, phone, role, created_at)
      VALUES ($1, $2, $3, $4, $5, $6, NOW())
      RETURNING id, name, email, phone, role, created_at
    `;

    const result = await pool.query(query, [
      userId,
      userData.name,
      userData.email,
      hashedPassword,
      userData.phone || null,
      userData.role,
    ]);

    return result.rows[0];
  }

  static async findByEmail(email) {
    const query = 'SELECT * FROM users WHERE email = $1';
    const result = await pool.query(query, [email]);
    return result.rows[0];
  }

  static async findById(id) {
    const query = 'SELECT id, name, email, phone, role, created_at FROM users WHERE id = $1';
    const result = await pool.query(query, [id]);
    return result.rows[0];
  }

  static async verifyPassword(plainPassword, hashedPassword) {
    return bcryptjs.compare(plainPassword, hashedPassword);
  }
}

module.exports = User;
