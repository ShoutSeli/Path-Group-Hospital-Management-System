import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPaperPlane,
  faFlask,
  faGear,
  faServer,      // Activity Logs
  faIdCard,      // API
  faDoorOpen,    // Features
  faUserGroup,   // Seats & Access (solid only)
  faKey,         // Permissions (solid only)
} from "@fortawesome/free-solid-svg-icons";

import { faBell } from "@fortawesome/free-regular-svg-icons"; // Notifications (outline)

import { Link } from "react-router-dom"; // <-- import Link for routing

import logo from "../assets/Images/icon_pathgroup.jpg";
import VennDiagramIcon from "../Components/VennDiagramIcon";

const SettingsPage: React.FC = () => {
  const cards = [
    { title: "Activity Logs", description: "Activate the app using Business Hub credentials.", icon: faServer, route: "#" },
    { title: "API", description: "Activate the app using Business Hub credentials.", icon: faIdCard, route: "/api-configuration" }, // <-- route added
    { title: "Features", description: "Activate the app using Business Hub credentials.", icon: faDoorOpen, route: "#" },
    { title: "Notifications", description: "Activate the app using Business Hub credentials.", icon: faBell, route: "#" },
    { title: "Permissions", description: "Activate the app using Business Hub credentials.", icon: faKey, route: "#" },
    { title: "Seats & Access", description: "Activate the app using Business Hub credentials.", icon: faUserGroup, route: "#" },
  ];

  return (
    <div className="flex h-screen font-nohemi text-[var(--color-secondary)] bg-[var(--color-5)]">
      {/* Sidebar */}
      <aside className="flex">
        <div className="w-10 bg-[var(--color-3)] flex flex-col items-center justify-center relative">
          <div className="absolute left-1/2 transform -translate-x-1/2">
            <VennDiagramIcon className="text-[var(--color-2)] w-20 h-20 -translate-y-72 translate-x-5" />
          </div>
        </div>
        <div className="w-70 bg-[var(--color-4)] text-white flex flex-col justify-between">
          <div>
            <div className="p-4 flex items-center space-x-2 translate-x-5 translate-y-3">
              <img src={logo} alt="PathGroup Logo" className="block w-5 h-5 rounded" />
              <span className="text-lg font-semibold text-[var(--color-secondary)]">PathGroup</span>
            </div>
            <nav className="space-y-4 px-4 mt-6">
              <div>
                <h6 className="text-[var(--color-3)] text-sm">MENU</h6>
              </div>
              <a href="/new-submission" className="flex items-center space-x-2 hover:text-[var(--color-3)]">
                <FontAwesomeIcon icon={faPaperPlane} className="text-lg font-semibold text-[var(--color-secondary)]"/>
                <span className="text-lg font-semibold text-[var(--color-secondary)]">New Submission</span>
              </a>
              <a href="/lab-results" className="flex items-center space-x-2 hover:text-[var(--color-3)]">
                <FontAwesomeIcon icon={faFlask} className="text-lg font-semibold text-[var(--color-secondary)]"/>
                <span className="text-lg font-semibold text-[var(--color-secondary)]">Lab Results</span>
              </a>
            </nav>
          </div>
          <a href="/" className="flex items-center space-x-2 px-4 py-4 hover:text-[var(--color-3)]">
            <FontAwesomeIcon icon={faGear} className="text-[var(--color-secondary)]" />
            <span className="text-[var(--color-secondary)]">Settings</span>
          </a>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 bg-[var(--color-5)] ml-10 mr-10 mt-5 mb-5 rounded-lg">
  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-8">
    <h3 className="text-2xl font-bold text-[var(--color-secondary)] mb-4 sm:mb-0">Settings</h3>
    <button className="bg-[var(--color-primary)] text-white px-6 py-2 rounded-lg hover:bg-[var(--color-2)] transition w-full sm:w-auto">
      Enable
    </button>
  </div>

  {/* Responsive grid */}
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
    {cards.map((card, idx) => (
      <Link
        key={idx}
        to={card.route}
        className="shadow rounded-lg p-6 flex flex-col items-start border border-[var(--color-3)] hover:bg-[var(--color-4)] transition"
      >
        {/* Icon inside rounded square */}
        <div className="w-12 h-12 flex items-center justify-center rounded-lg border border-[var(--color-3)] mb-4">
          <FontAwesomeIcon icon={card.icon} className="text-xl text-[var(--color-secondary)]" />
        </div>
        <h4 className="text-lg font-semibold text-[var(--color-secondary)]">{card.title}</h4>
        <p className="text-sm text-[var(--color-6)]">{card.description}</p>
      </Link>
    ))}
  </div>
</main>

    </div>
  );
};

export default SettingsPage;
