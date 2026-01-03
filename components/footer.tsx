import Link from "next/link"

export function Footer() {
  return (
    <footer className="w-full border-t bg-background pt-12 pb-8">
      <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div className="col-span-2 md:col-span-1">
          <h3 className="text-lg font-bold mb-4">Smike Ecommmerce</h3>
          <p className="text-sm text-muted-foreground">
            Experience the finest collection of curated products designed for the modern lifestyle.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider mb-4">Shop</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>
              <Link href="/products?category=electronics" className="hover:text-primary">
                Electronics
              </Link>
            </li>
            <li>
              <Link href="/products?category=fashion" className="hover:text-primary">
                Fashion
              </Link>
            </li>
            <li>
              <Link href="/products?category=home" className="hover:text-primary">
                Home & Living
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider mb-4">Support</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>
              <Link href="#" className="hover:text-primary">
                Contact Us
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-primary">
                Shipping Info
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-primary">
                Returns
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider mb-4">Company</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>
              <Link href="#" className="hover:text-primary">
                About Us
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-primary">
                Careers
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-primary">
                Privacy Policy
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
        <p>© 2026 Smike Ecommerce Inc. All rights reserved.</p>
      </div>
    </footer>
  )
}
