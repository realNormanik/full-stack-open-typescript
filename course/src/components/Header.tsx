interface HeaderProps {
  name: string;
}

const Header = (props: HeaderProps) => {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <h1>{props.name}</h1>
      </div>
    </header>
  );
};

export default Header;
