import type { Metadata } from "next";

export const metadata : Metadata = {
 title: 'Pricing Page',
 description: 'Se muestran precios',
};

const PricingPage = () => {
  return (
    <div>
      <span className="text-7xl">Pricing Page</span>
    </div>
  )
}

export default PricingPage
