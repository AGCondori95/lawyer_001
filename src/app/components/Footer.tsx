import {Scale, Facebook, Twitter, Linkedin, Instagram} from "lucide-react";

export function Footer() {
  return (
    <footer className='bg-slate-900 text-slate-300'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12'>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8 items-center'>
          {/* Brand */}
          <div>
            <div className='flex items-center gap-3 mb-4'>
              <Scale className='w-8 h-8 text-amber-500' />
              <div>
                <div className='text-white'>LEX CONSULTING</div>
                <div className='text-xs text-slate-400'>Estudio Jurídico</div>
              </div>
            </div>
            <p className='text-slate-400 text-sm'>
              Brindando excelencia legal con compromiso y dedicación desde hace
              más de 20 años.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className='text-white mb-4'>Contacto</h3>
            <div className='flex gap-3 mt-4'>
              <a
                href='#'
                className='w-9 h-9 bg-slate-800 hover:bg-amber-500 rounded-full flex items-center justify-center transition-colors'>
                <Facebook className='w-4 h-4' />
              </a>
              <a
                href='#'
                className='w-9 h-9 bg-slate-800 hover:bg-amber-500 rounded-full flex items-center justify-center transition-colors'>
                <Twitter className='w-4 h-4' />
              </a>
              <a
                href='#'
                className='w-9 h-9 bg-slate-800 hover:bg-amber-500 rounded-full flex items-center justify-center transition-colors'>
                <Linkedin className='w-4 h-4' />
              </a>
              <a
                href='#'
                className='w-9 h-9 bg-slate-800 hover:bg-amber-500 rounded-full flex items-center justify-center transition-colors'>
                <Instagram className='w-4 h-4' />
              </a>
            </div>
          </div>

          <p>© 2026 LEX CONSULTING. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
