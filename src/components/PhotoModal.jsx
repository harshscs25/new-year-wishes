import React, { useEffect, useRef } from 'react';
import { Camera, X } from 'lucide-react';

export default function PhotoModal({ photo, onClose }) {
  const dialogRef = useRef(null);
  const pointerDownOutsideRef = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (photo) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [photo]);

  const handlePointerDown = (e) => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const r = dialog.getBoundingClientRect();
    pointerDownOutsideRef.current =
      e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };

  const handlePointerUp = (e) => {
    const dialog = dialogRef.current;
    if (!dialog || !pointerDownOutsideRef.current) return;
    const r = dialog.getBoundingClientRect();
    const stillOutside =
      e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    if (stillOutside) {
      onClose?.();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="photo-modal-dialog"
      aria-label={photo ? `Memory ${photo.index + 1}` : 'Memory preview'}
      closedby="any"
      onCancel={(e) => {
        e.preventDefault();
        onClose?.();
      }}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
    >
      {photo && (
        <div className="photo-modal-polaroid">
          <button
            type="button"
            className="photo-modal-close"
            onClick={onClose}
            aria-label="Close photo"
            autoFocus
          >
            <X size={20} strokeWidth={1.8} />
          </button>

          <div className="photo-modal-media">
            {!photo.failed ? (
              <img
                src={photo.src}
                alt={`Memory ${photo.index + 1}`}
                className="photo-modal-img"
              />
            ) : (
              <div className="polaroid-placeholder">
                <Camera size={40} strokeWidth={1.4} aria-hidden="true" />
                <span className="polaroid-placeholder-num">
                  Add public/images/photo{photo.index + 1}.jpg
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
