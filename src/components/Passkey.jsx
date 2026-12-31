import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Lock, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig.js';

const KEYPAD_NUMS = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

export default function Passkey({ isOpen, onClose, onSuccess }) {
  const dialogRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [digits, setDigits] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isShaking, setIsShaking] = useState(false);
  const [lockedInput, setLockedInput] = useState(false);
  const checkTimerRef = useRef(null);

  const pinLength = siteConfig.pin.length || 4;

  const resetState = useCallback(() => {
    setDigits('');
    setErrorMsg('');
    setIsShaking(false);
    setLockedInput(false);
    if (checkTimerRef.current) {
      clearTimeout(checkTimerRef.current);
      checkTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      resetState();
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen, resetState]);

  useEffect(() => {
    return () => {
      if (checkTimerRef.current) clearTimeout(checkTimerRef.current);
    };
  }, []);

  // Progressive enhancement fallback for light dismiss click outside dialog
  const pointerDownOutsideRef = useRef(false);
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

  const handleDigit = useCallback(
    (num) => {
      if (lockedInput || digits.length >= pinLength) return;

      const next = digits + num;
      setDigits(next);
      setErrorMsg('');

      if (next.length === pinLength) {
        setLockedInput(true);
        if (next === siteConfig.pin) {
          checkTimerRef.current = setTimeout(() => {
            onSuccess?.();
          }, 180);
        } else {
          setErrorMsg(siteConfig.passkeyError);
          setIsShaking(true);
          checkTimerRef.current = setTimeout(() => {
            setIsShaking(false);
            setDigits('');
            setLockedInput(false);
          }, 680);
        }
      }
    },
    [digits, lockedInput, onSuccess, pinLength]
  );

  const handleClear = useCallback(() => {
    if (lockedInput) return;
    setDigits('');
    setErrorMsg('');
  }, [lockedInput]);

  // Allow keyboard number entry while open
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key >= '0' && e.key <= '9') {
        handleDigit(e.key);
      } else if (e.key === 'Backspace' || e.key === 'Delete') {
        setDigits((prev) => prev.slice(0, -1));
        setErrorMsg('');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleDigit, isOpen]);

  return (
    <dialog
      ref={dialogRef}
      className="passkey-dialog"
      aria-labelledby="passkey-heading"
      closedby="any"
      onCancel={(e) => {
        e.preventDefault();
        onClose?.();
      }}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
    >
      <motion.div
        className="passkey-inner"
        animate={
          isShaking && !prefersReducedMotion
            ? { x: [0, -10, 10, -8, 8, -4, 4, 0] }
            : { x: 0 }
        }
        transition={{ duration: 0.45, ease: 'easeInOut' }}
      >
        <button
          type="button"
          className="dialog-close-btn"
          onClick={onClose}
          aria-label="Close passkey"
        >
          <X size={18} strokeWidth={1.8} />
        </button>

        <div className="passkey-icon" aria-hidden="true">
          <Lock size={22} strokeWidth={1.8} />
        </div>

        <h1 id="passkey-heading" className="passkey-title">
          {siteConfig.passkeyTitle}
        </h1>

        <div className="pin-dots" aria-label={`Entered ${digits.length} of ${pinLength} digits`}>
          {Array.from({ length: pinLength }).map((_, i) => (
            <span
              key={i}
              className={`pin-dot ${i < digits.length ? 'is-filled' : ''}`}
            />
          ))}
        </div>

        <p className="passkey-feedback" role="status" aria-live="polite">
          {errorMsg}
        </p>

        <div className="keypad-grid" role="group" aria-label="Passkey keypad">
          {KEYPAD_NUMS.map((num) => (
            <button
              key={num}
              type="button"
              className="keypad-btn"
              onClick={() => handleDigit(num)}
              disabled={lockedInput}
            >
              {num}
            </button>
          ))}
          <div className="keypad-spacer" aria-hidden="true" />
          <button
            type="button"
            className="keypad-btn"
            onClick={() => handleDigit('0')}
            disabled={lockedInput}
          >
            0
          </button>
          <button
            type="button"
            className="keypad-btn keypad-btn--clear"
            onClick={handleClear}
            disabled={lockedInput}
          >
            Clear
          </button>
        </div>
      </motion.div>
    </dialog>
  );
}
