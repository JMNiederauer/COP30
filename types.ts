
export type NodeType = 'main_topic' | 'speaker_suggestion' | 'organizational_note' | 'sub_topic' | 'action_item' | 'header';

export interface FlowchartNode {
  id: string;
  label: string;
  type: NodeType;
  parentId: string | null;
  children?: FlowchartNode[];
}

export interface FlowchartData {
  title: string;
  nodes: FlowchartNode[];
}
