import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import SponsoredCard from '../components/SponsoredCard.vue'

const mockAd = {
  title: 'Sponsored Test Article',
  cover: 'https://picsum.photos/600/400',
  summary: 'This is a sponsored ad summary.',
  bookmarked: true,
  likes: 25,
}

describe('SponsoredCard', () => {
  it('renders the article title', () => {
    const wrapper = mount(SponsoredCard, {
      props: { article: mockAd, index: 3 },
    })
    expect(wrapper.find('.card-title').text()).toBe(mockAd.title)
  })

  it('renders the article summary', () => {
    const wrapper = mount(SponsoredCard, {
      props: { article: mockAd, index: 3 },
    })
    expect(wrapper.find('.card-summary').text()).toBe(mockAd.summary)
  })

  it('renders the likes count', () => {
    const wrapper = mount(SponsoredCard, {
      props: { article: mockAd, index: 3 },
    })
    expect(wrapper.find('.likes-count').text()).toBe('25')
  })



  it('displays "Sponsored Ad" label in the footer', () => {
    const wrapper = mount(SponsoredCard, {
      props: { article: mockAd, index: 3 },
    })
    const label = wrapper.find('.sponsored-label')
    expect(label.exists()).toBe(true)
    expect(label.text()).toBe('Sponsored Ad')
  })

  it('has a filled bookmark icon', () => {
    const wrapper = mount(SponsoredCard, {
      props: { article: mockAd, index: 3 },
    })
    expect(wrapper.find('.bookmark-filled').exists()).toBe(true)
  })

  it('has a unique id based on index', () => {
    const wrapper = mount(SponsoredCard, {
      props: { article: mockAd, index: 7 },
    })
    expect(wrapper.attributes('id')).toBe('sponsored-card-7')
  })

  it('renders three action buttons (like, bookmark, share)', () => {
    const wrapper = mount(SponsoredCard, {
      props: { article: mockAd, index: 3 },
    })
    const buttons = wrapper.findAll('.icon-btn')
    expect(buttons.length).toBe(3)
  })

  it('renders the cover image', () => {
    const wrapper = mount(SponsoredCard, {
      props: { article: mockAd, index: 3 },
    })
    const img = wrapper.find('.card-image')
    expect(img.exists()).toBe(true)
    expect(img.attributes('src')).toBe(mockAd.cover)
  })
})
