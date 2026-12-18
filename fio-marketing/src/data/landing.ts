// Textos das secoes novas (recursos, confianca, rodape). Ordem dos idiomas: pt-BR, en, es, fr, de, it.
import type { SupportedLocale } from "../../../src/i18n/config";

type Item = { title: string; text: string };
type Copy = {
  trust: [string, string, string];
  featuresEyebrow: string;
  featuresTitle: string;
  featuresText: string;
  features: [Item, Item, Item, Item, Item, Item];
  safeEyebrow: string;
  safeTitle: string;
  safeText: string;
  safe: [Item, Item, Item, Item];
  footerTagline: string;
  footerProduct: string;
  footerLegal: string;
  footerContact: string;
  features_link: string;
  terms: string;
  privacy: string;
  refunds: string;
  deleteAccount: string;
  rights: string;
  supportEmail: string;
  madeIn: string;
  openApp: string;
  swipePlans: string;
  moreInfo: string;
  scrollDown: string;
  menuNavigate: string;
  menuAccount: string;
  menuInfo: string;
  closeMenu: string;
};

const pt: Copy = {
  trust: ["Sem fidelidade", "Comece sem cartão", "Dados protegidos pela LGPD"],
  featuresEyebrow: "RECURSOS",
  featuresTitle: "Tudo que a sua barbearia precisa para rodar sozinha.",
  featuresText: "Do agendamento ao retorno do cliente, o FIO cuida da rotina para você focar no atendimento.",
  features: [
    { title: "Agenda online 24h", text: "O cliente marca sozinho, a qualquer hora, sem precisar te chamar no WhatsApp." },
    { title: "Lembrete e confirmação", text: "Um dia antes, o cliente recebe o lembrete e confirma presença com um toque." },
    { title: "Menos faltas", text: "Você define o prazo para cancelar. Quem falta sem avisar perde o agendamento pelo app." },
    { title: "Tá na hora do corte", text: "O FIO aprende o intervalo de cada cliente e chama ele de volta no momento certo." },
    { title: "App com a sua marca", text: "Logo, cores e QR code da sua barbearia. O cliente instala na tela do celular." },
    { title: "Pacotes de cortes", text: "Venda planos mensais para seus clientes e acompanhe quem já usou cada corte." },
  ],
  safeEyebrow: "CONFIANÇA",
  safeTitle: "Sério com a sua barbearia. E com os seus dados.",
  safeText: "Regras claras, sem letras miúdas. Você sabe exatamente o que contrata.",
  safe: [
    { title: "Dados protegidos", text: "Conexão criptografada e tratamento de dados conforme a LGPD." },
    { title: "Sem fidelidade", text: "Mude de plano ou cancele quando quiser, direto no painel." },
    { title: "Seus dados são seus", text: "Você pode excluir sua conta e seus dados pelo próprio app." },
    { title: "Suporte de verdade", text: "Fale com uma pessoa do time do FIO pelo e-mail ou pelo painel." },
  ],
  footerTagline: "Agenda, clientes e equipe da sua barbearia em um só lugar.",
  footerProduct: "Produto",
  footerLegal: "Legal",
  footerContact: "Contato",
  features_link: "Recursos",
  terms: "Termos de uso",
  privacy: "Política de privacidade",
  refunds: "Cancelamento e reembolso",
  deleteAccount: "Excluir conta",
  rights: "Todos os direitos reservados.",
  supportEmail: "E-mail de suporte",
  madeIn: "Feito no Brasil",
  openApp: "Acessar o FIO",
  swipePlans: "Arraste para o lado para ver os outros planos →",
  moreInfo: "Mais informações",
  scrollDown: "Arraste para baixo",
  menuNavigate: "Navegar",
  menuAccount: "Sua conta",
  menuInfo: "Informações",
  closeMenu: "Fechar menu",
};

