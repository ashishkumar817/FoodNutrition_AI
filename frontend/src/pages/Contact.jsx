import { useState } from "react";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import Card from "../components/common/Card";
import Button from "../components/common/Button";
import { FaEnvelope, FaMapMarkerAlt, FaClock, FaCheckCircle } from "react-icons/fa";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      alert("Please fill all fields.");
      return;
    }
    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-slate-50 pt-36 pb-12 px-6 relative overflow-hidden">
        {/* Glow shapes */}
        <div className="absolute top-1/4 left-1/10 w-[300px] h-[300px] bg-blue-600/5 rounded-full blur-[80px]" />
        <div className="absolute bottom-1/4 right-1/10 w-[300px] h-[300px] bg-cyan-500/5 rounded-full blur-[80px]" />

        <div className="max-w-5xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-slate-800 tracking-tight">Contact Us</h1>
            <p className="mt-4 text-slate-500 text-lg">
              Have questions or feedback? We'd love to hear from you.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Info Cards */}
            <div className="md:col-span-1 space-y-6">
              <Card>
                <div className="flex gap-4 items-center">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                    <FaEnvelope size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800">Email us</h3>
                    <p className="text-slate-500 text-sm mt-1">support@foodvision.ai</p>
                  </div>
                </div>
              </Card>

              <Card>
                <div className="flex gap-4 items-center">
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
                    <FaMapMarkerAlt size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800">Location</h3>
                    <p className="text-slate-500 text-sm mt-1">San Francisco, CA</p>
                  </div>
                </div>
              </Card>

              <Card>
                <div className="flex gap-4 items-center">
                  <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600 shrink-0">
                    <FaClock size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800">Support Hours</h3>
                    <p className="text-slate-500 text-sm mt-1">Mon-Fri, 9am - 6pm PST</p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="md:col-span-2">
              <Card title="Send a Message">
                {submitted ? (
                  <div className="flex flex-col items-center justify-center py-10 text-center">
                    <FaCheckCircle className="text-6xl text-emerald-500 mb-4" />
                    <h3 className="text-2xl font-bold text-slate-800">Message Sent!</h3>
                    <p className="text-slate-500 mt-2">
                      Thank you for contacting us. We'll get back to you shortly.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="mt-6 text-blue-600 font-semibold hover:underline"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="text-sm font-semibold text-slate-700">Your Name</label>
                        <input
                          type="text"
                          placeholder="John Doe"
                          className="w-full mt-2 p-4 border border-slate-200 rounded-xl outline-none bg-slate-50/50 focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition duration-200 text-slate-800"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                        />
                      </div>

                      <div>
                        <label className="text-sm font-semibold text-slate-700">Email Address</label>
                        <input
                          type="email"
                          placeholder="john@example.com"
                          className="w-full mt-2 p-4 border border-slate-200 rounded-xl outline-none bg-slate-50/50 focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition duration-200 text-slate-800"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-semibold text-slate-700">Message</label>
                      <textarea
                        rows={5}
                        placeholder="Type your message here..."
                        className="w-full mt-2 p-4 border border-slate-200 rounded-xl outline-none bg-slate-50/50 focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition duration-200 text-slate-800 resize-none"
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                      />
                    </div>

                    <Button type="submit">Send Message</Button>
                  </form>
                )}
              </Card>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Contact;