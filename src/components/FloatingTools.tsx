import { assetPath } from '../data/profile'
import { technologies } from '../data/technology'

const featuredTools = technologies.filter((tool) => tool.featured)

export default function FloatingTools() {
  return (
    <ul className="floating-tools" aria-label="Featured technologies">
      {featuredTools.map(({ id, logos, name }) => (
        <li className={'floating-tool tool-' + id} key={id} title={name}>
          <img src={assetPath(logos[0])} alt={name} width="27" height="27" />
        </li>
      ))}
    </ul>
  )
}
