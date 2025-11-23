import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function FloatingChatbot() {
  const handleChatClick = () => {
    // You can add chat functionality here later
    // For now, it's just a visual element
    console.log("Chat icon clicked");
  };

  return (
    <div className="fixed bottom-24 right-4 md:right-8 z-50">
      {/* Floating Chat Icon */}
      <Button
        onClick={handleChatClick}
        className="w-14 h-14 bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 flex items-center justify-center"
        data-testid="floating-chat-icon"
        aria-label="Open chat"
      >
        <MessageCircle className="w-6 h-6" />
      </Button>
    </div>
  );
}