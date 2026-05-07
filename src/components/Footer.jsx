import React from "react"
import { SiGmail } from "react-icons/si";
import { FaPhoneAlt } from "react-icons/fa";
import { ImOpt } from "react-icons/im";
import './Footer.css'


const Footer = () => {
	return (
		<div>
		<footer className="footer">
			<div className="footer-content">

				<div className="footer-contact">
					<a href="tel:+998901234567">
						<span>Bizning kontaktimiz:</span>
						<FaPhoneAlt />
						<span>+998 98 880 77 76</span>
					</a>
					<div className="foooter-email">
						<a href="https://mail.google.com/mail
						/?view=cm&fs=1&to=ubaydullonigmatov@gmail.com">
							<span>Bizning  pochtamiz:</span>
							<SiGmail />
                       <span>Write to me</span>
					      </a>
					</div>
				</div>

			</div>
		</footer>
		</div>
	)
}

export default Footer 