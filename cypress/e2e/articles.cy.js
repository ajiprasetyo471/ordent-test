describe('Ordent Test - Article Grid with Sponsored Ads', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  it('should load the page with article grid', () => {
    // Check article grid section
    cy.get('.article-grid-section').should('be.visible')
  })

  it('should display articles in a grid layout', () => {
    cy.get('.article-grid').should('be.visible')
    // Should have multiple cards
    cy.get('.article-grid article').should('have.length.greaterThan', 10)
  })

  it('should have sponsored ads at prime number indices >= 3', () => {
    // Prime indices >= 3: 3, 5, 7, 11, 13, 17, 19, 23, 29

    // Check index 3 is sponsored
    cy.get('.article-grid article').eq(3).should('have.class', 'sponsored-card')

    // Check index 5 is sponsored
    cy.get('.article-grid article').eq(5).should('have.class', 'sponsored-card')

    // Check index 7 is sponsored
    cy.get('.article-grid article').eq(7).should('have.class', 'sponsored-card')

    // Check index 11 is sponsored
    cy.get('.article-grid article').eq(11).should('have.class', 'sponsored-card')
  })

  it('should NOT have sponsored ads at non-prime indices', () => {
    // Index 0 should be regular
    cy.get('.article-grid article').eq(0).should('have.class', 'article-card')

    // Index 1 should be regular
    cy.get('.article-grid article').eq(1).should('have.class', 'article-card')

    // Index 2 should be regular (2 is prime but < 3)
    cy.get('.article-grid article').eq(2).should('have.class', 'article-card')

    // Index 4 should be regular (not prime)
    cy.get('.article-grid article').eq(4).should('have.class', 'article-card')

    // Index 6 should be regular (not prime)
    cy.get('.article-grid article').eq(6).should('have.class', 'article-card')
  })

  it('should display "Sponsored Ad" label in sponsored card footer', () => {
    cy.get('.sponsored-card').first().within(() => {
      cy.get('.sponsored-label').should('be.visible')
      cy.get('.sponsored-label').should('contain', 'Sponsored Ad')
    })
  })

  it('should have filled bookmark icon on sponsored cards', () => {
    cy.get('.sponsored-card').first().within(() => {
      cy.get('.bookmark-filled').should('exist')
    })
  })

  it('should NOT have filled bookmark icon on regular cards', () => {
    cy.get('.article-card').first().within(() => {
      cy.get('.bookmark-filled').should('not.exist')
    })
  })

  it('should display likes count on all cards', () => {
    cy.get('.article-grid article').each(($card) => {
      cy.wrap($card).find('.likes-count').should('be.visible')
    })
  })

  it('should have cover images on all cards', () => {
    cy.get('.article-grid article').each(($card) => {
      cy.wrap($card).find('.card-image').should('exist')
    })
  })

  it('should have visual differences between regular and sponsored cards', () => {
    // Sponsored cards should have:
    // 1. A sponsored badge overlay
    // 2. A "Sponsored Ad" label text
    // 3. A filled bookmark icon

    cy.get('.sponsored-card').first().within(() => {
      cy.get('.sponsored-label').should('exist')
      cy.get('.bookmark-filled').should('exist')
    })

    // Regular cards should NOT have these
    cy.get('.article-card').first().within(() => {
      cy.get('.sponsored-label').should('not.exist')
      cy.get('.bookmark-filled').should('not.exist')
    })
  })
})
