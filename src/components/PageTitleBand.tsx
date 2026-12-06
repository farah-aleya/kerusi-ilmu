type PageTitleBandProps = {
  title: React.ReactNode;
  subtitle: React.ReactNode;
};

export default function PageTitleBand({ title, subtitle }: PageTitleBandProps) {
  return (
    <section className="bg-kelabu-50">
      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
        <h1 className="text-4xl font-bold leading-tight text-jalur-biru sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-kelabu-600 sm:text-lg">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
