const SeparatorHeader = ({ title }: { title: string }) => {
  return (
    <div className="relative flex flex-1 items-center pb-10 sm:pb-20">
      <h2 className="pr-4 tracking-wider">{title}</h2>
      <div className="mt-7 flex-1 grow border  border-project-card/100"></div>
    </div>
  );
};

export default SeparatorHeader;
