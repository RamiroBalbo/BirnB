const FooterSection = ({ title, links }) => (
  <div>
    <h3>{title}</h3>
    <div>
      {links.map((link, index) => (
        <a key={index} href={link.href}>
          {link.text}
        </a>
      ))}
    </div>
  </div>
);

export default FooterSection;