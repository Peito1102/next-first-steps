import type { Metadata } from "next";

export const metadata : Metadata = {
 title: 'Contact Page',
 description: 'Acá esta la página de contacto',
};

const ContactPage = () => {
  return (
    <div>
      <span className="text-7xl">Contact Page</span>
    </div>
  )
}

export default ContactPage
