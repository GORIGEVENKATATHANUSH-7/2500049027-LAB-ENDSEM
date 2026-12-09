import { useEffect, useMemo, useRef, useState } from "react";

const contacts = [
  {
    name: "Ananya Mehta",
    company: "Mehta Design Studio",
    role: "Creative Director",
    address: "Bandra West, Mumbai, Maharashtra",
    email: "ananya@amehta.in",
    phone: "+91 98765 43210",
    avatarColor: "#a4613d",
    avatarBackground: "#f5e9df",
  },
  {
    name: "Arjun Rao",
    company: "Rao Technology Ventures",
    role: "Founder",
    address: "Indiranagar, Bengaluru, Karnataka",
    email: "arjun@raoventures.com",
    phone: "+91 98450 12345",
    avatarColor: "#50698f",
    avatarBackground: "#e8edf5",
  },
  {
    name: "Isha Kapoor",
    company: "Bloom Consulting",
    role: "Strategy Consultant",
    address: "Hauz Khas, New Delhi, Delhi",
    email: "isha@bloomconsult.in",
    phone: "+91 98100 67890",
    avatarColor: "#955d7a",
    avatarBackground: "#f3e8ef",
  },
  {
    name: "Vikram Patel",
    company: "Patel Exports",
    role: "Managing Director",
    address: "Navrangpura, Ahmedabad, Gujarat",
    email: "vikram@patelexports.in",
    phone: "+91 98250 24680",
    avatarColor: "#8c7844",
    avatarBackground: "#f2ecdc",
  },
  {
    name: "Kavya Nair",
    company: "Coast Creative",
    role: "Communications Lead",
    address: "Panampilly Nagar, Kochi, Kerala",
    email: "kavya@coastcreative.in",
    phone: "+91 98950 13579",
    avatarColor: "#4b8069",
    avatarBackground: "#e4efea",
  },
  {
    name: "Rohan Desai",
    company: "Desai Financial Partners",
    role: "Financial Advisor",
    address: "Koregaon Park, Pune, Maharashtra",
    email: "rohan@desaifinancial.in",
    phone: "+91 99220 54321",
    avatarColor: "#656694",
    avatarBackground: "#e9e9f4",
  },
  {
    name: "Meera Iyer",
    company: "Greenleaf Foods",
    role: "Product Manager",
    address: "Adyar, Chennai, Tamil Nadu",
    email: "meera@greenleaffoods.in",
    phone: "+91 98410 11223",
    avatarColor: "#a4613d",
    avatarBackground: "#f5e9df",
  },
  {
    name: "Siddharth Banerjee",
    company: "Eastern Logistics",
    role: "Operations Director",
    address: "Ballygunge, Kolkata, West Bengal",
    email: "sid@easternlogistics.in",
    phone: "+91 98300 45678",
    avatarColor: "#50698f",
    avatarBackground: "#e8edf5",
  },
];

function initials(name) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("");
}

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none">
        <path
          d="M7 4.75h7.25L19 9.5v9.75a1 1 0 0 1-1 1H7a2 2 0 0 1-2-2v-11a2.5 2.5 0 0 1 2-2.5Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="M14 5v5h5M8.5 13h7M8.5 16.5h7"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

function SearchIcon() {
  return (
    <svg className="search-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="1.7" />
      <path d="m16 16 4.2 4.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function ContactCard({ contact }) {
  return (
    <article className="contact-card">
      <div className="person">
        <div
          className="avatar"
          style={{
            "--avatar-bg": contact.avatarBackground,
            "--avatar-color": contact.avatarColor,
          }}
          aria-hidden="true"
        >
          {initials(contact.name)}
        </div>
        <div className="person-info">
          <h2 className="person-name">{contact.name}</h2>
          <p className="company">
            {contact.role} · {contact.company}
          </p>
        </div>
      </div>
      <div className="address">
        <span className="field-label">Address</span>
        <p className="address-text">{contact.address}</p>
      </div>
      <div className="contact-method">
        <span className="field-label">Get in touch</span>
        <a className="email" href={`mailto:${contact.email}`}>
          {contact.email}
        </a>
        <a className="phone" href={`tel:${contact.phone.replace(/\s/g, "")}`}>
          {contact.phone}
        </a>
      </div>
    </article>
  );
}

export default function App() {
  const [query, setQuery] = useState("");
  const searchRef = useRef(null);

  const filteredContacts = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    return contacts.filter((contact) =>
      [
        contact.name,
        contact.company,
        contact.role,
        contact.address,
        contact.email,
        contact.phone,
      ]
        .join(" ")
        .toLocaleLowerCase()
        .includes(normalizedQuery),
    );
  }, [query]);

  useEffect(() => {
    function handleShortcut(event) {
      if (
        event.key === "/" &&
        document.activeElement !== searchRef.current &&
        !event.ctrlKey &&
        !event.metaKey &&
        !event.altKey
      ) {
        event.preventDefault();
        searchRef.current?.focus();
      }

      if (event.key === "Escape" && document.activeElement === searchRef.current) {
        setQuery("");
        searchRef.current.blur();
      }
    }

    document.addEventListener("keydown", handleShortcut);
    return () => document.removeEventListener("keydown", handleShortcut);
  }, []);

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="Fieldnotes home">
          <BrandMark />
          Fieldnotes
        </a>
        <div className="topbar-note">
          <span className="status-dot" aria-hidden="true" />
          Your people, in one place
        </div>
      </header>

      <main>
        <section className="intro" aria-labelledby="page-title">
          <div>
            <p className="eyebrow">The business directory</p>
            <h1 id="page-title">Good people. Good work.</h1>
            <p className="intro-copy">
              A little home for the people you work with. Find a familiar face, or the details you
              need to reach them.
            </p>
          </div>
          <div className="contact-count" aria-live="polite">
            <strong>{filteredContacts.length}</strong>{" "}
            {filteredContacts.length === 1 ? "contact" : "contacts"}
          </div>
        </section>

        <section aria-label="Business contacts">
          <div className="toolbar">
            <label className="search-wrap">
              <SearchIcon />
              <input
                ref={searchRef}
                className="search-input"
                type="search"
                placeholder="Search people, places, email..."
                autoComplete="off"
                aria-label="Search contacts"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
              <span className="shortcut" aria-hidden="true">
                /
              </span>
            </label>
            <p className="list-label">Your contacts</p>
          </div>

          <div className="contact-list" aria-live="polite">
            {filteredContacts.length > 0 ? (
              filteredContacts.map((contact) => <ContactCard key={contact.email} contact={contact} />)
            ) : (
              <div className="empty-state">
                <strong>No contacts found</strong>
                Try a different name, city, email, or phone number.
              </div>
            )}
          </div>
          <p className="footer-note">Made for keeping good connections close.</p>
        </section>
      </main>
    </div>
  );
}
