import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPaperPlane, faFlask, faGear } from "@fortawesome/free-solid-svg-icons";

import logo from "../assets/Images/icon_pathgroup.jpg";
import VennDiagramIcon from "../Components/VennDiagramIcon";

const APIConfig: React.FC = () => {
  return (
    <div className="flex h-screen font-nohemi text-[var(--color-secondary)] bg-[var(--color-5)] overflow-hidden">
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
      <main className="flex-1 p-8 ml-10 mr-10 mt-5 mb-5 rounded-lg flex flex-col justify-between">
        {/* Section 1: Header */}
        <div>
          <h6 className="text-sm text-[var(--color-secondary)] mb-1">Settings</h6>
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold text-[var(--color-secondary)]">API Configuration</h3>
            <button className="bg-[var(--color-6)] text-[var(--color-secondary)] px-6 py-2 rounded-lg cursor-default">
              Pending
            </button>
          </div>
        </div>

        {/* Section 2: Form Card */}
        <div className="border border-[var(--color-3)] rounded-lg p-4">
          <div className="mb-4">
            <h5 className="text-lg font-semibold text-[var(--color-secondary)]">Business Hub Credentials</h5>
            <p className="text-sm text-[var(--color-6)]">Setup integration.</p>
          </div>

          <p className="border-t border-[var(--color-3)] pt-4 text-sm text-[var(--color-secondary)] mb-6">
            To obtain credentials, access the Omega Global Health Technologies • Business Hub. 
            Contact your account manager for access instructions and support.
          </p>
  <form className="space-y-4">
  {/* Account ID */}
  <div className="flex space-x-6">
    <div className="flex-1">
      <label className="block text-[var(--color-secondary)] font-medium mb-1">
        Account ID<span className="text-red-500 ml-1">*</span>
      </label>
      <input
        type="text"
        className="w-1/2 border border-[var(--color-3)] rounded-lg px-3 py-2 text-[var(--color-secondary)] focus:outline-none focus:border-[var(--color-primary)]"
      />
    </div>
    {/* Placeholder for future side-by-side field */}
    <div className="flex-1"></div>
  </div>

  {/* API Key + API Secret side by side */}
  <div className="flex space-x-6">
    <div className="flex-1">
      <label className="block text-[var(--color-secondary)] font-medium mb-1">
        API Key<span className="text-red-500 ml-1">*</span>
      </label>
      <input
        type="text"
        className="w-1/2 border border-[var(--color-3)] rounded-lg px-3 py-2 text-[var(--color-secondary)] focus:outline-none focus:border-[var(--color-primary)]"
      />
    </div>
    <div className="flex-1">
      <label className="block text-[var(--color-secondary)] font-medium mb-1">
        API Secret<span className="text-red-500 ml-1">*</span>
      </label>
      <input
        type="password"
        className="w-1/2 border border-[var(--color-3)] rounded-lg px-3 py-2 text-[var(--color-secondary)] focus:outline-none focus:border-[var(--color-primary)]"
      />
    </div>
  </div>
</form>
        </div>
        {/* Section 3: Save Button */}
        <div className="border-t border-[var(--color-3)] pt-4 flex justify-end mt-20">
          <button
            type="submit"
            className="bg-[var(--color-2)] text-white px-6 py-2 rounded-lg hover:bg-[var(--color-primary)] transition"
          >
            Save
          </button>
        </div>
      </main>
    </div>
  );
};

export default APIConfig;
