import React from 'react';
import './Home.css';

const Home = () => {
  return (
    <div>
        		<main className="landing">
			<section className="hero">
				<p className="hero-tag">Junior IT academy</p>
				<h2>Junior IT academy for learning IT</h2>
				<p>Learn IT and build websites with Junior IT Academy</p>
			</section>
      </main>

          <div className="land">
			<div className="her">
				<div className='tags'>
					<h1>Farzandingizga kelajak kasblarini o'rgatamiz!</h1>
					<span>Sizning bollaringiz biz bilan birga web saytlar qurishni, <br /> ilovalar va o'yinlar yaratishni o'rganishadi, <br />va ular kelajakda o'zkasiblarida yaxshi o'rin topishadi manda shunday bo'lishi kerak</span>
			  </div>
		   <img className='img' src="https://optim.tildacdn.one/tild3834-3436-4465-a131-626431373761/-/resize/412x/-/format/webp/bolakay-min.png.webp"/>
		   </div>
      </div>

          <div className="lan">
			<div className="he">
				<div className='tag'>
					<h1>Nega ota-onalar aynan Junior IT Akademiyani tanlashmoqda?</h1>
			  </div>
			  <div className='contact-page'>
			  <div className='contact-grid'>
				<div className='contact-card'>
				<h3>Psixolog-metodist</h3>
				<span>Kurslarimiz metodist tomonidan tushunarli va qiziqarli tarzda ishlab chiqilgan. <br />Bolalar darslarni tushunmay yoki zerikib qolmaydi.</span>
			  </div>
			  <div className='contact-card'>
				<h3>COIN tizimi</h3>
				<span>O‘quvchilarimiz darslarda aktiv bo‘lganliklari, vazifalarni bajarganliklari uchun <br />tangachalar olishadi, ularni <br />yig‘ib qimmatbaho sovg‘alarga almashtirishlari mumkin bo‘ladi.</span>
			  </div>
			  <div className='contact-card'>
				<h3>Bepul tadbirlar</h3>
				<span>Bolalar faqat dars qilib zerikib qolmasliklari uchun har hafta qiziqarli tadbirlar <br />uyushtiriladi.</span>
			  </div>
			  <div className='contact-card'>
				<h3>Yordamchi ustozlar</h3>
				<span>Bolalar tushunmagan mavzularini yordamchi ustozlar bilan o‘rganishadi, <br />o‘rgangan bilimlarini yanada mustahkamlashadi.</span>
			  </div>
			  </div>
			  </div>
		   </div>
      </div>

    </div>
  );
};

export default Home;