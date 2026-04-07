import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ArticleGrid from '../components/ArticleGrid.vue'
import ArticleCard from '../components/ArticleCard.vue'
import SponsoredCard from '../components/SponsoredCard.vue'

const mockItems = [
  { title: 'Article 0', cover: '', summary: 'Summary 0', likes: 10, bookmarked: false, isSponsored: false },
  { title: 'Article 1', cover: '', summary: 'Summary 1', likes: 20, bookmarked: true, isSponsored: false },
  { title: 'Article 2', cover: '', summary: 'Summary 2', likes: 30, bookmarked: false, isSponsored: false },
  { title: 'Sponsored Ad', cover: '', summary: 'Ad Summary', likes: 5, bookmarked: true, isSponsored: true },
  { title: 'Article 3', cover: '', summary: 'Summary 3', likes: 40, bookmarked: false, isSponsored: false },
  { title: 'Sponsored Ad 2', cover: '', summary: 'Ad Summary 2', likes: 15, bookmarked: true, isSponsored: true },
]

describe('ArticleGrid', () => {
  it('renders the correct number of cards', () => {
    const wrapper = mount(ArticleGrid, {
      props: { items: mockItems },
    })
    const cards = wrapper.findAll('article')
    expect(cards.length).toBe(mockItems.length)
  })

  it('renders ArticleCard for non-sponsored items', () => {
    const wrapper = mount(ArticleGrid, {
      props: { items: mockItems },
    })
    const articleCards = wrapper.findAllComponents(ArticleCard)
    expect(articleCards.length).toBe(4) // 4 regular items
  })

  it('renders SponsoredCard for sponsored items', () => {
    const wrapper = mount(ArticleGrid, {
      props: { items: mockItems },
    })
    const sponsoredCards = wrapper.findAllComponents(SponsoredCard)
    expect(sponsoredCards.length).toBe(2) // 2 sponsored items
  })



  it('renders an empty grid with no items', () => {
    const wrapper = mount(ArticleGrid, {
      props: { items: [] },
    })
    const cards = wrapper.findAll('article')
    expect(cards.length).toBe(0)
  })
})
