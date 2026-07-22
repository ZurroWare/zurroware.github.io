export const greetingList = [
  {
    text: 'Hola',
    lang: 'Spanish'
  },
  {
    text: 'Hello',
    lang: 'English'
  },
  {
    text: 'Bonjour',
    lang: 'French'
  },
  {
    text: 'Ciao',
    lang: 'Italian'
  },
  {
    text: 'こんにちは',
    lang: 'Japanese'
  },
  {
    text: 'হ্যালো',
    lang: 'Bangla'
  },
  {
    text: 'नमस्ते',
    lang: 'Hindi'
  },
  {
    text: 'السلام عليكم',
    lang: 'Arabic'
  },
  {
    text: '你好',
    lang: 'Chinese'
  },
  {
    text: '안녕하세요',
    lang: 'Korean'
  },
  {
    text: 'Olá',
    lang: 'Portuguese'
  },
  {
    text: 'Guten Tag',
    lang: 'German'
  },
  {
    text: 'Merhaba',
    lang: 'Turkish'
  },
  {
    text: 'Привет',
    lang: 'Russian'
  }
].map((data, i) => ({key: i + 1, ...data}));
