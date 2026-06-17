import { pipeline } from '../data/portfolioData.js'

export default function Pipeline() {
  return (
    <div className="pipeline">
      <div className="pipeline-line" />
      <div className="pipeline-dot" />
      {pipeline.map((node) => (
        <div className="node" key={node.id}>
          <div className={`node-circle node-circle--${node.id} mono`}>{node.tag}</div>
          <div className="node-label">
            <b>{node.label}</b>
            {node.tech}
          </div>
        </div>
      ))}
    </div>
  )
}
