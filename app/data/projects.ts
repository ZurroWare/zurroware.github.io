export const projectList = [
  {
    title: 'Foobar',
    des: 'Awesome description for FooBar Project.',
    tags: ['Travel App', 'SaaS', 'PWA'],
    url: 'https://hellowanderwoman.com/',
    image: '/images/projects/foobar.png'
  },
].map((data, i) => ({id: i + 1, ...data}));
