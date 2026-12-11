"use client";

import Link from 'next/link';
import { useState, useEffect } from 'react';


import CaptchaValue from '@/app/components/CaptchaValue';
import AutoBreadcrumb from "@/app/components/AutoBreadcrumb";
export default function Career() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  
  const [status, setStatus] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [captchaVerified, setCaptchaVerified] = useState(false);
  const [resetCaptcha, setResetCaptcha] = useState(0);

  

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    const form = e.target as HTMLFormElement;
    if (!captchaVerified) { alert('Please verify that you are not a robot.'); setStatus(''); return; }
    const formData = new FormData(form);

    const cv = formData.get('file');
    if (cv instanceof File && cv.size > 4 * 1024 * 1024) {
      setStatus('error');
      setErrorMessage('Your CV is larger than 4MB. Please upload a smaller PDF/DOC file.');
      return;
    }
    setErrorMessage('');

    try {
      const response = await fetch('/api/apply', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json().catch(() => ({}));
      if (response.ok) {
        setStatus('success');
        setErrorMessage('');
        form.reset();
        setCaptchaVerified(false);
        setResetCaptcha(c => c + 1);
      } else {
        setStatus('error');
        setErrorMessage(data.error || 'Failed to submit application. Please try again or email us directly.');
      }
    } catch (error) {
      console.error('Submission error:', error);
      setStatus('error');
      setErrorMessage('Network error. Please check your connection and try again.');
    }
  };


  return (
    <div style={{ paddingTop: "0px", minHeight: "100vh", backgroundColor: "var(--bg-light)" }}>
      {/* Page Header */}
            {/* Hero Section - Standard page-header with diagonal slant + full image on right */}
      <section className="page-header" style={{
        backgroundImage: "url('/images/about/blueprint-blue-bg-wide.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        minHeight: isMobile ? "350px" : "520px",
      }}>
        <div className="container">
          <AutoBreadcrumb />
          <h1 style={{
            fontFamily: "var(--font-heading)",
            fontSize: isMobile ? "2.4rem" : "clamp(2.5rem, 7vw, 5rem)",
            margin: "0 0 14px", fontWeight: 800,
            lineHeight: 1.05, color: "white",
            textShadow: "0 4px 20px rgba(0,0,0,0.6)",
          }}>
            Build Your <span style={{ color: "var(--primary-red)" }}>Career</span>
          </h1>
        </div>
      </section>

      {/* Careers Content */}
      <section style={{ padding: "60px 20px 60px", background: "var(--bg-light)" }}>
        <div className="container">
          <div style={{ textAlign: "left", marginBottom: "50px", maxWidth: "100%" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "15px", marginBottom: "15px" }}>
              <div style={{ width: "40px", height: "2px", background: "var(--primary-red)" }}></div>
              <h4 style={{ color: "var(--primary-red)", fontWeight: 700, letterSpacing: "3px", textTransform: "uppercase", margin: 0, fontSize: "0.9rem" }}>CAREERS</h4>
            </div>
            <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(2.2rem, 6vw, 3.2rem)", color: "var(--text-dark)", marginBottom: "20px", fontWeight: 800, lineHeight: 1.1 }}>
              Build Your Future With <span className="text-gradient" style={{ fontWeight: 300 }}>Us</span>
            </h2>
          </div>

          <div className="career-grid">
            {/* Current Openings */}
            <div>
              <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "1.8rem", marginBottom: "30px", borderBottom: "2px solid var(--primary-red)", paddingBottom: "10px", display: "inline-block", color: "var(--text-dark)" }}>Current Openings</h3>

              <div className="career-job-card">
                <div className="career-job-header">
                  <h4 style={{ fontSize: "1.3rem", color: "var(--primary-red)", fontFamily: "var(--font-heading)", margin: 0 }}>Administrative Officer</h4>
                  <span style={{ background: "rgba(229,57,53,0.1)", color: "var(--primary-red)", padding: "5px 12px", borderRadius: "15px", fontSize: "0.8rem", fontWeight: 600 }}>Full-time</span>
                </div>
                <p style={{ color: "var(--text-light)", fontSize: "0.95rem", marginBottom: "12px", display: "flex", alignItems: "center", gap: "5px" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path><circle cx="12" cy="10" r="3"></circle></svg> Project Sites / Island-wide
                </p>
                <p style={{ color: "var(--text-light)", fontSize: "0.95rem", lineHeight: 1.6, margin: 0 }}>Manage day-to-day site and project administration, documentation, coordination, and operational records with strong organizational and computer skills.</p>
              </div>

              <div className="career-job-card">
                <div className="career-job-header">
                  <h4 style={{ fontSize: "1.3rem", color: "var(--primary-red)", fontFamily: "var(--font-heading)", margin: 0 }}>Draughtsman</h4>
                  <span style={{ background: "rgba(229,57,53,0.1)", color: "var(--primary-red)", padding: "5px 12px", borderRadius: "15px", fontSize: "0.8rem", fontWeight: 600 }}>Full-time</span>
                </div>
                <p style={{ color: "var(--text-light)", fontSize: "0.95rem", marginBottom: "12px", display: "flex", alignItems: "center", gap: "5px" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path><circle cx="12" cy="10" r="3"></circle></svg> Project Sites / Island-wide
                </p>
                <p style={{ color: "var(--text-light)", fontSize: "0.95rem", lineHeight: 1.6, margin: 0 }}>Prepare accurate civil engineering drawings, CAD layouts, and structural plans for road, bridge, and infrastructure projects.</p>
              </div>

              <div className="career-job-card">
                <div className="career-job-header">
                  <h4 style={{ fontSize: "1.3rem", color: "var(--primary-red)", fontFamily: "var(--font-heading)", margin: 0 }}>Heavy Machinery Operator</h4>
                  <span style={{ background: "rgba(229,57,53,0.1)", color: "var(--primary-red)", padding: "5px 12px", borderRadius: "15px", fontSize: "0.8rem", fontWeight: 600 }}>Contract</span>
                </div>
                <p style={{ color: "var(--text-light)", fontSize: "0.95rem", marginBottom: "12px", display: "flex", alignItems: "center", gap: "5px" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path><circle cx="12" cy="10" r="3"></circle></svg> Island-wide
                </p>
                <p style={{ color: "var(--text-light)", fontSize: "0.95rem", lineHeight: 1.6, margin: 0 }}>Valid heavy vehicle license with a minimum of 5 years of experience operating Excavators or Motor Graders.</p>
              </div>
            </div>

            {/* Application Form */}
            <div>
              <div className="career-form-card">
                <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "1.6rem", marginBottom: "25px", color: "var(--text-dark)" }}>Submit Your Application</h3>
                
                <form onSubmit={handleSubmit}>
                    {/* Honeypot for spam bots */}
                    <input type="text" name="honeypot" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />

                  {status === 'success' && (
                    <div style={{ padding: "15px", marginBottom: "20px", background: "rgba(16, 185, 129, 0.1)", color: "#10b981", borderRadius: "8px", border: "1px solid rgba(16, 185, 129, 0.2)" }}>
                      Your application has been submitted successfully! We will contact you soon.
                    </div>
                  )}
                  {status === 'error' && (
                    <div style={{ padding: "15px", marginBottom: "20px", background: "rgba(239, 68, 68, 0.1)", color: "#ef4444", borderRadius: "8px", border: "1px solid rgba(239, 68, 68, 0.2)" }}>
                      {errorMessage || 'Failed to submit application. Please try again or email us directly.'}
                    </div>
                  )}

                  <div style={{ marginBottom: "20px" }}>
                    <label style={{ display: "block", marginBottom: "8px", fontWeight: 500, color: "var(--text-dark)" }}>Full Name</label>
                    <input type="text" name="name" required style={{ width: "100%", padding: "12px", border: "1px solid var(--input-border)", borderRadius: "8px", background: "var(--input-bg)", color: "var(--text-dark)" }} />
                  </div>
                  <div className="career-form-grid">
                    <div>
                      <label style={{ display: "block", marginBottom: "8px", fontWeight: 500, color: "var(--text-dark)" }}>Email</label>
                      <input type="email" name="email" required style={{ width: "100%", padding: "12px", border: "1px solid var(--input-border)", borderRadius: "8px", background: "var(--input-bg)", color: "var(--text-dark)" }} />
                    </div>
                    <div>
                      <label style={{ display: "block", marginBottom: "8px", fontWeight: 500, color: "var(--text-dark)" }}>Phone Number</label>
                      <input type="tel" name="phone" required style={{ width: "100%", padding: "12px", border: "1px solid var(--input-border)", borderRadius: "8px", background: "var(--input-bg)", color: "var(--text-dark)" }} />
                    </div>
                  </div>
                  <div style={{ marginBottom: "20px" }}>
                    <label style={{ display: "block", marginBottom: "8px", fontWeight: 500, color: "var(--text-dark)" }}>Position Applied For</label>
                    <select name="position" required style={{ width: "100%", padding: "12px", border: "1px solid var(--input-border)", borderRadius: "8px", background: "var(--input-bg)", color: "var(--text-dark)" }}>
                      <option value="">Select a position...</option>
                      <option value="Administrative Officer">Administrative Officer</option>
                      <option value="Draughtsman">Draughtsman</option>
                      <option value="Heavy Machinery Operator">Heavy Machinery Operator</option>
                      <option value="Quantity Surveyor">Quantity Surveyor</option>
                      <option value="Other">Other / General Application</option>
                    </select>
                  </div>
                  <div style={{ marginBottom: "30px" }}>
                    <label style={{ display: "block", marginBottom: "8px", fontWeight: 500, color: "var(--text-dark)" }}>Upload CV / Resume (PDF, DOC, DOCX)</label>
                    <input type="file" name="file" accept=".pdf,.doc,.docx" required style={{ width: "100%", padding: "10px", border: "1px dashed var(--input-border)", borderRadius: "8px", background: "var(--input-bg)", color: "var(--text-dark)" }} />
                  </div>
                  <div style={{ marginBottom: "30px", display: "flex", justifyContent: "center" }}>
                    <CaptchaValue theme="light" onVerify={(v) => setCaptchaVerified(v)} resetTrigger={resetCaptcha} />
                  </div>
                  <button type="submit" disabled={status === 'loading'} className="btn btn-primary" style={{ width: "100%", opacity: status === 'loading' ? 0.7 : 1 }}>
                    {status === 'loading' ? 'Sending...' : 'Submit Application'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}


