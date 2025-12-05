import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import './MentionsLegales.css'

const MentionsLegales = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="mentions-page"
    >
      <div className="mentions-container">
        <h1 className="mentions-title">Mentions Légales</h1>
        
        <section className="mentions-section">
          <h2>Crédits des Modèles 3D</h2>
          <div className="credits-content">
            <p>
              Ce site utilise des éléments 3D créés avec <strong>Three.js</strong> et 
              <strong> React Three Fiber</strong>. Tous les modèles 3D présents sur ce site 
              sont générés programmatiquement et ne proviennent pas de modèles externes.
            </p>
            
            <div className="credit-item">
              <h3>Bibliothèques et Outils Utilisés</h3>
              <ul>
                <li>
                  <strong>Three.js</strong> - Bibliothèque JavaScript 3D
                  <br />
                  <span className="license">Licence: MIT</span>
                  <br />
                  <a href="https://threejs.org" target="_blank" rel="noopener noreferrer">
                    https://threejs.org
                  </a>
                </li>
                <li>
                  <strong>React Three Fiber</strong> - Rendu Three.js pour React
                  <br />
                  <span className="license">Licence: MIT</span>
                  <br />
                  <a href="https://github.com/pmndrs/react-three-fiber" target="_blank" rel="noopener noreferrer">
                    https://github.com/pmndrs/react-three-fiber
                  </a>
                </li>
                <li>
                  <strong>@react-three/drei</strong> - Utilitaires pour React Three Fiber
                  <br />
                  <span className="license">Licence: MIT</span>
                  <br />
                  <a href="https://github.com/pmndrs/drei" target="_blank" rel="noopener noreferrer">
                    https://github.com/pmndrs/drei
                  </a>
                </li>
              </ul>
            </div>

            <div className="credit-item">
              <h3>Éléments 3D Créés</h3>
              <p>
                Tous les objets 3D affichés sur ce site (cubes interactifs, sphères flottantes, 
                visualisations de données) sont créés à l'aide de géométries primitives de Three.js 
                et de matériaux personnalisés. Aucun modèle 3D externe n'a été utilisé.
              </p>
              <ul>
                <li><strong>Cube Interactif</strong> - Géométrie BoxGeometry avec MeshDistortMaterial</li>
                <li><strong>Sphères Flottantes</strong> - Géométrie SphereGeometry avec animations</li>
                <li><strong>Visualisation de Données</strong> - Barres 3D créées avec BoxGeometry</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="mentions-section">
          <h2>Informations sur le Site</h2>
          <div className="info-content">
            <p>
              Ce site a été créé dans le cadre du défi "En trois dimensions" de la Nuit de l'Info.
              L'objectif est de démontrer l'intégration pertinente d'éléments 3D dans un site web 
              en utilisant Three.js et React.
            </p>
            <p>
              <strong>Technologies utilisées :</strong> React, Three.js, React Three Fiber, 
              Framer Motion, Vite
            </p>
          </div>
        </section>

        <section className="mentions-section">
          <h2>Valeur Ajoutée de la 3D</h2>
          <div className="value-content">
            <p>
              Les éléments 3D intégrés dans ce site apportent une réelle valeur ajoutée :
            </p>
            <ul>
              <li>
                <strong>Fonctionnalité :</strong> La visualisation de données en 3D permet une 
                meilleure compréhension des relations entre les éléments et facilite l'analyse.
              </li>
              <li>
                <strong>Interactivité :</strong> Les objets 3D réagissent aux interactions de 
                l'utilisateur (clic, survol, rotation), créant une expérience engageante.
              </li>
              <li>
                <strong>Esthétique :</strong> Les animations fluides et les effets visuels 
                modernes améliorent l'expérience utilisateur et rendent le site mémorable.
              </li>
              <li>
                <strong>Innovation :</strong> L'utilisation de la 3D dans le web démontre les 
                possibilités offertes par les technologies modernes.
              </li>
            </ul>
          </div>
        </section>

        <section className="mentions-section">
          <h2>Contact</h2>
          <div className="contact-content">
            <p>
              Pour toute question concernant ce projet ou les éléments 3D utilisés, 
              veuillez nous contacter.
            </p>
          </div>
        </section>

        <div className="back-link">
          <Link to="/" className="btn">
            Retour à l'accueil
          </Link>
        </div>
      </div>
    </motion.div>
  )
}

export default MentionsLegales

