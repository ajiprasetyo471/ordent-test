import ArticleGrid from './ArticleGrid.vue'

const sampleItems = [
  { title: 'Article One', cover: 'https://picsum.photos/seed/g1/600/400', summary: 'Summary for article one with some details.', likes: 43, bookmarked: true, isSponsored: false },
  { title: 'Article Two', cover: 'https://picsum.photos/seed/g2/600/400', summary: 'Summary for article two with more details.', likes: 29, bookmarked: true, isSponsored: false },
  { title: 'Article Three', cover: 'https://picsum.photos/seed/g3/600/400', summary: 'Summary for article three.', likes: 5, bookmarked: false, isSponsored: false },
  { title: 'Sponsored Ad Item', cover: 'https://picsum.photos/seed/g4/600/400', summary: 'This is a sponsored advertisement.', likes: 25, bookmarked: true, isSponsored: true },
  { title: 'Article Four', cover: 'https://picsum.photos/seed/g5/600/400', summary: 'Summary for article four.', likes: 24, bookmarked: true, isSponsored: false },
  { title: 'Another Sponsored Ad', cover: 'https://picsum.photos/seed/g6/600/400', summary: 'Another sponsored content piece.', likes: 15, bookmarked: true, isSponsored: true },
]

export default {
  title: 'Components/ArticleGrid',
  component: ArticleGrid,
  tags: ['autodocs'],
  argTypes: {
    items: {
      description: 'Array of article and sponsored items to display',
      control: 'object',
    },
  },
  parameters: {
    docs: {
      description: {
        component:
          'ArticleGrid renders a responsive grid of ArticleCard and SponsoredCard components. It automatically selects the correct card type based on the `isSponsored` property of each item. The grid displays 3 columns on desktop, 2 on tablet, and 1 on mobile.',
      },
    },
    layout: 'fullscreen',
  },
}

const Template = (args) => ({
  components: { ArticleGrid },
  setup() {
    return { args }
  },
  template: '<ArticleGrid v-bind="args" />',
})

export const Default = Template.bind({})
Default.args = {
  items: sampleItems,
}

export const AllRegular = Template.bind({})
AllRegular.args = {
  items: sampleItems.map((item) => ({ ...item, isSponsored: false })),
}

export const Empty = Template.bind({})
Empty.args = {
  items: [],
}
