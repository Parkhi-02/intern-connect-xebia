import { Link } from "react-router-dom";
import { Github, Twitter, Linkedin, Instagram } from "lucide-react";
import logo from "../assets/logo.svg";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div style={{display:"flex",alignItems:"center",gap:10,color:"#fff",fontWeight:800}}>
              <img src={logo} alt="" style={{width:34,height:34}} /> InternConnect
            </div>
            <p>Smart internship matching powered by your resume and skills. Land your dream role faster.</p>
            <div className="footer-social">
              <a href="#" aria-label="Twitter"><Twitter size={18} /></a>
              <a href="#" aria-label="LinkedIn"><Linkedin size={18} /></a>
              <a href="#" aria-label="GitHub"><Github size={18} /></a>
              <a href="#" aria-label="Instagram"><Instagram size={18} /></a>
            </div>
          </div>
          <div>
            <h4>Company</h4>
            <Link to="/about">About</Link>
            <Link to="/careers">Careers</Link>
            <Link to="/blog">Blog</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <div>
            <h4>Product</h4>
            <Link to="/internships">Internships</Link>
            <Link to="/companies">Companies</Link>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/register">Get Started</Link>
          </div>
          <div>
            <h4>Legal</h4>
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms of Service</Link>
            <Link to="/cookies">Cookie Policy</Link>
          </div>
        </div>
        <div className="footer-bottom">© {new Date().getFullYear()} InternConnect. All rights reserved.</div>
      </div>
    </footer>
  );
}
