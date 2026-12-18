import { useEffect } from 'react';
import styles from './toast.module.scss';
import { TOAST_DURATION } from '../../utils/constants';
import type { Dispatch, SetStateAction } from 'react';
import type { ToastMessage } from '../../types';

type ToastProps = ToastMessage & {
  setToast: Dispatch<SetStateAction<ToastMessage | null>>;
};

export const Toast = ({ type, message, setToast }: ToastProps) => {

  useEffect(() => {
    const timer = setTimeout(() => {
      setToast(null);
    }, TOAST_DURATION);
    return () => clearTimeout(timer);
  }, [type, message, setToast]);

  return (
    <div
      className={`${styles.toast} ${type === 'error' ? styles.toast_error : styles.toast_success}`}
      role="alert"
      aria-live="polite"
    >
      {message}
    </div>
  );
};
