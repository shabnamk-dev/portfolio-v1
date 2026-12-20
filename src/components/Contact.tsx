import CopyEmailButton from "./CopyEmailButton";
import InquiryForm from "./InquiryForm";
import { CONTACT_EMAIL } from "@/lib/contact";

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <h2>
        Say{" "}
        <span className="uw">
          hi
          <svg
            viewBox="0 0 100 18"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              className="scribble"
              d="M2 10 C 20 3, 36 16, 58 8 S 88 12, 98 5"
            />
          </svg>
        </span>
        .
      </h2>
      <div className="mailrow">
        <code id="mailText">{CONTACT_EMAIL}</code>
        <CopyEmailButton email={CONTACT_EMAIL} targetId="mailText" />
      </div>
      <p className="hand mailnote">email is the fastest way to reach me</p>
      <div className="textlinks">
        <a className="tlink" href={`mailto:${CONTACT_EMAIL}`}>
          Open in my mail app
        </a>
        <a
          className="tlink"
          href="https://github.com/shabnamk-dev"
          target="_blank"
          rel="noopener"
        >
          GitHub
        </a>
        <a
          className="tlink"
          href="https://www.linkedin.com/in/shabnam-khan-836602396/"
          target="_blank"
          rel="noopener"
        >
          LinkedIn
        </a>
      </div>

      <InquiryForm />
    </section>
  );
}
