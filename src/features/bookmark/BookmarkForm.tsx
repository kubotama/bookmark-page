import { useRouter } from '@tanstack/react-router'
import { useMemo, useState } from 'react'

import {
  BookmarkUrlSchema,
  BookmarkWithKeywords,
  UpdateBookmarkSchema,
} from '../../../functions/schemas/bookmark'
import { KeywordWithBookmarkIds } from '../../../functions/schemas/keyword'
import { Button } from '../../../shared/components/Button'
import { FormInput } from '../../../shared/components/FormInput'
import { Input } from '../../../shared/components/Input'
import { UI_LABELS, UI_MESSAGES } from '../../../shared/constants/uiMessages'
import { ListItem } from '../../components/ListItem'
import { isRegisteredKeyword } from '../../lib/keywords'
import { sortByIds } from '../../lib/order'
import { useAddKeyword } from '../keyword/useAddKeyword'
import { useKeywords } from '../keyword/useKeywords'
import { useAssignRelation } from '../relations/useAssignRelation'
import { useUnassignRelation } from '../relations/useUnassignRelation'
import { useDeleteBookmark } from './useDeleteBookmark'
import { useUpdateBookmark } from './useUpdateBookmark'

interface BookmarkFormProps {
  bookmark: BookmarkWithKeywords
}

