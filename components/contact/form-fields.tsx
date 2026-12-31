import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react';
import styles from './form-fields.module.css';

type TextFieldProps = InputHTMLAttributes<HTMLInputElement> & { label: string };

export function TextField({ label, ...input }: TextFieldProps) {
  return (
    <label className={styles.field}>
      <span>{label}</span>
      <input className={styles.input} {...input} />
    </label>
  );
}

type TextAreaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string };

export function TextArea({ label, ...textarea }: TextAreaProps) {
  return (
    <label className={styles.field}>
      <span>{label}</span>
      <textarea className={styles.input} {...textarea} />
    </label>
  );
}

type OptionGroupProps = {
  legend: string;
  name: string;
  /** Checkboxes allow several answers, radios one. */
  type: 'checkbox' | 'radio';
  options: string[];
};

export function OptionGroup({ legend, name, type, options }: OptionGroupProps) {
  return (
    <fieldset className={styles.group}>
      <legend>{legend}</legend>
      <div className={styles.options}>
        {options.map((option) => (
          <label key={option} className={styles.option}>
            <input className={styles.control} type={type} name={name} value={option} />
            <span>{option}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
