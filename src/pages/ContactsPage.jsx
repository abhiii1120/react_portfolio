import { useState } from "react";
import Navbar from "../components/Navbar";
import SocialIcons from "../components/SocialIcons";
import AnimatedButton from "../components/AnimatedButton";

export default function ContactsPage() {
  const [formData, setFormData] = useState({
    name: "",
    designation: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = () => {
    setSubmitted(true);
    setFormData({
      name: "",
      designation: "",
      email: "",
      message: "",
    });
  };

  return (
    <section className="reach-out">
      <Navbar />
      <div className="main-section">
        <div className="first-container">Reach Out</div>
        <div className="second-container">
          <div className="form-container">
            <div className="header">
              Tell me about your idea. <span>I&apos;ll take it from there.</span>
            </div>
            <input
              type="text"
              name="name"
              id="name"
              autoComplete="off"
              placeholder="Your name"
              value={formData.name}
              onChange={handleChange}
            />
            <input
              type="text"
              name="designation"
              id="designation"
              autoComplete="off"
              placeholder="Job title"
              value={formData.designation}
              onChange={handleChange}
            />
            <input
              type="text"
              name="email"
              id="email"
              placeholder="Email"
              autoComplete="off"
              value={formData.email}
              onChange={handleChange}
            />
            <textarea
              placeholder="Message"
              name="message"
              autoComplete="off"
              id="message"
              value={formData.message}
              onChange={handleChange}
            ></textarea>
            <AnimatedButton
              label={submitted ? "Message Sent" : "Send Message"}
              onClick={handleSubmit}
            />
          </div>
          <div className="secondary-content">
            <div className="contacts-container">
              <div className="mail">
                Mail: <span>abhinaymhatre1234@gmail.com</span>
              </div>
              <div className="phone">
                Phone: <span>+91 7738281080</span>
              </div>
            </div>
            <SocialIcons />
          </div>
        </div>
      </div>
    </section>
  );
}
