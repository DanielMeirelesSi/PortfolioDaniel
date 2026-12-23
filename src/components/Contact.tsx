"use client";

import { useLang } from "@/context/lang";
import { socials } from "@/data/content";

export default function Contact() {
  const { t } = useLang();

  return (
    <section className="in" id="contato">
      <h2 className="sec-title">{t.contactTitle}</h2>
      <p className="contact-lead">{t.contactLead}</p>
      <p className="sub">{t.contactSub}</p>
      <div className="row">
        <a className="cta" href={`https://mail.google.com/mail/?view=cm&fs=1&to=${socials.email}`}>
          {t.contactEmailBtn}
        </a>
        <a className="showbtn" href={socials.linkedin}>
          {t.contactLinkedinBtn}
        </a>
        <a className="showbtn" href={`https://wa.me/${socials.whatsapp}`}>
          {t.contactWhatsappBtn}
        </a>
      </div>
    </section>
  );
}
