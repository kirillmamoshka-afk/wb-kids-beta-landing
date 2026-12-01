import { useState } from 'react';

const links = {
  ios: 'https://testflight.apple.com/join/w4Ns1Usr',
  group: 'https://groups.google.com/g/wbkids-beta',
  test: 'https://play.google.com/apps/testing/ru.wildberries.wbkids',
  play: 'https://play.google.com/store/apps/details?id=ru.wildberries.wbkids',
};

const floatingBerries = [
  { position: 'left-[2%] top-[54%] w-9 -rotate-25 min-[37.5rem]:top-36 min-[37.5rem]:w-11 lg:left-[3%] lg:top-48 lg:w-15', delay: '0s' },
  { position: 'right-[7%] top-[46%] w-8 rotate-20 min-[37.5rem]:left-[44%] min-[37.5rem]:right-auto min-[37.5rem]:top-26 lg:top-35 lg:w-11', delay: '-3s' },
  { position: 'right-[4%] bottom-[17%] w-14 rotate-30 min-[37.5rem]:bottom-auto min-[37.5rem]:top-[36%] lg:right-[3%] lg:top-40 lg:w-20', delay: '-6s' },
  { position: 'left-[15%] bottom-[7%] w-12 -rotate-30 min-[37.5rem]:left-[49%] min-[37.5rem]:bottom-8 lg:bottom-12 lg:w-19', delay: '-4s' },
];

