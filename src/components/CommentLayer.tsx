import { useEffect, useState } from 'react'
import { useCanvasTools } from '../context/CanvasTools'
import { usePreferences } from '../context/Preferences'

export function CommentLayer() {
  const { copy } = usePreferences()
  const { tool, setTool, comments, draft, setDraft, addComment } = useCanvasTools()
  const [openId, setOpenId] = useState<string | null>(null)
  const [text, setText] = useState('')
  const [size, setSize] = useState({ w: 0, h: 0 })

  useEffect(() => {
    const sync = () =>
      setSize({
        w: document.documentElement.scrollWidth,
        h: document.documentElement.scrollHeight,
      })
    sync()
    window.addEventListener('resize', sync)
    const id = window.setInterval(sync, 800)
    return () => {
      window.removeEventListener('resize', sync)
      window.clearInterval(id)
    }
  }, [])

  useEffect(() => {
    if (tool !== 'comment') return
    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null
      if (target?.closest('.dock, .theme-btn, .presence, .cm-panel, .cm-card, .cm-composer, .cm-pin, .case-close, .case-play, .chaos-dialog, a, button, input, textarea')) {
        return
      }
      setDraft({
        x: event.clientX + window.scrollX,
        y: event.clientY + window.scrollY,
      })
      setOpenId(null)
      setText('')
    }
    window.addEventListener('click', onClick)
    return () => window.removeEventListener('click', onClick)
  }, [tool, setDraft])

  const welcome = comments.length === 0

  return (
    <div className="comment-layer" style={{ width: size.w, height: size.h }} aria-label={copy.comments}>
      {welcome ? (
        <button
          className="cm-pin owner"
          type="button"
          style={{ left: '8%', top: 520 }}
          onClick={() => setOpenId('welcome')}
          aria-label={copy.commentWelcome}
        >
          A
        </button>
      ) : null}
      {openId === 'welcome' ? (
        <div className="cm-card" style={{ left: '8%', top: 528 }}>
          <small>{copy.commentAuthor}</small>
          <p>{copy.commentWelcome}</p>
        </div>
      ) : null}
      {comments.map((comment, index) => (
        <button
          key={comment.id}
          className={`cm-pin${comment.author === 'owner' ? ' owner' : ''}`}
          type="button"
          style={{ left: comment.x, top: comment.y }}
          onClick={() => setOpenId(comment.id)}
        >
          {index + 1}
        </button>
      ))}
      {comments
        .filter((comment) => comment.id === openId)
        .map((comment) => (
          <div key={`${comment.id}-card`} className="cm-card" style={{ left: comment.x + 12, top: comment.y }}>
            <small>{comment.author === 'owner' ? copy.commentAuthor : copy.visitor}</small>
            <p>{comment.body}</p>
          </div>
        ))}
      {draft ? (
        <form
          className="cm-composer"
          style={{ left: Math.min(draft.x + 12, window.innerWidth - 260), top: draft.y }}
          onSubmit={(event) => {
            event.preventDefault()
            addComment(text)
            setText('')
          }}
        >
          <textarea
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder={copy.commentPlaceholder}
            autoFocus
          />
          <button type="submit" className="glossy glossy--blue">
            {copy.commentSend}
          </button>
        </form>
      ) : null}
      <aside className={`cm-panel${tool === 'comment' ? ' is-open' : ''}`} aria-label={copy.comments} aria-hidden={tool !== 'comment'}>
        <div className="cm-panel__head">
          <span>{copy.comments}</span>
          <button className="cm-panel__close" type="button" aria-label={copy.commentClose} onClick={() => setTool('select')}>
            ×
          </button>
        </div>
        {comments.length === 0 ? (
          <p className="cm-panel__empty">{copy.commentEmpty}</p>
        ) : (
          <ul className="cm-panel__list">
            {comments.map((comment, index) => (
              <li key={comment.id}>
                <button type="button" onClick={() => setOpenId(comment.id)}>
                  <small>
                    {index + 1} · {comment.author === 'owner' ? copy.commentAuthor : copy.visitor}
                  </small>
                  <p>{comment.body}</p>
                </button>
              </li>
            ))}
          </ul>
        )}
      </aside>
    </div>
  )
}
