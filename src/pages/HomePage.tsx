import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import Header from '@/components/layout/Header';
import TodoList from '@/components/todos/TodoList';
import TodoForm from '@/components/todos/TodoForm';
import AuthModal from '@/components/auth/AuthModal';
import { useTodos } from '@/hooks/useTodos';
import { useAuth } from '@/hooks/useAuth';
import { useKeyboardShortcuts } from '@/hooks/useKeyboardShortcuts';
import KeyboardShortcutsHelp from '@/components/ui/KeyboardShortcutsHelp';
import type { User } from '@supabase/supabase-js';
import styles from './HomePage.module.css';

export default function HomePage() {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showShortcutsHelp, setShowShortcutsHelp] = useState(false);
  const { user, loading: authLoading } = useAuth();
  const { todos, loading: todosLoading, addTodo, toggleTodo, deleteTodo, refreshTodos } = useTodos(user);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    refreshTodos();
  };

  const handleAuthSuccess = () => {
    setShowAuthModal(false);
    refreshTodos();
  };

  // Keyboard shortcuts
  useKeyboardShortcuts({
    onToggleHelp: () => setShowShortcutsHelp(prev => !prev),
    onSignIn: () => !user && setShowAuthModal(true),
    onRefresh: () => user && refreshTodos(),
    onDeleteLast: () => {
      if (user && todos.length > 0) {
        const lastTodo = todos[todos.length - 1];
        if (lastTodo) deleteTodo(lastTodo.id);
      }
    },
    enabled: !showAuthModal,
  });

  if (authLoading) {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>Loading...</div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <Header
        user={user}
        onSignIn={() => setShowAuthModal(true)}
        onSignOut={handleSignOut}
      />
      
      <main className={styles.main}>
        <div className={styles.content}>
          <h1 className={styles.title}>My Todos</h1>
          
          {user ? (
            <>
              <TodoForm onAdd={addTodo} />
              <TodoList
                todos={todos}
                loading={todosLoading}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
              />
            </>
          ) : (
            <div className={styles.signInPrompt}>
              <p>Sign in to manage your todos</p>
              <button
                className={styles.signInButton}
                onClick={() => setShowAuthModal(true)}
              >
                Sign In
              </button>
            </div>
          )}
        </div>
      </main>

      {showAuthModal && (
        <AuthModal
          onClose={() => setShowAuthModal(false)}
          onSuccess={handleAuthSuccess}
        />
      )}

      {showShortcutsHelp && (
        <KeyboardShortcutsHelp onClose={() => setShowShortcutsHelp(false)} />
      )}
    </div>
  );
}