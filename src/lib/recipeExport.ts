import type { Recipe } from '@/data/recipes'

export function recipeShareUrl(slug: string) {
  const base =
    typeof window !== 'undefined' ? window.location.origin : ''
  return `${base}/recipes/${slug}`
}

export function buildRecipeHtml(recipe: Recipe, pageUrl: string) {
  const ingredients = recipe.ingredients
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join('')
  const steps = recipe.steps
    .map(
      (step, i) =>
        `<li><strong>Step ${i + 1}.</strong> ${escapeHtml(step)}</li>`,
    )
    .join('')

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(recipe.title)} — Chef Abbie</title>
  <style>
    body { font-family: Georgia, serif; max-width: 40rem; margin: 2rem auto; padding: 0 1rem; color: #171717; line-height: 1.6; }
    h1 { font-size: 1.75rem; margin-bottom: 0.25rem; }
    .meta { color: #666; font-family: system-ui, sans-serif; font-size: 0.875rem; margin-bottom: 1.5rem; }
    h2 { font-size: 1.1rem; margin-top: 1.5rem; text-transform: uppercase; letter-spacing: 0.08em; }
    ul, ol { padding-left: 1.25rem; }
    .note { margin-top: 1.5rem; padding: 1rem; background: #f9f9f4; font-size: 0.95rem; }
    footer { margin-top: 2rem; font-size: 0.8rem; color: #888; font-family: system-ui, sans-serif; }
  </style>
</head>
<body>
  <h1>${escapeHtml(recipe.title)}</h1>
  <p class="meta">${escapeHtml(recipe.time)} · Serves ${escapeHtml(recipe.serves)}</p>
  <p>${escapeHtml(recipe.description)}</p>
  <h2>Ingredients</h2>
  <ul>${ingredients}</ul>
  <h2>Instructions</h2>
  <ol>${steps}</ol>
  ${
    recipe.chefNote
      ? `<p class="note"><strong>Chef note:</strong> ${escapeHtml(recipe.chefNote)}</p>`
      : ''
  }
  <footer>Chef Abbie · ${escapeHtml(pageUrl)}</footer>
</body>
</html>`
}

export function downloadRecipeHtml(recipe: Recipe) {
  const url = recipeShareUrl(recipe.slug)
  const html = buildRecipeHtml(recipe, url)
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' })
  const objectUrl = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = objectUrl
  anchor.download = `${recipe.slug}.html`
  anchor.click()
  URL.revokeObjectURL(objectUrl)
}

export type RecipeShareTarget = {
  id: string
  label: string
  hint?: string
  href?: string
  action?: 'copy' | 'native'
}

export function getRecipeShareTargets(recipe: Recipe): RecipeShareTarget[] {
  const url = recipeShareUrl(recipe.slug)
  const encodedUrl = encodeURIComponent(url)
  const subject = encodeURIComponent(`${recipe.title} — Chef Abbie`)
  const body = encodeURIComponent(
    `I thought you might enjoy this recipe from Chef Abbie:\n\n${recipe.title}\n${url}`,
  )
  const tweet = encodeURIComponent(`${recipe.title} — Chef Abbie`)

  const targets: RecipeShareTarget[] = [
    { id: 'copy', label: 'Copy link', hint: 'Paste anywhere', action: 'copy' },
    {
      id: 'email',
      label: 'Email',
      hint: 'Send in your mail app',
      href: `mailto:?subject=${subject}&body=${body}`,
    },
    {
      id: 'facebook',
      label: 'Facebook',
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    },
    {
      id: 'x',
      label: 'X',
      href: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${tweet}`,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    },
  ]

  if (typeof navigator !== 'undefined' && 'share' in navigator) {
    targets.unshift({
      id: 'native',
      label: 'More apps',
      hint: 'Messages, AirDrop, and more',
      action: 'native',
    })
  }

  return targets
}

export async function copyRecipeLink(recipe: Recipe) {
  const url = recipeShareUrl(recipe.slug)
  if (!navigator.clipboard?.writeText) {
    throw new Error('Clipboard unavailable')
  }
  await navigator.clipboard.writeText(url)
}

export async function shareRecipeNative(recipe: Recipe) {
  const url = recipeShareUrl(recipe.slug)
  await navigator.share({
    title: recipe.title,
    text: `${recipe.title} — a recipe from Chef Abbie`,
    url,
  })
}

/** @deprecated Prefer share sheet + copyRecipeLink / shareRecipeNative */
export async function shareRecipe(recipe: Recipe) {
  try {
    if ('share' in navigator) {
      await shareRecipeNative(recipe)
      return 'shared'
    }
    await copyRecipeLink(recipe)
    return 'copied'
  } catch {
    return 'failed'
  }
}

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}