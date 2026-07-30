const Nav = () => {
  return (
    <nav className="flex min-h-[10dvh] items-end justify-end">
      <ol className="border-foreground/80 flex rounded-4xl border-1 px-4 py-2 *:px-4 *:text-sm">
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
