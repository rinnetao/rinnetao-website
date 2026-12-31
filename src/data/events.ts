// 輪廻タヲが主催・出演するイベントの一覧（イベントページ下部の「これから／アーカイブ」欄で使う）。
// 2026-12-17作成。新しいイベントは先頭に足す。end を過ぎたものは、ページ上で自動的に「アーカイブ」側へ移る。
export type EventItem = {
  slug: string; // 今いるページの判定用
  title: string;
  date: string; // 表示用の日付
  end: string; // ISO。この時刻を過ぎたらアーカイブ扱い
  text: string;
  href: string; // 詳細ページ
  external?: boolean;
  image: string; // 16:9
  hideAfter?: boolean; // true なら、終了後はアーカイブに出さず一覧から消す
  archiveNote?: string; // アーカイブがない時などの注記
};

export const events: EventItem[] = [
  // ○×△□は、ビト祭2027（2027-01-22）本編のエンディングで告知する（2026-12-20本人）。それまでイベントページの一覧に出さない。告知後にコメントを外して戻す。
  // {
  //   slug: 'ai-music-live-2027',
  //   title: 'AI MUSIC LIVE「○ × △ □」',
  //   date: '2027年 開催予定',
  //   end: '2027-03-31T23:59:00+09:00',
  //   text: '4つの個性が、AI音楽の頂点へ。出演者・開催日程・内容の詳細は、2027年年始に発表予定。',
  //   href: '/news/ai-music-live-2027/',
  //   image: '/news/ai-music-live-2027/teaser.webp',
  // },
  // ビト祭2027は2027-01-03 18:00の告知まで非掲載（2026-12-18本人）。告知時にこのコメントを外して戻す。
  // {
  //   slug: 'bito-fes-2027',
  //   title: 'ビト祭2027 - 羊たちの新年会 -',
  //   date: '2027年1月22日（金）20:30',
  //   end: '2027-01-22T23:59:00+09:00',
  //   text: '前代未聞の新年会が、いま、はじまる。6組の羊たちによるYouTubeプレミア公開。',
  //   href: '/bito-fes-2027',
  //   image: '/events/bito-fes-2027/keyvisual-20261223.jpg',
  // },
  {
    slug: 'gouka-tenka',
    title: '業火点火',
    date: '2026年12月28日（月）20:00',
    end: '2026-12-28T23:59:00+09:00',
    text: '輪廻タヲとガジガ・ジ・エンドによる年末のYouTubeライブ。',
    href: '/news/gouka-tenka/',
    image: '/news/gouka-tenka/keyvisual-20261227b.webp',
  },
  {
    slug: 'yaminabe-party-vol1',
    title: '闇鍋ぱーちぃ⭐︎ Vol.1',
    date: '2026年12月18日（金）21:00',
    end: '2026-12-18T23:59:00+09:00',
    text: 'JACKPOT031、WaTa:94、輪廻タヲ、ガジガ・ジ・エンドによるAI音楽イベント。',
    href: '/yaminabe-party-vol1',
    image: '/hero-yaminabe-vol1.webp',
    archiveNote: 'アーカイブなし',
  },
  {
    slug: 'mawaru-hensu',
    title: 'synthetic drops × 輪廻タヲ『廻る変数』YouTubeライブ',
    date: '2026年10月9日（金）20:00',
    end: '2026-10-09T23:59:00+09:00',
    text: 'ガジガ・ジ・エンド、深海魚、synthetic drops × 輪廻タヲが出演したAI音楽アーティストのYouTubeライブ。',
    href: '/news/mawaru-hensu-youtube-live/',
    image: '/news/mawaru-hensu-thumbnail-20261008-final-1280.webp',
  },
];
