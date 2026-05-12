import { User } from '@supabase/supabase-js';
import { LogOut, User as UserIcon } from 'lucide-react';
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
          <h1>TodoApp</h1>
        </div>
        
        <div className={styles.actions}>
          {user ? (
            <div className={styles.userMenu}>
              <div className={styles.userInfo}>
                <UserIcon size={20} />
                <span>{user.email}</span>
              </div>
              <button className={styles.signOutButton} onClick={onSignOut}>
                <LogOut size={18} />
                Sign Out
              </button>
            </div>
          ) : (
            <button className={styles.signInButton} onClick={onSignIn}>
              Sign In
            </button>
          )}
        </div>
      </div>
    </header>
  );
}