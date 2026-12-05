-- Migration number: 0003
-- bookmarks と keywords に、手動の並び順（position）を追加する。
-- 既存の行は、これまでの表示順（created_at の新しい順）を保つ。最新が 0。
-- 既存データを消さないよう、DROP TABLE ではなく ALTER TABLE を使う。

ALTER TABLE bookmarks ADD COLUMN position INTEGER NOT NULL DEFAULT 0;

UPDATE bookmarks
SET position = (
  SELECT COUNT(*)
  FROM bookmarks AS other
  WHERE other.created_at > bookmarks.created_at
    OR (other.created_at = bookmarks.created_at AND other.id > bookmarks.id)
);

ALTER TABLE keywords ADD COLUMN position INTEGER NOT NULL DEFAULT 0;

UPDATE keywords
SET position = (
  SELECT COUNT(*)
  FROM keywords AS other
  WHERE other.created_at > keywords.created_at
    OR (other.created_at = keywords.created_at AND other.id > keywords.id)
);