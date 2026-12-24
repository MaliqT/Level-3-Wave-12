import "./App.css";
import NavBarSection from "./components/NavBar.tsx";
import FooterSection from "./components/Footer.tsx";
import ServiceCard from "./components/ServiceCard.tsx";

function App() {
  return (
    <>
      <NavBarSection
        links={[
          { href: "/nav1", navLabel: "Buy" },
          { href: "/nav2", navLabel: "Rent" },
          { href: "/nav3", navLabel: "Sell" },
          { href: "/nav4", navLabel: "Get a mortgage" },
          { href: "/nav5", navLabel: "Find an agent" },
          { href: "/nav6", navLabel: "Manage rentals" },
          { href: "/nav7", navLabel: "Advertise" },
          { href: "/nav8", navLabel: "Get Help" },
          { href: "/nav9", navLabel: "Sign In" },
        ]}
      />
      <ServiceCard
        title="Buy A Home"
        paragraph="A real estate agent can provide you with a clear breakdown of costs so that you can avoid surprise expenses"
        buttonLabel="Find a local agent"
      />

      <ServiceCard
        title="Rent A Home"
        paragraph="We're creating a seamless online experience - from shopping on the largest rental network, to applying, to paying rent."
        buttonLabel="Find rentals"
      />

      <ServiceCard
        title="Finance A Home"
        paragraph="Zillow Home Loans can get you pre-approved so you're ready to make an offer quickly when you find the right home."
        buttonLabel="Start now"
      />

      <FooterSection
        links={[
          { href: "/example1", label: "About" },
          { href: "/example2", label: "Zestimates" },
          { href: "/example3", label: "News" },
          { href: "/example4", label: "Research" },
          { href: "/example5", label: "Careers" },
        ]}
      />
    </>
  );
}

export default App;
