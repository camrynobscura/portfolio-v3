const SeparatorHeader = ({ title }: { title: string }) => {
  return (
    <div className="relative flex flex-1 items-center py-10 sm:pb-18">
      <h2 className="pr-4 tracking-wider">{title}</h2>
      <div className="mt-7 color-foreground flex-1 grow border border-foreground/40 border-dotted"></div>
    </div>
  );
};

export default SeparatorHeader;
