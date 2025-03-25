import styles from 	'./styles.module.css'
import { HistoryIcon, HomeIcon, MoonIcon, SettingsIcon, SunIcon } from 'lucide-react';
import { useState, useEffect } from 'react';
import { RouterLink } from '../RouterLink';

type AvailableThemes = 'light' | 'dark' ;

export function Menu() {
  //passing a function to initialize the state is called lazy initialization
  // it is executted only once and it is used to heavy operations
  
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
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <nav className={styles.menu}>
      <RouterLink href="/" className={styles.menuLink}>
        <HomeIcon />
      </RouterLink>
      <RouterLink href="/history" className={styles.menuLink}>
        <HistoryIcon />
      </RouterLink>
      <RouterLink href="/settings" className={styles.menuLink}>
        <SettingsIcon />
      </RouterLink>
      <a href="#" className={styles.menuLink} onClick={handleThemeChange}>
        {nextIcon[theme]}
      </a>
    </nav>
  );
}

