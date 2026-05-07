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
      <div className="bg-stone-900 text-white rounded-2xl p-8">
        {/* Header */}
        <h3 className="font-display text-3xl mb-2">Enquire Now</h3>
        <p className="font-body text-stone-400 text-sm mb-8 leading-relaxed">
          Contact us to schedule a viewing or get more information about this apartment.
        </p>

        {/* Contact options */}
        <div className="flex flex-col gap-4">
          <a
            href={`tel:${phone.replace(/\s/g, '')}`}
            className="flex items-center gap-4 p-5 bg-white/10 rounded-xl hover:bg-white/15 transition group"
          >
            {/* Phone icon */}
            <span className="w-11 h-11 rounded-full bg-gold-400/20 flex items-center justify-center flex-shrink-0 group-hover:bg-gold-400/30 transition">
              <svg className="w-5 h-5 text-gold-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.338c0-1.243 1.016-2.25 2.27-2.25h.95c.432 0 .825.267.984.671l1.39 3.473a1.08 1.08 0 01-.244 1.18l-.91.91a.75.75 0 00-.157.84 10.503 10.503 0 005.196 5.196.75.75 0 00.84-.157l.91-.91a1.08 1.08 0 011.18-.244l3.473 1.39c.404.16.671.552.671.984v.95c0 1.254-1.007 2.27-2.25 2.27C7.547 21.75 2.25 16.453 2.25 6.338z" />
              </svg>
            </span>
            <div>
              <p className="font-body text-xs text-stone-400 mb-0.5">Call us</p>
              <p className="font-body text-base text-white font-medium">{phone}</p>
            </div>
          </a>

          <a
            href={`mailto:${email}`}
            className="flex items-center gap-4 p-5 bg-white/10 rounded-xl hover:bg-white/15 transition group"
          >
            {/* Email icon */}
            <span className="w-11 h-11 rounded-full bg-gold-400/20 flex items-center justify-center flex-shrink-0 group-hover:bg-gold-400/30 transition">
              <svg className="w-5 h-5 text-gold-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
              </svg>
            </span>
            <div>
              <p className="font-body text-xs text-stone-400 mb-0.5">Email us</p>
              <p className="font-body text-sm text-white break-all">{email}</p>
            </div>
          </a>
        </div>

        {/* WhatsApp CTA */}
        <div className="mt-6 pt-6 border-t border-white/10">
          <a
            href={`https://wa.me/${phone.replace(/\D/g, '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-body font-medium py-4 rounded-xl transition text-base shadow-sm hover:shadow-md"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current flex-shrink-0">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
            Book via WhatsApp
          </a>
        </div>

        <p className="font-body text-stone-500 text-xs text-center mt-5">
          Available 9am – 8pm, 7 days a week
        </p>
      </div>
    </div>
  );
}
