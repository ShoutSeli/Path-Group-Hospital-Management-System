import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPaperPlane, faFlask, faGear } from "@fortawesome/free-solid-svg-icons";

import logo from "../assets/Images/icon_pathgroup.jpg";
import VennDiagramIcon from "../Components/VennDiagramIcon";

const LabResults: React.FC = () => {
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
      <main className="flex-1 p-8 ml-10 mr-10 mt-5 mb-5 rounded-lg bg-[var(--color-5)]">
  {/* Page Title */}
  <h3 className="text-2xl font-bold text-[var(--color-secondary)] mb-4">Lab Results</h3>

  {/* Card Wrapper */}
  <div className="border border-[var(--color-3)] rounded-lg p-6 bg-white">
    {/* Top Section */}
    <div className="flex justify-between items-start mb-4">
      <div>
        <p className="text-lg font-semibold text-[var(--color-secondary)]">123 Results</p>
        <p className="text-sm text-[var(--color-6)]">100 Completed · 23 Pending</p>
      </div>
      {/* Add Button */}
      <button className="w-8 h-8 flex items-center justify-center rounded-full bg-[var(--color-primary)] text-white hover:bg-[var(--color-2)] transition">
        +
      </button>
    </div>

    {/* Separation Line */}
    <div className="border-t border-[var(--color-3)] my-4"></div>

    {/* Search + Filter */}
    <div className="flex items-center space-x-4 mb-6 w-2/3">
      {/* Search Field */}
      <input
        type="text"
        placeholder="Search by patient name or ID"
        className="border border-[var(--color-3)] rounded-lg px-4 py-2 w-1/2 text-[var(--color-secondary)] focus:outline-none focus:border-[var(--color-primary)]"
      />
      {/* Show Field (stretched wider) */}
      <div className="flex items-center border border-[var(--color-3)] rounded-lg px-3 py-2 w-1/3 translate-x-65">
        <span className="text-sm text-[var(--color-secondary)] mr-2">Show:</span>
        <select className="flex-1 text-sm text-[var(--color-secondary)] focus:outline-none">
          <option>All</option>
          <option>Completed</option>
          <option>Pending</option>
        </select>
      </div>
    </div>

    {/* Results Table */}
    <div className="overflow-hidden pb-25">
      <table className="w-full text-sm text-left text-[var(--color-secondary)]">
        <thead>
          <tr className="border-b-2 border-black">
            <th className="px-4 py-2">Patient</th>
            <th className="px-4 py-2">Provider</th>
            <th className="px-4 py-2">Procedure</th>
            <th className="px-4 py-2">Date</th>
            <th className="px-4 py-2">Status</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b border-[var(--color-3)]">
            <td className="px-4 py-5">John Doe</td>
            <td className="px-4 py-5">Dr. Peter Jackson</td>
            <td className="px-4 py-5">CXURN: Culture Urine: ICD10: A01.04</td>
            <td className="px-4 py-5">Apr 29, 2025</td>
            <td className="px-4 py-5">
              <span className="bg-green-500 text-white px-3 py-1 rounded text-xs">Completed</span>
            </td>
          </tr>
          <tr className="border-b border-[var(--color-3)]">
            <td className="px-4 py-5">John Doe</td>
            <td className="px-4 py-5">Dr. Peter Jackson</td>
            <td className="px-4 py-5">CXURN: Culture Urine: ICD10: A01.04</td>
            <td className="px-4 py-5">Apr 29, 2025</td>
            <td className="px-4 py-5">
              <span className="bg-purple-500 text-white px-3 py-1 rounded text-xs">Pending</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</main>

    </div>
  );
};

export default LabResults;
