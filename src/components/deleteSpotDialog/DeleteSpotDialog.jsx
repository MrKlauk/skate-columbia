import { useState } from "react";
import toast from "react-hot-toast";
import { API_BASE_URL } from "../../config";
import "./DeleteSpotDialog.css";

const DeleteSpotDialog = ({ spot, onDelete, onClose }) => {
    const [sending, setSending] = useState(false);

    const onConfirm = async () => {
        setSending(true);
        try {
            const response = await fetch(`${API_BASE_URL}/api/cards/${spot._id}`, {
                method: "DELETE",
            });

            if (response.ok) {
                onDelete(spot._id);
                toast.success("Spot deleted", { className: "toast-success" });
                onClose();
            } else {
                const msg = await response.text();
                toast.error(msg || "Error deleting spot", { className: "toast-error" });
            }
        } catch (err) {
            toast.error("Couldn't connect to server", { className: "toast-error" });
        } finally {
            setSending(false);
        }
    };

    return (
        <div className="dialogue-backdrop" onClick={(e) => {
            if (e.target.classList.contains("dialogue-backdrop")) onClose();
        }}>
            <div className="dialogue delete-spot-dialogue">
                <span className="dialogue-close" onClick={onClose}>&times;</span>
                <div className="dialogue-body">
                    <h2 className="delete-spot-title">Delete Spot</h2>
                    <p className="delete-spot-text">
                        Are you sure you want to delete <strong>{spot.title}</strong>? This can't be undone.
                    </p>
                    <div className="delete-spot-actions">
                        <button className="delete-btn" onClick={onConfirm} disabled={sending}>
                            {sending ? "Deleting..." : "Yes, Delete"}
                        </button>
                        <button className="cancel-btn" onClick={onClose} disabled={sending}>
                            Cancel
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DeleteSpotDialog;