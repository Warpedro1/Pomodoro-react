import styles from 	'./styles.module.css'
import { HistoryIcon, HomeIcon, MoonIcon, SettingsIcon, SunIcon } from 'lucide-react';
import { useState, useEffect } from 'react';

type AvailableThemes = 'light' | 'dark' ;

export function Menu() {
  const [theme, setTheme] = useState<AvailableThemes>(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme as AvailableThemes || 'dark';
  });

  const nextIcon = {
    dark: <SunIcon />,
    light: <MoonIcon />,
  }

  function handleThemeChange(
    event: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
  ) {
    event.preventDefault();
    setTheme (prevTheme => {
      const nextTheme = prevTheme === 'light' ? 'dark' : 'light';
      return nextTheme;
    });
  } 
   
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);   
  }, [theme]);

  return (
    <nav className={styles.menu}>
      <a href="#" className={styles.menuLink}>
        <HomeIcon />
      </a>
      <a href="#" className={styles.menuLink}>
        <HistoryIcon />
      </a>
      <a href="f" className={styles.menuLink}>
        <SettingsIcon />
      </a>
      <a href="#" className={styles.menuLink} onClick={handleThemeChange}>
        {nextIcon[theme]}
      </a>
    </nav>
  );
}

