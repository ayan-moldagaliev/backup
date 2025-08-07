import type { FC, ReactElement } from 'react';

interface ConfirmModalProps {
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
  buttonTexts: [string, string];
}

const ConfirmModal: FC<ConfirmModalProps> = ({
  message,
  onConfirm,
  onCancel,
  buttonTexts,
}): ReactElement => (
  <div
    aria-labelledby="modal-message"
    aria-modal="true"
    className="modal-backdrop"
    role="dialog"
  >
    <div className="modal">
      <p id="modal-message">{message}</p>
      <div className="modal-buttons">
        <button className="btn btn--cancel" onClick={onCancel} type="button">
          {buttonTexts[0]}
        </button>
        <button className="btn btn--confirm" onClick={onConfirm} type="button">
          {buttonTexts[1]}
        </button>
      </div>
    </div>
  </div>
);

export default ConfirmModal;
