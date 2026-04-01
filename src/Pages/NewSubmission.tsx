import React, {useState} from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPaperPlane, faFlask, faGear } from "@fortawesome/free-solid-svg-icons";

import logo from "../assets/Images/icon_pathgroup.jpg";
import VennDiagramIcon from "../Components/VennDiagramIcon";

const NewSubmission: React.FC = () => {
  const [openCard, setOpenCard] = useState<string | null>(null);

  const toggleCard = (card: string) => {
    setOpenCard(openCard === card ? null : card);
  };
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
    <main className="flex-1 p-8 ml-10 mr-10 mt-5 mb-5 rounded-lg bg-[var(--color-5)] overflow-hidden">
      {/* Page Title */}
      <h3 className="text-2xl font-bold text-[var(--color-secondary)] mb-4">New Submission</h3>

      {/* Card Wrapper */}
      <div className="border border-[var(--color-3)] rounded-lg p-6 bg-white h-full flex flex-col justify-between">
        {/* Instructions */}
        <p className="text-sm text-[var(--color-secondary)] mb-6">
          Follow the below steps to submit a lab to PathGroup.
        </p>

        {/* Patient Information Card */}
        <div className="border border-[var(--color-3)] rounded-lg mb-4">
          <button
            onClick={() => toggleCard("patient")}
            className="w-full text-left p-4"
          >
            <h4 className="text-lg font-semibold text-[var(--color-secondary)]">Patient Information</h4>
            <p className="text-sm text-[var(--color-6)]">
              Which patient and encounter is the lab associated with?
            </p>
          </button>
         {/* Patient Information Dropdown */}
{openCard === "patient" && (
  <div className="p-4 border-t border-[var(--color-3)] max-h-40 overflow-y-auto">
    <div className="flex space-x-6">
      <div className="flex-1">
        <label className="block font-medium mb-1">
          Find Patient<span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          placeholder="Enter patient name or ID"
          className="w-full border border-[var(--color-3)] rounded-lg px-3 py-2"
        />
      </div>
      <div className="flex-1">
        <label className="block font-medium mb-1">
          Select Encounter<span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          placeholder="Select an encounter"
          className="w-full border border-[var(--color-3)] rounded-lg px-3 py-2"
        />
      </div>
    </div>
  </div>
)}
        </div>

        {/* Lab Order Details Card */}
        <div className="border border-[var(--color-3)] rounded-lg mb-4">
          <button
            onClick={() => toggleCard("lab")}
            className="w-full text-left p-4"
          >
            <h4 className="text-lg font-semibold text-[var(--color-secondary)]">Lab Order Details</h4>
            <p className="text-sm text-[var(--color-6)]">Configure the lab order.</p>
          </button>
          {/* Lab Order Details Dropdown */}
{openCard === "lab" && (
  <div className="p-4 border-t border-[var(--color-3)] max-h-60 overflow-y-auto space-y-4">
    {/* Row 1: Priority + Billing To */}
    <div className="flex space-x-6">
      <div className="flex-1">
        <label className="block mb-1">Priority<span className="text-red-500">*</span></label>
        <input type="text" className="w-full border rounded-lg px-3 py-2" />
      </div>
      <div className="flex-1">
        <label className="block mb-1">Billing To<span className="text-red-500">*</span></label>
        <input type="text" className="w-full border rounded-lg px-3 py-2" />
      </div>
    </div>

    {/* Row 2: Status + ABN Status */}
    <div className="flex space-x-6">
      <div className="flex-1">
        <label className="block mb-1">Status<span className="text-red-500">*</span></label>
        <input type="text" className="w-full border rounded-lg px-3 py-2" />
      </div>
      <div className="flex-1">
        <label className="block mb-1">ABN Status<span className="text-red-500">*</span></label>
        <input type="text" className="w-full border rounded-lg px-3 py-2" />
      </div>
    </div>

    {/* Historical Order (full width) */}
    <div className="flex justify-between items-center border rounded-lg px-3 py-2">
      <div>
        <p className="text-sm font-medium">Historical Order</p>
        <p className="text-xs text-[var(--color-6)]">Mark this entry as a past clinical event.</p>
      </div>
      <label className="inline-flex items-center cursor-pointer">
        <input type="checkbox" className="sr-only peer" />
        <div className="w-10 h-5 bg-gray-300 rounded-full peer-checked:bg-[var(--color-primary)] relative">
          <div className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full transition peer-checked:translate-x-5"></div>
        </div>
      </label>
    </div>

    {/* Row 3: Ordered By + Order Date */}
    <div className="flex space-x-6">
      <div className="flex-1">
        <label className="block mb-1">Ordered By<span className="text-red-500">*</span></label>
        <input type="text" className="w-full border rounded-lg px-3 py-2" />
      </div>
      <div className="flex-1">
        <label className="block mb-1">Order Date<span className="text-red-500">*</span></label>
        <input type="date" className="w-full border rounded-lg px-3 py-2" />
      </div>
    </div>
  </div>
)}

        </div>

        {/* Procedure Order Card */}
        <div className="border border-[var(--color-3)] rounded-lg mb-4">
          <button
            onClick={() => toggleCard("procedure")}
            className="w-full text-left p-4"
          >
            <h4 className="text-lg font-semibold text-[var(--color-secondary)]">Procedure Order</h4>
            <p className="text-sm text-[var(--color-6)]">Define the diagnosis and procedure type.</p>
          </button>
          {/* No dropdown form yet */}
        </div>

        {/* Separation Line + Next Button */}
        <div className="border-t border-[var(--color-3)] pt-4 flex justify-end">
          <button className="bg-[var(--color-2)] text-white px-6 py-2 rounded-lg hover:bg-[var(--color-primary)] transition">
            Next
          </button>
        </div>
      </div>
    </main>
    </div>
  );
};

export default NewSubmission;
