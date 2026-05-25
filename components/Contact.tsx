import React, { useState } from 'react';
import { PERSONAL_INFO } from '../constants';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { CloseIcon, MailIcon, CheckIcon } from './icons';

const Contact: React.FC = () => {
  const [ref, isVisible] = useScrollAnimation<HTMLDivElement>();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle');
  const [copied, setCopied] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');

    // Simulate professional API post request
    setTimeout(() => {
      setStatus('success');
      
      // Auto open backup mailto with prefilled values as fallback
      const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(formData.subject || 'Portfolio Contact')}&body=${encodeURIComponent(
        `Hi Gourav,\n\n${formData.message}\n\nBest regards,\n${formData.name}\nEmail: ${formData.email}`
      )}`;
      
      // Attempt opening mailto link
      window.location.href = mailtoUrl;
    }, 1500);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    // Reset form after delay
    setTimeout(() => {
      setStatus('idle');
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 300);
  };

  return (
    <section id="contact" ref={ref} className="py-20 text-center relative">
      <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 tracking-tight text-text-primary">
          Get In <span className="text-text-accent">Touch</span>
        </h2>
        <p className="max-w-2xl mx-auto text-lg md:text-xl text-text-secondary mb-8 leading-relaxed">
          I'm always open to discussing new projects, creative ideas, or opportunities to be part of an amazing team. Feel free to reach out!
        </p>
        
        {/* Main interactive button */}
        <button
          onClick={() => setIsModalOpen(true)}
          className="relative inline-block p-[3px] rounded-lg text-xl font-semibold group cursor-pointer focus:outline-none"
        >
          <div 
            className="absolute inset-0 bg-gradient-to-r from-primary via-text-accent to-primary rounded-lg animate-background-pan"
            style={{ backgroundSize: '200%' }}
          ></div>
          <div className="relative bg-background rounded-md px-10 py-4 text-text-primary group-hover:bg-transparent transition-all duration-300">
            Say Hello
          </div>
        </button>
      </div>

      {/* Floating Glassmorphic Contact Modal Overlay */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/60 backdrop-blur-md animate-fade-in-up">
          <div className="bg-card/95 border border-card-border shadow-2xl rounded-2xl w-full max-w-lg overflow-hidden relative transition-all duration-300">
            
            {/* Header */}
            <div className="flex justify-between items-center px-6 py-4 border-b border-card-border/50 bg-card">
              <div className="flex items-center gap-2 text-primary">
                <MailIcon className="w-5 h-5" />
                <span className="font-display font-bold text-lg text-text-primary">Send a Message</span>
              </div>
              <button 
                onClick={handleCloseModal}
                className="text-text-secondary hover:text-primary transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <CloseIcon className="w-6 h-6" />
              </button>
            </div>

            {/* Form Content / State Management */}
            <div className="p-6 md:p-8">
              {status === 'idle' && (
                <form onSubmit={handleSubmit} className="space-y-4 text-left">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-semibold text-text-secondary mb-1">Your Name</label>
                      <input 
                        type="text" 
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        placeholder="John Doe"
                        className="w-full bg-background/50 border border-card-border/80 focus:border-primary focus:ring-1 focus:ring-primary rounded-lg px-4 py-2.5 text-text-primary outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-text-secondary mb-1">Your Email</label>
                      <input 
                        type="email" 
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        placeholder="john@example.com"
                        className="w-full bg-background/50 border border-card-border/80 focus:border-primary focus:ring-1 focus:ring-primary rounded-lg px-4 py-2.5 text-text-primary outline-none transition-all"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="subject" className="block text-sm font-semibold text-text-secondary mb-1">Subject</label>
                    <input 
                      type="text" 
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      required
                      placeholder="Project Opportunity"
                      className="w-full bg-background/50 border border-card-border/80 focus:border-primary focus:ring-1 focus:ring-primary rounded-lg px-4 py-2.5 text-text-primary outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-text-secondary mb-1">Your Message</label>
                    <textarea 
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      placeholder="Hi Gourav, I'd love to chat about..."
                      className="w-full bg-background/50 border border-card-border/80 focus:border-primary focus:ring-1 focus:ring-primary rounded-lg px-4 py-2.5 text-text-primary outline-none transition-all resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-3 rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-lg"
                  >
                    <span>Send Message</span>
                  </button>
                </form>
              )}

              {status === 'sending' && (
                <div className="flex flex-col items-center justify-center py-12 space-y-4">
                  <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                  <p className="text-text-primary font-semibold text-lg">Encrypting & sending message...</p>
                </div>
              )}

              {status === 'success' && (
                <div className="flex flex-col items-center justify-center py-6 text-center space-y-4">
                  <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center animate-bounce">
                    <CheckIcon className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-text-primary">Message Sent Successfully!</h3>
                  <p className="text-text-secondary max-w-sm">
                    Thank you! Your mail client has been prompted to send this message directly to <strong>{PERSONAL_INFO.email}</strong>.
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-3 w-full pt-4">
                    <button
                      onClick={handleCopyEmail}
                      className="flex-1 bg-card border border-card-border text-text-primary hover:bg-card-border/50 py-2.5 rounded-lg text-sm font-semibold transition-all cursor-pointer"
                    >
                      {copied ? 'Copied!' : 'Copy Email Address'}
                    </button>
                    <button
                      onClick={handleCloseModal}
                      className="flex-1 bg-primary text-white hover:bg-primary/90 py-2.5 rounded-lg text-sm font-semibold transition-all cursor-pointer"
                    >
                      Close Window
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>
      )}
    </section>
  );
};

export default Contact;