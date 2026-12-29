import {
  createContext,
  useContext,
  useState,
} from "react";

const EventModalContext = createContext(null);

export function EventModalProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = () => {
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
  };

  return (
    <EventModalContext.Provider
      value={{
        isOpen,
        openModal,
        closeModal,
      }}
    >
      {children}
    </EventModalContext.Provider>
  );
}

export function useEventModal() {
  return useContext(EventModalContext);
}