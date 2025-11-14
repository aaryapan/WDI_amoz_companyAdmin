/**
 * Contact/Message Types and Interfaces
 * Following WDI Coding Standards
 */

export type MessageStatus = 'unread' | 'read' | 'replied';

export type MessagePriority = 'low' | 'medium' | 'high' | 'urgent';

export interface ContactMessage {
  id: string;
  messageId: string;
  senderName: string;
  senderEmail: string;
  senderAvatar?: string;
  subject: string;
  message: string;
  date: string;
  status: MessageStatus;
  priority: MessagePriority;
  phoneNumber?: string;
  replies?: MessageReply[];
}

export interface MessageReply {
  id: string;
  message: string;
  sender: 'admin' | 'user';
  senderName: string;
  date: string;
  time: string;
}

