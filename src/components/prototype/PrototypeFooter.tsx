import Image from "next/image";
import Link from "next/link";
import {
  BUSINESS_EMAIL,
  BUSINESS_PHONE_DISPLAY,
  BUSINESS_PHONE_TEL,
} from "@/lib/contact/constants";
import { IconArrowNE } from "@/components/ui/ProtoIcons";

export default function PrototypeFooter() {
  const year = new Date().getFullYear();

  return (
    <footer>
      <div className="proto-footer-bar items-start min-[961px]:items-center">
        <span>DIALED IN ELECTRIC INC. · ROSEBURG, OREGON</span>
        <a
          href={`tel:${BUSINESS_PHONE_TEL}`}
          className="hover:text-white transition-colors"
          data-track="phone_click"
          data-track-location="footer"
        >
          {BUSINESS_PHONE_DISPLAY}
          <IconArrowNE className="proto-icon proto-icon--ne" size={11} />
        </a>
        <a
          href={`mailto:${BUSINESS_EMAIL}`}
          className="hover:text-white transition-colors normal-case tracking-normal"
          data-track="email_click"
          data-track-location="footer"
        >
          {BUSINESS_EMAIL}
        </a>
        <span>OREGON CCB #228668</span>
        <div className="flex max-w-full flex-wrap items-center gap-4">
          <a
            href="https://www.bbb.org/us/or/roseburg/profile/general-contractor/dialed-in-electric-inc-1296-1000096705"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block w-fit shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            aria-label="Verify Dialed In Electric’s BBB accreditation (opens in a new tab)"
          >
            <Image
              src="/brand/bbb-accredited-business.svg"
              alt="BBB Accredited Business"
              width={176}
              height={67}
              className="h-auto w-[176px]"
              unoptimized
            />
          </a>
          <Link
            href="/generators"
            className="inline-block w-fit shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            aria-label="Generac Authorized Dealer — explore generator installation"
          >
            <Image
              src="/brand/generac-authorized-dealer.webp"
              alt="Generac Authorized Dealer"
              width={140}
              height={70}
              className="h-auto w-[140px]"
              unoptimized
            />
          </Link>
        </div>
        <Link href="/privacy" className="hover:text-white transition-colors">
          Privacy
        </Link>
      </div>
      <div className="proto-kxd-credit">
        <span>© {year} Dialed In Electric Inc.</span>
        <p className="proto-kxd-credit__attribution">
          Digital experience designed and developed by{" "}
          <a
            href="https://www.kreatebydesign.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Kreate by Design
          </a>
        </p>
      </div>
    </footer>
  );
}