import styles from './empty.module.scss';

type EmptyProps = {
  icon: string;
  title: string;
  text: string;
};

export const Empty = ({ icon, title, text }: EmptyProps) => {

  return (
    <div className={styles.empty}>
      <span className={`${styles.empty__icon} material-symbols-outlined`}>{icon}</span>
      <h3 className={styles.empty__title}>{title}</h3>
      <p className={styles.empty__desc}>{text}</p>
    </div>
  )
}
