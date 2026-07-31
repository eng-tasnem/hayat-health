import { HeartPulse, Phone, Instagram } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-surface-container-lowest border-t border-outline-variant/10 w-full pt-10 pb-8 px-4 md:px-margin-desktop mt-auto">
      <div className="max-w-container-max mx-auto">
        {/* Contact bar */}
        <div className="flex flex-col md:flex-row-reverse items-center justify-between gap-4 pb-8 border-b border-outline-variant/10">
          <div className="flex items-center gap-2 font-bold text-primary text-lg">
            <span>حيوية</span>
            <HeartPulse className="w-5 h-5" />
          </div>
          <div className="flex flex-wrap items-center justify-center gap-6 flex-row-reverse">
            <a
              href="https://www.instagram.com/tasneemfiw?igsh=Nm44ZWZpenZjcGlz"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-on-surface-variant hover:text-secondary transition-colors"
            >
              <Instagram className="w-5 h-5" />
              <span>tasneemfiw@</span>
            </a>
            <a
              href="tel:+963954704316"
              className="flex items-center gap-2 text-sm text-on-surface-variant hover:text-primary transition-colors"
              dir="ltr"
            >
              <Phone className="w-5 h-5" />
              <span>+963 954 704 316</span>
            </a>
          </div>
        </div>

        {/* Links */}
        <div className="flex flex-col md:flex-row-reverse justify-between items-center gap-4 mt-6">
          <div className="flex gap-6 flex-row-reverse">
            <a className="text-caption-sm text-on-surface-variant hover:text-primary transition-colors" href="#">إخلاء المسؤولية الطبية</a>
            <a className="text-caption-sm text-on-surface-variant hover:text-primary transition-colors" href="#">سياسة الخصوصية</a>
            <a className="text-caption-sm text-on-surface-variant hover:text-primary transition-colors" href="#">شروط الخدمة</a>
          </div>
          <p className="text-caption-sm text-on-surface-variant">© 2024 حيوية. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  )
}
