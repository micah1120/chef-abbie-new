import {
  DownloadIcon,
  PrinterIcon,
  Share2Icon,
} from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'

import { RecipeCard } from '@/components/recipes/RecipeCard'
import { RecipeShareDialog } from '@/components/recipes/RecipeShareDialog'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import type { Recipe } from '@/data/recipes'
import { downloadRecipeHtml } from '@/lib/recipeExport'
import { Button } from '@/components/ui/button'

type RecipeModalProps = {
  recipe: Recipe | undefined
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function RecipeModal({ recipe, open, onOpenChange }: RecipeModalProps) {
  const [shareOpen, setShareOpen] = useState(false)

  if (!recipe) {
    return null
  }

  function handlePrint() {
    window.print()
  }

  function handleDownload() {
    downloadRecipeHtml(recipe!)
    toast.success('Recipe downloaded')
  }

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent
          showCloseButton
          className="flex max-h-[min(92vh,880px)] w-[min(calc(100%-1.25rem),42rem)] max-w-none flex-col gap-0 overflow-hidden border-neutral-200 bg-white p-0"
        >
        <DialogHeader className="shrink-0 space-y-0 border-b border-neutral-200/80 px-5 py-4 sm:px-6">
          <DialogTitle className="pr-8 text-xl sm:text-2xl">
            {recipe.title}
          </DialogTitle>
          <DialogDescription>
            {recipe.time} · Serves {recipe.serves}
          </DialogDescription>
          <div className="recipe-toolbar no-print mt-4 flex flex-wrap gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="gap-1.5 rounded-full border-neutral-300"
              onClick={handlePrint}
            >
              <PrinterIcon className="size-3.5" aria-hidden />
              Print
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="gap-1.5 rounded-full border-neutral-300"
              onClick={handleDownload}
            >
              <DownloadIcon className="size-3.5" aria-hidden />
              Download
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="gap-1.5 rounded-full border-neutral-300"
              onClick={() => setShareOpen(true)}
            >
              <Share2Icon className="size-3.5" aria-hidden />
              Share
            </Button>
          </div>
        </DialogHeader>

        <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-8 pt-4 sm:px-6">
          <RecipeCard recipe={recipe} variant="modal" />
        </div>
        </DialogContent>
      </Dialog>

      <RecipeShareDialog
        recipe={recipe}
        open={shareOpen}
        onOpenChange={setShareOpen}
      />
    </>
  )
}