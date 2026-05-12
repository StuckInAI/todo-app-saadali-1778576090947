import { LogOut, LogIn, Keyboard } from 'lucide-react';
import type { User } from '@supabase/supabase-js';
import styles from './Header.module.css';

type HeaderProps = {
  user: User | null;
  onSignIn: () => void;
  onSignOut: () => void;
};

export default function Header({ user, onSignIn, onSignOut }: HeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <h1>Todo App</h1>
        </div>
        
        <div className={styles.actions}>
          <button
            className={styles.helpButton}
            onClick={() => {
              const event = new KeyboardEvent('keydown', { key: '?' });
              window.dispatchEvent(event);
            }}
            title="Keyboard shortcuts (?)"
          >
            <Keyboard size={20} />
          </button>
          
          {user ? (
            <div className={styles.userSection}>
              <span className={styles.userEmail}>{user.email}</span>
              <button className={styles.signOutButton} onClick={onSignOut}>
                <LogOut size={20} />
                Sign Out
              </button>
            </div>
          ) : (
            <button className={styles.signInButton} onClick={onSignIn}>
              <LogIn size={20} />
              Sign In
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
