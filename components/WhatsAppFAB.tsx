import { MessageCircle } from "lucide-react";

export function WhatsAppFAB() {
  const whatsappNumber = "+2348023567901"; // Replace with real number
  const message = encodeURIComponent("Hello LuxeSpace, I'd like to inquire about your design services.");

  return (
    <a
      href={`https://wa.me/${whatsappNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 hover:scale-110 transition-all duration-300 flex items-center justify-center"
      aria-label="Chat with us on WhatsApp"
    >
      <MessageCircle size={28} />
    </a>
  );
}
