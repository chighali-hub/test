import { motion } from 'framer-motion'
import Scene3D from '../components/Scene3D'
import './Home.css'

const Home = () => {
  return (
    <div className="home-page">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="hero-section"
      >
        <h1 className="hero-title">
          <span className="gradient-text">Visualisation Interactive</span>
          <br />
          <span className="hero-subtitle">En Trois Dimensions</span>
        </h1>
        <p className="hero-description">
          Explorez des visualisations 3D interactives créées avec Three.js et React.
          Interagissez avec les objets, visualisez des données et découvrez de nouvelles perspectives.
        </p>
        <div className="hero-features">
          <div className="feature-card">
            <div className="feature-icon">🎯</div>
            <h3>Interactif</h3>
            <p>Manipulez les objets 3D en temps réel</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Fonctionnel</h3>
            <p>Visualisez des données de manière immersive</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">✨</div>
            <h3>Esthétique</h3>
            <p>Design moderne avec animations fluides</p>
          </div>
        </div>
      </motion.div>

      <div className="scene-section">
        <Scene3D />
      </div>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="info-section"
      >
        <div className="container">
          <h2 className="section-title">Valeur Ajoutée de la 3D</h2>
          <div className="value-grid">
            <div className="value-card">
              <h3>🎨 Expérience Utilisateur Améliorée</h3>
              <p>
                Les éléments 3D offrent une expérience immersive qui permet aux utilisateurs 
                d'interagir avec le contenu de manière intuitive et engageante.
              </p>
            </div>
            <div className="value-card">
              <h3>📈 Visualisation de Données</h3>
              <p>
                La représentation 3D des données facilite la compréhension de relations complexes 
                et permet une analyse visuelle plus efficace.
              </p>
            </div>
            <div className="value-card">
              <h3>🔄 Interactivité</h3>
              <p>
                Les objets 3D réagissent aux interactions de l'utilisateur, créant une connexion 
                dynamique entre le contenu et le visiteur.
              </p>
            </div>
            <div className="value-card">
              <h3>💡 Innovation</h3>
              <p>
                L'intégration de la 3D dans le web moderne ouvre de nouvelles possibilités 
                pour présenter des informations de manière créative et mémorable.
              </p>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  )
}

export default Home

