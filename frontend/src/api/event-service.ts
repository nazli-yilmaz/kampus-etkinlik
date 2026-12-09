import apiClient from "./client";
import type {
  CampusEvent,
  Category,
  EventPayload,
} from "../types/campus-event";

export interface GetEventsParams {
  search?: string;
  category?: Category | "";
}

export async function getEvents(
  params?: GetEventsParams
): Promise<CampusEvent[]> {
  const query: Record<string, string> = {};
  if (params?.search && params.search.trim()) {
    query.search = params.search.trim();
  }
  if (params?.category) {
    query.category = params.category;
  }

  const response = await apiClient.get<CampusEvent[]>("/events", {
    params: query,
  });
  return response.data;
}

export async function getUpcomingEvents(): Promise<CampusEvent[]> {
  const response = await apiClient.get<CampusEvent[]>("/events/upcoming");
  return response.data;
}

export async function getEventById(id: string): Promise<CampusEvent> {
  const response = await apiClient.get<CampusEvent>(`/events/${id}`);
  return response.data;
}

export async function createEvent(data: EventPayload): Promise<CampusEvent> {
  const response = await apiClient.post<CampusEvent>("/events", data);
  return response.data;
}

export async function updateEvent(
  id: string,
  data: Partial<EventPayload>
): Promise<CampusEvent> {
  const response = await apiClient.patch<CampusEvent>(`/events/${id}`, data);
  return response.data;
}

export async function deleteEvent(id: string): Promise<void> {
  await apiClient.delete(`/events/${id}`);
}
