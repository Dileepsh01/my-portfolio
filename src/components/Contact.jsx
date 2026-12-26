
import React, { useState } from 'react'
import {
  collection,
  addDoc,
  serverTimestamp
} from 'firebase/firestore'

import { db } from '../firebase/firebase'
import '../css/Contact.css'

const Contact = () => {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const [status, setStatus] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })

    setStatus('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (loading) return

    setLoading(true)
    setStatus('')

    try {
      await addDoc(collection(db, 'contactMessages'), {
        name: formData.name.trim(),
        email: formData.email.trim(),
        subject: formData.subject.trim(),
        message: formData.message.trim(),
        createdAt: serverTimestamp()
      })

      setStatus(
        'Your message has been sent successfully!'
      )

      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      })

    } catch (error) {
      console.error('Firebase Error:', error)

      setStatus(
        'Message could not be sent. Please try again.'
      )

    } finally {
      setLoading(false)
    }
  }

  const contactItems = [
    {
      icon: '✉',
      title: 'Email',
      value: 'dileepshah0207@gmail.com',
      link: 'mailto:dileepshah0207@gmail.com'
    },
    {
      icon: '☎',
      title: 'Phone',
      value: '+91 8818947345',
      link: 'tel:+918818947345'
    },
    {
      icon: 'in',
      title: 'LinkedIn - Data Analyst',
      value: 'View Data Analyst Profile ↗',
      link: 'https://www.linkedin.com/in/deelip-shah-a3902b458/'
    },
    {
      icon: 'in',
      title: 'LinkedIn - Full Stack Developer',
      value: 'View Full Stack Profile ↗',
      link: 'https://www.linkedin.com/in/dileep-shah-184bb0267/'
    },
    {
      icon: '⌘',
      title: 'GitHub',
      value: 'View GitHub Profile ↗',
      link: 'https://github.com/Dileepsh01'
    }
  ]

  return (
    <section className="contact-section" id="contact">

      <div className="container">

        <div className="section-title">
          <p>LET'S CONNECT</p>
          <h2>Get In <span>Touch</span></h2>

          <div className="contact-subtitle">
            Have a project or opportunity? Let's discuss.
          </div>
        </div>

        <div className="contact-container">

          {/* Contact Information */}

          <div className="contact-info">

            <h3>Let's Work Together</h3>

            <p>
              I am always open to discussing new projects,
              opportunities and collaborations.
              Feel free to contact me anytime.
            </p>

            <div className="contact-details">

              {contactItems.map((item, index) => (
                <div className="contact-item" key={index}>

                  <div className="contact-icon">
                    {item.icon}
                  </div>

                  <div className="contact-item-content">

                    <small>{item.title}</small>

                    <a
                      href={item.link}
                      target={
                        item.link.startsWith('https')
                          ? '_blank'
                          : undefined
                      }
                      rel={
                        item.link.startsWith('https')
                          ? 'noreferrer'
                          : undefined
                      }
                    >
                      {item.value}
                    </a>

                  </div>

                </div>
              ))}

            </div>

          </div>

          {/* Contact Form */}

          <form
            className="contact-form"
            onSubmit={handleSubmit}
          >

            <h3>Send Me a Message</h3>

            <div className="form-row">

              <div className="form-group">

                <label htmlFor="contact-name">
                  Your Name
                </label>

                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  minLength={2}
                  maxLength={100}
                />

              </div>

              <div className="form-group">

                <label htmlFor="contact-email">
                  Your Email
                </label>

                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  maxLength={254}
                />

              </div>

            </div>

            <div className="form-group">

              <label htmlFor="contact-subject">
                Subject
              </label>

              <input
                id="contact-subject"
                type="text"
                name="subject"
                placeholder="Enter subject"
                value={formData.subject}
                onChange={handleChange}
                required
                maxLength={150}
              />

            </div>

            <div className="form-group">

              <label htmlFor="contact-message">
                Your Message
              </label>

              <textarea
                id="contact-message"
                name="message"
                rows="5"
                placeholder="Write your message..."
                value={formData.message}
                onChange={handleChange}
                required
                minLength={5}
                maxLength={3000}
              />

            </div>

            <button
              type="submit"
              className="contact-submit"
              disabled={loading}
            >
              {loading ? 'Sending...' : 'Send Message'}
              {!loading && <span>↗</span>}
            </button>

            {status && (
              <p className="contact-status" role="status">
                {status}
              </p>
            )}

          </form>

        </div>

      </div>

    </section>
  )
}

export default Contact
