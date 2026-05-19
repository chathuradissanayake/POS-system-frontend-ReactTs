import type { ReactNode } from "react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

const Modal = ({isOpen, onClose, title, children,}: ModalProps) => {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div onClick={onClose} className="absolute inset-0 bg-black/50"/>
      
      <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-2xl p-6 z-10">
        <div className="flex items-center justify-between mb-6">

          <h2 className="text-2xl font-bold"> {title} </h2>

          <button onClick={onClose} className="text-gray-500 hover:text-black text-xl">
            ✕
          </button>
        </div>

        {/* CONTENT */}
        <div>
          {children}
        </div>

      </div>
    </div>
  );
};

export default Modal;