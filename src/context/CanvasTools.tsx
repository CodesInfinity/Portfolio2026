import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { Tool } from '../data/portfolio'

export type CanvasComment = {
  id: string
  x: number
  y: number
  body: string
  author: 'owner' | 'visitor'
  createdAt: number
}

type CanvasToolsValue = {
  tool: Tool
  setTool: (tool: Tool) => void
  comments: CanvasComment[]
  draft: { x: number; y: number } | null
  setDraft: (draft: { x: number; y: number } | null) => void
  addComment: (body: string) => void
  removeComment: (id: string) => void
}

const STORAGE_KEY = 'ar.canvas.comments.v1'
const CanvasToolsContext = createContext<CanvasToolsValue | null>(null)

function readComments(): CanvasComment[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as CanvasComment[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function CanvasToolsProvider({ children }: { children: ReactNode }) {
  const [tool, setTool] = useState<Tool>('select')
  const [comments, setComments] = useState<CanvasComment[]>([])
  const [draft, setDraft] = useState<{ x: number; y: number } | null>(null)

  useEffect(() => {
    setComments(readComments())
  }, [])

  useEffect(() => {
    document.documentElement.dataset.tool = tool
    document.documentElement.classList.toggle('is-commenting', tool === 'comment')
  }, [tool])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) {
        return
      }
      if (event.key === 'v' || event.key === 'V') setTool('select')
      if (event.key === 'Escape') {
        setDraft(null)
        setTool('select')
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const persist = useCallback((next: CanvasComment[]) => {
    setComments(next)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    } catch {
      /* ignore */
    }
  }, [])

  const addComment = useCallback(
    (body: string) => {
      if (!draft || !body.trim()) return
      persist([
        ...comments,
        {
          id: crypto.randomUUID(),
          x: draft.x,
          y: draft.y,
          body: body.trim(),
          author: 'visitor',
          createdAt: Date.now(),
        },
      ])
      setDraft(null)
    },
    [comments, draft, persist],
  )

  const removeComment = useCallback(
    (id: string) => persist(comments.filter((comment) => comment.id !== id)),
    [comments, persist],
  )

  const value = useMemo(
    () => ({ tool, setTool, comments, draft, setDraft, addComment, removeComment }),
    [tool, comments, draft, addComment, removeComment],
  )

  return <CanvasToolsContext.Provider value={value}>{children}</CanvasToolsContext.Provider>
}

export function useCanvasTools() {
  const value = useContext(CanvasToolsContext)
  if (!value) throw new Error('useCanvasTools must be used within CanvasToolsProvider')
  return value
}
