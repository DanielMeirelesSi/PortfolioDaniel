"use client";

import { useLang } from "@/context/lang";
import { socials } from "@/data/content";
import { LinkedInIcon, MailIcon, WhatsAppIcon } from "./Icons";

export default function Contact() {
  const { t } = useLang();

  return (
    <section className="in" id="contato">
      <h2 className="sec-title">{t.contactTitle}</h2>
      <p className="contact-lead">{t.contactLead}</p>
      <p className="sub">{t.contactSub}</p>
      <div className="contact-actions">
        <a className="cbtn mail" href={`https://mail.google.com/mail/?view=cm&fs=1&to=${socials.email}`}>
          {MailIcon}
          {t.contactEmailBtn}
        </a>
        <a className="cbtn linkedin" href={socials.linkedin}>
          {LinkedInIcon}
          {t.contactLinkedinBtn}
        </a>
        <a className="cbtn whatsapp" href={`https://wa.me/${socials.whatsapp}`}>
          {WhatsAppIcon}
          {t.contactWhatsappBtn}
        </a>
      </div>
    </section>
  );
}
