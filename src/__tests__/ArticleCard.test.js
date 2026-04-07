import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ArticleCard from '../components/ArticleCard.vue'

const mockArticle = {
  title: 'Test Article Title That May Wrap',
  cover: 'https://picsum.photos/600/400',
  summary: 'This is a test summary for the article card component.',
  bookmarked: false,
  likes: 42,
}

describe('ArticleCard', () => {
  it('renders the article title', () => {
    const wrapper = mount(ArticleCard, {
      props: { article: mockArticle, index: 0 },
    })
    expect(wrapper.find('.card-title').text()).toBe(mockArticle.title)
  })

  it('renders the article summary', () => {
    const wrapper = mount(ArticleCard, {
      props: { article: mockArticle, index: 0 },
    })
    expect(wrapper.find('.card-summary').text()).toBe(mockArticle.summary)
  })

  it('renders the likes count', () => {
    const wrapper = mount(ArticleCard, {
      props: { article: mockArticle, index: 0 },
    })
    expect(wrapper.find('.likes-count').text()).toBe('42')
  })

  it('renders the cover image', () => {
    const wrapper = mount(ArticleCard, {
      props: { article: mockArticle, index: 0 },
    })
    const img = wrapper.find('.card-image')
    expect(img.exists()).toBe(true)
    expect(img.attributes('src')).toBe(mockArticle.cover)
    expect(img.attributes('alt')).toBe(mockArticle.title)
  })

  it('has a unique id based on index', () => {
    const wrapper = mount(ArticleCard, {
      props: { article: mockArticle, index: 5 },
    })
    expect(wrapper.attributes('id')).toBe('article-card-5')
  })

  it('does NOT have a sponsored label', () => {
    const wrapper = mount(ArticleCard, {
      props: { article: mockArticle, index: 0 },
    })
    expect(wrapper.find('.sponsored-label').exists()).toBe(false)
  })

  it('has outline bookmark icon (not filled)', () => {
    const wrapper = mount(ArticleCard, {
      props: { article: mockArticle, index: 0 },
    })
    expect(wrapper.find('.bookmark-filled').exists()).toBe(false)
  })

  it('renders three action buttons (like, bookmark, share)', () => {
    const wrapper = mount(ArticleCard, {
      props: { article: mockArticle, index: 0 },
    })
    const buttons = wrapper.findAll('.icon-btn')
    expect(buttons.length).toBe(3)
  })
})
