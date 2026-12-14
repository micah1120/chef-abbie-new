import {
  ArrowLeftIcon,
  DownloadIcon,
  PrinterIcon,
  Share2Icon,
} from 'lucide-react'
import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'

import { BonButton } from '@/components/bon/BonButton'
import { Reveal } from '@/components/bon/Reveal'
import { RecipeCard } from '@/components/recipes/RecipeCard'
import { RecipeShareDialog } from '@/components/recipes/RecipeShareDialog'
import { getRecipeBySlug } from '@/data/recipes'
import { downloadRecipeHtml } from '@/lib/recipeExport'
import { Button } from '@/components/ui/button'

export function RecipeDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const recipe = slug ? getRecipeBySlug(slug) : undefined
  const [shareOpen, setShareOpen] = useState(false)

  if (!recipe) {
    return <Navigate to="/recipes" replace />
  }

  function handlePrint() {
    window.print()
  }

  function handleDownload() {
    downloadRecipeHtml(recipe!)
    toast.success('Recipe downloaded')
  }

  return (
    <section className="bg-[#fdfcf9] px-4 py-10 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-3xl">
        <Link
          to="/recipes"
          className="recipe-toolbar no-print mb-6 inline-flex items-center gap-2 text-sm text-neutral-500 transition-colors hover:text-neutral-900"
        >
          <ArrowLeftIcon className="size-4" aria-hidden />
          All recipes
        </Link>

        <div className="recipe-toolbar no-print mb-6 flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            className="gap-2 rounded-full border-neutral-300 bg-white"
            onClick={handlePrint}
          >
            <PrinterIcon className="size-4" aria-hidden />
            Print
          </Button>
          <Button
            type="button"
            variant="outline"
            className="gap-2 rounded-full border-neutral-300 bg-white"
            onClick={handleDownload}
          >
            <DownloadIcon className="size-4" aria-hidden />
            Download
          </Button>
          <Button
            type="button"
            variant="outline"
            className="gap-2 rounded-full border-neutral-300 bg-white"
            onClick={() => setShareOpen(true)}
          >
            <Share2Icon className="size-4" aria-hidden />
            Share
          </Button>
        </div>

        <Reveal>
          <RecipeCard recipe={recipe} />
        </Reveal>

        <RecipeShareDialog
          recipe={recipe}
          open={shareOpen}
          onOpenChange={setShareOpen}
        />

        <div className="recipe-toolbar no-print mt-8 flex justify-center">
          <BonButton to="/recipes" icon={ArrowLeftIcon}>
            Back to recipes
          </BonButton>
        </div>
      </div>
    </section>
  )
}