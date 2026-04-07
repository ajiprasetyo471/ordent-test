import SponsoredCard from './SponsoredCard.vue'

export default {
  title: 'Components/SponsoredCard',
  component: SponsoredCard,
  tags: ['autodocs'],
  argTypes: {
    article: {
      description: 'The sponsored ad data object',
      control: 'object',
    },
    index: {
      description: 'The index position of the card in the grid',
      control: 'number',
    },
  },
  parameters: {
    docs: {
      description: {
        component:
          'SponsoredCard displays a sponsored advertisement article. It differs from the regular ArticleCard by having: a "Sponsored Ad" badge overlay on the image, a "Sponsored Ad" label in the footer, a filled purple bookmark icon, and a purple top border accent.',
      },
    },
  },
}

const Template = (args) => ({
  components: { SponsoredCard },
  setup() {
    return { args }
  },
  template: '<div style="max-width: 380px;"><SponsoredCard v-bind="args" /></div>',
})

export const Default = Template.bind({})
Default.args = {
  article: {
    title: 'Integration Sleek Awesome Plastic Bedfordshire',
    cover: 'https://picsum.photos/seed/ad1/600/400',
    summary:
      'Qui eos dignissimos et. Sunt sunt voluptatem commodi sunt consequatur ea pariatur voluptas quasi. Quo itaque placeat.',
    bookmarked: true,
    likes: 24,
  },
  index: 3,
}

export const LongTitle = Template.bind({})
LongTitle.args = {
  article: {
    title:
      'generate withdrawal auxiliary Usability Australian Chicken Small Squares 24/365 Gorgeous Maryland Arizona',
    cover: 'https://picsum.photos/seed/ad2/600/400',
    summary: 'Qui fugiat provident.',
    bookmarked: true,
    likes: 23,
  },
  index: 5,
}

export const LongSummary = Template.bind({})
LongSummary.args = {
  article: {
    title: 'state Self-enabling Movies',
    cover: 'https://picsum.photos/seed/ad3/600/400',
    summary:
      'Libero facere eius aspernatur numquam officia tenetur. Veniam accusantium sunt et optio dolores libero accusantium quos. Consequatur at aut modi distinctio qui veniam eveniet neque dolorum. Atque esse odit architecto iusto.',
    bookmarked: false,
    likes: 5,
  },
  index: 7,
}

export const HighLikes = Template.bind({})
HighLikes.args = {
  article: {
    title: 'Popular Sponsored Content',
    cover: 'https://picsum.photos/seed/ad4/600/400',
    summary:
      'This sponsored content has accumulated many likes, showcasing how the component handles larger numbers.',
    bookmarked: true,
    likes: 500,
  },
  index: 11,
}
