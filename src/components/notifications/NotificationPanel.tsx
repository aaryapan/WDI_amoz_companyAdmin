import React from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { X, Zap } from 'lucide-react';

interface Notification {
  id: string;
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
}

interface NotificationPanelProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  notifications?: Notification[];
}

// Demo notifications
const DEMO_NOTIFICATIONS: Notification[] = [
  {
    id: '1',
    title: 'Notification title',
    message: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
    read: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Notification title',
    message: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
    read: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: '3',
    title: 'Notification title',
    message: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
    read: true,
    createdAt: new Date().toISOString(),
  },
];

/**
 * NotificationPanel Component
 * Displays a list of notifications in a dialog
 * Follows WDI Coding Standards
 */
export const NotificationPanel: React.FC<NotificationPanelProps> = ({
  open,
  onOpenChange,
  notifications = DEMO_NOTIFICATIONS,
}) => {
  const handleDismiss = (notificationId: string) => {
    // In production, this would call an API to dismiss the notification
    console.log('Dismiss notification:', notificationId);
  };

  const handleAction = (notificationId: string, actionType: 'primary' | 'secondary') => {
    // In production, this would handle notification actions
    console.log('Action:', actionType, 'on notification:', notificationId);
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/50 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 z-50" />
        <Dialog.Content className="fixed right-4 top-20 z-50 w-full max-w-[762px] rounded-[10px] bg-white shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 overflow-hidden max-h-[80vh]">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[#b9b9b9] px-4 py-2 h-[46px]">
            <h3 className="text-[18px] font-normal text-[#1d1d1d]">
              Notifications
            </h3>
            <Dialog.Close className="rounded-sm opacity-70 transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2">
              <X className="h-5 w-5" />
              <span className="sr-only">Close</span>
            </Dialog.Close>
          </div>

          {/* Notifications List */}
          <div className="overflow-y-auto max-h-[calc(80vh-46px)]">
            {notifications.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-gray-500">
                <p className="text-[16px]">No notifications</p>
              </div>
            ) : (
              notifications.map((notification, index) => (
                <div
                  key={notification.id}
                  className={`border border-[#eaecf0] rounded-[14px] p-3 ${
                    !notification.read ? 'bg-[#e6fbfb]' : 'bg-white'
                  } ${index === 0 ? '' : 'border-t-0 rounded-t-none'}`}
                >
                  <div className="flex gap-4 items-start">
                    {/* Icon */}
                    <div className="border border-[#eaecf0] rounded-lg p-2 shrink-0">
                      <Zap className="h-5 w-5 text-[#474747]" />
                    </div>

                    {/* Content */}
                    <div className="flex-1 flex flex-col gap-4">
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center justify-between">
                          <h4 className="text-[14px] font-bold text-[#333333]">
                            {notification.title}
                          </h4>
                          <button
                            onClick={() => handleDismiss(notification.id)}
                            className="text-gray-500 hover:text-gray-700 transition-colors"
                          >
                            <X className="h-5 w-5" />
                          </button>
                        </div>
                        <p className="text-[14px] font-medium text-[#656d76] leading-5 line-clamp-2">
                          {notification.message}
                        </p>
                      </div>

                      {/* Actions */}
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleAction(notification.id, 'secondary')}
                          className="text-[14px] font-bold text-[#656d76] hover:text-gray-800 transition-colors"
                        >
                          Click to action
                        </button>
                        <button
                          onClick={() => handleAction(notification.id, 'primary')}
                          className="text-[14px] font-bold text-[#161619] hover:text-black transition-colors"
                        >
                          Click to action
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

