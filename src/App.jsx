import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Lore from './pages/Lore.jsx'
import Dragons from './pages/Dragons.jsx'
import Crystals from './pages/Crystals.jsx'
import CharacterForge from './pages/CharacterForge.jsx'
import TrustTracker from './pages/TrustTracker.jsx'
import Companion from './pages/Companion.jsx'
import Dice from './pages/Dice.jsx'
import Bestiary from './pages/Bestiary.jsx'
import DragonBestiary from './pages/DragonBestiary.jsx'
import Classes from './pages/Classes.jsx'
import Session from './pages/Session.jsx'
import Codex from './pages/Codex.jsx'
import Encounters from './pages/Encounters.jsx'
import MapPage from './pages/MapPage.jsx'
import Elements from './pages/Elements.jsx'
import Synergy from './pages/Synergy.jsx'
import Smeltery from './pages/Smeltery.jsx'
import Circles from './pages/Circles.jsx'
import Furnace from './pages/Furnace.jsx'
import Paths from './pages/Paths.jsx'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/mir" element={<Lore />} />
        <Route path="/drakony" element={<Dragons />} />
        <Route path="/gnezdovie" element={<DragonBestiary />} />
        <Route path="/stihii" element={<Elements />} />
        <Route path="/klassy" element={<Classes />} />
        <Route path="/puti" element={<Paths />} />
        <Route path="/simbioz" element={<Synergy />} />
        <Route path="/plavilnya" element={<Smeltery />} />
        <Route path="/pech" element={<Furnace />} />
        <Route path="/kristally" element={<Crystals />} />
        <Route path="/krugi" element={<Circles />} />
        <Route path="/kuznica" element={<CharacterForge />} />
        <Route path="/doverie" element={<TrustTracker />} />
        <Route path="/kompanon" element={<Companion />} />
        <Route path="/kosti" element={<Dice />} />
        <Route path="/vstrechi" element={<Encounters />} />
        <Route path="/karta" element={<MapPage />} />
        <Route path="/bestiariy" element={<Bestiary />} />
        <Route path="/sessiya-1" element={<Session />} />
        <Route path="/spravochnik" element={<Codex />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </Layout>
  )
}
