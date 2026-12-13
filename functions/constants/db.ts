export const BOOKMARKS = {
  DELETE: 'DELETE FROM bookmarks WHERE id = ?',
  INSERT:
    'INSERT INTO bookmarks (id, title, url, position) VALUES (?, ?, ?, (SELECT COALESCE(MIN(position) - 1, 0) FROM bookmarks)) RETURNING id, title, url',
  SELECT_ALL_WITH_KEYWORDS: `SELECT
      b.id,
      b.title,
      b.url,
      b.created_at,
      COALESCE(
        json_group_array(
          json_object('id', k.id, 'name', k.name)
        ) FILTER (WHERE k.id IS NOT NULL),
        '[]'
      ) AS keywords
    FROM bookmarks b
    LEFT JOIN bookmarks_keywords bk ON b.id = bk.bookmark_id
    LEFT JOIN keywords k ON bk.keyword_id = k.id
    GROUP BY b.id
    ORDER BY b.position ASC, b.created_at DESC;`,
  SELECT_ID: 'SELECT id FROM bookmarks WHERE id = ?',
  SELECT_POSITIONS: 'SELECT id, position FROM bookmarks',
  UPDATE:
    'UPDATE bookmarks SET title = ?, url = ? WHERE id = ? RETURNING id, title, url',
  UPDATE_POSITIONS: `UPDATE bookmarks
    SET position = (
      SELECT json_extract(j.value, '$.position')
      FROM json_each(?) AS j
      WHERE json_extract(j.value, '$.id') = bookmarks.id
    )
    WHERE id IN (SELECT json_extract(value, '$.id') FROM json_each(?))`,
} as const

export const KEYWORDS = {
  DELETE: 'DELETE FROM keywords WHERE id = ?',
  INSERT:
    'INSERT INTO keywords (id, name, position) VALUES (?, ?, (SELECT COALESCE(MIN(position) - 1, 0) FROM keywords)) RETURNING id, name',
  SELECT_ALL_WITH_BOOKMARKS: `SELECT
      k.id,
      k.name,
      COALESCE(
        json_group_array(bk.bookmark_id) FILTER (WHERE bk.bookmark_id IS NOT NULL),
        '[]'
      ) AS bookmark_ids
    FROM keywords k
    LEFT JOIN bookmarks_keywords bk ON k.id = bk.keyword_id
    GROUP BY k.id
    ORDER BY k.position ASC, k.created_at DESC;`,
  SELECT_ID: 'SELECT id FROM keywords WHERE id = ?',
  SELECT_POSITIONS: 'SELECT id, position FROM keywords',
  UPDATE: 'UPDATE keywords SET name = ? WHERE id = ? RETURNING id, name',
  UPDATE_POSITIONS: `UPDATE keywords
    SET position = (
      SELECT json_extract(j.value, '$.position')
      FROM json_each(?) AS j
      WHERE json_extract(j.value, '$.id') = keywords.id
    )
    WHERE id IN (SELECT json_extract(value, '$.id') FROM json_each(?))`,
} as const

export const BOOKMARKS_KEYWORDS = {
  DELETE:
    'DELETE FROM bookmarks_keywords WHERE bookmark_id = ? AND keyword_id = ?',
  INSERT:
    'INSERT INTO bookmarks_keywords (id, bookmark_id, keyword_id) VALUES (?, ?, ?) RETURNING id, bookmark_id, keyword_id',
} as const

export const DATABASE_NAME = 'BOOKMARK_PAGE_DB'
