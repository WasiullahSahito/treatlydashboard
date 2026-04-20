import { IoMdClose } from 'react-icons/io';

const Modal = ({ isOpen, onClose, title, children, footer }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4">
            <div
                className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-full overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex justify-between items-center p-4 border-b sticky top-0 bg-white z-10">
                    <h3 className="text-xl font-semibold text-gray-800">{title}</h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                        <IoMdClose size={24} />
                    </button>
                </div>

                <div className="p-6">{children}</div>

                {footer && (
                    <div className="flex justify-end items-center p-4 border-t sticky bottom-0 bg-white z-10">
                        {footer}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Modal;