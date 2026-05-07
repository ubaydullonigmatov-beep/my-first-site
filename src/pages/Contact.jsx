import React from 'react'
import { FaPhoneAlt } from 'react-icons/fa';
import { MdEmail } from "react-icons/md";
import "./Contact.css"

const Contact = () => {
  return (
    		<main className="contact-page">
			<section className="contact-grid">
				<article className="contact-card">
					<h3>
						<FaPhoneAlt />
						Phone
					</h3>
					<a href="tel:+998988807776">+998 98 880 77 76</a>
				</article>

				<article className="contact-card">
					<h3>
						<MdEmail />
						Gmail
					</h3>
      		<a href="ubaydullonigmatov@gmail.com">Bizning pochta manzilimiz
			</a>
				</article>
			</section>

			<section className="map-wrapper">
        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2997.625953582386!2d69.22060258285039!3d41.29524449734099!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38ae8b065927bc13%3A0x231564c4b76a1c6f!2sCoddy%20Camp!5e0!3m2!1sru!2s!4v1778153538385!5m2!1sru!2s"
style={{width: '1110', height: '340',}}
loading="lazy"></iframe>
			</section>
		</main>
  )
}

export default Contact