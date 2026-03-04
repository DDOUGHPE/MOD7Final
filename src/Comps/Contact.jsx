import Image from "react-bootstrap/Image";
import contactus from "../assets/Images/contactus.png";

function Contact() {

  return (
    <>
    <Image src={contactus} alt="Contact Us"  className="d-block mx-auto w-100" />
    <br />
    <h1 className="bg-secondary text-white">CONTACT ALEXANDER'S WHACK CLOTHES</h1>
    <br />
    <p>For any inquiries, please contact us at:</p>
    <br /> 
      <h2>Email</h2><h3 className="text-secondary">info@alexanderswhackclothes.com</h3>
      <h2>Phone</h2><h3 className="text-secondary">281-330-8004</h3>
      <h2>Address</h2><h3 className="text-secondary">214 Dart Ave, Dallas, TX 75972</h3>
    </>
  )
}

export default Contact;
