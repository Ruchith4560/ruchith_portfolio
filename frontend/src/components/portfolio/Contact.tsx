import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { portfolioApi } from '../../services/api';
import { Profile } from '../../types/portfolio';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle, Loader2, MessageSquare } from 'lucide-react';

const contactSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters' }),
  email: z.string().email({ message: 'Please enter a valid email address' }),
  subject: z.string().min(3, { message: 'Subject must be at least 3 characters' }),
  message: z.string().min(10, { message: 'Message must be at least 10 characters' }),
});

type ContactFormData = z.infer<typeof contactSchema>;

interface ContactProps {
  profile: Profile;
}

export const Contact: React.FC<ContactProps> = ({ profile }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setSubmitSuccess(null);
    setSubmitError(null);

    try {
      const res = await portfolioApi.submitContact(data);
      setSubmitSuccess(res.message || 'Message sent successfully! I will get back to you shortly.');
      reset();
    } catch (err: any) {
      setSubmitError(err.message || 'Failed to submit your message. Please try emailing directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-[#0c0c10] dark:bg-[#0c0c10] bg-slate-50 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="inline-flex items-center space-x-2 text-rose-500 font-mono text-xs font-semibold uppercase tracking-widest mb-2">
            <MessageSquare size={14} />
            <span>07 // Inquiries & Collaborations</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-5xl uppercase tracking-tight text-slate-900 dark:text-white">
            Let's Work Together
          </h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 font-mono">
            Have a project in mind, an internship opportunity, or an engineering role? Let's connect.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Contact Details (matching reference style) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-2xl bg-[#121217] dark:bg-[#121217] bg-white border border-neutral-800/80 dark:border-neutral-800/80 border-slate-200 shadow-xl space-y-6">
              <div>
                <h3 className="font-display font-bold text-2xl text-slate-900 dark:text-white">
                  Get In Touch
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  I am actively seeking software development roles, SDE internships, and engineering projects. Feel free to contact me directly or use the inquiry form.
                </p>
              </div>

              <div className="space-y-4 text-sm font-mono">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center space-x-4 p-3.5 rounded-xl bg-neutral-900/60 dark:bg-neutral-900/60 bg-slate-50 border border-neutral-800/60 hover:border-rose-600/60 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-lg bg-rose-950/40 text-rose-500 flex items-center justify-center shrink-0">
                    <Mail size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase text-slate-400">Direct Email</p>
                    <p className="text-slate-200 dark:text-slate-200 text-slate-800 group-hover:text-rose-400 font-semibold truncate">
                      {profile.email}
                    </p>
                  </div>
                </a>

                <a
                  href={`tel:${profile.phone}`}
                  className="flex items-center space-x-4 p-3.5 rounded-xl bg-neutral-900/60 dark:bg-neutral-900/60 bg-slate-50 border border-neutral-800/60 hover:border-rose-600/60 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-lg bg-rose-950/40 text-rose-500 flex items-center justify-center shrink-0">
                    <Phone size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase text-slate-400">Direct Contact</p>
                    <p className="text-slate-200 dark:text-slate-200 text-slate-800 group-hover:text-rose-400 font-semibold">
                      {profile.phone}
                    </p>
                  </div>
                </a>

                <div className="flex items-center space-x-4 p-3.5 rounded-xl bg-neutral-900/60 dark:bg-neutral-900/60 bg-slate-50 border border-neutral-800/60">
                  <div className="w-10 h-10 rounded-lg bg-rose-950/40 text-rose-500 flex items-center justify-center shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase text-slate-400">Location</p>
                    <p className="text-slate-200 dark:text-slate-200 text-slate-800 font-semibold">
                      {profile.location}
                    </p>
                  </div>
                </div>
              </div>

              {/* Response Time Guarantee */}
              <div className="p-4 rounded-xl bg-rose-950/30 border border-rose-900/40">
                <p className="text-xs font-mono text-rose-400 leading-relaxed">
                  ⚡ <strong>Typical Response Time:</strong> Within 24 hours. Messages submitted here are routed directly to my inbox and saved to PostgreSQL.
                </p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <div className="p-8 rounded-2xl bg-[#121217] dark:bg-[#121217] bg-white border border-neutral-800/80 dark:border-neutral-800/80 border-slate-200 shadow-xl">
              
              {submitSuccess && (
                <div className="mb-6 p-4 rounded-xl bg-emerald-950/40 border border-emerald-800/60 text-emerald-400 text-sm font-mono flex items-center space-x-3">
                  <CheckCircle2 size={18} className="shrink-0" />
                  <span>{submitSuccess}</span>
                </div>
              )}

              {submitError && (
                <div className="mb-6 p-4 rounded-xl bg-rose-950/40 border border-rose-800/60 text-rose-400 text-sm font-mono flex items-center space-x-3">
                  <AlertCircle size={18} className="shrink-0" />
                  <span>{submitError}</span>
                </div>
              )}

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Name Field */}
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2 font-semibold">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Jane Doe"
                      {...register('name')}
                      className={`w-full px-4 py-3 text-sm rounded-xl bg-neutral-900 dark:bg-neutral-900 bg-slate-50 border text-slate-200 dark:text-slate-200 text-slate-900 placeholder:text-slate-500 focus:outline-none transition-colors ${
                        errors.name ? 'border-rose-500' : 'border-neutral-800 dark:border-neutral-800 border-slate-300 focus:border-rose-600'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs font-mono text-rose-500">{errors.name.message}</p>
                    )}
                  </div>

                  {/* Email Field */}
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2 font-semibold">
                      Your Email *
                    </label>
                    <input
                      type="email"
                      placeholder="e.g. jane@company.com"
                      {...register('email')}
                      className={`w-full px-4 py-3 text-sm rounded-xl bg-neutral-900 dark:bg-neutral-900 bg-slate-50 border text-slate-200 dark:text-slate-200 text-slate-900 placeholder:text-slate-500 focus:outline-none transition-colors ${
                        errors.email ? 'border-rose-500' : 'border-neutral-800 dark:border-neutral-800 border-slate-300 focus:border-rose-600'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs font-mono text-rose-500">{errors.email.message}</p>
                    )}
                  </div>
                </div>

                {/* Subject Field */}
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2 font-semibold">
                    Subject *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Software Engineering Opportunity / Project Discussion"
                    {...register('subject')}
                    className={`w-full px-4 py-3 text-sm rounded-xl bg-neutral-900 dark:bg-neutral-900 bg-slate-50 border text-slate-200 dark:text-slate-200 text-slate-900 placeholder:text-slate-500 focus:outline-none transition-colors ${
                      errors.subject ? 'border-rose-500' : 'border-neutral-800 dark:border-neutral-800 border-slate-300 focus:border-rose-600'
                    }`}
                  />
                  {errors.subject && (
                    <p className="mt-1 text-xs font-mono text-rose-500">{errors.subject.message}</p>
                  )}
                </div>

                {/* Message Field */}
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2 font-semibold">
                    Message *
                  </label>
                  <textarea
                    rows={5}
                    placeholder="Provide details about the role, technical scope, or timeline..."
                    {...register('message')}
                    className={`w-full px-4 py-3 text-sm rounded-xl bg-neutral-900 dark:bg-neutral-900 bg-slate-50 border text-slate-200 dark:text-slate-200 text-slate-900 placeholder:text-slate-500 focus:outline-none transition-colors resize-none ${
                      errors.message ? 'border-rose-500' : 'border-neutral-800 dark:border-neutral-800 border-slate-300 focus:border-rose-600'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs font-mono text-rose-500">{errors.message.message}</p>
                  )}
                </div>

                {/* Submit CTA */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center space-x-2 px-8 py-3.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-semibold text-sm uppercase tracking-wider shadow-lg shadow-rose-900/40 hover:shadow-rose-600/50 transition-all disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      <span>Transmitting Message...</span>
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
