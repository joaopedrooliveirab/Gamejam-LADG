import type { KeyboardEvent } from 'react';
import type { NetworkMapState } from './types';

interface NetworkMapProps {
  map: NetworkMapState;
  onSelectNode: (nodeId: string) => void;
}

function isOnPath(map: NetworkMapState, from: string, to: string): boolean {
  return map.path.some((nodeId, index) => {
    const nextNodeId = map.path[index + 1];
    return (nodeId === from && nextNodeId === to) || (nodeId === to && nextNodeId === from);
  });
}

export function NetworkMap({ map, onSelectNode }: NetworkMapProps) {
  const nodesById = new Map(map.nodes.map((node) => [node.id, node]));

  const handleNodeKeyDown = (event: KeyboardEvent<SVGGElement>, nodeId: string) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSelectNode(nodeId);
    }
  };

  return (
    <div className="network-map-frame">
      <svg
        className="network-map-svg"
        viewBox="0 0 100 100"
        role="group"
        aria-label={`Mapa ${map.id}: selecione nós da rede`}
      >
        {map.connections.map((connection) => {
          const from = nodesById.get(connection.from);
          const to = nodesById.get(connection.to);
          if (!from || !to) return null;
          const pathActive = isOnPath(map, connection.from, connection.to);
          const middleX = (from.x + to.x) / 2;
          const middleY = (from.y + to.y) / 2;
          return (
            <g key={connection.id}>
              <line
                className={[
                  'network-connection',
                  connection.blocked ? 'is-blocked' : 'is-available',
                  pathActive ? 'is-traversed' : '',
                ].filter(Boolean).join(' ')}
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                aria-label={connection.blocked ? 'Conexão bloqueada' : 'Conexão disponível'}
              />
              {connection.blocked ? (
                <text className="network-block-symbol" x={middleX} y={middleY - 1}>X</text>
              ) : null}
            </g>
          );
        })}
        {map.nodes.map((node) => {
          const isCurrent = node.id === map.currentNodeId;
          const isVisited = map.path.includes(node.id);
          return (
            <g
              key={node.id}
              className={[
                'network-node',
                `kind-${node.kind.toLowerCase()}`,
                isCurrent ? 'is-current' : '',
                isVisited ? 'is-visited' : '',
              ].filter(Boolean).join(' ')}
              role="button"
              tabIndex={0}
              aria-label={`${node.label}${isCurrent ? ', posição atual' : ''}${node.kind === 'START' ? ', origem' : ''}${node.kind === 'TARGET' ? ', destino' : ''}`}
              aria-pressed={isCurrent}
              onClick={() => onSelectNode(node.id)}
              onKeyDown={(event) => handleNodeKeyDown(event, node.id)}
            >
              <circle className="network-node-hit-area" cx={node.x} cy={node.y} r={7} />
              <circle className="network-node-shape" cx={node.x} cy={node.y} r={3.5} />
              {isCurrent ? (
                <circle className="network-player-marker" cx={node.x + 3} cy={node.y - 3} r={1.4} />
              ) : null}
              <text className="network-node-label" x={node.x} y={node.y + 9}>
                {node.label}
              </text>
            </g>
          );
        })}
      </svg>
      <p className="network-map-legend">
        <span><i className="legend-safe" aria-hidden="true" /> Linha contínua: segura</span>
        <span><i className="legend-blocked" aria-hidden="true">X</i> Linha tracejada com X: bloqueada</span>
        <span>Marcador verde: sua posição</span>
      </p>
    </div>
  );
}
