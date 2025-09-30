const SeparatorHeader = ({title}: {title: string}) => {
  return (
    <div className="relative flex flex-1 items-center py-4 sm:py-10">
        <h2 className="pr-4 tracking-wider font-[600]">{title}</h2>
        <div className="border-foreground flex-1 flex-grow border-2 border-t"></div>
      </div>
  )
}

export default SeparatorHeader
