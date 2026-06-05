import wiring from '../content/electrical/wiring'
import powerDistribution from '../content/electrical/powerDistribution'
import motorControllers from '../content/electrical/motorControllers'
import canBus from '../content/electrical/canBus'
import drivetrains from '../content/mechanical/drivetrains'
import gearing from '../content/mechanical/gearing'
import structure from '../content/mechanical/structure'

export const catalog = [
  {
    id: 'electrical',
    title: 'Electrical Design',
    icon: '⚡',
    color: '#f59e0b',
    sections: [wiring, powerDistribution, motorControllers, canBus],
  },
  {
    id: 'mechanical',
    title: 'Mechanical Design',
    icon: '⚙️',
    color: '#10b981',
    sections: [drivetrains, gearing, structure],
  },
]

export function findSection(categoryId, sectionId) {
  const cat = catalog.find(c => c.id === categoryId)
  if (!cat) return null
  return cat.sections.find(s => s.id === sectionId) || null
}

export function allSections() {
  return catalog.flatMap(c => c.sections)
}
