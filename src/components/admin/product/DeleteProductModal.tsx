import Modal from "../../common/Modal";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  productName: string | null; // The name of the product to delete
}

const DeleteProductModal = ({ isOpen, onClose, onConfirm, productName }: Props) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Delete Product">
      <div className="space-y-4">
        <p>
          Are you sure you want to delete the product{" "}
          <span className="font-bold">{productName}</span>? This action cannot be undone.
        </p>
        <div className="flex justify-end gap-4">
          <button
            onClick={onClose}
            className="bg-gray-300 text-black px-4 py-2 rounded-lg"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="bg-red-500 text-white px-4 py-2 rounded-lg"
          >
            Delete
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default DeleteProductModal;