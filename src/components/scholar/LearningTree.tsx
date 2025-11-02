'use client';

import { useState, useEffect, useCallback } from 'react';
import ReactFlow, {
  Controls,
  Background,
  applyNodeChanges,
  applyEdgeChanges,
  Node,
  Edge,
  NodeChange,
  EdgeChange,
  ConnectionLineType,
  useReactFlow,
  ReactFlowProvider,
  Position,
} from 'reactflow';
import 'reactflow/dist/style.css';
import dagre from 'dagre';
import { useRouter } from 'next/navigation';
import { useBookmarks } from '@/hooks/useBookmarks';
import { suggestNextTopics } from '@/ai/flows/suggest-next-topics';
import { Loader2, Zap } from 'lucide-react';
import { Button } from '../ui/button';

const dagreGraph = new dagre.graphlib.Graph();
dagreGraph.setDefaultEdgeLabel(() => ({}));

const nodeWidth = 172;
const nodeHeight = 36;

const getLayoutedElements = (nodes: Node[], edges: Edge[], direction = 'TB') => {
  const isHorizontal = direction === 'LR';
  dagreGraph.setGraph({ rankdir: direction });

  nodes.forEach((node) => {
    dagreGraph.setNode(node.id, { width: nodeWidth, height: nodeHeight });
  });

  edges.forEach((edge) => {
    dagreGraph.setEdge(edge.source, edge.target);
  });

  dagre.layout(dagreGraph);

  nodes.forEach((node) => {
    const nodeWithPosition = dagreGraph.node(node.id);
    node.targetPosition = isHorizontal ? Position.Left : Position.Top;
    node.sourcePosition = isHorizontal ? Position.Right : Position.Bottom;

    // We are shifting the dagre node position (anchor=center center) to the top left
    // so it matches the React Flow node anchor point (top left).
    node.position = {
      x: nodeWithPosition.x - nodeWidth / 2,
      y: nodeWithPosition.y - nodeHeight / 2,
    };

    return node;
  });

  return { nodes, edges };
};


function LearningTreeComponent() {
  const { bookmarks } = useBookmarks();
  const [nodes, setNodes] = useState<Node[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const { fitView } = useReactFlow();

  const onNodesChange = useCallback(
    (changes: NodeChange[]) => setNodes((nds) => applyNodeChanges(changes, nds)),
    [setNodes]
  );
  const onEdgesChange = useCallback(
    (changes: EdgeChange[]) => setEdges((eds) => applyEdgeChanges(changes, eds)),
    [setEdges]
  );

  const onNodeClick = (_: React.MouseEvent, node: Node) => {
    router.push(`/learn/${encodeURIComponent(node.data.label)}`);
  };

  const generateGraph = useCallback(async () => {
    if (bookmarks.length === 0) {
      setIsLoading(false);
      setNodes([]);
      setEdges([]);
      return;
    }

    setIsLoading(true);
    const newNodes: Node[] = [];
    const newEdges: Edge[] = [];
    const nodeIds = new Set<string>();

    for (const bookmark of bookmarks) {
      if (!nodeIds.has(bookmark)) {
        newNodes.push({
          id: bookmark,
          data: { label: bookmark },
          position: { x: 0, y: 0 }, // Initial position
        });
        nodeIds.add(bookmark);
      }
    }

    const suggestionPromises = bookmarks.map((bookmark) =>
      suggestNextTopics({ topic: bookmark, numSuggestions: 2 })
    );
    const suggestionResults = await Promise.all(suggestionPromises);

    suggestionResults.forEach((result, index) => {
      const sourceTopic = bookmarks[index];
      result.suggestions.forEach((suggestion) => {
        if (!nodeIds.has(suggestion)) {
          newNodes.push({
            id: suggestion,
            data: { label: suggestion },
            position: { x: 0, y: 0 },
          });
          nodeIds.add(suggestion);
        }
        newEdges.push({
          id: `${sourceTopic}-${suggestion}`,
          source: sourceTopic,
          target: suggestion,
          animated: true,
        });
      });
    });

    const { nodes: layoutedNodes, edges: layoutedEdges } =
      getLayoutedElements(newNodes, newEdges);

    setNodes(layoutedNodes);
    setEdges(layoutedEdges);
    setIsLoading(false);
  }, [bookmarks]);

  useEffect(() => {
    generateGraph();
  }, [generateGraph]);
  
  useEffect(() => {
    if (nodes.length > 0) {
        window.setTimeout(() => fitView({duration: 800}), 100);
    }
  }, [nodes, fitView]);

  if (isLoading) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center text-center p-4">
        <Loader2 className="h-10 w-10 text-accent animate-spin mb-4" />
        <h3 className="text-xl font-bold font-headline">Building Your Learning Path...</h3>
        <p className="text-muted-foreground">
          This might take a moment as we connect the dots in your knowledge.
        </p>
      </div>
    );
  }

  if (bookmarks.length === 0) {
    return (
        <div className="w-full h-full flex flex-col items-center justify-center text-center p-4">
            <Zap className="h-10 w-10 text-accent mb-4" />
            <h3 className="text-xl font-bold font-headline">Your Learning Path Awaits</h3>
            <p className="text-muted-foreground max-w-md">
                Start bookmarking lessons to see your personalized learning tree grow here. It&apos;s a great way to visualize your progress!
            </p>
            <Button asChild className="mt-4">
                <a href="/">Explore Topics</a>
            </Button>
      </div>
    );
  }

  return (
    <div className="w-full h-full">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={onNodeClick}
        connectionLineType={ConnectionLineType.SmoothStep}
        fitView
        nodesDraggable={false}
        nodesConnectable={false}
        className="bg-background"
      >
        <Controls />
        <Background />
      </ReactFlow>
    </div>
  );
}

export function LearningTree() {
  return (
    <ReactFlowProvider>
      <LearningTreeComponent />
    </ReactFlowProvider>
  )
}
