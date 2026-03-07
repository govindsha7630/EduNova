import React, { useState } from 'react'
const apiKey = import.meta.env.VITE_API_KEY
import './Contact.css'
import msg_icon from '../../assets/msg-icon.png'
import mail_icon from '../../assets/mail-icon.png'
import phone_icon from '../../assets/phone-icon.png'
import location_icon from '../../assets/location-icon.png'
import white_arrow from '../../assets/white-arrow.png'



const Contact = () => {

    const [result, setResult] = useState("");
    const onSubmit = async (event) => {
        event.preventDefault();

        try {
            setResult("Sending message...") // Optional loading message

            const formData = new FormData(event.target);
            formData.append("access_key", apiKey);

            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });

            // Check if HTTP response is OK
            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            }

            const data = await response.json();

            if (data.success) {
                setResult("Message sent successfully! We will contact you soon.");
                event.target.reset(); // Optional: reset form
            } else {
                setResult(data.message || "Something went wrong ❌");
            }

        } catch (error) {
            console.error("Submission error:", error);
            setResult("Network error. Please try again.");
        }
    };

    return (
        <div className='contact'>
            <div className="contact-col">
                <h3>Send us a message <img src={msg_icon} alt="" /></h3>

                <p>Feel free to reach out through contact form or find our contact information below. Your feedback, questions, and suggestions are important to us as we strive to provide exceptional service to our university community. </p>

                <ul>
                    <li> <img src={mail_icon} alt="" />Contact@GreatStack.dev</li>
                    <li> <img src={phone_icon} alt="" />+1 123-456-7890</li>
                    <li> <img src={location_icon} alt="" />77 Massachussets Ave, Cambridge <br /> MA 02139, United States </li>
                </ul>

            </div>
            <div className="contact-col">
                <form onSubmit={onSubmit}>
                    <label >Your Name</label>
                    <input type="text" name='name' placeholder='Enter your name' required />
                    <label >Phone Number</label>
                    <input type="tel" name="phone" placeholder='Enter Your Mobile no.' required />
                    <label >Write your messsage here </label>
                    <textarea name="message" rows="6" placeholder='Enter Your Message' required></textarea>

                    <button type='submit' className='btn dark-btn' >Submit <img src={white_arrow} alt="" /></button>
                </form>

                <span>{result}</span>

            </div>
        </div>
    )
}

export default Contact
