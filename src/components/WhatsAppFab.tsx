import { waLink } from "@/lib/site";
export function WhatsAppFab() {
  return (
    <a href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat with VELD AND OAK on WhatsApp" data-track="whatsapp_float"
      className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#1f7a4a] text-white shadow-xl hover:bg-[#186038] transition-colors">
      <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.9L2 22l5.25-1.5A9.9 9.9 0 1 0 12.04 2zm0 1.8a8.1 8.1 0 1 1-4.3 15l-.3-.2-3.1.9.9-3-.2-.3A8.1 8.1 0 0 1 12.04 3.8zm-3 3.9c-.2 0-.5.1-.7.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3 2.4 1 2.9.8 3.4.7.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4l-.5-.3-1.8-.9c-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-.9-.4-2-1-2.9-2.3-.1-.2 0-.3.1-.4l.4-.5c.1-.1.2-.3.2-.4l.1-.4-.8-2c-.2-.5-.4-.5-.6-.5z" /></svg>
    </a>
  );
}