const en: Copy = {
  trust: ["No lock-in contract", "No card to start", "Data protected under LGPD"],
  featuresEyebrow: "FEATURES",
  featuresTitle: "Everything your barbershop needs to run on its own.",
  featuresText: "From booking to bringing clients back, FIO handles the routine so you can focus on your work.",
  features: [
    { title: "24/7 online booking", text: "Clients book on their own, any time, without messaging you." },
    { title: "Reminders and confirmation", text: "The day before, clients get a reminder and confirm with one tap." },
    { title: "Fewer no-shows", text: "You set the cancellation window. No-shows lose in-app booking." },
    { title: "Time for a cut", text: "FIO learns each client's rhythm and invites them back at the right moment." },
    { title: "An app with your brand", text: "Your logo, colors and QR code. Clients install it on their phone." },
    { title: "Haircut packages", text: "Sell monthly plans to clients and track every cut used." },
  ],
  safeEyebrow: "TRUST",
  safeTitle: "Serious about your shop. And your data.",
  safeText: "Clear rules, no fine print. You know exactly what you're signing up for.",
  safe: [
    { title: "Protected data", text: "Encrypted connection and data handling under Brazil's LGPD." },
    { title: "No lock-in", text: "Change or cancel your plan anytime from your dashboard." },
    { title: "Your data is yours", text: "Delete your account and data from inside the app." },
    { title: "Real support", text: "Talk to a person on the FIO team by email or from your dashboard." },
  ],
  footerTagline: "Your barbershop's schedule, clients and team in one place.",
  footerProduct: "Product",
  footerLegal: "Legal",
  footerContact: "Contact",
  features_link: "Features",
  terms: "Terms of use",
  privacy: "Privacy policy",
  refunds: "Cancellation and refunds",
  deleteAccount: "Delete account",
  rights: "All rights reserved.",
  supportEmail: "Support email",
  madeIn: "Made in Brazil",
  openApp: "Open FIO",
  swipePlans: "Swipe to see the other plans →",
  moreInfo: "More information",
  scrollDown: "Swipe down",
  menuNavigate: "Browse",
  menuAccount: "Your account",
  menuInfo: "Information",
  closeMenu: "Close menu",
};

const es: Copy = {
  trust: ["Sin permanencia", "Empieza sin tarjeta", "Datos protegidos (LGPD)"],
  featuresEyebrow: "FUNCIONES",
  featuresTitle: "Todo lo que tu barbería necesita para funcionar sola.",
  featuresText: "De la reserva al regreso del cliente, FIO se ocupa de la rutina para que te enfoques en atender.",
  features: [
    { title: "Agenda online 24 h", text: "El cliente reserva solo, a cualquier hora, sin escribirte." },
    { title: "Recordatorio y confirmación", text: "Un día antes recibe el recordatorio y confirma con un toque." },
    { title: "Menos ausencias", text: "Tú defines el plazo para cancelar. Quien falta sin avisar pierde la reserva por la app." },
    { title: "Hora del corte", text: "FIO aprende el ritmo de cada cliente y lo invita a volver en el momento justo." },
    { title: "App con tu marca", text: "Logo, colores y código QR de tu barbería. El cliente la instala en el móvil." },
    { title: "Paquetes de cortes", text: "Vende planes mensuales y controla cada corte usado." },
  ],
  safeEyebrow: "CONFIANZA",
  safeTitle: "En serio con tu barbería. Y con tus datos.",
  safeText: "Reglas claras, sin letra pequeña. Sabes exactamente lo que contratas.",
  safe: [
    { title: "Datos protegidos", text: "Conexión cifrada y tratamiento de datos según la LGPD." },
    { title: "Sin permanencia", text: "Cambia o cancela tu plan cuando quieras desde el panel." },
    { title: "Tus datos son tuyos", text: "Puedes eliminar tu cuenta y tus datos desde la app." },
    { title: "Soporte de verdad", text: "Habla con una persona del equipo FIO por correo o desde el panel." },
  ],
  footerTagline: "Agenda, clientes y equipo de tu barbería en un solo lugar.",
  footerProduct: "Producto",
  footerLegal: "Legal",
  footerContact: "Contacto",
  features_link: "Funciones",
  terms: "Términos de uso",
  privacy: "Política de privacidad",
  refunds: "Cancelación y reembolso",
  deleteAccount: "Eliminar cuenta",
  rights: "Todos los derechos reservados.",
  supportEmail: "Correo de soporte",
  madeIn: "Hecho en Brasil",
  openApp: "Entrar a FIO",
  swipePlans: "Desliza para ver los otros planes →",
  moreInfo: "Más información",
  scrollDown: "Desliza hacia abajo",
  menuNavigate: "Navegar",
  menuAccount: "Tu cuenta",
  menuInfo: "Información",
  closeMenu: "Cerrar menú",
};

