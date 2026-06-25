import { useEffect } from 'react'
import { Outlet, Route, Routes, useLocation, useParams } from 'react-router-dom'

import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import SubjectHub from './pages/SubjectHub.jsx'
import ArticleList from './pages/ArticleList.jsx'
import Article from './pages/Article.jsx'
import QuizPage from './pages/QuizPage.jsx'
import SlidesPage from './pages/SlidesPage.jsx'
import VideosPage from './pages/VideosPage.jsx'
import VisualsPage from './pages/VisualsPage.jsx'
import ChatbotPage from './pages/ChatbotPage.jsx'
import ExamPage from './pages/ExamPage.jsx'
import ScorePredictorPage from './pages/ScorePredictorPage.jsx'
import FlashcardsPage from './pages/FlashcardsPage.jsx'
import StudyPlannerPage from './pages/StudyPlannerPage.jsx'
import AchievementsPage from './pages/AchievementsPage.jsx'
import NotFound from './pages/NotFound.jsx'
import BadgeToast from './components/BadgeToast.jsx'

import { getTheme } from './theme.js'
import { getSubjectData } from './data/index.js'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <BadgeToast />
    </div>
  )
}

// Validates the :subject param and passes theme + data to child routes.
function SubjectRoute() {
  const { subject } = useParams()
  const theme = getTheme(subject)
  const data = getSubjectData(subject)
  if (!theme || !data) return <NotFound />
  return <Outlet context={{ theme, data }} />
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/achievements" element={<AchievementsPage />} />
        <Route path="/:subject" element={<SubjectRoute />}>
          <Route index element={<SubjectHub />} />
          <Route path="articles" element={<ArticleList />} />
          <Route path="articles/:unitId/:articleId" element={<Article />} />
          <Route path="quiz" element={<QuizPage />} />
          <Route path="slides" element={<SlidesPage />} />
          <Route path="videos" element={<VideosPage />} />
          <Route path="visuals" element={<VisualsPage />} />
          <Route path="chatbot" element={<ChatbotPage />} />
          <Route path="exam" element={<ExamPage />} />
          <Route path="predictor" element={<ScorePredictorPage />} />
          <Route path="flashcards" element={<FlashcardsPage />} />
          <Route path="planner" element={<StudyPlannerPage />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
