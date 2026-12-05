import frieren from '../assets/feature-covers/frieren.webp';
import haimiya from '../assets/feature-covers/haimiya.webp';
import omniscient from '../assets/feature-covers/omniscient.webp';
import solo from '../assets/feature-covers/solo-leveling.webp';
import villain from '../assets/feature-covers/villain.webp';

export const featureBooks = {
  omniscient: {
    title: "Omniscient Reader’s Viewpoint", cover: omniscient, publisher: 'Ize Press',
    url: 'https://yenpress.com/titles/9798400901065-omniscient-reader-s-viewpoint-vol-1',
  },
  frieren: {
    title: 'Frieren: Beyond Journey’s End', cover: frieren, publisher: 'Shogakukan',
    url: 'https://e-comi.shogakukan.co.jp/books/098501800000d0000000',
  },
  solo: {
    title: 'Solo Leveling', cover: solo, publisher: 'Ize Press',
    url: 'https://yenpress.com/titles/9781975319434-solo-leveling-vol-1-comic',
  },
  haimiya: {
    title: 'Haimiya Is Scary Cute', cover: haimiya, publisher: 'Square Enix',
    url: 'https://magazine.jp.square-enix.com/top/comics/detail/9784301003137/',
  },
  villain: {
    title: 'I Am the Fated Villain', cover: villain, publisher: 'Kuaikan',
    url: 'https://www.kuaikanmanhua.com/web/topic/12602/',
  },
} as const;