const fr: Copy = {
  trust: ["Sans engagement", "Sans carte pour commencer", "Données protégées (LGPD)"],
  featuresEyebrow: "FONCTIONNALITÉS",
  featuresTitle: "Tout ce dont votre salon a besoin pour tourner seul.",
  featuresText: "De la réservation au retour du client, FIO gère la routine pour que vous vous concentriez sur le service.",
  features: [
    { title: "Réservation en ligne 24 h/24", text: "Le client réserve seul, à toute heure, sans vous écrire." },
    { title: "Rappel et confirmation", text: "La veille, le client reçoit un rappel et confirme en un geste." },
    { title: "Moins d’absences", text: "Vous fixez le délai d’annulation. Les absents perdent la réservation dans l’app." },
    { title: "C’est l’heure de la coupe", text: "FIO apprend le rythme de chaque client et le relance au bon moment." },
    { title: "Une app à votre image", text: "Logo, couleurs et QR code de votre salon. Le client l’installe sur son téléphone." },
    { title: "Forfaits de coupes", text: "Vendez des abonnements mensuels et suivez chaque coupe utilisée." },
  ],
  safeEyebrow: "CONFIANCE",
  safeTitle: "Sérieux avec votre salon. Et avec vos données.",
  safeText: "Des règles claires, sans petits caractères.",
  safe: [
    { title: "Données protégées", text: "Connexion chiffrée et traitement des données conforme à la LGPD." },
    { title: "Sans engagement", text: "Changez ou annulez votre offre quand vous voulez." },
    { title: "Vos données vous appartiennent", text: "Supprimez votre compte et vos données depuis l’app." },
    { title: "Un vrai support", text: "Parlez à une personne de l’équipe FIO par e-mail ou depuis le tableau de bord." },
  ],
  footerTagline: "Agenda, clients et équipe de votre salon au même endroit.",
  footerProduct: "Produit",
  footerLegal: "Mentions légales",
  footerContact: "Contact",
  features_link: "Fonctionnalités",
  terms: "Conditions d’utilisation",
  privacy: "Politique de confidentialité",
  refunds: "Annulation et remboursement",
  deleteAccount: "Supprimer le compte",
  rights: "Tous droits réservés.",
  supportEmail: "E-mail du support",
  madeIn: "Fait au Brésil",
  openApp: "Accéder à FIO",
  swipePlans: "Faites glisser pour voir les autres offres →",
  moreInfo: "Plus d’informations",
  scrollDown: "Faites défiler",
  menuNavigate: "Naviguer",
  menuAccount: "Votre compte",
  menuInfo: "Informations",
  closeMenu: "Fermer le menu",
};

const de: Copy = {
  trust: ["Keine Mindestlaufzeit", "Start ohne Karte", "Daten geschützt (LGPD)"],
  featuresEyebrow: "FUNKTIONEN",
  featuresTitle: "Alles, damit dein Barbershop von selbst läuft.",
  featuresText: "Von der Buchung bis zur Rückkehr des Kunden übernimmt FIO die Routine – du konzentrierst dich aufs Schneiden.",
  features: [
    { title: "Online-Buchung rund um die Uhr", text: "Kunden buchen selbst, jederzeit, ohne dir zu schreiben." },
    { title: "Erinnerung und Bestätigung", text: "Am Vortag kommt die Erinnerung, bestätigt wird mit einem Tipp." },
    { title: "Weniger Ausfälle", text: "Du legst die Stornofrist fest. Wer unentschuldigt fehlt, verliert die App-Buchung." },
    { title: "Zeit für den Schnitt", text: "FIO lernt den Rhythmus jedes Kunden und lädt ihn zur richtigen Zeit wieder ein." },
    { title: "App mit deiner Marke", text: "Logo, Farben und QR-Code deines Shops. Kunden installieren sie aufs Handy." },
    { title: "Haarschnitt-Pakete", text: "Verkaufe Monatspläne und behalte jeden genutzten Schnitt im Blick." },
  ],
  safeEyebrow: "VERTRAUEN",
  safeTitle: "Ernst mit deinem Shop. Und mit deinen Daten.",
  safeText: "Klare Regeln, kein Kleingedrucktes.",
  safe: [
    { title: "Geschützte Daten", text: "Verschlüsselte Verbindung und Datenverarbeitung nach LGPD." },
    { title: "Keine Bindung", text: "Tarif jederzeit im Dashboard wechseln oder kündigen." },
    { title: "Deine Daten gehören dir", text: "Konto und Daten direkt in der App löschen." },
    { title: "Echter Support", text: "Sprich per E-Mail oder im Dashboard mit einer Person aus dem FIO-Team." },
  ],
  footerTagline: "Termine, Kunden und Team deines Barbershops an einem Ort.",
  footerProduct: "Produkt",
  footerLegal: "Rechtliches",
  footerContact: "Kontakt",
  features_link: "Funktionen",
  terms: "Nutzungsbedingungen",
  privacy: "Datenschutz",
  refunds: "Kündigung und Erstattung",
  deleteAccount: "Konto löschen",
  rights: "Alle Rechte vorbehalten.",
  supportEmail: "Support-E-Mail",
  madeIn: "Made in Brazil",
  openApp: "FIO öffnen",
  swipePlans: "Wische, um die anderen Tarife zu sehen →",
  moreInfo: "Mehr Infos",
  scrollDown: "Nach unten wischen",
  menuNavigate: "Entdecken",
  menuAccount: "Dein Konto",
  menuInfo: "Informationen",
  closeMenu: "Menü schließen",
};

