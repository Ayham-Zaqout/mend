"use client";

import { useState } from "react";
import { Send } from "lucide-react";

import Button from "@/components/ui/Button";
import Field from "@/components/ui/Field";
import { useToast } from "@/components/ui/Toast";
import { CONTACT } from "@/data/contact";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// There is no message endpoint yet, so sending opens the visitor's email app
// with the message prefilled instead of pretending it was delivered.
export default function ContactForm() {
  const toast = useToast();
  const [values, setValues] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState({});

  const update = (field) => (e) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const found = {};
    if (!values.name.trim()) found.name = "Enter your name.";
    if (!EMAIL_RE.test(values.email.trim()))
      found.email = "Enter a valid email address.";
    if (!values.subject.trim()) found.subject = "Enter a subject.";
    if (values.message.trim().length < 10)
      found.message = "Write at least a few words.";
    setErrors(found);
    if (Object.keys(found).length) return;

    const body = `${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`;
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(values.subject.trim())}&body=${encodeURIComponent(body)}`;
    toast.info("Opening your email app to send the message.");
  };

  if (!CONTACT.email) {
    return (
      <div className="card p-5 sm:p-6">
        <h2 className="text-lg font-bold">Contact details are coming soon</h2>
        <p className="mt-2 text-sm leading-6 text-foreground-muted">
          The clinic has not added a contact email yet. No messages can be sent
          from this page.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="card space-y-4 p-5 sm:p-6">
      <h2 className="text-lg font-bold">Send a message</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="Full name"
          name="name"
          autoComplete="name"
          value={values.name}
          onChange={update("name")}
          error={errors.name}
        />
        <Field
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={update("email")}
          error={errors.email}
        />
      </div>
      <Field
        label="Subject"
        name="subject"
        value={values.subject}
        onChange={update("subject")}
        error={errors.subject}
      />
      <Field
        label="Message"
        as="textarea"
        name="message"
        rows={5}
        value={values.message}
        onChange={update("message")}
        error={errors.message}
      />
      <Button type="submit">
        <Send size={16} className="rtl:-scale-x-100" aria-hidden="true" />
        Send message
      </Button>
    </form>
  );
}
