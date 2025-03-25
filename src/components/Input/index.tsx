import styles from 	'./styles.module.css'

type InputProps = {
  label?: string;
} & React.ComponentProps<'input'>;

export function Input({ type, id, label, ...props }: InputProps) {

   
  return (
    <>
      {label && <label htmlFor={id}>{label}</label>}
      <input id={id} type={type} className={styles.input}  {...props}/>
    </>
  );
}

