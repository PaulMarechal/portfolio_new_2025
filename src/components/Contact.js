import React from 'react';
import { useForm, ValidationError } from '@formspree/react';

function Contact() {

    function ContactForm() {
        const [state, handleSubmit] = useForm("xkgdloyw");
        if (state.succeeded) {
            return <p>Thanks for joining!</p>;
        }
        return (
            <form onSubmit={handleSubmit}>
                <label htmlFor="email">
                    Email
                </label>
                <input
                    id="email"
                    type="email" 
                    name="email"
                    placeHolder="johndoe@gmail.com"
                />
                <ValidationError 
                    prefix="Email" 
                    field="email"
                    errors={state.errors}
                />
                <label htmlFor="email">
                    Name
                </label>
                <input
                    id="name"
                    type="text" 
                    name="name"
                    placeHolder="John Doe"
                />
                <ValidationError 
                    prefix="Name" 
                    field="name"
                    errors={state.errors}
                />
                <label htmlFor="email">
                    Message
                </label>
                <textarea
                    id="message"
                    name="message"
                    placeHolder="Votre message"
                />
                <ValidationError 
                    prefix="Message" 
                    field="message"
                    errors={state.errors}
                />
                <button type="submit" disabled={state.submitting}>
                    Submit
                </button>
            </form>
        );
    }

    return (
        <div className="container">
            <ContactForm />
        </div>
    );
}

export default Contact;
