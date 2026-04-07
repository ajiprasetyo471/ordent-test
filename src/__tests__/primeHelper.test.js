import { describe, it, expect } from 'vitest'
import { isPrime, mergeArticlesWithAds } from '../utils/primeHelper'

describe('isPrime', () => {
  it('returns false for numbers less than 2', () => {
    expect(isPrime(0)).toBe(false)
    expect(isPrime(1)).toBe(false)
    expect(isPrime(-1)).toBe(false)
    expect(isPrime(-10)).toBe(false)
  })

  it('returns true for 2', () => {
    expect(isPrime(2)).toBe(true)
  })

  it('returns true for prime numbers', () => {
    const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47]
    primes.forEach((n) => {
      expect(isPrime(n)).toBe(true)
    })
  })

  it('returns false for non-prime numbers', () => {
    const nonPrimes = [4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22, 24, 25]
    nonPrimes.forEach((n) => {
      expect(isPrime(n)).toBe(false)
    })
  })

  it('returns false for even numbers greater than 2', () => {
    expect(isPrime(4)).toBe(false)
    expect(isPrime(100)).toBe(false)
    expect(isPrime(1000)).toBe(false)
  })
})

describe('mergeArticlesWithAds', () => {
  const mockArticles = [
    { title: 'Article 0', likes: 10 },
    { title: 'Article 1', likes: 20 },
    { title: 'Article 2', likes: 30 },
    { title: 'Article 3', likes: 40 },
    { title: 'Article 4', likes: 50 },
    { title: 'Article 5', likes: 60 },
    { title: 'Article 6', likes: 70 },
    { title: 'Article 7', likes: 80 },
    { title: 'Article 8', likes: 90 },
    { title: 'Article 9', likes: 100 },
  ]

  const mockAds = [
    { title: 'Ad 1', likes: 5 },
    { title: 'Ad 2', likes: 15 },
  ]

  it('returns empty array for empty articles', () => {
    expect(mergeArticlesWithAds([], mockAds)).toEqual([])
    expect(mergeArticlesWithAds(null, mockAds)).toEqual([])
    expect(mergeArticlesWithAds(undefined, mockAds)).toEqual([])
  })

  it('returns articles with isSponsored false when no ads', () => {
    const result = mergeArticlesWithAds(mockArticles, [])
    result.forEach((item) => {
      expect(item.isSponsored).toBe(false)
    })
  })

  it('marks items at prime indices >= 3 as sponsored', () => {
    const result = mergeArticlesWithAds(mockArticles, mockAds)

    // Check that prime indices >= 3 are sponsored
    result.forEach((item, index) => {
      if (isPrime(index) && index >= 3) {
        expect(item.isSponsored).toBe(true)
      } else {
        expect(item.isSponsored).toBe(false)
      }
    })
  })

  it('inserts ads at correct positions (index 3, 5, 7)', () => {
    const result = mergeArticlesWithAds(mockArticles, mockAds)

    // Index 3 should be an ad (first prime >= 3)
    expect(result[3].isSponsored).toBe(true)
    expect(result[3].title).toBe('Ad 1')

    // Index 5 should be an ad (next prime >= 3)
    expect(result[5].isSponsored).toBe(true)
    expect(result[5].title).toBe('Ad 2')

    // Index 7 should be an ad (next prime >= 3, cycles back to Ad 1)
    expect(result[7].isSponsored).toBe(true)
    expect(result[7].title).toBe('Ad 1')
  })

  it('does not insert ads at non-prime or prime < 3 indices', () => {
    const result = mergeArticlesWithAds(mockArticles, mockAds)

    // Index 0 (not prime) should be article
    expect(result[0].isSponsored).toBe(false)
    expect(result[0].title).toBe('Article 0')

    // Index 1 (not prime >= 3) should be article
    expect(result[1].isSponsored).toBe(false)
    expect(result[1].title).toBe('Article 1')

    // Index 2 (prime but < 3) should be article
    expect(result[2].isSponsored).toBe(false)
    expect(result[2].title).toBe('Article 2')

    // Index 4 (not prime) should be article
    expect(result[4].isSponsored).toBe(false)
    expect(result[4].title).toBe('Article 3')
  })

  it('cycles through ads when more prime positions than ads', () => {
    const result = mergeArticlesWithAds(mockArticles, mockAds)
    const sponsoredItems = result.filter((item) => item.isSponsored)

    // With 2 ads, they should cycle: Ad1, Ad2, Ad1, ...
    expect(sponsoredItems[0].title).toBe('Ad 1')
    expect(sponsoredItems[1].title).toBe('Ad 2')
    if (sponsoredItems.length >= 3) {
      expect(sponsoredItems[2].title).toBe('Ad 1')
    }
  })

  it('preserves all original articles in order', () => {
    const result = mergeArticlesWithAds(mockArticles, mockAds)
    const regularItems = result.filter((item) => !item.isSponsored)

    regularItems.forEach((item, i) => {
      expect(item.title).toBe(mockArticles[i].title)
    })
  })
})
