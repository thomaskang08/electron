import { useState } from 'react';
import { Search, Archive, Trash2, Flag } from 'lucide-react';

interface Email {
  id: string;
  from: string;
  subject: string;
  date: string;
  unread?: boolean;
  body?: string;
}

const getPreview = (body?: string, length: number = 200) => {
  if (!body) return '';
  return (
    body.split('\n')[0].substring(0, length) +
    (body.length > length ? '...' : '')
  );
};

const emails: Email[] = [
  {
    id: '3',
    from: 'dev@laura.ai',
    subject: 'On-Call Shift Notice: Your Rotation Has Started',
    date: 'Today 10:00 PM',
    unread: true,
    body: 'Developer On-Call Notice\n\nThis is an automated notification that your on-call shift has begun.',
  },
  {
    id: '1',
    from: 'hr@laura.ai',
    subject: 'ACTION REQUIRED: NDA Signature - Immediate Compliance Needed',
    date: 'Today 9:01 AM',
    unread: true,
  },
  {
    id: '2',
    from: 'announcement@laura.ai',
    subject:
      'Company-Wide Announcement: Enhanced Security and Privacy Measures',
    date: 'Today 9:00 AM',
    unread: true,
    body: 'All Team Members,\n\nDue to the incident, enhanced security and privacy measures are now enforced across all Laura.ai systems effective immediately.\n\nKey Changes:\n\n• All emails dated in 2027 have been deleted from the system\n• All chat messages across all channels have been wiped\n• File permissions have been updated with stricter access controls\n• Multi-factor authentication is now mandatory for all accounts\n• Data retention policies have been revised and enforced\n\nWhat This Means for You:\n- Review and update your file access permissions\n- Re-authenticate all connected applications\n- Contact IT if you require access to specific archived materials\n\nWe appreciate your understanding as we prioritize the security and privacy of our systems and data.\n\nFor questions or concerns, please reach out to security@laura.ai.\n\nThank you,\nLaura.ai Leadership Team',
  },
  {
    id: '0',
    from: 'notification@laura.ai',
    subject: 'System Notice: Email Data Deletion Completed',
    date: '4 days ago',
    unread: false,
    body: 'System Notification\n\nAll email data has been purged from the system.\nNormal email operations have resumed. No action required.\n\n\nThis is an automated message. Please do not reply.',
  },
];

const folders = ['Inbox', 'Sent', 'Drafts', 'Archive', 'Spam'];

export function EmailApp() {
  const [selectedEmail, setSelectedEmail] = useState<Email | null>(emails[0]);
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="h-full flex bg-white">
      {/* Sidebar */}
      <div className="w-64 border-r border-gray-200 flex flex-col">
        {/* Search */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded hover:border-gray-400 transition-colors">
            <Search size={16} strokeWidth={1.5} className="text-gray-600" />
            <input
              type="text"
              placeholder="Search mail..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 outline-none text-sm bg-transparent"
            />
          </div>
        </div>

        {/* Folders */}
        <div className="flex-1 overflow-y-auto">
          {folders.map((folder) => (
            <button
              key={folder}
              className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 transition-colors border-l-2 border-transparent hover:border-gray-400"
            >
              {folder}
            </button>
          ))}
        </div>

        {/* Labels section */}
        <div className="border-t border-gray-200 p-4">
          <button className="text-xs text-gray-600 hover:text-gray-900 font-medium">
            + Add Label
          </button>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex">
        {/* Email list */}
        <div className="w-96 border-r border-gray-200 flex flex-col overflow-hidden">
          {/* Header */}
          <div className="p-4 border-b border-gray-200">
            <h2 className="text-sm font-medium text-gray-900">Inbox</h2>
            <p className="text-xs text-gray-600 mt-1">
              {emails.length} messages
            </p>
          </div>

          {/* Emails list */}
          <div className="flex-1 overflow-y-auto">
            {emails.map((email) => (
              <button
                key={email.id}
                onClick={() => setSelectedEmail(email)}
                className={`w-full text-left px-4 py-3 border-b border-gray-200 hover:bg-gray-50 transition-colors ${
                  selectedEmail?.id === email.id ? 'bg-gray-100' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <p
                      className={`text-sm ${email.unread ? 'font-semibold text-gray-900' : 'font-medium text-gray-700'}`}
                    >
                      {email.from}
                    </p>
                    <p className="text-xs text-gray-600 mt-0.5 truncate">
                      {email.subject}
                    </p>
                    <p className="text-xs text-gray-500 mt-1 truncate">
                      {getPreview(email.body)}
                    </p>
                  </div>
                  {email.unread && (
                    <div className="w-2 h-2 rounded-full bg-gray-900 flex-shrink-0 mt-1" />
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Email viewer */}
        {selectedEmail && (
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Email header */}
            <div className="border-b border-gray-200 p-6">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex-1">
                  <h1 className="text-lg font-medium text-gray-900">
                    {selectedEmail.subject}
                  </h1>
                  <p className="text-sm text-gray-600 mt-1">
                    From: {selectedEmail.from}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    {selectedEmail.date}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-2 hover:bg-gray-100 rounded transition-colors">
                    <Archive
                      size={18}
                      strokeWidth={1.5}
                      className="text-gray-600"
                    />
                  </button>
                  <button className="p-2 hover:bg-gray-100 rounded transition-colors">
                    <Trash2
                      size={18}
                      strokeWidth={1.5}
                      className="text-gray-600"
                    />
                  </button>
                  <button className="p-2 hover:bg-gray-100 rounded transition-colors">
                    <Flag
                      size={18}
                      strokeWidth={1.5}
                      className="text-gray-600"
                    />
                  </button>
                </div>
              </div>
            </div>

            {/* Email body */}
            <div className="flex-1 overflow-y-auto p-6">
              <div className="text-sm leading-relaxed text-gray-700 whitespace-pre-wrap">
                {selectedEmail.body}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
