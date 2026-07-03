const pool = require('../config/database');
const { generateUUID } = require('../utils/helpers');

class Zone {
  static async create(zoneData) {
    const zoneId = generateUUID();

    const query = `
      INSERT INTO zones (id, name, description, min_latitude, max_latitude, min_longitude, max_longitude, created_at)
      VALUES ($1, $2, $3, $4, $5, $6, $7, NOW())
      RETURNING *
    `;

    const result = await pool.query(query, [
      zoneId,
      zoneData.name,
      zoneData.description || null,
      zoneData.boundaries.minLat,
      zoneData.boundaries.maxLat,
      zoneData.boundaries.minLong,
      zoneData.boundaries.maxLong,
    ]);

    return result.rows[0];
  }

  static async findById(id) {
    const query = 'SELECT * FROM zones WHERE id = $1';
    const result = await pool.query(query, [id]);
    return result.rows[0];
  }

  static async findByName(name) {
    const query = 'SELECT * FROM zones WHERE name = $1';
    const result = await pool.query(query, [name]);
    return result.rows[0];
  }

  static async findAll() {
    const query = 'SELECT * FROM zones ORDER BY name';
    const result = await pool.query(query);
    return result.rows;
  }

  static async detectZoneByCoordinates(latitude, longitude) {
    const query = `
      SELECT * FROM zones
      WHERE latitude >= min_latitude 
      AND latitude <= max_latitude
      AND longitude >= min_longitude
      AND longitude <= max_longitude
      LIMIT 1
    `;

    const result = await pool.query(query, [latitude, longitude]);
    return result.rows[0] || null;
  }
}

module.exports = Zone;
