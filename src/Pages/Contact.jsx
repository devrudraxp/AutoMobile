
import React, { useState } from 'react';

function Contact() {

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    });

    const [success, setSuccess] = useState('');

    function handleChange(e) {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    }

    function handleSubmit(e) {
        e.preventDefault();

        setSuccess('Your message has been submitted successfully!');

        setFormData({
            name: '',
            email: '',
            phone: '',
            message: ''
        });
    }

    return (
        <section className="contact">

            <span className="section-label">
                GET IN TOUCH
            </span>

            <h2>Contact Us</h2>

            <p className="contact-description">
                Have a question? We are here to help.
            </p>

            <form className="contact-form" onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="name"
                    placeholder="Enter Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Enter Your Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <input
                    type="tel"
                    name="phone"
                    placeholder="Enter Your Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                />

                <textarea
                    name="message"
                    placeholder="Write Your Message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                />

                <button type="submit">
                    Send Message
                </button>

                {success && (
                    <p className="success-message">
                        {success}
                    </p>
                )}

            </form>

        </section>
    );
}

export default Contact;
