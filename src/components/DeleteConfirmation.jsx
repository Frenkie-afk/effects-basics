import { useEffect } from "react";
import ProgressBar from "./ProgressBar.jsx";

const TIMER = 3000;

export default function DeleteConfirmation({ onConfirm, onCancel }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onConfirm();
    }, TIMER);

    // cleanup function
    // will be executed right before next component rendering or deleting
    return () => {
      console.log("Cleaning up timer");
      clearTimeout(timer);
    };
  }, [onConfirm]);
  // should be careful when setting dependencies as an object or a function because it can lead to an infinite loop
  // in this example we don't have any because this component renders conditionally

  return (
    <div id="delete-confirmation">
      <h2>Are you sure?</h2>

      <p>Do you really want to remove this place?</p>
      <div id="confirmation-actions">
        <button className="button-text" onClick={onCancel}>
          No
        </button>
        <button className="button" onClick={onConfirm}>
          Yes
        </button>
      </div>

      <ProgressBar timer={TIMER} />
    </div>
  );
}
