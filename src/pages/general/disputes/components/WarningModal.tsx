import React from "react";
import images from "../../../../constants/images";

interface WarningModalProps {
  show: boolean;
  onClose: () => void;
}

const WarningModal: React.FC<WarningModalProps> = ({ show, onClose }) => {
  if (!show) return null;
  return (
    <div className="fixed inset-0 z-[200] backdrop-brightness-50 flex items-center justify-center">
      <div className="bg-white rounded-2xl p-6 max-w-sm mx-4 text-center">
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 bg-[#FFE5E5] rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-lg">
              <img src="/public/assets/layout/Warning.svg" alt="" />
            </span>
          </div>
        </div>
        <p className="text-gray-800 mb-6 text-sm leading-relaxed">
          You cannot leave or close this chat until you select who won
        </p>
        <button
          onClick={onClose}
          className="w-full py-2 px-4 border border-gray-200  text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
        >
          Go Back
        </button>
      </div>
    </div>
  );
};

export default WarningModal;