export const BookmarkForm = ({ bookmark }: BookmarkFormProps) => {
  const [title, setTitle] = useState(bookmark.title)
  const [url, setUrl] = useState(bookmark.url)
  const [keywordName, setKeywordName] = useState<string>('')
  const router = useRouter()
  const { isPending, mutate: deleteBookmark } = useDeleteBookmark()
  const { isPending: isUpdatePending, mutate: updateBookmark } =
    useUpdateBookmark()
  const { isPending: isAddKeywordPending, mutate: addKeyword } = useAddKeyword()
  const { isPending: isAssignRelationPending, mutate: assignRelation } =
    useAssignRelation()
  const { isPending: isUnassignRelationPending, mutate: unassignRelation } =
    useUnassignRelation()

  const isSubmitDisable = !BookmarkUrlSchema.safeParse(url).success
  const isDirty = bookmark.title !== title.trim() || bookmark.url !== url.trim()
  const canUpdate =
    isDirty && UpdateBookmarkSchema.safeParse({ title, url }).success
  const isUpdateDisable = !canUpdate || isUpdatePending
  const isBackDisable = router.history.length < 2

  const { data } = useKeywords() // 💡 呼ぶだけ
  // 💡 data が同じ間は、同じ配列を使う（useMemo の依存が、毎回変わらないようにする）
  const keywords = useMemo(() => data?.data ?? [], [data])

  const unassignedKeywords = useMemo<KeywordWithBookmarkIds[]>(() => {
    return keywords.filter(
      (keyword) => !bookmark.keywords.some((k) => k.id === keyword.id),
    )
  }, [bookmark, keywords])

  // 💡 関連付け済みのキーワードも、全件の一覧と同じ並び順にそろえる
  //    （bookmark.keywords は、サーバーが返す並び順が決まっていないため）
  const assignedKeywords = useMemo(
    () =>
      sortByIds(
        bookmark.keywords,
        keywords.map((keyword) => keyword.id),
      ),
    [bookmark.keywords, keywords],
  )

  const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault()
    window.open(url, '_blank', 'noreferrer')
  }

  const handleBack = () => {
    router.history.back()
  }

  const handleDelete = () => {
    // ユーザーへの最終確認（誤操作防止）
    const isConfirmed = window.confirm(
      UI_MESSAGES.BOOKMARKS.CONFIRM_DELETE(bookmark.title),
    )

    if (isConfirmed) {
      // バリデーション済みのIDを渡してAPI実行をトリガー
      deleteBookmark(bookmark.id)
    }
  }

  const handleUpdate = () => {
    updateBookmark({
      id: bookmark.id,
      title,
      url,
    })
  }

  const handleAddKeyword = () => {
    addKeyword(
      { bookmark_id: bookmark.id, name: keywordName },
      {
        onSuccess: () => {
          setKeywordName('')
        },
      },
    )
  }

  const isDuplicateKeyword = isRegisteredKeyword(keywords, keywordName)

  const addKeywordButtonLabel = isDuplicateKeyword
    ? UI_LABELS.ACTIONS.KEYWORD_REGISTERED
    : UI_LABELS.ACTIONS.ADD_KEYWORD

  return (
    <>
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-[max-content_1fr] items-center gap-1">
          <FormInput
            label={UI_LABELS.FIELDS.TITLE}
            onChange={(e) => setTitle(e.target.value)}
            value={title}
          />
          <FormInput
            label={UI_LABELS.FIELDS.URL}
            onChange={(e) => setUrl(e.target.value)}
            value={url}
          />
        </div>
        <div className="mt-2 grid grid-cols-4 gap-2">
          <Button disabled={isSubmitDisable} type="submit">
            {UI_LABELS.ACTIONS.OPEN}
          </Button>
          <Button
            disabled={isUpdateDisable}
            onClick={handleUpdate}
            type="button"
          >
            {UI_LABELS.ACTIONS.UPDATE}
          </Button>
          <Button disabled={isPending} onClick={handleDelete} type="button">
            {UI_LABELS.ACTIONS.DELETE}
          </Button>
          <Button disabled={isBackDisable} onClick={handleBack} type="button">
            {UI_LABELS.ACTIONS.BACK}
          </Button>
        </div>
      </form>

      <div className="mt-4 text-sm">{UI_LABELS.FIELDS.ADD_KEYWORD}</div>
      <div className="grid grid-cols-[1fr_max-content] items-center gap-3">
        <Input
          aria-label={UI_LABELS.FIELDS.ADD_KEYWORD}
          onChange={(e) => setKeywordName(e.target.value)}
          value={keywordName}
        />
        <Button
          className="w-20"
          disabled={
            isAddKeywordPending || keywordName === '' || isDuplicateKeyword
          }
          onClick={handleAddKeyword}
        >
          {addKeywordButtonLabel}
        </Button>
      </div>

      <div className="mt-5">
        <div className="text-sm">{UI_LABELS.FIELDS.ASSIGNED_KEYWORD}</div>
        <div className="border-2 border-slate-500 min-h-9 rounded">
          <div className="w-full transition">
            <div className="flex flex-col items-start">
              {assignedKeywords.map((keyword) => (
                <ListItem
                  action={
                    <Button
                      aria-label={`${keyword.name} ${UI_LABELS.ACTIONS.UNASSIGN}`}
                      className="px-2 py-0.5 text-sm"
                      disabled={isUnassignRelationPending}
                      onClick={() =>
                        unassignRelation({
                          bookmark_id: bookmark.id,
                          keyword_id: keyword.id,
                        })
                      }
                      type="button"
                    >
                      {UI_LABELS.ACTIONS.UNASSIGN}
                    </Button>
                  }
                  id={keyword.id}
                  key={keyword.id}
                  to={`/keyword/${keyword.id}`}
                >
                  {keyword.name}
                </ListItem>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5">
        <div className="text-sm">{UI_LABELS.FIELDS.UNASSIGNED_KEYWORD}</div>
        <div className="border-2 border-slate-500 min-h-9 rounded">
          <div className="w-full transition">
            <div className="flex flex-col items-start">
              {unassignedKeywords.map((keyword) => (
                <ListItem
                  action={
                    <Button
                      aria-label={`${keyword.name} ${UI_LABELS.ACTIONS.ASSIGN}`}
                      className="px-2 py-0.5 text-sm"
                      disabled={isAssignRelationPending}
                      onClick={() =>
                        assignRelation({
                          bookmark_id: bookmark.id,
                          keyword_id: keyword.id,
                        })
                      }
                      type="button"
                    >
                      {UI_LABELS.ACTIONS.ASSIGN}
                    </Button>
                  }
                  id={keyword.id}
                  key={keyword.id}
                  to={`/keyword/${keyword.id}`}
                >
                  {keyword.name}
                </ListItem>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
