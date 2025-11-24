import React from 'react';
import { MessageCircle } from 'lucide-react';

const LiveChat = () => {
  // WhatsApp Number: +212 7 07 73 73 73
  const whatsappUrl = "https://wa.me/212707737373";

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-green-500 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center hover:bg-green-600"
      aria-label="Contact us on WhatsApp"
    >
      <MessageCircle className="h-8 w-8" />
    </a>
  );
};

export default LiveChat;