import { FaInstagram, FaTiktok, FaFacebook } from "react-icons/fa";

const socialLinks = [
    { href: "https://www.instagram.com/splendidafricanhairbraiding?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==", icon: <FaInstagram /> },
    { href: "https://vm.tiktok.com/ZMH7RBhdfCFn6-K0Ohw/", icon: <FaTiktok /> },
    { href: "https://www.facebook.com/profile.php?id=100042580736126", icon: <FaFacebook /> },
];

const Footer = () => {
    return (
        <footer className="w-screen bg-blue-300 py-4 text-blue-200">
            <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 md:flex-row">
                <p className="text-center text-sm font-light md:text-left">
                    © Splendid African Hair Braiding 2025. All rights reserved
                </p>

                <div className="flex justify-center gap-4  md:justify-start">
                    {socialLinks.map((link, index) => (
                        <a
                            key={index}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-200 transition-colors duration-500 ease-in-out hover:text-violet-300"
                        >
                            {link.icon}
                        </a>
                    ))}
                </div>

                <a
                    href="#privacy-policy"
                    className="text-center text-sm font-light hover:underline md:text-right"
                >
                    Privacy Policy
                </a>
            </div>
        </footer>
    );
};

export default Footer;