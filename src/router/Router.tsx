import React, { Suspense, lazy, useContext, useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import CookiePolicyModal from "../components/Footer/Modals/Cookies";
import FaqModal from "../components/Footer/Modals/FaqModal";
import LegalNoticeModal from "../components/Footer/Modals/LegalNoticeModalProps";
import PrivacyPolicyModal from "../components/Footer/Modals/Privacidad";
import Layout from "../components/Layout/Layout";
import Loader from "../components/Loader";
import ProtectedRoute from "./ProtectedRoute";
import ExigeRespuesta from "../features/Preferencias/components/ExigeRespuesta";
import { ModalContext } from "../context/ModalContext";
import AboutPage from "../features/About/page/AboutPage";
import CssGrid from "../features/Blog/posts/recursos/css/CssGrid";
import ElementosHTMLClave from "../features/Blog/posts/recursos/html/ElementosHTMLClave";
import HtmlSemantico from "../features/Blog/posts/recursos/html/HTMLSemanticoYLayout";
import EventsPage from "../features/Events/page/EventsPage";
import useIdleTimer from "../hooks/useIdleTimer"
import logPageView from "../utils/logPageView";

const HomePage = lazy(() => import("../features/Home/page/HomePage"));
const ContactPage = lazy(() => import("../features/Contact/page/ContactPage"));
const CodigoConductaPage = lazy(() => import("../features/CodigoConducta/page/CodigoConductaPage"));
const BlogPage = lazy(() => import("../features/Blog/page/BlogPage"));
const Aniversario = lazy(
  () => import("../features/Blog/posts/noticias/Aniversario")
); 
const IntroduccionHTML = lazy(
  () => import("../features/Blog/posts/recursos/html/IntroduccionHTML")
);
const IntroduccionCSS = lazy(
  () => import("../features/Blog/posts/recursos/css/IntroduccionCss")
);
const Stats = lazy(() => import("../components/Stats"));
const TeamPage = lazy(() => import("../features/Team/page/TeamPage"));
const LogIn = lazy(() => import("../features/LogIn/page/LoginPage"));
const Admin = lazy(() => import("../features/Admin/page/Admin"));
const RegisterForm = lazy(() => import("../features/User/page/RegisterForm"));
const ForgotPasswordForm = lazy(
  () => import("../features/ForgotPassword/components/ForgotPasswordForm")
);
const ResetPasswordForm = lazy(
  () => import("../features/ForgotPassword/page/ResetPasswordForm")
);
const UnsubscribePage = lazy(
  () => import("../features/Unsubscribe/page/UnsubscribePage")
);
const FormAndTablePost = lazy(
  () => import("../features/Blog/posts/recursos/html/FormandTablePost")
);
const APIsHtml = lazy(
  () => import("../features/Blog/posts/recursos/html/ApisHtml")
);
const HtmlAvanzado = lazy(
  () => import("../features/Blog/posts/recursos/html/HtmlAvanzado")
);
const WelcomePage = lazy(() => import("../features/Welcome/page/WelcomePage"));
const PreferenciasPage = lazy(
  () => import("../features/Preferencias/page/PreferenciasPage")
);
const Bienvenido2025 = lazy(
  () => import("../features/Blog/posts/noticias/Bienvenido2025")
);
const CSSSelectors = lazy(
  () => import("../features/Blog/posts/recursos/css/CSSSelectors")
);

const PersonalizaPerfil = lazy(
  () => import("../features/PersonalizaPerfil/page/PersonalizaPerfil")
);
const FrameworksIntegration = lazy(
  () => import("../features/Blog/posts/recursos/html/FrameworksIntegration")
);
const VonagePage = lazy(() => import("../features/Vonage/page/VonagePage"));
const MentorshipPage = lazy(
  () => import("../features/Mentorship/page/Mentorship")
);
const SendDocumentation = lazy(
  () => import("../features/SendingDocument/page/SendDocumentation")
);
const FeaturedPresentation = lazy(
  () => import("../features/FeaturedPresentations/page/FeaturedPresentations")
);
const FelicitacionNavidad = lazy(
  () => import("../features/Blog/posts/noticias/FelicitacionNavidad")
);
const JobOffers = lazy(() => import("../features/JobOffers/page/JobOffers"));
const BoxModel = lazy(
  () => import("../features/Blog/posts/recursos/css/BoxModels")
);

const Flexbox = lazy(
  () => import("../features/Blog/posts/recursos/css/Flexbox")
);

const ComunityHub = lazy(
  () => import("../features/CommunityHub/page/ComunityHub")
);
const ReplicaNike = lazy(
  () => import("../features/Blog/posts/recursos/react/ReplicaNike")
);
const CssGridFlexbox = lazy(
  () => import("../features/Blog/posts/recursos/css/CssGridFlexbox")
);
const TransicionesyTransformaciones = lazy(
  () =>
    import("../features/Blog/posts/recursos/css/TransicionesyTransformaciones")
);
const DataConnectEvento = lazy(
  () => import("../features/Blog/posts/noticias/DataConnectEvento")
);
const EntrevistaNadiaTesting = lazy(
  () => import("../features/Blog/posts/noticias/EntrevistaNadiaTesting")
);
const AnimacionesCSS = lazy(
  () => import("../features/Blog/posts/recursos/css/AnimacionesCSS")
);
const ResponsiveDesign = lazy(
  () => import("../features/Blog/posts/recursos/css/ResponsiveDesign")
);
const AccesibilidadCSS = lazy(
  () => import("../features/Blog/posts/recursos/css/AccesibilidadCSS")
);
const SassNextLevel = lazy(
  () => import("../features/Blog/posts/recursos/css/SassNextLevel")
);
const CssVariablesSass = lazy(
  () => import("../features/Blog/posts/recursos/css/CssVariablesSass")
);
const CssPerformancePost = lazy(
  () => import("../features/Blog/posts/recursos/css/CssPerformancePost")
);
const PreguntasHTMLEntrevistas = lazy(
  () => import("../features/Blog/posts/recursos/html/PreguntasHTMLEntrevistas")
);
const HackBarna2025Announcement = lazy(
  () => import("../features/Blog/posts/noticias/HackBarna2025Announcement")
);
const PreguntasCSSEntrevistas = lazy(
  () => import("../features/Blog/posts/recursos/css/PreguntasCSSEntrevistas")
);
const SegundoAniversarioFemCodersClub = lazy(
  () => import("../features/Blog/posts/noticias/SegundoAniversarioFemCodersClub")
);
const FundamentosJavaScript = lazy(
  () => import("../features/Blog/posts/recursos/js/FundamentosJavaScript")
);
const PreguntasJavaScriptEntrevistas = lazy(
  () => import("../features/Blog/posts/recursos/js/PreguntasJavaScriptEntrevistas")
);
const EventLoopJavaScript = lazy(
  () => import("../features/Blog/posts/recursos/js/EventLoopJavaScript")
);
const FelicesFiestas2025 = lazy(
  () => import("../features/Blog/posts/noticias/FelicesFiestas2025")
);
const TalentArenaPartnership = lazy(
  () => import("../features/Blog/posts/noticias/TalentArenaPartnership")
);
const MarzoEventos2026 = lazy(
  () => import("../features/Blog/posts/noticias/MarzoEventos2026")
);
const ManipulacionDomIngeniera = lazy(
  () => import("../features/Blog/posts/recursos/js/ManipulacionDomIngeniera")
);
const ClosuresScopeContext = lazy(
  () => import("../features/Blog/posts/recursos/js/ClosuresScopeContext")
);
const EstructurasDatosJS = lazy(
  () => import("../features/Blog/posts/recursos/js/EstructurasDatosJS")
);
const PatronesDisenioJavaScript = lazy(
  () => import("../features/Blog/posts/recursos/js/PatronesDisenioJavaScript")
);
const ModulosArquitecturaEscalable = lazy(
  () => import("../features/Blog/posts/recursos/js/ModulosArquitecturaEscalable")
);
const WebApisNuevaGeneracion = lazy(
  () => import("../features/Blog/posts/recursos/js/WebApisNuevaGeneracion")
);
const OptimizacionJavaScript = lazy(
  () => import("../features/Blog/posts/recursos/js/OptimizacionJavaScript")
);
const TallerDecidimElvia = lazy(
  () => import("../features/Blog/posts/noticias/TallerDecidimElvia")
);
const ColaboracionJune = lazy(
  () => import("../features/Blog/posts/noticias/ColaboracionJune")
);
const IaGeminiJavaScript = lazy(
  () => import("../features/Blog/posts/recursos/js/IaGeminiJavaScript")
);
const HackBarnaAiSummit26 = lazy(
  () => import("../features/Blog/posts/noticias/HackBarnaAiSummit26")
);
const SesionInformativaHackBarnaAiSummit26 = lazy(
  () =>
    import(
      "../features/Blog/posts/noticias/SesionInformativaHackBarnaAiSummit26"
    )
);
const HackBarnaAiSummit26DesdeDentro = lazy(
  () =>
    import("../features/Blog/posts/noticias/HackBarnaAiSummit26DesdeDentro")
);
const VonageCommunityPartnership = lazy(
  () => import("../features/Blog/posts/noticias/VonageCommunityPartnership")
);
const ClaudeCommunityHouseBarcelona = lazy(
  () => import("../features/Blog/posts/noticias/ClaudeCommunityHouseBarcelona")
);
const BarcelonaCybersecurityCongress26 = lazy(
  () =>
    import("../features/Blog/posts/noticias/BarcelonaCybersecurityCongress26")
);
const OffloadChallengeVonageHackBarna26 = lazy(
  () =>
    import("../features/Blog/posts/noticias/OffloadChallengeVonageHackBarna26")
);
const ProyectoPilotoApisVonage = lazy(
  () => import("../features/Blog/posts/noticias/ProyectoPilotoApisVonage")
);
const AlianzaActividadesParaMujeres = lazy(
  () => import("../features/Blog/posts/noticias/AlianzaActividadesParaMujeres")
);
const StemAwardsBarcelona2026 = lazy(
  () => import("../features/Blog/posts/noticias/StemAwardsBarcelona2026")
);
const PilotoVonageCuatroProyectos = lazy(
  () => import("../features/Blog/posts/noticias/PilotoVonageCuatroProyectos")
);
const TercerAniversarioFemCodersClub = lazy(
  () => import("../features/Blog/posts/noticias/TercerAniversarioFemCodersClub")
);
const DemoDayVonageBarcelona2026 = lazy(
  () => import("../features/Blog/posts/noticias/DemoDayVonageBarcelona2026")
);
const CronicaDemoDayVonageBarcelona2026 = lazy(
  () => import("../features/Blog/posts/noticias/CronicaDemoDayVonageBarcelona2026")
);
const ImpactoSocial2026 = lazy(
  () => import("../features/Blog/posts/noticias/ImpactoSocial2026")
);
const SentidoDePertenencia = lazy(
  () => import("../features/Blog/posts/ctrl-ella/SentidoDePertenencia")
);
const ObjetivosSmart = lazy(
  () => import("../features/Blog/posts/ctrl-ella/ObjetivosSmart")
);
const CvTech = lazy(
  () => import("../features/Blog/posts/ctrl-ella/CvTech")
);
const AprendizajeContinuo = lazy(
  () => import("../features/Blog/posts/ctrl-ella/AprendizajeContinuo")
);
const TestingJavaScriptSinFrameworks = lazy(
  () =>
    import("../features/Blog/posts/recursos/js/TestingJavaScriptSinFrameworks")
);
const RouterComponent: React.FC = () => {
  const location = useLocation();
  const { modalType, closeModal } = useContext(ModalContext);

  useEffect(() => {
    logPageView(location.pathname);
  }, [location]);

  useIdleTimer(300000);

  return (
    <>
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route
            path="/"
            element={
              <Layout>
                <HomePage />
              </Layout>
            }
          />
          <Route
            path="/contacto"
            element={
              <Layout>
                <ContactPage />
              </Layout>
            }
          />
          <Route
            path="/codigo-de-conducta"
            element={
              <Layout>
                <CodigoConductaPage />
              </Layout>
            }
          />
          <Route
            path="/eventos"
            element={
              <Layout>
                <EventsPage />
              </Layout>
            }
          />
          <Route
            path="/femcoders-quienes-somos"
            element={
              <Layout>
                <AboutPage />
              </Layout>
            }
          />
          <Route
            path="/blog/*"
            element={
              <Layout>
                <BlogPage />
              </Layout>
            }
          />
          <Route
            path="/ofertas-de-trabajo"
            element={
              <ProtectedRoute>
                <Layout>
                  <JobOffers />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/recursos/css/box-model"
            element={
              <Layout>
                <BoxModel />
              </Layout>
            }
          />

          <Route
            path="/stats"
            element={
              <ProtectedRoute>
                <Layout>
                  <Stats />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/equipo"
            element={
              <Layout>
                <TeamPage />
              </Layout>
            }
          />
          <Route
            path="/noticias/Aniversario"
            element={
              <Layout>
                <Aniversario />
              </Layout>
            }
          />
          <Route
            path="/noticias/DataConnectEvento"
            element={
              <Layout>
                <Suspense fallback={<Loader />}>
                  <DataConnectEvento />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/recursos/html/introduccion-html"
            element={
              <Layout>
                <IntroduccionHTML />
              </Layout>
            }
          />

          <Route
            path="/login"
            element={
              <Layout>
                <LogIn />
              </Layout>
            }
          />
          <Route
            path="/admin/*"
            element={
              <ProtectedRoute requiredRole="admin">
                <Layout>
                  <Admin />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/register/*"
            element={
              <Layout>
                <RegisterForm />
              </Layout>
            }
          />
          <Route
            path="/forgot-password"
            element={
              <Layout>
                <ForgotPasswordForm />
              </Layout>
            }
          />
          <Route
            path="/reset-password"
            element={
              <Layout>
                <ResetPasswordForm />
              </Layout>
            }
          />
          <Route
            path="/baja-email"
            element={
              <Layout>
                <UnsubscribePage />
              </Layout>
            }
          />
          <Route
            path="/recursos/html/elementos-html-clave"
            element={
              <Layout>
                <ElementosHTMLClave />
              </Layout>
            }
          />
          <Route
            path="/recursos/html/html-semantico"
            element={
              <Layout>
                <HtmlSemantico />
              </Layout>
            }
          />
          <Route
            path="/recursos/css/introduccion-css"
            element={
              <Layout>
                <IntroduccionCSS />
              </Layout>
            }
          />
          <Route
            path="/recursos/html/formularios-y-tablas"
            element={
              <Layout>
                <FormAndTablePost />
              </Layout>
            }
          />
          <Route
            path="/recursos/html/apis-html"
            element={
              <Layout>
                <APIsHtml />
              </Layout>
            }
          />
          <Route
            path="/recursos/html/html-seo-accesibilidad"
            element={
              <Layout>
                <HtmlAvanzado />
              </Layout>
            }
          />
          {/*
            `ExigeRespuesta` manda a la pantalla de preferencias a quien todavía
            no ha contestado (#101). Envuelve la ruta y no el login, para atrapar
            también a quien llega por una URL guardada o recarga la página.
          */}
          <Route
            path="/welcome"
            element={
              <ProtectedRoute>
                <ExigeRespuesta>
                  <Layout>
                    <WelcomePage />
                  </Layout>
                </ExigeRespuesta>
              </ProtectedRoute>
            }
          />
          <Route
            path="/bienvenida/preferencias"
            element={
              <ProtectedRoute>
                <Layout>
                  <PreferenciasPage />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/personaliza-perfil"
            element={
              <ProtectedRoute>
                <Layout>
                  <PersonalizaPerfil />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/mentoria"
            element={
              <ProtectedRoute>
                <Layout>
                  <MentorshipPage />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/enviar-documentacion"
            element={
              <ProtectedRoute>
                <Layout>
                  <SendDocumentation />
                </Layout>
              </ProtectedRoute>
            }
          />
          {/*
            Solo sesión, sin `ExigeRespuesta`: nada de esta página puede
            depender del consentimiento (RGPD art. 7.4, ver `VonagePage`).
          */}
          <Route
            path="/vonage"
            element={
              <ProtectedRoute>
                <Layout>
                  <VonagePage />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/recursos-comunidad-femcoders-club"
            element={
              <ProtectedRoute>
                <Layout>
                  <ComunityHub />
                </Layout>
              </ProtectedRoute>
            }
          />
          {/*
            La gestión de logros vive dentro del panel, con `/admin/*`, y no
            como ruta suelta: definida aquí ganaba a `/admin/*` por ser más
            específica, así que la pantalla se abría SIN el menú lateral. Y
            como el menú tampoco la enlazaba, no había forma de llegar a ella
            salvo escribiendo la URL a mano.
          */}
          <Route
            path="/recursos/html/integracion-frameworks"
            element={
              <Layout>
                <FrameworksIntegration />
              </Layout>
            }
          />
          <Route
            path="/presentaciones-destacadas"
            element={
              <ProtectedRoute>
                <Layout>
                  <FeaturedPresentation />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/noticias/FelicitacionNavidad"
            element={
              <Layout>
                <FelicitacionNavidad />
              </Layout>
            }
          />
          <Route
            path="/recursos/css/selectores-css"
            element={
              <Layout>
                <CSSSelectors />
              </Layout>
            }
          />

          <Route
            path="/noticias/Bienvenido2025"
            element={
              <Layout>
                <Bienvenido2025 />
              </Layout>
            }
          />
          <Route
            path="/noticias/felices-fiestas-2025"
            element={
              <Layout>
                <FelicesFiestas2025 />
              </Layout>
            }
          />
          <Route
            path="/recursos/css/flexbox"
            element={
              <Layout>
                <Suspense fallback={<Loader />}>
                  <Flexbox />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/recursos/react/nike-store-replica"
            element={
              <Layout>
                <Suspense fallback={<Loader />}>
                  <ReplicaNike />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/recursos/css/css-grid"
            element={
              <Layout>
                <Suspense fallback={<Loader />}>
                  <CssGrid />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/recursos/css/css-grid-flexbox"
            element={
              <Layout>
                <Suspense fallback={<Loader />}>
                  <CssGridFlexbox />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/recursos/css/transiciones-transformaciones"
            element={
              <Layout>
                <Suspense fallback={<Loader />}>
                  <TransicionesyTransformaciones />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/noticias/EntrevistaNadiaTesting"
            element={
              <Layout>
                <Suspense fallback={<Loader />}>
                  <EntrevistaNadiaTesting />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/recursos/css/animaciones-css"
            element={
              <Layout>
                <Suspense fallback={<Loader />}>
                  <AnimacionesCSS />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/recursos/css/responsive-design"
            element={
              <Layout>
                <Suspense fallback={<Loader />}>
                  <ResponsiveDesign />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/recursos/css/accesibilidad-css"
            element={
              <Layout>
                <Suspense fallback={<Loader />}>
                  <AccesibilidadCSS />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/recursos/css/sass-next-level"
            element={
              <Layout>
                <Suspense fallback={<Loader />}>
                  <SassNextLevel />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/recursos/css/css-variables-vs-sass"
            element={
              <Layout>
                <Suspense fallback={<Loader />}>
                  <CssVariablesSass />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/recursos/css/css-performance-optimization"
            element={
              <Layout>
                <Suspense fallback={<Loader />}>
                  <CssPerformancePost />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/recursos/html/quiz-html-entrevistas"
            element={
              <Layout>
                <Suspense fallback={<Loader />}>
                  <PreguntasHTMLEntrevistas />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/noticias/HackBarna2025"
            element={
              <Layout>
                <Suspense fallback={<Loader />}>
                  <HackBarna2025Announcement />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/recursos/css/quiz-css-entrevistas"
            element={
              <Layout>
                <Suspense fallback={<Loader />}>
                  <PreguntasCSSEntrevistas />
                </Suspense>
              </Layout>
            }
          />
   <Route
  path="/noticias/segundo-aniversario"
  element={
    <Layout>
      <Suspense fallback={<Loader />}>
        <SegundoAniversarioFemCodersClub />
      </Suspense>
    </Layout>
  }
/>
          <Route
            path="/recursos/js/quiz-javascript-entrevistas"
            element={
              <Layout>
                <Suspense fallback={<Loader />}>
                  <PreguntasJavaScriptEntrevistas />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/recursos/js/fundamentos-javascript-profundos"
            element={
              <Layout>
                <Suspense fallback={<Loader />}>
                  <FundamentosJavaScript />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/recursos/js/event-loop-javascript"
            element={
              <Layout>
                <Suspense fallback={<Loader />}>
                  <EventLoopJavaScript />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/noticias/talent-arena-2026-partnership"
            element={
              <Layout>
                <Suspense fallback={<Loader />}>
                  <TalentArenaPartnership />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/noticias/marzo-2026-eventos"
            element={
              <Layout>
                <Suspense fallback={<Loader />}>
                  <MarzoEventos2026 />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/recursos/js/manipulacion-dom-ingeniera"
            element={
              <Layout>
                <Suspense fallback={<Loader />}>
                  <ManipulacionDomIngeniera />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/recursos/js/closures-scope-context"
            element={
              <Layout>
                <Suspense fallback={<Loader />}>
                  <ClosuresScopeContext />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/recursos/js/estructuras-datos-js"
            element={
              <Layout>
                <Suspense fallback={<Loader />}>
                  <EstructurasDatosJS />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/recursos/js/patrones-diseno-javascript"
            element={
              <Layout>
                <Suspense fallback={<Loader />}>
                  <PatronesDisenioJavaScript />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/recursos/js/modulos-arquitectura-escalable"
            element={
              <Layout>
                <Suspense fallback={<Loader />}>
                  <ModulosArquitecturaEscalable />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/recursos/js/web-apis-nueva-generacion"
            element={
              <Layout>
                <Suspense fallback={<Loader />}>
                  <WebApisNuevaGeneracion />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/recursos/js/optimizacion-javascript"
            element={
              <Layout>
                <Suspense fallback={<Loader />}>
                  <OptimizacionJavaScript />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/noticias/taller-decidim-hacks"
            element={
              <Layout>
                <Suspense fallback={<Loader />}>
                  <TallerDecidimElvia />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/noticias/colaboracion-june"
            element={
              <Layout>
                <Suspense fallback={<Loader />}>
                  <ColaboracionJune />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/recursos/js/ia-javascript-gemini"
            element={
              <Layout>
                <Suspense fallback={<Loader />}>
                  <IaGeminiJavaScript />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/noticias/hackbarna-ai-summit-26"
            element={
              <Layout>
                <Suspense fallback={<Loader />}>
                  <HackBarnaAiSummit26 />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/noticias/sesion-informativa-hackbarna-ai-summit-26"
            element={
              <Layout>
                <Suspense fallback={<Loader />}>
                  <SesionInformativaHackBarnaAiSummit26 />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/noticias/hackbarna-ai-summit-26-desde-dentro"
            element={
              <Layout>
                <Suspense fallback={<Loader />}>
                  <HackBarnaAiSummit26DesdeDentro />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/noticias/vonage-community-partnership-program"
            element={
              <Layout>
                <Suspense fallback={<Loader />}>
                  <VonageCommunityPartnership />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/noticias/claude-community-house-barcelona"
            element={
              <Layout>
                <Suspense fallback={<Loader />}>
                  <ClaudeCommunityHouseBarcelona />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/noticias/barcelona-cybersecurity-congress-2026"
            element={
              <Layout>
                <Suspense fallback={<Loader />}>
                  <BarcelonaCybersecurityCongress26 />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/noticias/offload-challenge-vonage-hackbarna-ai-summit-26"
            element={
              <Layout>
                <Suspense fallback={<Loader />}>
                  <OffloadChallengeVonageHackBarna26 />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/recursos/js/testing-javascript-sin-frameworks"
            element={
              <Layout>
                <Suspense fallback={<Loader />}>
                  <TestingJavaScriptSinFrameworks />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/noticias/proyecto-piloto-apis-vonage"
            element={
              <Layout>
                <Suspense fallback={<Loader />}>
                  <ProyectoPilotoApisVonage />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/noticias/alianza-actividades-para-mujeres"
            element={
              <Layout>
                <Suspense fallback={<Loader />}>
                  <AlianzaActividadesParaMujeres />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/noticias/femcoders-club-stem-awards-barcelona-2026"
            element={
              <Layout>
                <Suspense fallback={<Loader />}>
                  <StemAwardsBarcelona2026 />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/noticias/piloto-vonage-cuatro-proyectos"
            element={
              <Layout>
                <Suspense fallback={<Loader />}>
                  <PilotoVonageCuatroProyectos />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/noticias/tercer-aniversario-femcoders-club"
            element={
              <Layout>
                <Suspense fallback={<Loader />}>
                  <TercerAniversarioFemCodersClub />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/noticias/demo-day-vonage-barcelona-2026"
            element={
              <Layout>
                <Suspense fallback={<Loader />}>
                  <DemoDayVonageBarcelona2026 />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/noticias/cronica-demo-day-vonage-barcelona-2026"
            element={
              <Layout>
                <Suspense fallback={<Loader />}>
                  <CronicaDemoDayVonageBarcelona2026 />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/noticias/impacto-social-mujeres-tecnologia-2026"
            element={
              <Layout>
                <Suspense fallback={<Loader />}>
                  <ImpactoSocial2026 />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/ctrl-ella/sentido-de-pertenencia-mujeres-en-tecnologia"
            element={
              <Layout>
                <Suspense fallback={<Loader />}>
                  <SentidoDePertenencia />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/ctrl-ella/objetivos-smart-metas-plan-crecer-en-tecnologia"
            element={
              <Layout>
                <Suspense fallback={<Loader />}>
                  <ObjetivosSmart />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/ctrl-ella/cv-tech-como-hacer-un-cv-para-tecnologia"
            element={
              <Layout>
                <Suspense fallback={<Loader />}>
                  <CvTech />
                </Suspense>
              </Layout>
            }
          />
          <Route
            path="/ctrl-ella/como-seguir-aprendiendo-en-tecnologia"
            element={
              <Layout>
                <Suspense fallback={<Loader />}>
                  <AprendizajeContinuo />
                </Suspense>
              </Layout>
            }
          />
        </Routes>
      </Suspense>


      {modalType === "cookiePolicy" && (
        <CookiePolicyModal closeModal={closeModal} />
      )}
      {modalType === "privacyPolicy" && (
        <PrivacyPolicyModal closeModal={closeModal} />
      )}
      {modalType === "legalNotice" && (
        <LegalNoticeModal closeModal={closeModal} />
      )}
      {modalType === "faq" && <FaqModal closeModal={closeModal} />}
    </>
  );
};

const Router: React.FC = () => {
  return (
    <BrowserRouter>
      <RouterComponent />
    </BrowserRouter>
  );
};

export default Router;
