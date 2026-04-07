import ArticleCard from './ArticleCard.vue'

export default {
  title: 'Components/ArticleCard',
  component: ArticleCard,
  tags: ['autodocs'],
  argTypes: {
    article: {
      description: 'The article data object',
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
          'ArticleCard displays a regular (non-sponsored) article with cover image, title, summary, and engagement icons (like, bookmark, share). The bookmark icon is displayed in outline style.',
      },
    },
  },
}

const Template = (args) => ({
  components: { ArticleCard },
  setup() {
    return { args }
  },
  template: '<div style="max-width: 380px;"><ArticleCard v-bind="args" /></div>',
})

export const Default = Template.bind({})
Default.args = {
  article: {
    title: 'programming Rwanda Interface cyan Card deposit Plastic Guarani',
    cover: 'https://picsum.photos/seed/story1/600/400',
    summary:
      'Expedita est impedit doloribus sit sunt ipsum magnam ea. Voluptatem dolorem nam.',
    bookmarked: true,
    likes: 43,
  },
  index: 0,
}

export const LongTitle = Template.bind({})
LongTitle.args = {
  article: {
    title:
      'Generic Kip Forward Oklahoma B2C olive North Home Cambridgeshire Parks Home Granite Long Title Extension',
    cover: 'https://picsum.photos/seed/story2/600/400',
    summary:
      'Voluptatibus consequuntur laborum consequuntur ut culpa perspiciatis aliquam. Id pariatur quod ipsam est magni quidem quam expedita voluptas.',
    bookmarked: false,
    likes: 2,
  },
  index: 1,
}

export const ShortSummary = Template.bind({})
ShortSummary.args = {
  article: {
    title: 'Short Summary Article',
    cover: 'https://picsum.photos/seed/story3/600/400',
    summary: 'Qui fugiat provident.',
    bookmarked: false,
    likes: 0,
  },
  index: 2,
}

export const HighLikes = Template.bind({})
HighLikes.args = {
  article: {
    title: 'Very Popular Article with Many Likes',
    cover: 'https://picsum.photos/seed/story4/600/400',
    summary:
      'This article has a very high number of likes showing how the count displays with larger numbers.',
    bookmarked: true,
    likes: 999,
  },
  index: 4,
}
