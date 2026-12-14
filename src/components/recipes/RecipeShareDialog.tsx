import {
  Link2Icon,
  MailIcon,
  Share2Icon,
  SmartphoneIcon,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { toast } from 'sonner'

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import type { Recipe } from '@/data/recipes'
import {
  copyRecipeLink,
  getRecipeShareTargets,
  recipeShareUrl,
  shareRecipeNative,
  type RecipeShareTarget,
} from '@/lib/recipeExport'
import { cn } from '@/lib/utils'

const targetIcons: Record<string, LucideIcon> = {
  copy: Link2Icon,
  email: MailIcon,
  native: SmartphoneIcon,
  facebook: Share2Icon,
  x: Share2Icon,
  linkedin: Share2Icon,
}

type RecipeShareDialogProps = {
  recipe: Recipe
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function RecipeShareDialog({
  recipe,
  open,
  onOpenChange,
}: RecipeShareDialogProps) {
  const targets = getRecipeShareTargets(recipe)
  const shareUrl = recipeShareUrl(recipe.slug)

  async function runTarget(target: RecipeShareTarget) {
    try {
      if (target.action === 'copy') {
        await copyRecipeLink(recipe)
        toast.success('Link copied to clipboard')
        return
      }
      if (target.action === 'native') {
        await shareRecipeNative(recipe)
        toast.success('Recipe shared')
        onOpenChange(false)
        return
      }
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') {
        return
      }
      toast.error('Could not share this recipe')
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton
        className="max-w-md gap-0 overflow-hidden p-0"
      >
        <DialogHeader className="border-b border-neutral-200/80 px-5 py-4">
          <DialogTitle className="text-xl">Share recipe</DialogTitle>
          <DialogDescription className="line-clamp-2">
            {recipe.title}
          </DialogDescription>
        </DialogHeader>

        <ul className="max-h-[min(60vh,22rem)] overflow-y-auto p-3">
          {targets.map((target) => {
            const Icon = targetIcons[target.id] ?? Share2Icon
            const isLink = Boolean(target.href)

            if (isLink) {
              return (
                <li key={target.id}>
                  <a
                    href={target.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-xl px-3 py-3 transition-colors hover:bg-neutral-100"
                    onClick={() => onOpenChange(false)}
                  >
                    <TargetIcon icon={Icon} />
                    <TargetText target={target} />
                  </a>
                </li>
              )
            }

            return (
              <li key={target.id}>
                <button
                  type="button"
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition-colors hover:bg-neutral-100"
                  onClick={() => runTarget(target)}
                >
                  <TargetIcon icon={Icon} />
                  <TargetText target={target} />
                </button>
              </li>
            )
          })}
        </ul>

        <p className="border-t border-neutral-200/80 px-5 py-3 text-center text-[0.7rem] text-neutral-400">
          {shareUrl}
        </p>
      </DialogContent>
    </Dialog>
  )
}

function TargetIcon({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span
      className="flex size-10 shrink-0 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-700"
      aria-hidden
    >
      <Icon className="size-4" strokeWidth={1.75} />
    </span>
  )
}

function TargetText({ target }: { target: RecipeShareTarget }) {
  return (
    <span className="min-w-0 flex-1">
      <span className="block font-medium text-neutral-900">{target.label}</span>
      {target.hint ? (
        <span className={cn('block text-sm font-light text-neutral-500')}>
          {target.hint}
        </span>
      ) : null}
    </span>
  )
}