import { Conversation, Message } from "@/types";

export const mockMessages: Message[] = [
  {
    id: "m1",
    senderId: "u1",
    receiverId: "u2",
    listingId: "l1",
    text: "Hi, is this loft space still available?",
    timestamp: "2025-06-01T10:30:00Z",
    read: true
  },
  {
    id: "m2",
    senderId: "u2",
    receiverId: "u1",
    listingId: "l1",
    text: "Yes, it's still available! When would you like to use it?",
    timestamp: "2025-06-01T11:15:00Z",
    read: true
  },
  {
    id: "m3",
    senderId: "u1",
    receiverId: "u2",
    listingId: "l1",
    text: "Great! I'm looking to store some furniture for about 3 months. Is that possible?",
    timestamp: "2025-06-01T11:45:00Z",
    read: true
  },
  {
    id: "m4",
    senderId: "u2",
    receiverId: "u1",
    listingId: "l1",
    text: "Absolutely, that works for me. Would you like to come see the space first?",
    timestamp: "2025-06-01T12:30:00Z",
    read: false
  },
  {
    id: "m5",
    senderId: "u1",
    receiverId: "u3",
    listingId: "l2",
    text: "Hello, I'm interested in your garage space. Is it suitable for storing a motorcycle?",
    timestamp: "2025-06-02T09:20:00Z",
    read: true
  },
  {
    id: "m6",
    senderId: "u3",
    receiverId: "u1",
    listingId: "l2",
    text: "Hi there! Yes, it's perfect for a motorcycle. It has a concrete floor and is very secure.",
    timestamp: "2025-06-02T10:05:00Z",
    read: false
  }
];

export const mockConversations: Conversation[] = [
  {
    id: "c1",
    participants: ["u1", "u2"],
    listingId: "l1",
    lastMessage: mockMessages[3],
    unreadCount: 1
  },
  {
    id: "c2",
    participants: ["u1", "u3"],
    listingId: "l2",
    lastMessage: mockMessages[5],
    unreadCount: 1
  }
];