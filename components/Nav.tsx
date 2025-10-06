const Nav = () => {
  return (
    <nav className="min-h-[10dvh] flex justify-end items-end">
      <ol className="flex border-1 border-foreground/80 px-4 py-2 rounded-4xl *:px-4 *:text-sm">
        <li>
          <a href="#about">About</a>
        </li>
        <li>
          <a href="#previously">Previously</a>
        </li>
        <li>
          <a href="#projects">Projects</a>
        </li>
         <li>
          <a href="#blog">Blog</a>
        </li>
      </ol>
    </nav>
  );
};

export default Nav;
