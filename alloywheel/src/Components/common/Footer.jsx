import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube, FaEnvelope, FaPhone, FaMapMarkerAlt, FaCcVisa, FaCcMastercard, FaCcAmex, FaPaypal } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  // Inline styles as objects
  const styles = {
    footer: {
      backgroundColor: '#0f172a',
      color: '#e2e8f0',
      marginTop: 'auto',
      width: '100%',
    },
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '50px 20px 30px',
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '40px',
    },
    section: {
      display: 'flex',
      flexDirection: 'column',
    },
    logo: {
      fontSize: '24px',
      fontWeight: 'bold',
      marginBottom: '15px',
      color: '#dc2626',
    },
    description: {
      lineHeight: '1.6',
      marginBottom: '20px',
      fontSize: '14px',
      color: '#94a3b8',
    },
    socialIcons: {
      display: 'flex',
      gap: '15px',
    },
    socialIcon: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '36px',
      height: '36px',
      backgroundColor: '#1e293b',
      borderRadius: '50%',
      color: '#e2e8f0',
      transition: 'all 0.3s',
      fontSize: '18px',
      textDecoration: 'none',
    },
    sectionTitle: {
      fontSize: '18px',
      fontWeight: 'bold',
      marginBottom: '20px',
      color: '#ffffff',
      paddingBottom: '10px',
      borderBottom: '2px solid #dc2626',
      display: 'inline-block',
    },
    linkList: {
      listStyle: 'none',
      padding: 0,
      margin: 0,
    },
    linkItem: {
      marginBottom: '10px',
    },
    link: {
      color: '#94a3b8',
      textDecoration: 'none',
      transition: 'all 0.3s',
      fontSize: '14px',
    },
    contactList: {
      listStyle: 'none',
      padding: 0,
      margin: 0,
    },
    contactItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      marginBottom: '15px',
      fontSize: '14px',
      color: '#94a3b8',
    },
    contactIcon: {
      fontSize: '16px',
      minWidth: '20px',
      color: '#dc2626',
    },
    paymentSection: {
      borderTop: '1px solid #1e293b',
      padding: '20px 0',
    },
    paymentWrapper: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 20px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: '20px',
    },
    paymentText: {
      fontSize: '14px',
      color: '#94a3b8',
      margin: 0,
    },
    paymentIcons: {
      display: 'flex',
      gap: '15px',
      alignItems: 'center',
    },
    paymentIcon: {
      fontSize: '32px',
      color: '#64748b',
      transition: 'color 0.3s',
    },
    copyright: {
      backgroundColor: '#0a0f1a',
      padding: '20px 0',
      textAlign: 'center',
    },
    copyrightText: {
      fontSize: '14px',
      color: '#64748b',
      margin: 0,
    },
  };

  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        {/* About Section */}
        <div style={styles.section}>
          <h3 style={styles.logo}>AlloyWheels</h3>
          <p style={styles.description}>
            Premium quality alloy wheels for all car models. 
            Quality, style, and performance guaranteed since 2010.
          </p>
          <div style={styles.socialIcons}>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" style={styles.socialIcon}>
              <FaFacebook />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" style={styles.socialIcon}>
              <FaTwitter />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style={styles.socialIcon}>
              <FaInstagram />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" style={styles.socialIcon}>
              <FaYoutube />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Quick Links</h3>
          <ul style={styles.linkList}>
            <li style={styles.linkItem}><Link to="/" style={styles.link}>Home</Link></li>
            <li style={styles.linkItem}><Link to="/collections/14-inch" style={styles.link}>Shop</Link></li>
            <li style={styles.linkItem}><Link to="/about" style={styles.link}>About Us</Link></li>
            <li style={styles.linkItem}><Link to="/contact" style={styles.link}>Contact</Link></li>
            <li style={styles.linkItem}><Link to="/privacy" style={styles.link}>Privacy Policy</Link></li>
            <li style={styles.linkItem}><Link to="/terms" style={styles.link}>Terms & Conditions</Link></li>
          </ul>
        </div>

        {/* Shop by Size */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Shop by Size</h3>
          <ul style={styles.linkList}>
            <li style={styles.linkItem}><Link to="/collections/12-inch" style={styles.link}>12" Wheels</Link></li>
            <li style={styles.linkItem}><Link to="/collections/14-inch" style={styles.link}>14" Wheels</Link></li>
            <li style={styles.linkItem}><Link to="/collections/16-inch" style={styles.link}>16" Wheels</Link></li>
            <li style={styles.linkItem}><Link to="/collections/18-inch" style={styles.link}>18" Wheels</Link></li>
            <li style={styles.linkItem}><Link to="/collections/20-inch" style={styles.link}>20" Wheels</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Contact Us</h3>
          <ul style={styles.contactList}>
            <li style={styles.contactItem}>
              <FaMapMarkerAlt style={styles.contactIcon} />
              <span>India</span>
            </li>
            <li style={styles.contactItem}>
              <FaPhone style={styles.contactIcon} />
              <span>+91 222121900</span>
            </li>
            <li style={styles.contactItem}>
              <FaEnvelope style={styles.contactIcon} />
              <span>support@alloywheels.com</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Payment Methods */}
      <div style={styles.paymentSection}>
        <div style={styles.paymentWrapper}>
          <p style={styles.paymentText}>Secure Payment Methods</p>
          <div style={styles.paymentIcons}>
            <FaCcVisa style={styles.paymentIcon} />
            <FaCcMastercard style={styles.paymentIcon} />
            <FaCcAmex style={styles.paymentIcon} />
            <FaPaypal style={styles.paymentIcon} />
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div style={styles.copyright}>
        <p style={styles.copyrightText}>
          © {currentYear} AlloyWheels. All rights reserved. 
        </p>
      </div>

      {/* Add hover effects */}
      <style>{`
        .footer-link:hover {
          color: #dc2626 !important;
          padding-left: 5px;
        }
        .social-icon:hover {
          background-color: #dc2626 !important;
          transform: translateY(-3px);
        }
        .payment-icon:hover {
          color: #dc2626 !important;
          transform: scale(1.1);
        }
        @media (max-width: 768px) {
          .footer-container {
            grid-template-columns: 1fr !important;
            text-align: center;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;