import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useForm } from "react-hook-form";
import {
  FiX,
  FiArrowRight,
  FiCheckCircle,
  FiAlertCircle,
  FiLoader,
} from "react-icons/fi";

// EmailJS
import emailjs from "@emailjs/browser";

// Event Modal Context
import { useEventModal } from "../context/EventModalContext";

import "./EventModal.css";

// Event Categories
const eventTypes = [
  "Government Events & Summits",
  "Corporate Conferences",
  "Auto & Product Launches",
  "Dealer Meets",
  "Exhibitions & Brand Activations",
  "Sports & Live Events",
];

// EmailJS Configuration
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

function EventModal() {
  const { isOpen, closeModal } = useEventModal();

  const dialogRef = useRef(null);
  const submittingRef = useRef(false);

  // Submission Status
  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  // React Hook Form
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      firstName: "",
      surname: "",
      phone: "",
      email: "",
      eventType: "",
    },
  });

  // Prevent background scrolling and manage focus
  useEffect(() => {
    const dialog = dialogRef.current;

    if (!isOpen || !dialog) return;

    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;

    document.body.style.overflow = "hidden";

    if (!dialog.open) {
      dialog.showModal();
    }

    return () => {
      document.body.style.overflow = previousOverflow;

      if (dialog.open) {
        dialog.close();
      }

      previousFocus?.focus();
    };
  }, [isOpen]);

  // Handle Modal Close
  const handleClose = () => {
    if (submittingRef.current || isSubmitting) return;

    setStatus({
      type: "",
      message: "",
    });

    closeModal();
  };

  // ==============================
  // EMAILJS FORM SUBMISSION
  // ==============================

  const onSubmit = async (data) => {
    // Prevent duplicate submissions
    if (submittingRef.current) return;

    submittingRef.current = true;

    setStatus({
      type: "",
      message: "",
    });

    try {
      // Check EmailJS configuration
      if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
        throw new Error("EmailJS configuration is missing.");
      }

      // Prepare customer details
      const templateParams = {
        firstName: data.firstName.trim(),
        surname: data.surname.trim(),
        phone: data.phone.trim(),
        email: data.email.trim(),
        eventType: data.eventType,
      };

      // Send enquiry through EmailJS
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        templateParams,
        {
          publicKey: PUBLIC_KEY,
        }
      );

      // Success Message
      setStatus({
        type: "success",
        message:
          "Thank you! Your event enquiry has been submitted successfully. Our team will contact you shortly.",
      });

      // Clear form fields
      reset();

    } catch (error) {
      console.error(
        "EmailJS submission failed:",
        error.status || "",
        error.text || error.message
      );

      // Error Message
      setStatus({
        type: "error",
        message:
          "Unable to submit your enquiry. Please try again or contact us directly.",
      });

    } finally {
      submittingRef.current = false;
    }
  };

  if (!isOpen) return null;

  return createPortal(
    <dialog
      ref={dialogRef}
      className="ib-event-modal"
      aria-labelledby="event-modal-title"
      onCancel={(event) => {
        event.preventDefault();
        handleClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          handleClose();
        }
      }}
    >
      <div className="ib-event-modal-content">

        {/* CLOSE BUTTON */}

        <button
          type="button"
          className="ib-modal-close"
          onClick={handleClose}
          disabled={isSubmitting}
          aria-label="Close enquiry form"
        >
          <FiX />
        </button>

        {/* FORM HEADING */}

        <div className="ib-modal-heading">
          <span>INSPIREBLISS EVENTS</span>

          <h2 id="event-modal-title">
            Plan Your <em>Event.</em>
          </h2>

          <p>
            Tell us about your upcoming event.
            Let's create something extraordinary
            together.
          </p>
        </div>

        {/* SUCCESS SCREEN */}

        {status.type === "success" ? (

          <div
            className="ib-form-success"
            role="status"
          >
            <div className="ib-success-icon">
              <FiCheckCircle />
            </div>

            <h3>Thank You!</h3>

            <p>{status.message}</p>

            <button
              type="button"
              className="ib-modal-submit"
              onClick={handleClose}
            >
              Close
              <FiArrowRight />
            </button>
          </div>

        ) : (

          /* EVENT ENQUIRY FORM */

          <form
            className="ib-event-form"
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            aria-busy={isSubmitting}
          >

            {/* FIRST NAME AND SURNAME */}

            <div className="ib-form-row">

              <div className="ib-form-group">
                <label htmlFor="firstName">
                  First Name *
                </label>

                <input
                  id="firstName"
                  type="text"
                  placeholder="Enter first name"
                  autoComplete="given-name"
                  readOnly={isSubmitting}
                  {...register("firstName", {
                    required: "First name is required",
                    validate: (value) =>
                      value.trim().length >= 2 ||
                      "Enter at least 2 characters",
                  })}
                />

                {errors.firstName && (
                  <small className="ib-form-error">
                    {errors.firstName.message}
                  </small>
                )}
              </div>

              <div className="ib-form-group">
                <label htmlFor="surname">
                  Surname *
                </label>

                <input
                  id="surname"
                  type="text"
                  placeholder="Enter surname"
                  autoComplete="family-name"
                  readOnly={isSubmitting}
                  {...register("surname", {
                    required: "Surname is required",
                    validate: (value) =>
                      value.trim().length > 0 ||
                      "Enter your surname",
                  })}
                />

                {errors.surname && (
                  <small className="ib-form-error">
                    {errors.surname.message}
                  </small>
                )}
              </div>

            </div>

            {/* CONTACT NUMBER */}

            <div className="ib-form-group">
              <label htmlFor="phone">
                Contact Number *
              </label>

              <input
                id="phone"
                type="tel"
                inputMode="numeric"
                placeholder="Enter 10-digit mobile number"
                autoComplete="tel"
                maxLength={10}
                readOnly={isSubmitting}
                {...register("phone", {
                  required: "Contact number is required",
                  pattern: {
                    value: /^[6-9]\d{9}$/,
                    message:
                      "Enter a valid Indian mobile number",
                  },
                })}
              />

              {errors.phone && (
                <small className="ib-form-error">
                  {errors.phone.message}
                </small>
              )}
            </div>

            {/* EMAIL ADDRESS */}

            <div className="ib-form-group">
              <label htmlFor="email">
                Email Address *
              </label>

              <input
                id="email"
                type="email"
                placeholder="Enter your email address"
                autoComplete="email"
                readOnly={isSubmitting}
                {...register("email", {
                  required: "Email address is required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Enter a valid email address",
                  },
                })}
              />

              {errors.email && (
                <small className="ib-form-error">
                  {errors.email.message}
                </small>
              )}
            </div>

            {/* EVENT TYPE */}

            <div className="ib-form-group">
              <label htmlFor="eventType">
                Event Type *
              </label>

              <select
                id="eventType"
                disabled={isSubmitting}
                {...register("eventType", {
                  required: "Please select an event type",
                  validate: (value) =>
                    eventTypes.includes(value) ||
                    "Select a valid event type",
                })}
              >
                <option value="" disabled>
                  Select your event type
                </option>

                {eventTypes.map((event) => (
                  <option key={event} value={event}>
                    {event}
                  </option>
                ))}
              </select>

              {errors.eventType && (
                <small className="ib-form-error">
                  {errors.eventType.message}
                </small>
              )}
            </div>

            {/* ERROR MESSAGE */}

            {status.type === "error" && (
              <div
                className="ib-form-status ib-status-error"
                role="alert"
              >
                <FiAlertCircle />
                <span>{status.message}</span>
              </div>
            )}

            {/* SUBMIT BUTTON */}

            <button
              type="submit"
              className="ib-modal-submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <FiLoader className="ib-submit-spinner" />
                  Sending Enquiry...
                </>
              ) : (
                <>
                  Submit Enquiry
                  <FiArrowRight />
                </>
              )}
            </button>

            <p className="ib-modal-privacy">
              Your information will be used for your
              event enquiry.
            </p>

          </form>

        )}

      </div>
    </dialog>,
    document.body
  );
}

export default EventModal;