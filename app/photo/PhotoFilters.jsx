const genres = {
  all: { ja: 'すべて', en: 'All' },
  sports: { ja: 'スポーツ', en: 'Sports' },
  cars: { ja: 'クルマ', en: 'Automotive' },
  stage: { ja: 'ステージ', en: 'Stage' },
  aviation: { ja: '航空', en: 'Aviation' },
  product: { ja: '商品', en: 'Product' },
  other: { ja: 'その他', en: 'Other' },
};

export const initialFilters = { genre: 'all', year: 'all' };

export function photoYear(item) {
  return (item.exif?.shotDate || item.publishedDate)?.slice(0, 4) || 'unknown';
}

export default function PhotoFilters({ images, filters, isFiltered, onChange, count, isEn }) {
  const lang = isEn ? 'en' : 'ja';
  const availableGenres = new Set(images.map((item) => item.genre));
  const years = [...new Set(images.map(photoYear))].sort((a, b) => {
    if (a === 'unknown') return 1;
    if (b === 'unknown') return -1;
    return Number(b) - Number(a);
  });

  return (
    <div className="mb-7 sm:mb-10">
      <div className="flex items-baseline justify-between gap-3">
        <h1 className="text-3xl font-semibold md:text-5xl">{isEn ? 'Photo Works' : '写真作品'}</h1>
        <span role="status" className="text-sm tabular-nums tracking-wider text-gray-300">
          {isEn ? `${count} of ${images.length} photos` : `${count} / ${images.length} 枚`}
        </span>
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-white/20 pb-4 lg:pb-0">
        <div role="group" aria-label={isEn ? 'Genre' : 'ジャンル'} className="grid w-full grid-cols-3 gap-x-2 sm:flex sm:w-auto sm:flex-wrap sm:gap-x-7">
          {Object.entries(genres).map(([id, label]) => {
            if (id !== 'all' && !availableGenres.has(id)) return null;
            const active = filters.genre === id;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={active}
                onClick={() => onChange({ ...filters, genre: id })}
                className={`min-h-11 border-b-2 text-sm transition-colors lg:min-h-14 ${
                  active ? 'border-white font-medium text-white' : 'border-transparent text-gray-400 hover:text-white'
                }`}
              >
                {label[lang]}
              </button>
            );
          })}
        </div>
        <div className="flex w-full items-center justify-between gap-5 text-sm lg:w-auto">
          <div className="relative inline-flex shrink-0 items-center">
            <select
              aria-label={isEn ? 'Year taken or posted' : '撮影年・投稿年'}
              value={filters.year}
              onChange={(event) => onChange({ ...filters, year: event.target.value })}
              className="h-11 cursor-pointer appearance-none rounded border border-white/30 bg-black pl-3 pr-9 text-left leading-5 text-white [color-scheme:dark] hover:border-white/70 lg:h-9"
            >
              <option value="all">{isEn ? 'All years' : 'すべての年'}</option>
              {years.map((year) => (
                <option key={year} value={year}>
                  {year === 'unknown' ? (isEn ? 'Unknown year' : '年不明') : (isEn ? year : `${year}年`)}
                </option>
              ))}
            </select>
            <svg aria-hidden="true" className="pointer-events-none absolute right-3" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="m4 6 4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <button
            type="button"
            disabled={!isFiltered}
            onClick={() => onChange(initialFilters)}
            className="inline-flex min-h-11 items-center gap-2 text-gray-200 enabled:hover:text-white disabled:text-gray-500"
          >
            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 4v6h6M3.3 10a9 9 0 1 1 1.5 7" />
            </svg>
            {isEn ? 'Reset' : 'リセット'}
          </button>
        </div>
      </div>
    </div>
  );
}
