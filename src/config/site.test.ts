import { describe, expect, it } from 'vitest'

import { siteConfig } from '@/config/site'

describe('siteConfig', () => {
  it('includes primary site routes in nav', () => {
    const hrefs = siteConfig.nav
      .map((item) => item.href)
      .filter((href): href is string => Boolean(href))
    expect(hrefs).toEqual([
      '/',
      '/bio',
      '/recipes',
      '/media',
      '/events',
      '/contact',
    ])
  })

  it('has a non-empty site name', () => {
    expect(siteConfig.name.length).toBeGreaterThan(0)
  })
})