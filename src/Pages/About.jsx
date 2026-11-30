
import React from 'react';

function About() {
    return (
        <section className="about">

            <span className="section-label">
                WHO WE ARE
            </span>

            <h1>About </h1>

            <p>
                Welcome to AutoDrive, your trusted destination
                for all automobile needs. Our platform helps
                customers explore new and used cars, buy and
                sell vehicles, and discover useful services
                such as car insurance and vehicle loans.

                We aim to make the automobile buying and
                selling process simple, convenient and
                hassle-free. Our focus is to provide useful
                information and a better experience for
                every customer.
            </p>

            <div className="about-box">

                <div>
                    <h3>Our Mission</h3>
                    <p>
                        To make buying and selling cars
                        simple and convenient.
                    </p>
                </div>

                <div>
                    <h3>Our Vision</h3>
                    <p>
                        To become a trusted platform
                        for automobile services.
                    </p>
                </div>

                <div>
                    <h3>Our Values</h3>
                    <p>
                        Quality, transparency and
                        customer satisfaction.
                    </p>
                </div>

            </div>

        </section>
    );
}

export default About;
