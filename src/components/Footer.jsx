import { RiFacebookFill, RiTwitterFill, RiInstagramFill } from "@remixicon/react";

const Footer = () => {
  return (
    <footer className="max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-center border-t-2 py-4">
        
        {/* Social Icons */}
        <div className="flex space-x-6 mb-2 md:mb-0">
          <a
            href="https://www.facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit our Facebook page"
            className="text-xl hover:opacity-70 transition"
          >
            <RiFacebookFill />
          </a>

          <a
            href="https://www.twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit our Twitter page"
            className="text-xl hover:opacity-70 transition"
          >
            <RiTwitterFill />
          </a>

          <a
            href="https://www.instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit our Instagram page"
            className="text-xl hover:opacity-70 transition"
          >
            <RiInstagramFill />
          </a>
        </div>

        {/* Copyright */}
        <p className="text-sm text-neutral-500">
          © {new Date().getFullYear()} VastuSpaze. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