function Berry({ className = '' }: { className?: string }) {
  return <svg aria-hidden="true" viewBox="0 0 100 115" className={className} fill="none"><path d="M15 36C-1 51 23 101 48 110c23 0 54-57 39-75C72 19 32 21 15 36Z" fill="currentColor"/><path d="m49 32-26-9 17-4L36 3l17 14L68 2l-1 17 22 1-25 15Z" fill="#dfff00"/>{[[28,46],[49,48],[71,44],[36,65],[60,65],[48,85]].map(([x,y])=><ellipse key={`${x}${y}`} cx={x} cy={y} rx="3" ry="5" transform={`rotate(15 ${x} ${y})`} fill="white"/>)}</svg>;
}
function Arrow() { return <span aria-hidden="true" className="text-xl">↗</span>; }
function Apple() { return <svg aria-hidden="true" viewBox="0 0 30 34" className="h-8 w-8" fill="currentColor"><path d="M21 0c1 5-3 8-6 8-1-4 2-7 6-8ZM25 18c0-4 3-6 4-6-3-4-7-4-9-3-3 1-4 1-7 0-6-2-12 3-12 10 0 5 4 14 8 14 2 0 3-2 6-2s4 2 6 2c3 0 7-6 8-10-2-1-4-2-4-5Z"/></svg>; }
function Play() { return <svg aria-hidden="true" viewBox="0 0 32 36" className="h-8 w-8" fill="none"><path d="m2 2 18 17L2 34Z" fill="#38c5f7"/><path d="m2 2 23 13-5 4Z" fill="#38db87"/><path d="m2 34 23-13-5-2Z" fill="#ff626a"/><path d="m20 19 5-4 6 4-6 3Z" fill="#ffcf41"/></svg>; }
function AppLink({ href, children, dark = false }: { href: string; children: React.ReactNode; dark?: boolean }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className={`flex min-h-13 items-center justify-between gap-4 rounded-2xl px-5 py-3 text-sm font-extrabold transition hover:-translate-y-0.5 ${dark ? 'bg-[#29232e] text-white hover:bg-black' : 'bg-[#f0e3ff] text-[#7414d8] hover:bg-[#e6d0ff]'}`}>{children}<Arrow /></a>;
}
export default function App() {
  const [animated, setAnimated] = useState(true);
  return <div className="min-h-screen overflow-hidden bg-[#fff9fc] text-[#29232e]">
    <section className="relative isolate overflow-hidden bg-[#ed0065] text-white">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_65%_65%,#ff5590_0%,transparent_55%)]" />
      {floatingBerries.map(({ position, delay }) => (
        <div
          key={delay}
          aria-hidden="true"
          className={`pointer-events-none absolute text-[#ff8abd] opacity-80 lg:opacity-100 ${position} ${animated ? 'motion-safe:animate-[float_7s_ease-in-out_infinite]' : ''}`}
          style={{ animationDelay: delay }}
        >
          <Berry className="w-full drop-shadow-lg" />
        </div>
      ))}
      <main className="relative mx-auto grid max-w-6xl items-center gap-6 px-6 py-12 min-[37.5rem]:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:gap-8 md:py-24 lg:px-10">
        <h1 className="relative z-10 text-center text-[clamp(2rem,5.2vw,4.25rem)] font-black leading-[1.04] tracking-tight min-[37.5rem]:text-left">
          Инструкция <span className="block text-[#faff00]">по применению</span>
        </h1>
        <div aria-label="Иллюстрация приложения WB Kids" role="img" className="relative mx-auto h-68 w-full max-w-100 min-[37.5rem]:h-72 md:h-84 lg:h-100">
          <div className="absolute left-1/2 top-1/2 flex h-100 w-100 -translate-x-1/2 -translate-y-1/2 scale-[0.62] items-center justify-center min-[37.5rem]:scale-[0.56] md:scale-[0.72] lg:scale-100">
            <div className="absolute h-80 w-80 rounded-full border border-white/25" />
            <div className="absolute h-100 w-100 rounded-full border border-white/15" />
            <div className="relative h-96 w-55 rotate-9 rounded-[38px] border-[7px] border-[#631344] bg-[#fff0fb] p-3 shadow-[20px_25px_0_#a9004c40]">
              <div className="absolute left-1/2 top-1 h-5 w-22 -translate-x-1/2 rounded-b-2xl bg-[#631344]" />
              <div className="-mx-1 -mt-1 flex flex-col items-center rounded-t-3xl bg-[#ed0065] px-3 pb-5 pt-8">
                <Berry className="w-11 text-[#ff8abd]" />
                <div className="mt-3 flex h-8 w-full items-center rounded-full bg-white px-3">
                  <div className="h-1.5 w-20 rounded-full bg-[#eed3ff]" />
                </div>
              </div>
              <div className="mt-3 flex gap-1.5">
                <div className="h-5 flex-1 rounded-full bg-[#ffc7e3]" />
                <div className="h-5 flex-1 rounded-full bg-[#b8e2ff]" />
                <div className="h-5 flex-1 rounded-full bg-[#ffc7e3]" />
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <div aria-hidden="true" className="flex h-24 items-center justify-center rounded-2xl bg-[#ffe4a9] text-5xl">🧸</div>
                <div aria-hidden="true" className="flex h-24 items-center justify-center rounded-2xl bg-[#d9edff] text-5xl">🚙</div>
              </div>
              <div className="mt-3 h-11 rounded-xl bg-[#9629ff]" />
            </div>
          </div>
        </div>
      </main>
    </section>
    <section id="download" className="relative mx-auto max-w-6xl scroll-mt-6 px-6 pb-14 pt-12 lg:px-10">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-3"><div><p className="mb-2 text-xs font-extrabold tracking-[2px] text-[#8319d1]">НАЧНЁМ ЗНАКОМСТВО?</p><h2 className="text-3xl font-black tracking-tight sm:text-4xl">Ваша платформа — ваш путь</h2></div><p className="text-sm text-[#6e6073]">Пара шагов, и вы с нами</p></div>
      <div className="grid items-stretch gap-5 md:grid-cols-2">
        <article className="flex flex-col rounded-[28px] border border-[#ecdfeb] bg-white p-6 sm:p-8">
          <div className="flex items-center gap-4"><div className="flex h-15 w-15 items-center justify-center rounded-2xl bg-[#f3edf5]"><Apple/></div><div><h3 className="text-2xl font-extrabold">Для iPhone</h3><p className="mt-1 text-sm text-[#706276]">Через Apple TestFlight</p></div><span className="ml-auto rounded-full bg-[#f3edf5] px-3 py-1 text-xs font-bold">iOS</span></div>
          <p className="mb-6 mt-7 text-sm leading-6 text-[#625768]">Тестовая версия уже ждёт вас в TestFlight.<br/>Установите приложение и присоединяйтесь!</p>
          <div className="flex gap-3 rounded-2xl bg-[#faf5fd] p-4"><span className="text-xl text-[#8d25e8]">ⓘ</span><p className="text-sm leading-6 text-[#625768]">Если TestFlight ещё не установлен, Apple сначала предложит скачать его из App Store.</p></div>
          <div className="mt-auto pt-7"><AppLink href={links.ios} dark>Установить через TestFlight</AppLink><p className="mt-3 text-center text-xs text-[#75647d]">Откроется страница приглашения Apple</p></div>
        </article>
        <article className="rounded-[28px] border border-[#e9d5fc] bg-[#faf4ff] p-6 sm:p-8">
          <div className="mb-6 flex items-center gap-4"><div className="flex h-15 w-15 items-center justify-center rounded-2xl bg-white"><Play/></div><div><h3 className="text-2xl font-extrabold">Для Android</h3><p className="mt-1 text-sm text-[#706276]">Через Google Play</p></div><span className="ml-auto rounded-full bg-[#eee1f8] px-3 py-1 text-xs font-bold">Android</span></div>
          <div className="space-y-5">{[
            ['Вступите в группу','На странице группы нажмите «Вступить».','Вступить в группу',links.group],
            ['Станьте тестировщиком','Откройте ссылку и нажмите «Стать тестировщиком».','Стать тестировщиком',links.test],
            ['Установите WB Kids','Скачайте приложение и начните знакомство.','Открыть Google Play',links.play],
          ].map(([title,description,label,href],i)=><div key={title} className="flex gap-3"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#8c21e8] text-sm font-bold text-white">{i+1}</span><div className="min-w-0 flex-1"><h4 className="font-extrabold">{title}</h4><p className="mb-3 mt-1 text-sm leading-5 text-[#6b5876]">{description}</p><AppLink href={href} dark={i===2}>{label}</AppLink></div></div>)}</div>
          <p className="mt-5 text-xs leading-5 text-[#705b7c]">Важно: используйте один Google-аккаунт на всех трёх шагах.</p>
        </article>
      </div>
      <div className="mt-7 flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#f1e6f7] px-6 py-5 sm:flex-row sm:items-center"><div className="flex items-center gap-4"><span aria-hidden="true" className="text-3xl text-[#8c21e8]">♡</span><div><h3 className="text-sm font-extrabold">Вы делаете WB Kids лучше</h3><p className="mt-1 text-sm text-[#6d5877]">Это тестовая версия — иногда что-то может идти не по плану. Спасибо, что вы с нами!</p></div></div><span aria-hidden="true" className="hidden text-3xl text-[#8c21e8] sm:block">✦</span></div>
    </section>
    <footer className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-[#ecdfeb] px-6 py-6 text-sm text-[#75647d] lg:px-10"><span>© {new Date().getFullYear()} WB Kids · Большой мир детских желаний</span><button type="button" aria-pressed={animated} onClick={() => setAnimated(isAnimated => !isAnimated)} className="min-h-11 rounded-lg px-2 hover:bg-[#f0e3ff]">{animated ? 'Ⅱ Остановить ягодки' : '▷ Запустить ягодки'}</button></footer>
  </div>;
}
