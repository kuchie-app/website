import haimiya from '../assets/reader/haimiya.webp';
import omniscient from '../assets/reader/omniscient.webp';
import villain from '../assets/reader/villain-ch71-zh.webp';

export const readerSamples = {
  haimiya: {
    title: 'Haimiya Is Scary Cute', art: haimiya, lang: 'ja', language: '日本語',
    url: 'https://www.manga-up.com/titles/1626/chapters/316144',
    offset: 17.2, tint: '#674e85', aspect: 1.28,
    bubbles: [
      { bounds: [68.94, 22.55, 22.98, 15.04], original: 'あれ 黒瀬く〜ん', key: 'haimiyaGreeting' },
      { bounds: [10.99, 57.21, 23.98, 17.66], original: '今日も掃除させられてんの？笑', key: 'haimiyaCleaning' },
    ],
  },
  dokja: {
    title: 'Omniscient Reader', art: omniscient, lang: 'ko', language: '한국어',
    url: 'https://comic.naver.com/webtoon/detail?titleId=747269&no=2',
    offset: 27.95, tint: '#455579', aspect: 1.04,
    bubbles: [
      { bounds: [63.55, 32.34, 31.47, 6.85], original: '도, 독자 씨? 이게 대체….', key: 'dokja' },
    ],
  },
  villain: {
    title: 'I Am the Fated Villain', art: villain, lang: 'zh-Hans', language: '简体中文',
    url: 'https://www.kuaikanmanhua.com/web/comic/601181/',
    offset: 18.9, tint: '#694471', aspect: .91,
    bubbles: [
      { bounds: [13.8, 23.1, 32.5, 7.9], original: '先让你尝尝滋味。', key: 'villain' },
    ],
  },
} as const;
