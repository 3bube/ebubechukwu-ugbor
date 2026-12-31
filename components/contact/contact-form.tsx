'use client';

import type { FormEvent } from 'react';
import { RollText } from '@/components/ui/roll-text';
import { contact } from '@/content/contact';
import { emailHref } from '@/content/site';
import { Availability } from './availability';
import styles from './contact-form.module.css';
import { OptionGroup, TextArea, TextField } from './form-fields';

/**
 * Opens the visitor's email app with their answers filled in, so the form works without a server.
 * To collect messages another way, replace this with a request to your form service or API route.
 */
function sendByEmail(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const name = String(data.get('name'));
  const body = [
    `Name: ${name}`,
    `Email: ${data.get('email')}`,
    `Project: ${data.getAll('project').join(', ') || 'Not specified'}`,
    '',
    String(data.get('details')),
  ].join('\n');

  const subject = encodeURIComponent(`New project from ${name}`);
  window.location.href = `${emailHref}?subject=${subject}&body=${encodeURIComponent(body)}`;
}

export function ContactForm() {
  return (
    <form className={`on-maroon ${styles.form}`} onSubmit={sendByEmail}>
      <TextField
        label="Full name"
        name="name"
        autoComplete="name"
        placeholder="ex. John Smith"
        required
      />
      <TextField
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="hello@website.com"
        required
      />
      <OptionGroup
        legend="What's Your Project About?"
        name="project"
        type="checkbox"
        options={contact.projectTypes}
      />
      <TextArea label="Share More Details" name="details" placeholder="About your project..." />
      <button type="submit" className={styles.submit}>
        <RollText>Submit</RollText>
      </button>
      <Availability />
    </form>
  );
}
