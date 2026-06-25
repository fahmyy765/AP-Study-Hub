// Registry of interactive diagrams. A unit's visuals[].component references one
// of these keys; VisualsPage looks the component up here and renders it.
import CellDiagram from '../CellDiagram.jsx'
import PeriodicTable from '../PeriodicTable.jsx'
import WaterDiagram from './WaterDiagram.jsx'
import EnergyFlowDiagram from './EnergyFlowDiagram.jsx'
import CellCycleDiagram from './CellCycleDiagram.jsx'
import PunnettSquare from './PunnettSquare.jsx'
import CentralDogmaDiagram from './CentralDogmaDiagram.jsx'
import NaturalSelectionDiagram from './NaturalSelectionDiagram.jsx'
import EnergyPyramidDiagram from './EnergyPyramidDiagram.jsx'
import BondingDiagram from './BondingDiagram.jsx'
import IMFDiagram from './IMFDiagram.jsx'
import StoichiometryRoadmap from './StoichiometryRoadmap.jsx'
import ReactionEnergyDiagram from './ReactionEnergyDiagram.jsx'

export const diagrams = {
  // Biology
  CellDiagram,
  WaterProperties: WaterDiagram,
  EnergyFlow: EnergyFlowDiagram,
  CellCycle: CellCycleDiagram,
  Punnett: PunnettSquare,
  CentralDogma: CentralDogmaDiagram,
  NaturalSelection: NaturalSelectionDiagram,
  EnergyPyramid: EnergyPyramidDiagram,
  // Chemistry
  PeriodicTable,
  Bonding: BondingDiagram,
  IMF: IMFDiagram,
  StoichiometryRoadmap,
  ReactionEnergy: ReactionEnergyDiagram,
}

export function getDiagram(name) {
  return diagrams[name] ?? null
}
