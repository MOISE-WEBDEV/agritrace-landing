import Link from 'next/link'
import { PUBLIC_SUPPORT_EMAIL, supportMailto } from '@/lib/site.ts'

export default function Confidentialite() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header simple */}
      <header className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <Link href="/" className="flex items-center gap-2 text-agri-green hover:text-agri-green-dark">
            <span className="text-2xl">🌾</span>
            <span className="font-bold">Agritrace</span>
          </Link>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Politique de Confidentialité</h1>

        <div className="bg-white rounded-lg shadow-sm p-8 space-y-8">
          <p className="text-gray-600 leading-relaxed">
            Dernière mise à jour : Décembre 2026
          </p>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">1. Introduction</h2>
            <p className="text-gray-600 leading-relaxed">
              Agritrace s&apos;engage à protéger la vie privée de ses utilisateurs. Cette politique de confidentialité
              explique comment nous collectons, utilisons, stockons et protégeons vos données personnelles lorsque
              vous utilisez notre plateforme.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">2. Données collectées</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Nous collectons les données suivantes :
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
              <li><strong>Données d&apos;identification</strong> : nom, prénom, email, numéro de téléphone</li>
              <li><strong>Données professionnelles</strong> : nom de l&apos;exploitation, SIRET, adresse</li>
              <li><strong>Données d&apos;exploitation</strong> : parcelles, cultures, interventions, stocks</li>
              <li><strong>Données de connexion</strong> : adresse IP, type de navigateur, pages visitées</li>
              <li><strong>Données de géolocalisation</strong> : coordonnées GPS des parcelles (avec votre consentement)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">3. Utilisation des données</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Vos données sont utilisées pour :
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
              <li>Fournir et améliorer nos services de gestion agricole</li>
              <li>Personnaliser votre expérience utilisateur</li>
              <li>Assurer la traçabilité de vos interventions</li>
              <li>Vous envoyer des notifications et alertes pertinentes</li>
              <li>Répondre à vos demandes de support</li>
              <li>Respecter nos obligations légales</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">4. Base légale du traitement</h2>
            <p className="text-gray-600 leading-relaxed">
              Le traitement de vos données repose sur :
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4 mt-4">
              <li><strong>L&apos;exécution du contrat</strong> : pour fournir les services auxquels vous avez souscrit</li>
              <li><strong>Votre consentement</strong> : pour les communications marketing et la géolocalisation</li>
              <li><strong>L&apos;intérêt légitime</strong> : pour améliorer nos services et assurer la sécurité</li>
              <li><strong>L&apos;obligation légale</strong> : pour respecter la réglementation agricole</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">5. Partage des données</h2>
            <p className="text-gray-600 leading-relaxed">
              Vos données ne sont jamais vendues. Elles peuvent être partagées avec :
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4 mt-4">
              <li><strong>Vos techniciens agricoles</strong> : uniquement si vous les avez autorisés</li>
              <li><strong>Les autorités</strong> : si la loi l&apos;exige</li>
            </ul>

            <p className="text-gray-600 leading-relaxed mt-6">
              Nous faisons appel aux sous-traitants suivants, chacun pour une finalité déterminée :
            </p>
            <div className="overflow-x-auto mt-4">
              <table className="w-full text-sm text-left text-gray-600">
                <thead className="text-gray-900 border-b border-gray-200">
                  <tr>
                    <th className="py-2 pr-4 font-semibold">Prestataire</th>
                    <th className="py-2 pr-4 font-semibold">Finalité</th>
                    <th className="py-2 font-semibold">Données concernées</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr>
                    <td className="py-2 pr-4">Heroku (Salesforce)</td>
                    <td className="py-2 pr-4">Hébergement de l&apos;application et de la base de données (région Europe)</td>
                    <td className="py-2">Ensemble des données de votre compte et de votre exploitation</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4">Vercel</td>
                    <td className="py-2 pr-4">Hébergement du site vitrine www.agritrace.fr</td>
                    <td className="py-2">Données de navigation sur le site vitrine</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4">Cloudinary</td>
                    <td className="py-2 pr-4">Stockage des fichiers que vous déposez</td>
                    <td className="py-2">Documents Certiphyto, photos de bons d&apos;apport et d&apos;étiquettes</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4">Stripe</td>
                    <td className="py-2 pr-4">Paiement de l&apos;abonnement</td>
                    <td className="py-2">Données de facturation. Vos coordonnées bancaires ne transitent pas par nos serveurs</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4">Anthropic</td>
                    <td className="py-2 pr-4">Fonctions d&apos;assistance automatisée (voir ci-dessous)</td>
                    <td className="py-2">Contenu des échanges avec l&apos;assistant, photos soumises à l&apos;analyse, descriptions de demandes de support</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4">Mapbox</td>
                    <td className="py-2 pr-4">Affichage des fonds de carte</td>
                    <td className="py-2">Coordonnées géographiques affichées</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4">Brevo</td>
                    <td className="py-2 pr-4">Envoi des e-mails de service et d&apos;information</td>
                    <td className="py-2">Adresse e-mail, nom</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4">Dropcontact</td>
                    <td className="py-2 pr-4">Vérification et mise en forme des coordonnées professionnelles</td>
                    <td className="py-2">Coordonnées professionnelles</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">5 bis. Traitements automatisés par intelligence artificielle</h2>
            <p className="text-gray-600 leading-relaxed">
              Certaines fonctions d&apos;Agritrace reposent sur un service d&apos;intelligence artificielle
              fourni par Anthropic. Les contenus suivants lui sont transmis pour être analysés :
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4 mt-4">
              <li>Les messages que vous échangez avec l&apos;assistant du site</li>
              <li>Les photos de bons d&apos;apport que vous soumettez, afin d&apos;en extraire le tonnage</li>
              <li>Les photos d&apos;étiquettes de produits que vous soumettez, afin d&apos;en extraire les informations</li>
              <li>Le descriptif des demandes de support, afin d&apos;orienter leur traitement</li>
            </ul>
            <p className="text-gray-600 leading-relaxed mt-4">
              L&apos;assistant du site est un outil automatisé, et non une personne. Les résultats
              produits par ces analyses sont indicatifs : il vous revient de les vérifier avant
              de les valider. Vous pouvez à tout moment renoncer à ces fonctions et saisir
              manuellement les informations concernées.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">5 ter. Prospection commerciale</h2>
            <p className="text-gray-600 leading-relaxed">
              Nous pouvons adresser des informations sur Agritrace à des professionnels du secteur
              agricole dont les coordonnées proviennent soit d&apos;une demande que vous nous avez
              adressée, soit de répertoires professionnels publics. Les données traitées se
              limitent à des coordonnées professionnelles.
            </p>
            <p className="text-gray-600 leading-relaxed mt-4">
              Chaque message comporte un lien de désinscription. Vous pouvez également demander à
              tout moment la suppression de vos coordonnées en écrivant à
              {' '}<a href={supportMailto()} className="text-agri-green hover:underline">{PUBLIC_SUPPORT_EMAIL}</a>.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">5 quater. Formulaires de l&apos;assistant du site</h2>
            <p className="text-gray-600 leading-relaxed">
              L&apos;assistant du site peut vous proposer un formulaire selon votre profil. Les données
              saisies sont traitées par MGStudio – Agritrace :
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4 mt-4">
              <li>
                <strong>Exploitant agricole</strong> : aucune coordonnée n&apos;est demandée par
                l&apos;assistant. Il vous propose un bouton qui ouvre la page d&apos;inscription de
                l&apos;application, où vous créez votre compte vous-même (voir la section 2)
              </li>
              <li>
                <strong>Salarié d&apos;une exploitation</strong> : aucune coordonnée n&apos;est demandée ;
                votre employeur vous invite depuis Agritrace
              </li>
              <li>
                <strong>Technicien conseil indépendant</strong> (prénom, nom, statut ou entreprise, e-mail) :
                pour étudier votre demande de compte technicien, qui suppose la vérification de votre
                Certiphyto Conseil
              </li>
              <li>
                <strong>Structure</strong> (coopérative, négoce, chambre d&apos;agriculture, organisme de
                conseil, groupement : prénom, nom, structure, fonction, e-mail, téléphone et message
                facultatifs) : pour répondre à votre demande commerciale ; ces coordonnées ne reçoivent
                aucun envoi automatique
              </li>
            </ul>
            <p className="text-gray-600 leading-relaxed mt-4">
              Le formulaire technicien comporte une case, non cochée par défaut, pour
              accepter de recevoir des informations et conseils d&apos;Agritrace par e-mail. Sans cette
              case cochée, nous répondons seulement à votre demande. Nous enregistrons la date, le texte
              accepté et le formulaire d&apos;origine de votre accord, que vous pouvez retirer à tout moment
              par le lien de désinscription présent dans chaque e-mail.
            </p>
            <p className="text-gray-600 leading-relaxed mt-4">
              Jusqu&apos;en novembre 2026, l&apos;assistant proposait aussi un formulaire aux exploitants
              (prénom, e-mail, type de culture, surface). Les demandes déjà envoyées par ce formulaire
              suivent la même durée de conservation que les autres demandes (section 6).
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">6. Conservation des données</h2>
            <p className="text-gray-600 leading-relaxed">
              Vos données sont conservées pendant la durée de votre utilisation du service, puis :
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4 mt-4">
              <li><strong>Données de compte</strong> : supprimées 3 ans après la dernière connexion</li>
              <li><strong>Données d&apos;exploitation</strong> : conservées 10 ans (obligations légales de traçabilité)</li>
              <li><strong>Données de facturation</strong> : conservées 10 ans (obligations comptables)</li>
              <li>
                <strong>Demandes envoyées par l&apos;assistant du site</strong> : supprimées 12 mois après
                notre dernier échange ; une demande de compte technicien non traitée est supprimée
                12 mois après son envoi
              </li>
              <li>
                <strong>Désinscription</strong> : l&apos;adresse d&apos;une personne désinscrite est conservée
                dans une liste d&apos;opposition, pour ne plus jamais lui écrire
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">7. Sécurité</h2>
            <p className="text-gray-600 leading-relaxed">
              Nous mettons en œuvre des mesures de sécurité appropriées :
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4 mt-4">
              <li>Chiffrement des données en transit (HTTPS/TLS)</li>
              <li>Chiffrement des mots de passe (bcrypt)</li>
              <li>Authentification sécurisée (JWT)</li>
              <li>Sauvegardes régulières</li>
              <li>Accès restreint aux données</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">8. Vos droits (RGPD)</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Conformément au RGPD, vous disposez des droits suivants :
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
              <li><strong>Droit d&apos;accès</strong> : obtenir une copie de vos données</li>
              <li><strong>Droit de rectification</strong> : corriger vos données inexactes</li>
              <li><strong>Droit à l&apos;effacement</strong> : demander la suppression de vos données</li>
              <li><strong>Droit à la portabilité</strong> : récupérer vos données dans un format standard</li>
              <li><strong>Droit d&apos;opposition</strong> : vous opposer à certains traitements</li>
              <li><strong>Droit de limitation</strong> : limiter le traitement de vos données</li>
            </ul>
            <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-2">Fermer, mettre en pause ou rouvrir un compte</h3>
            <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
              <li>
                <strong>Fermer votre compte</strong> : depuis vos paramètres (« Fermer mon compte »). L&apos;accès est
                coupé, vos données personnelles sont effacées et votre adresse e-mail est libérée. Si votre registre
                phytosanitaire contient des opérations, il est archivé à part, avec le nom et le SIRET de
                l&apos;exploitation, et il vous est envoyé en Excel et en PDF : conservez-le, la réglementation vous
                impose de le garder 5 ans.
              </li>
              <li>
                <strong>Revenir après une fermeture</strong> : vous pouvez créer un nouveau compte avec la même adresse
                e-mail et le même SIRET. L&apos;ancien registre reste archivé à part.
              </li>
              <li>
                <strong>Compte mis en pause</strong> (technicien ou responsable d&apos;organisme) : l&apos;adresse et
                l&apos;historique sont conservés ; le compte peut être réactivé par un lien envoyé à son adresse, utilisable
                une seule fois et pour une durée limitée.
              </li>
              <li>
                <strong>Inscription avec une adresse déjà utilisée</strong> : nous ne disons jamais à l&apos;écran
                qu&apos;un compte existe ; un e-mail est envoyé à cette adresse.
              </li>
            </ul>
            <p className="text-gray-600 leading-relaxed mt-4">
              Pour exercer ces droits, contactez-nous à : <a href={supportMailto()} className="text-agri-green hover:underline">{PUBLIC_SUPPORT_EMAIL}</a>
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">9. Cookies</h2>
            <p className="text-gray-600 leading-relaxed">
              Nous utilisons des cookies essentiels au fonctionnement du service (authentification, préférences).
              Aucun cookie publicitaire ou de tracking n&apos;est utilisé.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">10. Contact</h2>
            <p className="text-gray-600 leading-relaxed">
              Pour toute question relative à cette politique de confidentialité :<br /><br />
              Email : <a href={supportMailto()} className="text-agri-green hover:underline">{PUBLIC_SUPPORT_EMAIL}</a><br />
              Vous pouvez également déposer une réclamation auprès de la CNIL : <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer" className="text-agri-green hover:underline">www.cnil.fr</a>
            </p>
          </section>
        </div>

        <div className="mt-8 text-center">
          <Link href="/" className="text-agri-green hover:text-agri-green-dark font-medium">
            ← Retour à l&apos;accueil
          </Link>
        </div>
      </div>
    </main>
  )
}
