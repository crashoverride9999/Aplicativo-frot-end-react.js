import './header.css';

function Header(props) {
  return (
    <div className="Header">
      <div className='logo'>
      <h2>logo</h2>
    </div>
      <div className='header-menu'>
        <a href='#'>home</a>
        <a href='#'>sobre</a>
      </div>
    </div>
  );
}

export default Header;