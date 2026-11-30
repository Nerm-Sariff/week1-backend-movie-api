import pool from "../config/db.js";

// GET all movies
export async function findAll(filters = {}) {
    const allowedSortColumns = {
        id: "MOVIE_ID",
        title: "MOVIEW_NAME",
        director: "MOVIEW_DIRECTOR",
        year: "MOVIEW_YEAR"
    };

    const sortBy =
        allowedSortColumns[filters.sortBy] || "MOVIE_ID";

    const result = await pool.query(`
        SELECT
            "MOVIE_ID" AS id,
            "MOVIEW_NAME" AS title,
            "MOVIEW_DIRECTOR" AS director,
            "MOVIEW_YEAR" AS year
        FROM public."Movie"
        ORDER BY "${sortBy}"
    `);

    return result.rows;
}

// GET movie by ID
export async function findById(id) {
    const result = await pool.query(`
        SELECT
            "MOVIE_ID" AS id,
            "MOVIEW_NAME" AS title,
            "MOVIEW_DIRECTOR" AS director,
            "MOVIEW_YEAR" AS year
        FROM public."Movie"
        WHERE "MOVIE_ID" = $1
    `, [id]);

    return result.rows[0] || null;
}

// CREATE movie
export async function create(movie) {
    const { title, director, year } = movie;

    const result = await pool.query(`
        INSERT INTO public."Movie"
            ("MOVIEW_NAME", "MOVIEW_DIRECTOR", "MOVIEW_YEAR")
        VALUES ($1, $2, $3)
        RETURNING
            "MOVIE_ID" AS id,
            "MOVIEW_NAME" AS title,
            "MOVIEW_DIRECTOR" AS director,
            "MOVIEW_YEAR" AS year
    `, [title, director, year]);

    return result.rows[0];
}

// REPLACE movie
export async function replace(id, movie) {
    const { title, director, year } = movie;

    const result = await pool.query(`
        UPDATE public."Movie"
        SET
            "MOVIEW_NAME" = $1,
            "MOVIEW_DIRECTOR" = $2,
            "MOVIEW_YEAR" = $3
        WHERE "MOVIE_ID" = $4
        RETURNING
            "MOVIE_ID" AS id,
            "MOVIEW_NAME" AS title,
            "MOVIEW_DIRECTOR" AS director,
            "MOVIEW_YEAR" AS year
    `, [title, director, year, id]);

    return result.rows[0] || null;
}

// UPDATE selected movie fields
export async function update(id, updates) {
    const allowedFields = {
        title: "MOVIEW_NAME",
        director: "MOVIEW_DIRECTOR",
        year: "MOVIEW_YEAR"
    };

    const fields = Object.keys(updates)
        .filter(key => allowedFields[key]);

    if (fields.length === 0) {
        return findById(id);
    }

    const values = fields.map(key => updates[key]);

    const setClause = fields
        .map((key, index) =>
            `"${allowedFields[key]}" = $${index + 1}`
        )
        .join(", ");

    values.push(id);

    const result = await pool.query(`
        UPDATE public."Movie"
        SET ${setClause}
        WHERE "MOVIE_ID" = $${values.length}
        RETURNING
            "MOVIE_ID" AS id,
            "MOVIEW_NAME" AS title,
            "MOVIEW_DIRECTOR" AS director,
            "MOVIEW_YEAR" AS year
    `, values);

    return result.rows[0] || null;
}

// DELETE movie
export async function remove(id) {
    const result = await pool.query(`
        DELETE FROM public."Movie"
        WHERE "MOVIE_ID" = $1
        RETURNING "MOVIE_ID"
    `, [id]);

    return result.rowCount > 0;
}
