/**
 * Check if a number is a prime number.
 * @param {number} n - The number to check.
 * @returns {boolean} True if the number is prime, false otherwise.
 */
export function isPrime(n) {
  if (n < 2) return false
  if (n === 2) return true
  if (n % 2 === 0) return false
  for (let i = 3; i <= Math.sqrt(n); i += 2) {
    if (n % i === 0) return false
  }
  return true
}

/**
 * Merge articles with sponsored ads.
 * Ads are inserted at every index that is a prime number >= 3.
 * Prime indices: 3, 5, 7, 11, 13, 17, 19, 23, 29, ...
 * Ads cycle through the ads array if there are more prime positions than ads.
 *
 * @param {Array} articles - The list of regular articles.
 * @param {Array} ads - The list of sponsored ads.
 * @returns {Array} Merged list with items marked as { ...item, isSponsored: boolean }
 */
export function mergeArticlesWithAds(articles, ads) {
  if (!articles || articles.length === 0) return []
  if (!ads || ads.length === 0) {
    return articles.map((article) => ({ ...article, isSponsored: false }))
  }

  const result = []
  let articleIndex = 0
  let adIndex = 0
  let position = 0

  // We need to fill positions until we run out of articles.
  // At prime positions >= 3, insert an ad instead of an article.
  while (articleIndex < articles.length) {
    if (isPrime(position) && position >= 3) {
      // Insert sponsored ad at this position
      result.push({
        ...ads[adIndex % ads.length],
        isSponsored: true,
      })
      adIndex++
    } else {
      // Insert regular article
      result.push({
        ...articles[articleIndex],
        isSponsored: false,
      })
      articleIndex++
    }
    position++
  }

  return result
}
