import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { getErrorMessage } from "../api/client";
import {
  createEvent as createEventService,
  deleteEvent as deleteEventService,
  getEvents,
  updateEvent as updateEventService,
  type GetEventsParams,
} from "../api/event-service";
import type { CampusEvent, EventPayload } from "../types/campus-event";

interface EventsContextType {
  events: CampusEvent[];
  loading: boolean;
  error: string;
  refreshEvents: (params?: GetEventsParams) => Promise<void>;
  addEvent: (event: EventPayload) => Promise<CampusEvent>;
  updateEvent: (
    id: string,
    updatedEvent: Partial<EventPayload>
  ) => Promise<CampusEvent>;
  deleteEvent: (id: string) => Promise<void>;
}

const EventsContext = createContext<EventsContextType | undefined>(undefined);

interface EventsProviderProps {
  children: ReactNode;
}

export function EventsProvider({ children }: EventsProviderProps) {
  const [events, setEvents] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const refreshEvents = useCallback(async (params?: GetEventsParams) => {
    setLoading(true);
    setError("");
    try {
      const data = await getEvents(params);
      setEvents(data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let isMounted = true;

    async function loadInitialEvents() {
      try {
        const data = await getEvents();
        if (isMounted) {
          setEvents(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(getErrorMessage(err));
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadInitialEvents();

    return () => {
      isMounted = false;
    };
  }, []);

  const addEvent = async (event: EventPayload): Promise<CampusEvent> => {
    const created = await createEventService(event);
    setEvents((currentEvents) => [...currentEvents, created]);
    return created;
  };

  const updateEvent = async (
    id: string,
    updatedEvent: Partial<EventPayload>
  ): Promise<CampusEvent> => {
    const updated = await updateEventService(id, updatedEvent);
    setEvents((currentEvents) =>
      currentEvents.map((event) => (event._id === id ? updated : event))
    );
    return updated;
  };

  const deleteEvent = async (id: string): Promise<void> => {
    await deleteEventService(id);
    setEvents((currentEvents) =>
      currentEvents.filter((event) => event._id !== id)
    );
  };

  return (
    <EventsContext.Provider
      value={{
        events,
        loading,
        error,
        refreshEvents,
        addEvent,
        updateEvent,
        deleteEvent,
      }}
    >
      {children}
    </EventsContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useEvents() {
  const context = useContext(EventsContext);

  if (!context) {
    throw new Error("useEvents, EventsProvider içinde kullanılmalıdır.");
  }

  return context;
}
