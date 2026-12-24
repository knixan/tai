import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import '@fontsource-variable/big-shoulders-display'
import '@fontsource-variable/figtree'
import './styles/bas.css'
import './styles/komponenter.css'
import './styles/sidor.css'
import Ram from './components/Ram'
import { Knapp, Sidhuvud } from './components/Bas'
import { MedlemProvider } from './state/Medlem'
import Hem from './pages/Hem'
import Gymmet from './pages/Gymmet'
import Pass from './pages/Pass'
import Tranare from './pages/Tranare'
import Medlemskap from './pages/Medlemskap'
import BliMedlem from './pages/BliMedlem'
import Provtraning from './pages/Provtraning'
import LoggaIn from './pages/LoggaIn'
import MinaSidor from './pages/MinaSidor'

const SaknasSida = () => (
  <>
    <Sidhuvud rad1="Här var det" rad2="tomt">Sidan finns inte. Gymmet står kvar på Kungsvägen 5.</Sidhuvud>
    <section className="mitt sektion"><Knapp to="/">Till startsidan</Knapp></section>
  </>
)

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <MedlemProvider>
      <Routes>
        <Route element={<Ram />}>
          <Route index element={<Hem />} />
          <Route path="gymmet" element={<Gymmet />} />
          <Route path="pass" element={<Pass />} />
          <Route path="tranare" element={<Tranare />} />
          <Route path="medlemskap" element={<Medlemskap />} />
          <Route path="bli-medlem" element={<BliMedlem />} />
          <Route path="provtraning" element={<Provtraning />} />
          <Route path="logga-in" element={<LoggaIn />} />
          <Route path="mina-sidor" element={<MinaSidor />} />
          <Route path="*" element={<SaknasSida />} />
        </Route>
      </Routes>
    </MedlemProvider>
  </BrowserRouter>,
)
