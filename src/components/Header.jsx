import { useState } from 'react';
import { socials, SearchIcon, MenuIcon, CloseIcon } from './Icons.jsx';
import { nav } from '../data.js';

const left = nav.slice(0, 3);
const right = nav.slice(3);

const NavItem = ({ item, onClick }) => (
  <li><a href={`#${item.id}`} onClick={onClick}>{item.label}</a></li>
);

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="topbar">
        <p className="topbar__msg">
          Free webcast Jan 28, 7 pm MT: "Helping Children Make Choices, Part&nbsp;1," <a href="#webcasts">save your seat</a>
        </p>
        <ul className="topbar__social">
          {socials.map(({ label, href, Icon }) => (
            <li key={label}>
              <a href={href} aria-label={label} {...(!href.startsWith('mailto') && { target: '_blank', rel: 'noopener' })}>
                <Icon width={16} height={16} />
              </a>
            </li>
          ))}
          <li>
            <button className="icon-btn" aria-label="Search">
              <SearchIcon width={16} height={16} />
            </button>
          </li>
        </ul>
      </div>

      <nav className="nav">
        <ul className="nav__links nav__links--left">
          {left.map((item) => <NavItem key={item.id} item={item} />)}
        </ul>

        <a href="#" className="logo">
          <span className="logo__main">Nurturing with Nana</span>
          <span className="logo__sub">wisdom from a family of 10</span>
        </a>

        <ul className="nav__links nav__links--right">
          {right.map((item) => <NavItem key={item.id} item={item} />)}
          <li><a className="btn btn--primary btn--sm" href="#courses">Enroll</a></li>
        </ul>

        <button className="icon-btn nav__toggle" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </nav>

      {open && (
        <ul className="mobile-menu">
          {nav.map((item) => <NavItem key={item.id} item={item} onClick={() => setOpen(false)} />)}
        </ul>
      )}
    </header>
  );
}
