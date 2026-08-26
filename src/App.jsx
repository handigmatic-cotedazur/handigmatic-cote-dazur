import { useState } from 'react'
import './App.css'

function App() {
  const [participants, setParticipants] = useState(20)

  const sessions = Math.ceil(participants / 20)
  const jours = Math.ceil(sessions / 4)
  return (
    <div className="site">
      <header className="navbar">
        <div className="brand">
          <div className="brand-mark">H</div>
          <div>
            <strong>HANDIGMATIC</strong>
            <span>APF France handicap</span>
          </div>
        </div>

        <nav className="nav-links">
          <a href="#experience">L'expérience</a>
          <a href="#benefices">Pourquoi Handigmatic ?</a>
          <a href="#simulation">Simuler mon projet</a>
          <a href="#contact" className="nav-cta">Nous contacter</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="hero-content">
          <div className="hero-local">
  <strong>HANDIGMATIC SUR LA CÔTE D’AZUR</strong>
  <span>
  Une expérience immersive de sensibilisation au handicap sur la Côte d’Azur, dans le 06&nbsp;et&nbsp;83.
  </span>
</div>

<div className="eyebrow">
  ESCAPE GAME • HANDICAP • COHÉSION D'ÉQUIPE
</div>

<h1>
              Ils ont <span>45 minutes</span><br />
              pour déjouer le braquage.
            </h1>

            <p className="hero-lead">
              Et 2 heures pour changer leur regard sur le handicap.
            </p>

            <p className="hero-text">
              Handigmatic est une sensibilisation immersive et participative
              qui plonge vos collaborateurs dans une enquête grandeur nature,
              avant un temps d'échange interactif autour du handicap et des
              bons réflexes à adopter au quotidien.
            </p>

            <div className="hero-actions">
              <a href="#experience" className="btn primary">
                Découvrir l'expérience
              </a>

              <a href="#simulation" className="btn secondary">
                Simuler mon projet
              </a>
            </div>

            <div className="hero-highlights">
              <div>
                <strong>2 h</strong>
                <span>par session</span>
              </div>

              <div>
                <strong>20</strong>
                <span>participants environ</span>
              </div>

              <div>
  <strong>80</strong>
  <span>personnes sensibilisées en une journée</span>
</div>
            </div>
          </div>

          <div className="hero-card">
            <div className="timer">00:45:00</div>
            <p className="mission-label">MISSION EN COURS</p>
            <h2>Le braquage a commencé.</h2>
            <p>
              Les équipes doivent résoudre les énigmes, décrypter les indices
              et ouvrir les coffres avant la fin du chrono.
            </p>

            <div className="mission-list">
              <span>🔐 Coffres à ouvrir</span>
              <span>⠿ Braille à décrypter</span>
              <span>🤟 Langue des signes</span>
              <span>🗺️ Plans et indices</span>
            </div>
          </div>
        </section>

        <section className="experience" id="experience">
          <div className="section-heading">
            <span className="section-kicker">L'EXPÉRIENCE HANDIGMATIC</span>
            <h2>Une sensibilisation qui se vit avant de s'expliquer.</h2>
            <p>
              Pendant deux heures, les participants passent de l'action à la
              compréhension.
            </p>
          </div>

          <div className="timeline">
            <article className="timeline-card game-card">
              <div className="step-number">01</div>
              <div className="step-icon">💣</div>
              <p className="step-time">1re heure</p>
              <h3>L'expérience immersive</h3>
              <p>
                Après la constitution des équipes et l'explication de la mission,
                les participants disposent d'environ 45 minutes pour résoudre
                l'enquête.
              </p>

              <ul>
  <li>Mises en situation de handicap</li>
  <li>5 défis à résoudre en équipe</li>
  <li>Recherche d'indices</li>
  <li>Ouverture de coffres</li>
  <li>Braille et langue des signes</li>
  <li>Lecture de plans</li>
</ul>
            </article>

            <article className="timeline-card theory-card">
              <div className="step-number">02</div>
              <div className="step-icon">💬</div>
              <p className="step-time">2e heure</p>
              <h3>Comprendre et échanger</h3>
              <p>
                L'expérience devient le point de départ d'une sensibilisation
                interactive animée par des professionnels spécialement formés.
              </p>

              <ul>
                <li>Débriefing de l'expérience</li>
                <li>Découverte des différents types de handicap</li>
                <li>Échanges avec les participants</li>
                <li>Réflexes adaptés face au handicap</li>
              </ul>
            </article>
          </div>
        </section>

        <section className="reveal">
          <div className="reveal-text">
            <span className="section-kicker light">CE N'EST PAS QU'UN JEU</span>
            <h2>
              Quand les habitudes ne fonctionnent plus,
              <br />
              il faut apprendre à s'adapter.
            </h2>

            <p>
            <p>
  Lors de l'enquête, chaque participant expérimente des mises en situation
  de handicap. Il doit continuer à communiquer, collaborer et résoudre
  les énigmes en équipe.
</p>
            </p>

            <p className="reveal-strong">
              C'est à ce moment-là que la sensibilisation commence vraiment.
            </p>
          </div>

          <div className="questions">
            <div>Comment communiquer différemment ?</div>
            <div>Comment proposer son aide ?</div>
            <div>Comment s'adapter sans infantiliser ?</div>
            <div>Comment permettre à chacun de participer ?</div>
          </div>
        </section>

        <section className="benefits" id="benefices">
          <div className="section-heading">
            <span className="section-kicker">POURQUOI HANDIGMATIC ?</span>
            <h2>Des réflexes utiles bien après la fin du jeu.</h2>
            <p>
            Une expérience conçue pour faire évoluer les pratiques et faciliter l'inclusion au quotidien.
            </p>
          </div>

          <div className="benefit-grid">
            <article>
              <div className="benefit-icon">🏦</div>
              <h3>Mieux accueillir</h3>
              <p>
              Développer des attitudes adaptées pour mieux accueillir et accompagner les personnes en situation de handicap.
              </p>
            </article>

            <article>
              <div className="benefit-icon">🤝</div>
              <h3>Renforcer la cohésion</h3>
              <p>
              Faire vivre aux équipes une expérience collective fondée sur la coopération et l'entraide.
              </p>
            </article>

            <article>
              <div className="benefit-icon">🧠</div>
              <h3>Faire évoluer les représentations</h3>
              <p>
              Aborder le handicap autrement, à travers l'expérience, les échanges et les mises en situation.
              </p>
            </article>

            <article>
              <div className="benefit-icon">💡</div>
              <h3>Acquérir de bons réflexes</h3>
              <p>
              Savoir comment réagir et s'adapter face aux situations du quotidien.
              </p>
            </article>
          </div>
        </section>

        <section className="simulation-preview" id="simulation">
  <div className="simulation-intro">
    <span className="section-kicker light">SIMULER MON PROJET</span>

    <h2>Combien de collaborateurs souhaitez-vous sensibiliser ?</h2>

    <p>
      Indiquez le nombre de participants envisagés. Le simulateur estime
      automatiquement le nombre de sessions nécessaires pour organiser
      votre sensibilisation Handigmatic.
    </p>
  </div>

  <div className="simulation-card">
    <p className="simulation-label">
      Nombre de collaborateurs
    </p>

    <div className="participant-number">
      {participants}
    </div>

    <input
      className="participant-slider"
      type="range"
      min="15"
      max="400"
      step="5"
      value={participants}
      onChange={(event) => setParticipants(Number(event.target.value))}
    />

    <div className="slider-values">
      <span>15</span>
      <span>400+</span>
    </div>

    <div className="simulation-results">
      <div>
        <span>👥</span>
        <strong>{participants}</strong>
        <small>collaborateurs</small>
      </div>

      <div>
        <span>🎮</span>
        <strong>{sessions}</strong>
        <small>
          {sessions > 1 ? 'sessions estimées' : 'session estimée'}
        </small>
      </div>

      <div>
        <span>📅</span>
        <strong>{jours}</strong>
        <small>
          {jours > 1 ? 'journées estimées' : 'journée estimée'}
        </small>
      </div>
    </div>

    <div className="simulation-note">
      <strong>Comment est calculée cette estimation ?</strong>
      <p>
        Une session Handigmatic accueille environ 20 participants et dure
        2 heures. Jusqu'à 4 sessions peuvent être organisées sur une journée,
        selon les conditions d'organisation.
      </p>
    </div>

    <a href="#contact" className="simulation-button">
      Échanger sur mon projet →
    </a>
  </div>
</section>

<section className="contact" id="contact">
  <div className="contact-heading">
    <span className="section-kicker">PARLONS DE VOTRE PROJET</span>

    <h2>Faites vivre Handigmatic à vos équipes.</h2>

    <p>
      Donnez-nous quelques informations sur votre organisation.
      Nous pourrons ensuite échanger avec vous sur le format le plus adapté.
    </p>
  </div>

  <div className="contact-layout">
    <div className="contact-summary">
      <p className="summary-label">VOTRE SIMULATION</p>

      <div className="summary-item">
        <span>👥</span>
        <div>
          <strong>{participants}</strong>
          <small>collaborateurs à sensibiliser</small>
        </div>
      </div>

      <div className="summary-item">
        <span>🎮</span>
        <div>
          <strong>{sessions}</strong>
          <small>
            {sessions > 1 ? 'sessions estimées' : 'session estimée'}
          </small>
        </div>
      </div>

      <div className="summary-item">
        <span>📅</span>
        <div>
          <strong>{jours}</strong>
          <small>
            {jours > 1 ? 'journées estimées' : 'journée estimée'}
          </small>
        </div>
      </div>

      <p className="summary-note">
        Cette estimation est indicative. L'organisation définitive sera
        construite avec vous selon vos contraintes et vos équipes.
      </p>
    </div>

    <form
  className="contact-form"
  action="https://api.web3forms.com/submit"
  method="POST"
>
  <input
    type="hidden"
    name="access_key"
    value="f5b98965-10da-48b8-b19c-e7746984d1c0"
  />

  <input
    type="hidden"
    name="subject"
    value="Nouvelle demande Handigmatic"
  />

  <input
    type="hidden"
    name="participants"
    value={participants}
  />

  <input
    type="hidden"
    name="sessions_estimees"
    value={sessions}
  />

  <input
    type="hidden"
    name="journees_estimees"
    value={jours}
  />
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="nom">Nom et prénom</label>
          <input
            id="nom"
            name="nom"
            type="text"
            placeholder="Votre nom"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="entreprise">Entreprise</label>
          <input
            id="entreprise"
            name="entreprise"
            type="text"
            placeholder="Nom de l'entreprise"
            required
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="fonction">Fonction</label>
          <input
            id="fonction"
            name="fonction"
            type="text"
            placeholder="RH, référent handicap, direction..."
          />
        </div>

        <div className="form-group">
          <label htmlFor="ville">Ville</label>
          <input
            id="ville"
            name="ville"
            type="text"
            placeholder="Nice, Cannes, Monaco..."
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="email">Email professionnel</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="prenom@entreprise.fr"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="telephone">Téléphone</label>
          <input
            id="telephone"
            name="telephone"
            type="tel"
            placeholder="06..."
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="contexte">Dans quel contexte ?</label>

        <select
  key="contexte-handigmatic"
  id="contexte"
  name="contexte"
  defaultValue=""
>
  <option value="" disabled>
    Sélectionner
  </option>

  <option value="Sensibilisation des équipes">
    Sensibilisation des équipes
  </option>

  <option value="SEEPH">
    SEEPH
  </option>

  <option value="Team building">
    Team building
  </option>

  <option value="Journée RSE">
    Journée RSE
  </option>

  <option value="Événement interne">
    Événement interne
  </option>

  <option value="Autre">
    Autre
  </option>
</select>
      </div>

      <div className="form-group">
        <label htmlFor="message">
          Parlez-nous de votre projet
        </label>

        <textarea
          id="message"
          name="message"
          rows="5"
          placeholder="Date envisagée, nombre de sites, contraintes particulières..."
        />
      </div>

      <button type="submit" className="contact-submit">
        Échanger sur mon projet →
      </button>

      <p className="form-privacy">
        Vos informations sont utilisées uniquement pour répondre à votre demande.
      </p>
    </form>
  </div>
</section>
      </main>
    </div>
  )
}

export default App