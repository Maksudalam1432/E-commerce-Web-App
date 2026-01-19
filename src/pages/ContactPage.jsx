import React, { useState } from 'react'

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: '',
    })
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <main className="max-w-7xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold mb-4">Contact Us 📞</h1>
        <p className="text-xl text-gray-600">We'd love to hear from you. Get in touch with us today!</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        {/* Contact Form */}
        <div className="bg-white rounded-lg shadow p-8">
          <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>

          {submitted && (
            <div className="bg-green-100 border-2 border-green-500 text-green-700 px-4 py-3 rounded mb-6">
              ✓ Thank you! We'll get back to you soon.
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-bold mb-2">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                required
                placeholder="Your name"
              />
            </div>

            <div>
              <label className="block text-sm font-bold mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                required
                placeholder="your.email@example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-bold mb-2">Subject</label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                required
                placeholder="What is this about?"
              />
            </div>

            <div>
              <label className="block text-sm font-bold mb-2">Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="6"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 resize-none"
                required
                placeholder="Your message here..."
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 rounded-lg transition"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Contact Information */}
        <div className="space-y-8">
          {/* Contact Methods */}
          <div className="bg-white rounded-lg shadow p-8">
            <h2 className="text-2xl font-bold mb-6">Get in Touch</h2>

            <div className="space-y-6">
              <div className="flex gap-4">
                <span className="text-3xl">📍</span>
                <div>
                  <h3 className="font-bold text-lg">Address</h3>
                  <p className="text-gray-600">
                    123 Shopping Street<br />
                    E-Commerce City, EC 12345<br />
                    United States
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="text-3xl">📧</span>
                <div>
                  <h3 className="font-bold text-lg">Email</h3>
                  <p className="text-gray-600">
                    support@shophub.com<br />
                    info@shophub.com
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="text-3xl">📱</span>
                <div>
                  <h3 className="font-bold text-lg">Phone</h3>
                  <p className="text-gray-600">
                    +1 (800) SHOPHUB<br />
                    +1 (800) 746-7482
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="text-3xl">⏰</span>
                <div>
                  <h3 className="font-bold text-lg">Business Hours</h3>
                  <p className="text-gray-600">
                    Monday - Friday: 9:00 AM - 6:00 PM<br />
                    Saturday: 10:00 AM - 4:00 PM<br />
                    Sunday: Closed
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* FAQ Quick Links */}
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg shadow p-8">
            <h2 className="text-2xl font-bold mb-4">Quick Help</h2>
            <ul className="space-y-2">
              <li><a href="#" className="text-blue-600 hover:underline">❓ FAQ</a></li>
              <li><a href="#" className="text-blue-600 hover:underline">📦 Shipping Info</a></li>
              <li><a href="#" className="text-blue-600 hover:underline">↩️ Returns & Refunds</a></li>
              <li><a href="#" className="text-blue-600 hover:underline">🔒 Privacy Policy</a></li>
              <li><a href="#" className="text-blue-600 hover:underline">📋 Terms & Conditions</a></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Map Section */}
      <div className="bg-gray-200 rounded-lg overflow-hidden h-96 mb-16 flex items-center justify-center">
        <div className="text-center">
          <span className="text-6xl">🗺️</span>
          <p className="text-gray-700 mt-4">Interactive map would be displayed here</p>
        </div>
      </div>

      {/* Social Media */}
      <div className="text-center bg-gray-50 rounded-lg p-12">
        <h2 className="text-2xl font-bold mb-6">Follow Us</h2>
        <div className="flex justify-center gap-6">
          <a href="#" className="text-4xl hover:scale-125 transition">👍</a>
          <a href="#" className="text-4xl hover:scale-125 transition">📱</a>
          <a href="#" className="text-4xl hover:scale-125 transition">🐦</a>
          <a href="#" className="text-4xl hover:scale-125 transition">▶️</a>
          <a href="#" className="text-4xl hover:scale-125 transition">📷</a>
        </div>
      </div>
    </main>
  )
}
