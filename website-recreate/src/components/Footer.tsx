type FooterLink = {
  href: string;
  label: string;
};

type FooterSectionType = {
  links: FooterLink[];
};

const FooterSection = (props: FooterSectionType) => {
  return (
    <footer>
      <ul>
        {props.links.map((link) => (
          <li key={link.href}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>
    </footer>
  );
};

export default FooterSection;
