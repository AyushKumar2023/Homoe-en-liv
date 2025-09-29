


import React, { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  const clinics = [
    {
      name: "VM Medicare Pharmacy - Janakpuri",
      image: "https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?q=80&w=1000&auto=format&fit=crop",
      address: "Shop No.11, DDA MARKET, A5B A5C, Block A 5B, Possangipur, Janakpuri, Delhi, 110058",
      phone: ["+91 83778 87733", "+91 (011) 123-4567"],
      email: ["info@vmmedicare.com", "support@vmmedicare.com"],
      hours: {
        weekdays: "Mon-Fri: 10:30 AM - 7:00 PM",
        saturday: "Sat: 10:30 AM - 5:00 PM",
        sunday: "Sun: Closed"
      }
    },
    {
      name: "VM Medicare - Nangal Raya",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?q=80&w=1000&auto=format&fit=crop",
      address: "103, Kirti Deep Building DDA Commercial Complex, Nangal Raya, New Delhi, Delhi 110046",
      phone: ["+91 (011) 456-7890"],
      email: ["contact@vmmedicare.com"],
      hours: {
        weekdays: "Mon-Fri: 10:00 AM - 7:00 PM",
        saturday: "Sat: 10:00 AM - 5:00 PM",
        sunday: "Sun: Closed"
      }
    },
    {
      name: "VM Medicare Wellness Center",
      image: "https://images.unsplash.com/photo-1519494140681-8b17d830a3e9?q=80&w=1000&auto=format&fit=crop",
      address: "456, Health Plaza, Sector 12, Dwarka, New Delhi, Delhi 110075",
      phone: ["+91 (011) 333-4444"],
      email: ["wellness@vmmedicare.com"],
      hours: {
        weekdays: "Mon-Fri: 9:00 AM - 6:00 PM",
        saturday: "Sat: 9:00 AM - 4:00 PM",
        sunday: "Sun: Closed"
      }
    }
  ];

  const faqs = [
    {
      question: "How do I choose the right homeopathic remedy?",
      answer:
        "We recommend consulting with one of our certified homeopathic practitioners who can assess your individual symptoms and constitution to recommend the most appropriate remedy.",
    },
    {
      question: "Are your products safe for children?",
      answer:
        "Yes, homeopathic remedies are generally safe for all ages, including infants and children. However, we always recommend consulting with a healthcare professional before starting any new treatment.",
    },
    {
      question: "How long does delivery take?",
      answer:
        "We offer free delivery on orders over ₹500. Standard delivery takes 2-4 business days within Delhi NCR, and express delivery takes 1-2 business days.",
    },
    {
      question: "Do you have all three locations open every day?",
      answer:
        "All our locations (Janakpuri, Nangal Raya, and Dwarka) are open Monday through Saturday with varying hours. We are closed on Sundays. Please check individual location timings before visiting.",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section
        className="relative h-[220px] md:h-[300px] flex items-center justify-center text-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1655892813573-a63fb0e084e4?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0  bg-opacity-40"></div>
        <div className="relative z-10 text-white px-4 drop-shadow-lg">
          <h1 className="text-2xl md:text-3xl font-bold mb-2">Get in Touch</h1>
          <p className="text-sm md:text-base">
            Visit us at our three Delhi locations for natural wellness solutions
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        {/* Centered Contact Form */}
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
              Send us a Message
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#8B1538] focus:ring-2 focus:ring-[#8B1538]/30"
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#8B1538] focus:ring-2 focus:ring-[#8B1538]/30"
                    placeholder="Your phone number"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#8B1538] focus:ring-2 focus:ring-[#8B1538]/30"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Subject
                </label>
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#8B1538] focus:ring-2 focus:ring-[#8B1538]/30"
                >
                  <option value="">Select a subject</option>
                  <option value="general">General Inquiry</option>
                  <option value="order">Order Support</option>
                  <option value="consultation">Consultation Booking</option>
                  <option value="product">Product Information</option>
                  <option value="delivery">Delivery & Pickup</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#8B1538] focus:ring-2 focus:ring-[#8B1538]/30"
                  placeholder="Tell us how we can help you..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#8B1538] text-white py-4 px-6 rounded-lg font-semibold hover:bg-[#6d0f2c] transition-colors flex items-center justify-center space-x-2"
              >
                <Send className="w-5 h-5" />
                <span>Send Message</span>
              </button>
            </form>
          </div>
        </div>

        {/* Clinic Locations */}
        <section className="mt-16">
          {/* Outer card */}
          <div className="bg-white rounded-3xl shadow-xl p-8 max-w-6xl mx-auto">
            {/* Featured Clinic */}
            <div className="flex flex-col md:flex-row items-start gap-8 mb-8">
              {/* Left image */}
              <div className="w-full md:w-80 flex-shrink-0">
                <img
                  src="https://images.unsplash.com/photo-1631248055158-edec7a3c072b?q=80&w=861&auto=format&fit=crop"
                  alt="Homoeo-en-live Homoeopathic Clinic"
                  className="w-full h-80 object-cover rounded-2xl shadow-sm"
                />
              </div>

              {/* Right details */}
              <div className="flex-1">
                <h2 
                  className="text-4xl font-extrabold mb-4" 
                  style={{ color: "#8B1538" }}
                >
                  Homoeo-en-live Homoeopathic Clinic
                </h2>

                <a
                  href="https://www.google.com/maps/search/?api=1&query=DDA+MARKET+Shop+no.+11+A5B+A5C+Janakpuri+New+Delhi+Delhi+110058"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-blue-600 hover:underline mb-6"
                >
                  <MapPin className="w-5 h-5" />
                  View on Google Maps
                </a>

                <div className="mt-2 space-y-4 text-lg">
                  {/* Phones */}
                  <div className="flex items-center gap-4">
                    <Phone className="w-6 h-6 text-gray-600" />
                    <div className="flex flex-wrap gap-6 items-center">
                      <a href="tel:09717478833" className="text-gray-800 font-medium hover:underline">
                        097174 78833
                      </a>
                      <a href="tel:+918377887733" className="text-gray-800 font-medium hover:underline">
                        +91 83778 87733
                      </a>
                    </div>
                  </div>

                  {/* Hours */}
                  <div className="flex items-start gap-4">
                    <Clock className="w-6 h-6 text-gray-600 mt-0.5" />
                    <div>
                      <p className="text-gray-700"><strong>Mon–Sat:</strong> 6:00 AM – 9:00 PM</p>
                      <p className="text-gray-700"><strong>Sun:</strong> Closed</p>
                    </div>
                  </div>

                  {/* Emails */}
                  <div className="flex items-start gap-4 mt-2">
                    <Mail className="w-6 h-6 text-gray-600 mt-0.5" />
                    <div>
                      <p className="text-gray-700">dryashikaaroramalhotra@gmail.com</p>
                      <p className="text-gray-700">drvibhumalhotra@gmail.com</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-gray-100 pt-6 mt-4" />

            {/* Smaller clinics list */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* VM Medicare */}
              <div className="flex items-center gap-5 p-4 rounded-xl hover:shadow-md transition-shadow duration-200">
                <img 
                  src="https://images.unsplash.com/photo-1746549859851-770ee2361e6c?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                  alt="VM Medicare" 
                  className="w-30 h-36 object-cover rounded-lg flex-shrink-0"
                />

                <div className="flex-1">
                  <h3 
                    className="text-2xl font-semibold" 
                    style={{ color: "#8B1538" }}
                  >
                    VM Medicare
                  </h3>

                  <p className="text-sm text-gray-600 mt-1 mb-3">
                    103, Kirti Deep Building DDA Commercial Complex, Nangal Raya, New Delhi, Delhi 110046
                  </p>

                  <a
                    href="https://maps.app.goo.gl/mQyykwGbuGdg99F89?g_st=ipc"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-blue-600 hover:underline text-sm"
                  >
                    <MapPin className="w-4 h-4" />
                    View on Google Maps
                  </a>

                  <div className="mt-3 text-sm text-gray-700 space-y-2">
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-gray-500" />
                      <span>9818478822</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Clock className="w-4 h-4 text-gray-500 mt-0.5" />
                      <div className="text-xs">
                        <p><strong>Mon–Sat:</strong> 10:00 AM - 7:00 PM</p>
                        <p><strong>Sun:</strong> Closed</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* VM Medicare Pharmacy */}
              <div className="flex items-center gap-5 p-4 rounded-xl hover:shadow-md transition-shadow duration-200">
                <img
                  src="https://images.unsplash.com/photo-1519494140681-8b17d830a3e9?q=80&w=400&auto=format&fit=crop"
                  alt="VM Medicare Pharmacy"
                  className="w-30 h-36 object-cover rounded-lg flex-shrink-0"
                />

                <div className="flex-1">
                  <h3 
                    className="text-2xl font-semibold" 
                    style={{ color: "#8B1538" }}
                  >
                    VM Medicare Pharmacy
                  </h3>

                  <p className="text-sm text-gray-600 mt-1 mb-3">
                    Shop No.11, DDA MARKET, A5B A5C, Block A 5B, Possangipur, Janakpuri, Delhi, 110058
                  </p>

                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Shop+No.11+DDA+MARKET+A5B+A5C+Block+A+5B+Possangipur+Janakpuri+Delhi+110058"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-blue-600 hover:underline text-sm"
                  >
                    <MapPin className="w-4 h-4" />
                    View on Google Maps
                  </a>

                  <div className="mt-3 text-sm text-gray-700 space-y-2">
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-gray-500" />
                      <span>+91 83778 87733, 9717478833</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Clock className="w-4 h-4 text-gray-500 mt-0.5" />
                      <div className="text-xs">
                        <p><strong>Mon–Sat:</strong> 10:30 AM - 2:00 PM</p>
                        <p className="ml-16">4:30 PM - 9:00 PM</p>
                        <p><strong>Sun:</strong> Closed</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="mt-16">
          <h2 
            className="text-3xl font-bold text-center mb-12" 
            style={{ color: "#8B1538" }}
          >
            Frequently Asked Questions
          </h2>

          <div className="max-w-4xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-md p-6"
              >
                <h3 className="text-lg font-semibold text-[#8B1538] mb-3">
                  {faq.question}
                </h3>
                <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default ContactPage;