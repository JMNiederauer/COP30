import React from 'react';
import { FlowchartNode, NodeType } from '../types';
import { TopicIcon, SpeakerIcon, NoteIcon, ActionIcon, SubtopicIcon, HeaderIcon } from './icons';

interface NodeProps {
  node: FlowchartNode;
  isRoot?: boolean;
}

// Fix: Replaced JSX.Element with React.ReactElement to resolve "Cannot find namespace 'JSX'" error.
const nodeStyles: Record<NodeType, { bg: string, border: string, icon: React.ReactElement }> = {
    main_topic: { bg: 'bg-blue-900/50', border: 'border-blue-400', icon: <TopicIcon className="w-5 h-5 text-blue-300"/> },
    header: { bg: 'bg-indigo-900/50', border: 'border-indigo-400', icon: <HeaderIcon className="w-5 h-5 text-indigo-300"/> },
    sub_topic: { bg: 'bg-teal-900/50', border: 'border-teal-400', icon: <SubtopicIcon className="w-5 h-5 text-teal-300"/> },
    speaker_suggestion: { bg: 'bg-purple-900/50', border: 'border-purple-400', icon: <SpeakerIcon className="w-5 h-5 text-purple-300"/> },
    organizational_note: { bg: 'bg-gray-700/50', border: 'border-gray-500', icon: <NoteIcon className="w-5 h-5 text-gray-400"/> },
    action_item: { bg: 'bg-green-900/50', border: 'border-green-400', icon: <ActionIcon className="w-5 h-5 text-green-300"/> },
};


const Node: React.FC<NodeProps> = ({ node, isRoot = false }) => {
  const style = nodeStyles[node.type] || nodeStyles.organizational_note;

  return (
    <div className={`relative ${isRoot ? '' : 'pl-8'}`}>
      {!isRoot && (
        <>
          {/* Vertical connector line from parent */}
          <span className="absolute left-0 -top-4 h-[calc(100%+1rem)] w-0.5 bg-gray-600" aria-hidden="true"></span>
          {/* Horizontal connector line */}
          <span className="absolute left-0 top-6 h-0.5 w-4 bg-gray-600" aria-hidden="true"></span>
        </>
      )}

      <div className={`flex items-start space-x-3 backdrop-blur-sm rounded-lg border ${style.border} ${style.bg} p-3 shadow-lg`}>
        <div className="flex-shrink-0 pt-0.5">{style.icon}</div>
        <p className="text-gray-200">{node.label}</p>
      </div>

      {node.children && node.children.length > 0 && (
        <div className="mt-4 space-y-4">
          {node.children.map((childNode) => (
            <Node key={childNode.id} node={childNode} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Node;