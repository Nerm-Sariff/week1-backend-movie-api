import pool from "../config/db.js";

// Find a user by email
export const findUserByEmail = async (email) => {
    const query = `
        SELECT id, email, password_hash, role, created_at
        FROM users
        WHERE email = $1
    `;

    const result = await pool.query(query, [email]);

    return result.rows[0];
};

// Create a new user
export const createUser = async (email, passwordHash) => {
    const query = `
        INSERT INTO users (email, password_hash)
        VALUES ($1, $2)
        RETURNING id, email, role, created_at
    `;

    const result = await pool.query(query, [email, passwordHash]);

    return result.rows[0];
};