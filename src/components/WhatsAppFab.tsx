export default function WhatsAppFab() {
  const phoneNumber = "212535000000"
  const message = encodeURIComponent("Hello! I'd like to inquire about your services.")

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 end-6 z-50 w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg hover:shadow-xl hover:scale-110 active:scale-95 transition-all flex items-center justify-center"
      aria-label="WhatsApp"
    >
      <span className="material-symbols-outlined text-2xl">chat</span>
    </a>
  )
}
