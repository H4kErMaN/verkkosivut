import { useEffect, useRef, useState } from 'react'
import Logo from './Logo'
import { navGroups } from '../data/content'
import './Header.css'

// home = polku etusivulle. Etusivulla '' (ankkurit toimivat suoraan),
// alasivulla 'index.html' (ankkuri vaatii sivun nimen).
// current = sivun tunnus, jolla valikon kohta merkitään aktiiviseksi.

// Ankkurikohtaan lisätään etusivun polku, muut ovat valmiita.
const linkHref = (item, home) => (item.anchor ? `${home}${item.href}` : item.href)

const Header = ({ company, home = '', current = 'etusivu' }) => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [openGroup, setOpenGroup] = useState(null)
  const navRef = useRef(null)

  const closeAll = () => {
    setMenuOpen(false)
    setOpenGroup(null)
  }

  // Pudotusvalikko sulkeutuu Escillä ja klikkauksesta valikon ulkopuolelle.
  useEffect(() => {
    if (openGroup === null) return undefined

    const handleKey = (event) => {
      if (event.key === 'Escape') setOpenGroup(null)
    }
    const handleClick = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setOpenGroup(null)
      }
    }

    document.addEventListener('keydown', handleKey)
    document.addEventListener('mousedown', handleClick)
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.removeEventListener('mousedown', handleClick)
    }
  }, [openGroup])

  return (
    <header className="header">
      <div className="container header__inner">
        <a
          href={home === '' ? '#top' : home}
          className="header__brand"
          onClick={closeAll}
        >
          <Logo company={company} />
        </a>

        <button
          type="button"
          className="header__toggle"
          aria-expanded={menuOpen}
          aria-controls="paavalikko"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="header__toggle-bars" aria-hidden="true" />
          {menuOpen ? 'Sulje' : 'Valikko'}
        </button>

        <nav
          id="paavalikko"
          ref={navRef}
          className={menuOpen ? 'header__nav header__nav--open' : 'header__nav'}
        >
          <ul className="header__groups">
            {navGroups.map((group) => {
              const isOpen = openGroup === group.id
              const hasCurrent = group.items.some((item) => item.id === current)

              return (
                <li key={group.id} className="header__group">
                  <button
                    type="button"
                    className={
                      hasCurrent
                        ? 'header__group-button header__group-button--active'
                        : 'header__group-button'
                    }
                    aria-expanded={isOpen}
                    onClick={() => setOpenGroup(isOpen ? null : group.id)}
                  >
                    {group.label}
                    <span className="header__caret" aria-hidden="true" />
                  </button>

                  <ul
                    className={
                      isOpen
                        ? 'header__dropdown header__dropdown--open'
                        : 'header__dropdown'
                    }
                  >
                    {group.items.map((item) => (
                      <li key={item.id}>
                        <a
                          href={linkHref(item, home)}
                          onClick={closeAll}
                          className={
                            current === item.id ? 'header__link--active' : undefined
                          }
                          aria-current={current === item.id ? 'page' : undefined}
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </li>
              )
            })}

            <li>
              <a
                href={`${home}#tarjouspyynto`}
                className="button button--primary header__cta"
                onClick={closeAll}
              >
                Pyydä tarjous
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header