const it: Copy = {
  trust: ["Nessun vincolo", "Inizi senza carta", "Dati protetti (LGPD)"],
  featuresEyebrow: "FUNZIONI",
  featuresTitle: "Tutto ciò che serve al tuo salone per andare da solo.",
  featuresText: "Dalla prenotazione al ritorno del cliente, FIO gestisce la routine così ti concentri sul lavoro.",
  features: [
    { title: "Prenotazioni online 24/7", text: "Il cliente prenota da solo, a qualsiasi ora, senza scriverti." },
    { title: "Promemoria e conferma", text: "Il giorno prima riceve il promemoria e conferma con un tocco." },
    { title: "Meno assenze", text: "Decidi tu il termine per disdire. Chi manca senza avvisare perde la prenotazione in app." },
    { title: "È ora del taglio", text: "FIO impara il ritmo di ogni cliente e lo richiama al momento giusto." },
    { title: "App con il tuo marchio", text: "Logo, colori e QR code del salone. Il cliente la installa sul telefono." },
    { title: "Pacchetti di tagli", text: "Vendi piani mensili e segui ogni taglio usato." },
  ],
  safeEyebrow: "FIDUCIA",
  safeTitle: "Seri con il tuo salone. E con i tuoi dati.",
  safeText: "Regole chiare, niente clausole nascoste.",
  safe: [
    { title: "Dati protetti", text: "Connessione cifrata e trattamento dei dati secondo la LGPD." },
    { title: "Nessun vincolo", text: "Cambia o disdici il piano quando vuoi dal pannello." },
    { title: "I tuoi dati sono tuoi", text: "Elimina account e dati direttamente dall’app." },
    { title: "Supporto vero", text: "Parla con una persona del team FIO via e-mail o dal pannello." },
  ],
  footerTagline: "Agenda, clienti e team del tuo salone in un unico posto.",
  footerProduct: "Prodotto",
  footerLegal: "Note legali",
  footerContact: "Contatti",
  features_link: "Funzioni",
  terms: "Termini d’uso",
  privacy: "Informativa privacy",
  refunds: "Disdetta e rimborso",
  deleteAccount: "Elimina account",
  rights: "Tutti i diritti riservati.",
  supportEmail: "E-mail di supporto",
  madeIn: "Fatto in Brasile",
  openApp: "Accedi a FIO",
  swipePlans: "Scorri per vedere gli altri piani →",
  moreInfo: "Più informazioni",
  scrollDown: "Scorri in basso",
  menuNavigate: "Esplora",
  menuAccount: "Il tuo account",
  menuInfo: "Informazioni",
  closeMenu: "Chiudi menu",
};

const byLocale: Record<string, Copy> = { "pt-BR": pt, en, es, fr, de, it };
export const landingCopy = (locale: SupportedLocale | string): Copy => byLocale[locale] ?? pt;
export const SUPPORT_EMAIL = "usefiooficial@gmail.com";
export const SITE_YEAR_START = 2026;
