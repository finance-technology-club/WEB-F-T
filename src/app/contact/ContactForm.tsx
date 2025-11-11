'use client';

import { useState, useTransition } from 'react';
import { submitContactForm, type ContactFormData, type FormResponse } from './actions';
import GradientButton from '@/components/ui/GradientButton';
import { Send, CheckCircle, XCircle } from 'lucide-react';

/**
 * Contact form component with validation and server action
 */
export default function ContactForm() {
  const [isPending, startTransition] = useTransition();
  const [response, setResponse] = useState<FormResponse | null>(null);
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setResponse(null);

    startTransition(async () => {
      const result = await submitContactForm(formData);
      setResponse(result);

      if (result.success) {
        // Reset form on success
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: '',
        });
      }
    });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Name */}
      <div>
        <label htmlFor="name" className="block text-sm font-medium mb-2">
          Name *
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-neon-green focus:ring-1 focus:ring-neon-green transition-colors"
          required
          disabled={isPending}
        />
        {response?.errors?.name && (
          <p className="text-sm text-red-500 mt-1">{response.errors.name}</p>
        )}
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className="block text-sm font-medium mb-2">
          Email *
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-neon-green focus:ring-1 focus:ring-neon-green transition-colors"
          required
          disabled={isPending}
        />
        {response?.errors?.email && (
          <p className="text-sm text-red-500 mt-1">{response.errors.email}</p>
        )}
      </div>

      {/* Subject */}
      <div>
        <label htmlFor="subject" className="block text-sm font-medium mb-2">
          Subject *
        </label>
        <input
          type="text"
          id="subject"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-neon-green focus:ring-1 focus:ring-neon-green transition-colors"
          required
          disabled={isPending}
        />
        {response?.errors?.subject && (
          <p className="text-sm text-red-500 mt-1">{response.errors.subject}</p>
        )}
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className="block text-sm font-medium mb-2">
          Message *
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={6}
          className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-neon-green focus:ring-1 focus:ring-neon-green transition-colors resize-none"
          required
          disabled={isPending}
        />
        {response?.errors?.message && (
          <p className="text-sm text-red-500 mt-1">{response.errors.message}</p>
        )}
      </div>

      {/* Response Message */}
      {response && (
        <div
          className={`p-4 rounded-lg flex items-center gap-3 ${
            response.success
              ? 'bg-neon-green/10 border border-neon-green/20'
              : 'bg-red-500/10 border border-red-500/20'
          }`}
        >
          {response.success ? (
            <CheckCircle size={20} className="text-neon-green flex-shrink-0" />
          ) : (
            <XCircle size={20} className="text-red-500 flex-shrink-0" />
          )}
          <p className="text-sm">{response.message}</p>
        </div>
      )}

      {/* Submit Button */}
      <GradientButton
        type="submit"
        size="lg"
        className="w-full"
        disabled={isPending}
      >
        {isPending ? (
          'Sending...'
        ) : (
          <>
            Send Message
            <Send size={20} className="ml-2" />
          </>
        )}
      </GradientButton>
    </form>
  );
}
