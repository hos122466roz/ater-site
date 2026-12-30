interface TitlePageProps {
  title: string;
  dec?: string;
}
const TitlePage = ({ title, dec }: TitlePageProps) => {
  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <span className="h-px w-12 bg-primary" />
      <h2 className="font-morabba-bold text-3xl text-text-primary sm:text-4xl">
        {title}
      </h2>
      {dec ? (
        <p className="max-w-xl font-dana text-base leading-8 text-secondary sm:text-lg">
          {dec}
        </p>
      ) : null}
    </div>
  );
};

export default TitlePage;
