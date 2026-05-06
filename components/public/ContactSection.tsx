// components/public/ContactSection.tsx
export default function ContactSection({
  phone,
  email,
}: {
  phone: string;
  email: string;
}) {
  return (
    <div className="sticky top-24">
      <div className="bg-stone-900 text-white rounded-2xl p-7">
        <h3 className="font-display text-2xl mb-1">Enquire Now</h3>
        <p className="font-body text-stone-400 text-sm mb-6">
          Contact us to schedule a viewing or get more information.
        </p>

        <div className="flex flex-col gap-4">
          <a
            href={`tel:${phone.replace(/\s/g, '')}`}
            className="flex items-center gap-4 p-4 bg-white/10 rounded-xl hover:bg-white/15 transition"
          >
            <span className="text-2xl">📞</span>
            <div>
              <p className="font-body text-xs text-stone-400 mb-0.5">Phone</p>
              <p className="font-body text-sm text-white">{phone}</p>
            </div>
          </a>

          <a
            href={`mailto:${email}`}
            className="flex items-center gap-4 p-4 bg-white/10 rounded-xl hover:bg-white/15 transition"
          >
            <span className="text-2xl">✉️</span>
            <div>
              <p className="font-body text-xs text-stone-400 mb-0.5">Email</p>
              <p className="font-body text-sm text-white break-all">{email}</p>
            </div>
          </a>
        </div>

        <div className="mt-6 pt-6 border-t border-white/10">
          <a
            href={`https://wa.me/${phone.replace(/\D/g, '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-3 bg-[#25D366] text-white font-body py-3 rounded-xl hover:opacity-90 transition text-sm"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
            WhatsApp Us
          </a>
        </div>

        <p className="font-body text-stone-500 text-xs text-center mt-4">
          Available 9am – 8pm, 7 days a week
        </p>
      </div>
    </div>
  );
}
