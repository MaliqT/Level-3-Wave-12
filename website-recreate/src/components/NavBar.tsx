type NavBarType = {
  navLabel: string;
  href: string;
};

type NavBarLinks = {
  links: NavBarType[];
};

const NavBarSection = (props: NavBarLinks) => {
  return (
    <div>
      <ul>
        {props.links.map((link) => (
          <li key={link.href}>
            <a href={link.href}>{link.navLabel}</a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NavBarSection;
