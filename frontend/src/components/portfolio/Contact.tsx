import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { portfolioApi } from '../../services/api';
import { Profile } from '../../types/portfolio';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Copy,
  Check,
  MessageCircle,
  Linkedin,
  Github,
  Code,
  FileDown,
  Eye,
  X,
} from 'lucide-react';

const contactSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters' }),
  email: z.string().email({ message: 'Please enter a valid email address' }),
  subject: z.string().min(3, { message: 'Please select or enter a subject' }),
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
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [showResumeModal, setShowResumeModal] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      subject: '💼 Software Engineering Internship / SDE Role',
    },
  });

  const handleCopy = async (text: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback ignored silently if clipboard blocked
    }
  };

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setSubmitSuccess(null);
    setSubmitError(null);

    try {
      const res = await portfolioApi.submitContact(data);
      setSubmitSuccess(res.message || 'Message sent successfully! I will get back to you within 24 hours.');
      reset();
    } catch (err: any) {
      setSubmitError(err.message || 'Failed to submit your message. Please try emailing directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const cleanPhoneForWhatsApp = (profile.phone || '+916305239230').replace(/[^0-9]/g, '');

  return (
    <section
      id="contact"
      className="py-24 bg-slate-50 dark:bg-[#080808] text-slate-900 dark:text-white border-t border-slate-200 dark:border-[#292929] transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-14 space-y-3">
          <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-wide text-slate-900 dark:text-white leading-tight">
            Let&apos;s build something extraordinary together.
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-[#A0A0A0]">
            Open to software engineering internships, full-time SDE opportunities, and full-stack / AI collaborations.
          </p>
        </div>

        {/* 2-Column Split (1.15fr Left Form | 0.95fr Right Info) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* LEFT: Frosted Glass Contact Form Card with 3px Top Amber Gradient Bar */}
          <div className="lg:col-span-7">
            <div className="relative rounded-2xl bg-white dark:bg-[#121722]/70 backdrop-blur-md border border-slate-200 dark:border-white/10 shadow-2xl overflow-hidden">
              {/* 3px Top Amber Gradient Bar */}
              <div className="h-[3px] w-full bg-gradient-to-r from-[#78350F] via-[#F59E0B] to-[#FBBF24]"></div>

              <div className="p-6 sm:p-8 space-y-6">
                <h3 className="font-display text-2xl uppercase tracking-wide text-slate-900 dark:text-white">
                  Send a Message
                </h3>

                {submitSuccess && (
                  <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/40 text-emerald-600 dark:text-emerald-400 text-xs sm:text-sm font-mono flex items-center space-x-3">
                    <CheckCircle2 size={18} className="shrink-0" />
                    <span>{submitSuccess}</span>
                  </div>
                )}

                {submitError && (
                  <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/40 text-rose-500 text-xs sm:text-sm font-mono flex items-center space-x-3">
                    <AlertCircle size={18} className="shrink-0" />
                    <span>{submitError}</span>
                  </div>
                )}

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-[#A0A0A0] mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        placeholder="Jane Doe"
                        {...register('name')}
                        className={`w-full px-4 py-3 text-sm rounded-xl bg-slate-50 dark:bg-[#080808]/90 border text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-neutral-600 focus:outline-none transition-colors ${
                          errors.name
                            ? 'border-rose-500'
                            : 'border-slate-200 dark:border-[#292929] focus:border-[#F59E0B]'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs font-mono text-rose-500">{errors.name.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-[#A0A0A0] mb-2">
                        Your Email *
                      </label>
                      <input
                        type="email"
                        placeholder="jane@company.com"
                        {...register('email')}
                        className={`w-full px-4 py-3 text-sm rounded-xl bg-slate-50 dark:bg-[#080808]/90 border text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-neutral-600 focus:outline-none transition-colors ${
                          errors.email
                            ? 'border-rose-500'
                            : 'border-slate-200 dark:border-[#292929] focus:border-[#F59E0B]'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs font-mono text-rose-500">{errors.email.message}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-[#A0A0A0] mb-2">
                      Subject / Purpose *
                    </label>
                    <select
                      {...register('subject')}
                      className="w-full px-4 py-3 text-sm rounded-xl bg-slate-50 dark:bg-[#080808]/90 border border-slate-200 dark:border-[#292929] focus:border-[#F59E0B] text-slate-900 dark:text-white focus:outline-none transition-colors"
                    >
                      <option value="💼 Software Engineering Internship / SDE Role">
                        💼 Software Engineering Internship / SDE Role
                      </option>
                      <option value="🚀 Full-Stack or AI Project Collaboration">
                        🚀 Full-Stack or AI Project Collaboration
                      </option>
                      <option value="🎤 Speaking / IEEE CS Technical Content">
                        🎤 Speaking / IEEE CS Technical Content
                      </option>
                      <option value="👋 General Inquiry">
                        👋 General Inquiry
                      </option>
                    </select>
                    {errors.subject && (
                      <p className="mt-1 text-xs font-mono text-rose-500">{errors.subject.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-[#A0A0A0] mb-2">
                      Message *
                    </label>
                    <textarea
                      rows={5}
                      placeholder="Share details about the opportunity, engineering project, or timeline..."
                      {...register('message')}
                      className={`w-full px-4 py-3 text-sm rounded-xl bg-slate-50 dark:bg-[#080808]/90 border text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-neutral-600 focus:outline-none transition-colors resize-none ${
                        errors.message
                          ? 'border-rose-500'
                          : 'border-slate-200 dark:border-[#292929] focus:border-[#F59E0B]'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs font-mono text-rose-500">{errors.message.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-black font-bold text-sm tracking-wide shadow-amber-glow transition-all disabled:opacity-50 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={17} className="animate-spin" />
                        <span>Sending Message...</span>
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

          {/* RIGHT: Direct Channels, Copy Actions, WhatsApp, Social Row & Resume Card */}
          <div className="lg:col-span-5 space-y-5">
            
            {/* Availability Badge */}
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>Open to Internship &amp; Full-time Roles</span>
            </div>

            {/* Email Card with Copy Button */}
            <div className="p-4 rounded-xl bg-white dark:bg-[#111111] border border-slate-200 dark:border-[#292929] flex items-center justify-between gap-3">
              <div className="flex items-center space-x-3.5 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-[#F59E0B]/10 text-[#F59E0B] flex items-center justify-center shrink-0">
                  <Mail size={18} />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-mono uppercase text-slate-500 dark:text-[#A0A0A0]">
                    Email
                  </p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-sm font-semibold text-slate-900 dark:text-white hover:text-[#F59E0B] truncate block"
                  >
                    {profile.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(profile.email, 'email')}
                className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-[#080808] border border-slate-200 dark:border-[#292929] hover:border-[#F59E0B] text-xs font-mono text-slate-600 dark:text-[#A0A0A0] hover:text-[#F59E0B] flex items-center space-x-1 shrink-0 cursor-pointer transition-colors"
              >
                {copiedField === 'email' ? (
                  <>
                    <Check size={12} className="text-emerald-500" />
                    <span className="text-emerald-500">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={12} />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Phone Card with Copy Button */}
            <div className="p-4 rounded-xl bg-white dark:bg-[#111111] border border-slate-200 dark:border-[#292929] flex items-center justify-between gap-3">
              <div className="flex items-center space-x-3.5 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-[#F59E0B]/10 text-[#F59E0B] flex items-center justify-center shrink-0">
                  <Phone size={18} />
                </div>
                <div>
                  <p className="text-[10px] font-mono uppercase text-slate-500 dark:text-[#A0A0A0]">
                    Phone
                  </p>
                  <a
                    href={`tel:${profile.phone}`}
                    className="text-sm font-semibold text-slate-900 dark:text-white hover:text-[#F59E0B]"
                  >
                    {profile.phone}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(profile.phone, 'phone')}
                className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-[#080808] border border-slate-200 dark:border-[#292929] hover:border-[#F59E0B] text-xs font-mono text-slate-600 dark:text-[#A0A0A0] hover:text-[#F59E0B] flex items-center space-x-1 shrink-0 cursor-pointer transition-colors"
              >
                {copiedField === 'phone' ? (
                  <>
                    <Check size={12} className="text-emerald-500" />
                    <span className="text-emerald-500">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={12} />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Location Card */}
            <div className="p-4 rounded-xl bg-white dark:bg-[#111111] border border-slate-200 dark:border-[#292929] flex items-center space-x-3.5">
              <div className="w-10 h-10 rounded-lg bg-[#F59E0B]/10 text-[#F59E0B] flex items-center justify-center shrink-0">
                <MapPin size={18} />
              </div>
              <div>
                <p className="text-[10px] font-mono uppercase text-slate-500 dark:text-[#A0A0A0]">
                  Location
                </p>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  {profile.location}
                </p>
              </div>
            </div>

            {/* Prominent Green Chat on WhatsApp Button */}
            <a
              href={`https://wa.me/${cleanPhoneForWhatsApp}`}
              target="_blank"
              rel="noreferrer"
              className="w-full inline-flex items-center justify-center space-x-2 px-5 py-3 rounded-xl bg-[#22c55e] hover:bg-[#16a34a] text-black font-bold text-sm transition-colors shadow-lg"
            >
              <MessageCircle size={18} />
              <span>Chat on WhatsApp</span>
            </a>

            {/* 3-Button Row: LinkedIn, GitHub, LeetCode */}
            <div className="grid grid-cols-3 gap-2.5">
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center space-x-1.5 py-2.5 rounded-xl bg-white dark:bg-[#111111] border border-slate-200 dark:border-[#292929] hover:border-[#F59E0B] text-xs font-semibold text-slate-700 dark:text-white hover:text-[#F59E0B] transition-colors"
              >
                <Linkedin size={14} />
                <span>LinkedIn</span>
              </a>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center space-x-1.5 py-2.5 rounded-xl bg-white dark:bg-[#111111] border border-slate-200 dark:border-[#292929] hover:border-[#F59E0B] text-xs font-semibold text-slate-700 dark:text-white hover:text-[#F59E0B] transition-colors"
              >
                <Github size={14} />
                <span>GitHub</span>
              </a>
              <a
                href={profile.leetcodeUrl || 'https://leetcode.com/u/macha_ruchith/'}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center space-x-1.5 py-2.5 rounded-xl bg-white dark:bg-[#111111] border border-slate-200 dark:border-[#292929] hover:border-[#F59E0B] text-xs font-semibold text-slate-700 dark:text-white hover:text-[#F59E0B] transition-colors"
              >
                <Code size={14} />
                <span>LeetCode</span>
              </a>
            </div>

            {/* Amber-Bordered Download Resume PDF Card */}
            <div className="p-5 rounded-xl bg-gradient-to-br from-[#F59E0B]/10 via-white dark:via-[#111111] to-slate-50 dark:to-[#080808] border border-[#F59E0B]/40 flex items-center justify-between gap-3">
              <div>
                <p className="font-display text-lg uppercase tracking-wide text-slate-900 dark:text-white">
                  Download Resume
                </p>
                <p className="text-xs font-mono text-slate-500 dark:text-[#A0A0A0]">
                  Updated Nov 2026 &bull; Software Engineer
                </p>
              </div>
              <div className="flex items-center space-x-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setShowResumeModal(true)}
                  title="Preview Resume"
                  className="p-2.5 rounded-lg bg-white dark:bg-[#080808] border border-slate-200 dark:border-[#292929] hover:border-[#F59E0B] text-slate-700 dark:text-white hover:text-[#F59E0B] cursor-pointer transition-colors"
                >
                  <Eye size={16} />
                </button>
                <a
                  href={profile.resumeUrl || '/assets/Ruchith_Macha_Resume.pdf'}
                  download="Ruchith_Macha_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1.5 px-4 py-2.5 rounded-lg bg-[#F59E0B] hover:bg-[#D97706] text-black font-bold text-xs transition-colors"
                >
                  <FileDown size={15} />
                  <span>PDF</span>
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Resume Preview Modal */}
      {showResumeModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-fade-in"
          onClick={() => setShowResumeModal(false)}
        >
          <div
            className="relative w-full max-w-4xl h-[85vh] bg-[#111111] rounded-2xl overflow-hidden border border-[#F59E0B]/40 shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-4 bg-[#080808] border-b border-[#292929]">
              <span className="font-mono text-xs text-slate-300">Ruchith_Macha_Resume.pdf</span>
              <button
                onClick={() => setShowResumeModal(false)}
                className="p-1.5 rounded-lg bg-[#111111] border border-[#292929] text-slate-400 hover:text-white cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>
            <iframe
              src={profile.resumeUrl || '/assets/Ruchith_Macha_Resume.pdf'}
              title="Resume Preview"
              className="w-full flex-1 bg-neutral-950"
            />
          </div>
        </div>
      )}
    </section>
  );
};
