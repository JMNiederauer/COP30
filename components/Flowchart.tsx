
import React from 'react';
import { FlowchartData, FlowchartNode } from '../types';
import Node from './Node';

interface FlowchartProps {
  data: FlowchartData;
}

const buildTree = (nodes: FlowchartNode[]): FlowchartNode[] => {
  const nodeMap = new Map<string, FlowchartNode>();
  const roots: FlowchartNode[] = [];

  nodes.forEach(node => {
    node.children = [];
    nodeMap.set(node.id, node);
  });

  nodes.forEach(node => {
    if (node.parentId && nodeMap.has(node.parentId)) {
      const parent = nodeMap.get(node.parentId);
      parent?.children?.push(node);
    } else {
      roots.push(node);
    }
  });

  return roots;
};

const Flowchart: React.FC<FlowchartProps> = ({ data }) => {
  const tree = buildTree(data.nodes);

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold text-center mb-8 text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-blue-500">
        {data.title}
      </h2>
      <div className="space-y-4">
        {tree.map((node) => (
          <Node key={node.id} node={node} isRoot={true} />
        ))}
      </div>
    </div>
  );
};

export default Flowchart;
