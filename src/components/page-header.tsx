export function PageHeader({ title, text, children }: { title: string; text: string; children?: React.ReactNode }) {
  return (
    <header className="container-page pb-12 pt-14 sm:pb-16 sm:pt-20">
      <h1 className="text-[2.6rem] leading-[1.05] tracking-[-0.035em] sm:text-6xl">{title}</h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed sm:text-xl">{text}</p>
      {children}
    </header>
  );
}
