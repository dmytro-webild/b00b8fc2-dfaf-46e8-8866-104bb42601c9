import React, { useState } from "react";
import { MessageCircle, Phone, MapPin, Calendar, Users, HeartHandshake, User, CheckCircle2, Mail } from "lucide-react";

export default function BookingEnquiryForm() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    eventDate: "",
    eventType: "Wedding",
    guestCount: "1000-1200",
    preferredFloor: "Ground Floor",
    notes: "",
  });

  const whatsappUrl = "https://wa.me/918420466636?text=Hello%20Shamim%20Palace%20Banquet%2C%20I%20would%20like%20to%20enquire%20about%20booking%20the%20venue.";
  const mapsUrl = "https://www.google.com/maps/search/?api=1&query=Shamim+Palace";
  const phoneUrl = "tel:+918420466636";

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleWhatsAppSubmit = () => {
    const text = `Hello Shamim Palace Banquet, I would like to enquire about a booking:%0A%0A- Name: ${encodeURIComponent(
      formData.name || "Guest"
    )}%0A- Phone: ${encodeURIComponent(formData.phone || "Not provided")}%0A- Event Date: ${encodeURIComponent(
      formData.eventDate || "TBD"
    )}%0A- Event Type: ${encodeURIComponent(formData.eventType)}%0A- Guest Count: ${encodeURIComponent(
      formData.guestCount
    )}%0A- Preferred Floor: ${encodeURIComponent(
      formData.preferredFloor
    )}%0A- Special Notes: ${encodeURIComponent(formData.notes || "None")}`;
    window.open(`https://wa.me/918420466636?text=${text}`, "_blank");
  };

  return (
    <div id="enquiry" className="w-full py-16 md:py-24 bg-card text-card-foreground border-y border-border">
      <div className="mx-auto w-[var(--container)] max-w-5xl">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-secondary/40 bg-background text-secondary text-xs uppercase tracking-widest mb-4 font-semibold">
            <HeartHandshake className="w-3.5 h-3.5" />
            <span>Reservations &amp; Enquiries</span>
          </div>
          <h2 className="text-[length:var(--text-h2)] font-[family-name:var(--font-heading)] leading-[1.1] mb-3">
            Plan Your Grand Celebration
          </h2>
          <p className="text-muted-foreground text-[length:var(--text-body-lg)] max-w-2xl mx-auto">
            Fill out the form below to check availability for your event date at Shamim Palace Banquet. Our team will get in touch with you promptly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Booking Form */}
          <div className="lg:col-span-7 bg-background p-6 md:p-8 rounded-2xl border border-border shadow-sm">
            {submitted ? (
              <div className="text-center py-8 space-y-4">
                <div className="w-16 h-16 bg-accent/20 text-accent rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-[family-name:var(--font-heading)]">Enquiry Submitted!</h3>
                <p className="text-muted-foreground text-sm max-w-md mx-auto">
                  Thank you, <strong className="text-foreground">{formData.name || "valued guest"}</strong>. Your enquiry for {formData.eventType} on {formData.eventDate || "your requested date"} has been received.
                </p>
                <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
                  <button
                    onClick={handleWhatsAppSubmit}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#25D366] text-white rounded-full text-xs font-semibold uppercase tracking-wider hover:opacity-90 transition-opacity"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send via WhatsApp Instant</span>
                  </button>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-3 border border-border rounded-full text-xs font-semibold uppercase tracking-wider hover:bg-card"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-foreground/80 mb-1.5">
                    Customer Name *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-card/50 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:bg-background transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-semibold text-foreground/80 mb-1.5">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 84204 66636"
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-card/50 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:bg-background transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider font-semibold text-foreground/80 mb-1.5">
                      Event Date *
                    </label>
                    <div className="relative">
                      <Calendar className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                      <input
                        type="date"
                        name="eventDate"
                        required
                        value={formData.eventDate}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-card/50 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:bg-background transition-colors"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-semibold text-foreground/80 mb-1.5">
                      Event Type *
                    </label>
                    <select
                      name="eventType"
                      value={formData.eventType}
                      onChange={handleChange}
                      className="w-full px-3 py-3 rounded-xl border border-border bg-card/50 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:bg-background transition-colors"
                    >
                      <option value="Wedding">Wedding</option>
                      <option value="Reception">Reception</option>
                      <option value="Engagement">Engagement</option>
                      <option value="Birthday">Birthday</option>
                      <option value="Anniversary">Anniversary</option>
                      <option value="Family Celebration">Family Celebration</option>
                      <option value="Corporate Event">Corporate Event</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider font-semibold text-foreground/80 mb-1.5">
                      Guest Count *
                    </label>
                    <div className="relative">
                      <Users className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                      <select
                        name="guestCount"
                        value={formData.guestCount}
                        onChange={handleChange}
                        className="w-full pl-10 pr-3 py-3 rounded-xl border border-border bg-card/50 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:bg-background transition-colors"
                      >
                        <option value="100-300">100 – 300 Guests</option>
                        <option value="300-500">300 – 500 Guests</option>
                        <option value="500-800">500 – 800 Guests</option>
                        <option value="800-1000">800 – 1,000 Guests</option>
                        <option value="1000-1200">1,000 – 1,200 Guests</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider font-semibold text-foreground/80 mb-1.5">
                      Preferred Floor *
                    </label>
                    <select
                      name="preferredFloor"
                      value={formData.preferredFloor}
                      onChange={handleChange}
                      className="w-full px-3 py-3 rounded-xl border border-border bg-card/50 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:bg-background transition-colors"
                    >
                      <option value="Ground Floor">Ground Floor (Dining Hall &amp; Food Court)</option>
                      <option value="1st Floor AC">1st Floor (Fully AC Banquet Hall)</option>
                      <option value="2nd Floor AC">2nd Floor (Fully AC Banquet Hall)</option>
                      <option value="Open Air Lawn">Open Air Lawn Zone</option>
                      <option value="Entire Palace">Entire Palace (All Floors &amp; Lawn)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-foreground/80 mb-1.5">
                    Special Requests / Notes (Optional)
                  </label>
                  <textarea
                    name="notes"
                    rows={3}
                    value={formData.notes}
                    onChange={handleChange}
                    placeholder="Tell us about your preferences, catering, decor requirements..."
                    className="w-full px-4 py-3 rounded-xl border border-border bg-card/50 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:bg-background transition-colors resize-none"
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    type="submit"
                    className="flex-1 py-3.5 px-6 bg-foreground text-background rounded-xl font-semibold text-xs uppercase tracking-wider hover:opacity-90 transition-opacity shadow-md text-center"
                  >
                    Submit Booking Enquiry
                  </button>
                  <button
                    type="button"
                    onClick={handleWhatsAppSubmit}
                    className="py-3.5 px-6 bg-[#25D366] text-white rounded-xl font-semibold text-xs uppercase tracking-wider hover:bg-[#20ba5a] transition-colors flex items-center justify-center gap-2 shadow-md"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp Direct</span>
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Contact Details & Quick Links Card */}
          <div className="lg:col-span-5 bg-background p-6 md:p-8 rounded-2xl border border-border shadow-sm flex flex-col justify-between space-y-6">
            <div>
              <h3 className="text-xl font-[family-name:var(--font-heading)] mb-4">Direct Contact &amp; Location</h3>
              <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                We welcome you to visit Shamim Palace Banquet to inspect our spacious halls, food court, and decor setups.
              </p>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-accent/15 text-accent flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="block text-xs uppercase tracking-wider text-muted-foreground">Address</strong>
                    <p className="font-medium text-foreground leading-snug">
                      22 Hossain Shah Road, Mominpore, Khidderpore, Kolkata 700023, West Bengal, India
                    </p>
                    <p className="text-xs text-secondary font-medium mt-0.5">Owner: Md Shamim Aktar</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-accent/15 text-accent flex items-center justify-center shrink-0 mt-0.5">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="block text-xs uppercase tracking-wider text-muted-foreground">Call Us Directly</strong>
                    <a href={phoneUrl} className="font-medium text-foreground hover:text-accent transition-colors">
                      +91 84204 66636
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-accent/15 text-accent flex items-center justify-center shrink-0 mt-0.5">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="block text-xs uppercase tracking-wider text-muted-foreground">Email Enquiry</strong>
                    <a href="mailto:shamimpalace22@gmail.com" className="font-medium text-foreground hover:text-accent transition-colors">
                      shamimpalace22@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#25D366]/15 text-[#25D366] flex items-center justify-center shrink-0 mt-0.5">
                    <MessageCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="block text-xs uppercase tracking-wider text-muted-foreground">WhatsApp Enquiry</strong>
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="font-medium text-foreground hover:text-[#25D366] transition-colors">
                      Chat on WhatsApp (+91 84204 66636)
                    </a>
                  </div>
                </div>
              </div>

              {/* Embedded Google Maps Location */}
              <div className="mt-6 rounded-xl overflow-hidden border border-border shadow-inner h-44 w-full">
                <iframe
                  title="Shamim Palace Location"
                  src="https://maps.google.com/maps?q=Shamim+Palace&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Quick action buttons container */}
            <div className="pt-6 border-t border-border space-y-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 bg-[#25D366] text-white rounded-xl text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-[#20ba5a] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Enquiry</span>
              </a>

              <a
                href={phoneUrl}
                className="w-full py-3 px-4 bg-foreground text-background rounded-xl text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
              >
                <Phone className="w-4 h-4" />
                <span>Call Now (+91 84204 66636)</span>
              </a>

              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 bg-card border border-border text-foreground rounded-xl text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-background transition-colors"
              >
                <MapPin className="w-4 h-4 text-accent" />
                <span>Google Maps Directions</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
