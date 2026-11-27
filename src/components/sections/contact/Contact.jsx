import { motion } from "framer-motion";
import { FaWhatsapp, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
import { WHATSAPP_URL, PHONE_LINK, PHONE_DISPLAY } from "../../../utils/contact";
import ContactForm from "./ContactForm";

const Contact = () => {
  return (
    <section id="contact" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-header"
        >
          <span className="badge">Contact</span>
          <h2 className="heading-lg">Get in <span className="gradient-text">Touch</span></h2>
          <p className="text-lg text-muted">We'd love to hear from you. Reach out anytime.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Left Column – Contact Form */}
          <div className="lg:order-1">
            <ContactForm />
          </div>

          {/* Right Column – Contact Cards + Map */}
          <div className="lg:order-2 flex flex-col gap-6">
            {/* Contact Cards */}
            <div className="space-y-4">
              <div className="glass p-5 rounded-3xl flex items-center gap-4 hover:shadow-pink transition">
                <FaWhatsapp className="text-2xl text-green-400" />
                <div>
                  <p className="text-xs text-muted">WhatsApp</p>
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="text-white font-bold hover:text-primary transition text-sm">
                    {PHONE_DISPLAY}
                  </a>
                </div>
              </div>
              <div className="glass p-5 rounded-3xl flex items-center gap-4 hover:shadow-pink transition">
                <FaEnvelope className="text-2xl text-primary" />
                <div>
                  <p className="text-xs text-muted">Email</p>
                  <a href="mailto:hr@connect2future.com" className="text-white font-bold hover:text-primary transition text-sm">hr@connect2future.com</a>
                </div>
              </div>
              <div className="glass p-5 rounded-3xl flex items-center gap-4 hover:shadow-pink transition">
                <FaPhoneAlt className="text-2xl text-cyan-400" />
                <div>
                  <p className="text-xs text-muted">Call</p>
                  <a href={PHONE_LINK} className="text-white font-bold hover:text-primary transition text-sm">{PHONE_DISPLAY}</a>
                </div>
              </div>
              <div className="glass p-5 rounded-3xl flex items-start gap-4 hover:shadow-pink transition">
                <FaMapMarkerAlt className="text-2xl text-pink-400 mt-1 shrink-0" />
                <div>
                  <p className="text-xs text-muted">Location</p>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=12.3152596,76.603467"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white font-bold hover:text-primary transition text-sm"
                  >
                    CONNECT2FUTURE, 2B, Second Floor, Sunsheer Apartments #80, Garudhachar Layout C Block, Next to Heritage Club North Gate, Vijayanagar 3rd Stage, Mysuru – 570030, Karnataka, India.
                  </a>
                </div>
              </div>
            </div>

            {/* Google Map – updated with new location */}
            <div className="glass p-2 rounded-3xl overflow-hidden h-[220px] md:h-[260px]">
              <iframe
                title="Connect2Space Location"
                src="https://maps.google.com/maps?q=12.3152596,76.603467&hl=en&z=17&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, borderRadius: '20px' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                className="rounded-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;