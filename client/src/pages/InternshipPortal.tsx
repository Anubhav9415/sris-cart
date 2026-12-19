import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";

interface InternshipPortalProps {
  page?: "index.html" | "internships.html";
}

/**
 * Fallback wrapper when navigating to /internship via client-side React Router.
 * Direct browser requests are served directly from /public/internship via Vite/Vercel.
 */
const InternshipPortal: React.FC<InternshipPortalProps> = ({ page = "index.html" }) => {
  const { search, hash } = useLocation();

  useEffect(() => {
    document.title =
      page === "internships.html"
        ? "Internships | Sriscart Technologies Pvt. Ltd."
        : "Sriscart Technologies Pvt. Ltd. | AI-Native Software Development Company";
  }, [page]);

  const src = `/internship/${page}${search}${hash}`;

  return (
    <iframe
      src={src}
      title="Sriscart Technologies Pvt. Ltd."
      className="w-screen h-screen border-0 block"
    />
  );
};

export default InternshipPortal;
