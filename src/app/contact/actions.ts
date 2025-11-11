/**
 * Contact form server action
 * Handles form submission without API routes
 */

'use server';

import { z } from 'zod';

// Form validation schema
const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  subject: z.string().min(5, 'Subject must be at least 5 characters'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

export type ContactFormData = z.infer<typeof contactSchema>;

export type FormResponse = {
  success: boolean;
  message: string;
  errors?: Record<string, string>;
};

/**
 * Submit contact form
 * This is a server action that runs on the server
 */
export async function submitContactForm(
  formData: ContactFormData
): Promise<FormResponse> {
  try {
    // Validate form data
    const validated = contactSchema.safeParse(formData);

    if (!validated.success) {
      const errors: Record<string, string> = {};
      validated.error.errors.forEach((error) => {
        if (error.path[0]) {
          errors[error.path[0].toString()] = error.message;
        }
      });

      return {
        success: false,
        message: 'Please fix the errors in the form',
        errors,
      };
    }

    // TODO: Implement actual email sending
    // Example with Resend:
    /*
    const { Resend } = require('resend');
    const resend = new Resend(process.env.RESEND_API_KEY);

    await resend.emails.send({
      from: 'contact@financetech.club',
      to: process.env.CONTACT_EMAIL || 'contact@financetech.club',
      subject: `Contact Form: ${validated.data.subject}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${validated.data.name}</p>
        <p><strong>Email:</strong> ${validated.data.email}</p>
        <p><strong>Subject:</strong> ${validated.data.subject}</p>
        <p><strong>Message:</strong></p>
        <p>${validated.data.message}</p>
      `,
    });
    */

    // For now, just log the data
    console.log('Contact form submission:', validated.data);

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    return {
      success: true,
      message: 'Thank you for your message! We\'ll get back to you soon.',
    };
  } catch (error) {
    console.error('Contact form error:', error);
    return {
      success: false,
      message: 'Something went wrong. Please try again later.',
    };
  }
}
