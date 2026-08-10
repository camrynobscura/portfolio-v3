const SeparatorHeader = ({ title }: { title: string }) => {
  return (
    <div className="relative flex flex-1 items-center py-4 sm:pb-10">
      <h2 className="pr-4 tracking-wider">{title}</h2>
      <div className="mt-7 color-foreground flex-1 grow border border-foreground"></div>
    </div>
  );
};

export default SeparatorHeader;
