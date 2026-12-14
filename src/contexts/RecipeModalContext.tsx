import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

import { RecipeModal } from '@/components/recipes/RecipeModal'
import { getRecipeBySlug } from '@/data/recipes'

type RecipeModalContextValue = {
  openRecipe: (slug: string) => void
  closeRecipe: () => void
}

const RecipeModalContext = createContext<RecipeModalContextValue | null>(null)

export function RecipeModalProvider({ children }: { children: ReactNode }) {
  const [slug, setSlug] = useState<string | null>(null)

  const recipe = slug ? getRecipeBySlug(slug) : undefined
  const open = Boolean(recipe)

  const openRecipe = useCallback((nextSlug: string) => {
    setSlug(nextSlug)
  }, [])

  const closeRecipe = useCallback(() => {
    setSlug(null)
  }, [])

  const value = useMemo(
    () => ({ openRecipe, closeRecipe }),
    [openRecipe, closeRecipe],
  )

  return (
    <RecipeModalContext.Provider value={value}>
      {children}
      <RecipeModal
        recipe={recipe}
        open={open}
        onOpenChange={(next) => {
          if (!next) closeRecipe()
        }}
      />
    </RecipeModalContext.Provider>
  )
}

export function useRecipeModal() {
  const ctx = useContext(RecipeModalContext)
  if (!ctx) {
    throw new Error('useRecipeModal must be used within RecipeModalProvider')
  }
  return ctx
}